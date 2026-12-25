"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MwfError = void 0;
exports.bitsPerSample = bitsPerSample;
exports.interleavedSampleCount = interleavedSampleCount;
exports.readMwfMeta = readMwfMeta;
exports.readMwfMetaFile = readMwfMetaFile;
exports.buildOscillogramIndex = buildOscillogramIndex;
const node_fs_1 = require("node:fs");
const node_os_1 = require("node:os");
const node_path_1 = require("node:path");
const SAMPLE_DIVISOR = [5, 3, 2, 1, 64, 0, 0, 0];
const SAMPLE_MULTIPLIER = [4, 2, 1, 1, 0, 0, 0, 0];
const MARKER_WD = 0x4457;
const MARKER_PD = 0x4450;
const MARKER_Pd = 0x6450;
const MARKER_DW = 0x5744;
const MARKER_DS = 0x5344;
const MARKER_SO = 0x4f53;
const MARKER_VM = 0x4d56;
const MARKER_BM = 0x4d42;
const MARKER_SA = 0x4153;
const MARKER_AP = 0x4150;
const MARKER_OT = 0x544f;
const MARKER_CO = 0x4f43;
const MARKER_Vd = 0x6456;
const MARKER_VD = 0x4456;
const DS_LIST_END = 0xffffffff;
const DW_LIST_END = 0xfffffffe;
const CHANNEL_RECORD_SIZE = 0x52;
const BASE_HEADER_SIZE = 0x1a;
const EXT_HEADER_SIZE = 0x1e;
const LEGACY_CHANNEL_STRIDE = 0x58;
const TAIL_CAP = 2 * 1024 * 1024;
const ansi = new TextDecoder('windows-1251');
const utf16 = new TextDecoder('utf-16le');
class MwfError extends Error {
    constructor(message) {
        super(message);
        this.name = 'MwfError';
    }
}
exports.MwfError = MwfError;
class BufferSource {
    buf;
    pos = 0;
    constructor(buf) {
        this.buf = buf;
    }
    read(n) {
        this.require(n);
        const out = this.buf.subarray(this.pos, this.pos + n);
        this.pos += n;
        return out;
    }
    skip(n) {
        this.require(n);
        this.pos += n;
    }
    remaining() {
        return this.buf.length - this.pos;
    }
    require(n) {
        if (n < 0 || this.pos + n > this.buf.length) {
            throw new MwfError('The oscillogram is truncated');
        }
    }
}
class FileSource {
    pos = 0;
    fd;
    size;
    constructor(filePath) {
        this.fd = (0, node_fs_1.openSync)(filePath, 'r');
        this.size = (0, node_fs_1.fstatSync)(this.fd).size;
    }
    close() {
        (0, node_fs_1.closeSync)(this.fd);
    }
    read(n) {
        this.require(n);
        const buf = Buffer.alloc(n);
        let got = 0;
        while (got < n) {
            const step = (0, node_fs_1.readSync)(this.fd, buf, got, n - got, this.pos + got);
            if (step <= 0)
                throw new MwfError('The oscillogram is truncated');
            got += step;
        }
        this.pos += n;
        return buf;
    }
    skip(n) {
        this.require(n);
        this.pos += n;
    }
    remaining() {
        return this.size - this.pos;
    }
    require(n) {
        if (!Number.isFinite(n) || n < 0 || this.pos + n > this.size) {
            throw new MwfError('The oscillogram is truncated');
        }
    }
}
class Cursor {
    buf;
    pos = 0;
    constructor(buf) {
        this.buf = buf;
    }
    get remaining() {
        return this.buf.length - this.pos;
    }
    read(n) {
        if (n < 0 || this.pos + n > this.buf.length)
            return null;
        const out = this.buf.subarray(this.pos, this.pos + n);
        this.pos += n;
        return out;
    }
    u16() {
        const b = this.read(2);
        return b ? b.readUInt16LE(0) : null;
    }
    u32() {
        const b = this.read(4);
        return b ? b.readUInt32LE(0) : null;
    }
    i32() {
        const b = this.read(4);
        return b ? b.readInt32LE(0) : null;
    }
}
function u64(buf, offset) {
    const value = buf.readBigUInt64LE(offset);
    if (value > BigInt(Number.MAX_SAFE_INTEGER)) {
        throw new MwfError('A block in the oscillogram is too large');
    }
    return Number(value);
}
function decodeAnsi(data) {
    const nul = data.indexOf(0);
    return ansi.decode(nul >= 0 ? data.subarray(0, nul) : data);
}
function decodeUtf16(data) {
    const even = data.length % 2 === 0 ? data : data.subarray(0, data.length - 1);
    const text = utf16.decode(even);
    const nul = text.indexOf('\0');
    return nul >= 0 ? text.slice(0, nul) : text;
}
function fromThousandths(raw) {
    const sign = raw < 0 ? '-' : '';
    const abs = Math.abs(raw);
    return Number(`${sign}${Math.trunc(abs / 1000)}.${String(abs % 1000).padStart(3, '0')}`);
}
function fromTenThousandths(raw) {
    const sign = raw < 0 ? '-' : '';
    const abs = Math.abs(raw);
    return Number(`${sign}${Math.trunc(abs / 10000)}.${String(abs % 10000).padStart(4, '0')}`);
}
function secondsFrom(sample, rate) {
    if (rate <= 0)
        return null;
    return Math.round((sample / rate) * 1e9) / 1e9;
}
function bitsPerSample(modeFlags) {
    if ((modeFlags & 0xf) === 3)
        return 1;
    return ((modeFlags >>> 16) & 7) + 9;
}
function interleavedSampleCount(nbytes, modeFlags, numChannels) {
    if (modeFlags === 0 || modeFlags === 0xffffffff)
        return nbytes;
    const mode = modeFlags & 0xf;
    if (mode >= SAMPLE_DIVISOR.length)
        return 0;
    const divisor = SAMPLE_DIVISOR[mode] ?? 0;
    if (divisor === 0)
        return 0;
    if (mode === 3)
        return Math.floor(nbytes / divisor) * 8;
    if (mode === 4) {
        if (numChannels < 3)
            return Math.floor(nbytes / divisor) * 0x3e;
        if ((numChannels & 3) === 0)
            return Math.floor(nbytes / divisor) * (0x40 - numChannels);
    }
    return Math.floor(nbytes / divisor) * (SAMPLE_MULTIPLIER[mode] ?? 0);
}
function readComment(cur) {
    const flagged = cur.u16();
    if (flagged === null)
        return null;
    const nbytes = flagged & 0x7fff;
    if (nbytes === 0)
        return '';
    const raw = cur.read(nbytes);
    if (!raw)
        return null;
    return flagged & 0x8000 ? decodeUtf16(raw) : decodeAnsi(raw);
}
function parseMarkers(payload, mode) {
    const cur = new Cursor(payload);
    const maskBytes = (mode & 0xf) === 1 ? 1 : 2;
    const maskBuf = cur.read(maskBytes);
    if (!maskBuf)
        return [];
    const mask = maskBytes === 1 ? maskBuf[0] : maskBuf.readUInt16LE(0);
    const markers = [];
    for (let index = 0; index < 16; index++) {
        if ((mask & (1 << index)) === 0)
            continue;
        const minRaw = cur.i32();
        const maxRaw = cur.i32();
        if (minRaw === null || maxRaw === null)
            break;
        const text = readComment(cur);
        if (text === null)
            break;
        const min = fromThousandths(minRaw);
        const max = fromThousandths(maxRaw);
        markers.push({
            channel: index,
            min,
            max,
            kind: min === max ? 'level' : 'range',
            text,
        });
    }
    return markers;
}
function parseBookmarks(payload, mode, samples, rate) {
    const cur = new Cursor(payload);
    if ((mode & 0xf) === 1 && !cur.read(4))
        return [];
    const wide = samples >= 0x80000000;
    const bookmarks = [];
    while (cur.remaining > 0) {
        const low = cur.u32();
        if (low === null)
            break;
        const high = wide ? cur.u16() : 0;
        if (high === null)
            break;
        const text = readComment(cur);
        if (text === null)
            break;
        const sample = high * 0x100000000 + low;
        bookmarks.push({ sample, seconds: secondsFrom(sample, rate), text });
    }
    return bookmarks;
}
function parseFields(payload) {
    const text = ansi.decode(payload);
    const fields = [];
    for (const part of text.split('\0')) {
        if (part.length === 0)
            continue;
        const sep = part.indexOf('\u0007');
        if (sep < 0)
            continue;
        let name = part.slice(0, sep);
        if (name.startsWith('\r'))
            name = name.slice(1);
        fields.push({ name, text: part.slice(sep + 1) });
    }
    return fields;
}
function readTail(buf, mode, samples, rate, channelCount) {
    const cur = new Cursor(buf);
    const descriptions = [];
    const markers = [];
    const bookmarks = [];
    const fields = [];
    const channelValues = [];
    let script = null;
    let panel = null;
    let channelOrder = null;
    while (cur.remaining >= 6) {
        const marker = cur.u16();
        const size = cur.u32();
        if (marker === null || size === null)
            break;
        if ((marker === MARKER_DS && size === DS_LIST_END) || (marker === MARKER_DW && size === DW_LIST_END)) {
            break;
        }
        const payload = cur.read(size);
        if (!payload)
            break;
        if (marker === MARKER_DS) {
            descriptions.push({ lang: 0, encoding: 'ansi', text: decodeAnsi(payload) });
        }
        else if (marker === MARKER_DW) {
            if (payload.length < 2) {
                descriptions.push({ lang: 0, encoding: 'utf-16', text: '' });
            }
            else {
                const lang = payload.readUInt16LE(0);
                const body = payload.subarray(2);
                if (lang === 0)
                    descriptions.push({ lang: 0, encoding: 'ansi', text: decodeAnsi(body) });
                else
                    descriptions.push({ lang, encoding: 'utf-16', text: decodeUtf16(body) });
            }
        }
        else if (marker === MARKER_VM) {
            markers.push(...parseMarkers(payload, mode));
        }
        else if (marker === MARKER_BM) {
            bookmarks.push(...parseBookmarks(payload, mode, samples, rate));
        }
        else if (marker === MARKER_SA) {
            script = decodeAnsi(payload);
        }
        else if (marker === MARKER_AP) {
            panel = decodeAnsi(payload);
        }
        else if (marker === MARKER_CO) {
            channelOrder = decodeAnsi(payload);
        }
        else if (marker === MARKER_OT) {
            const count = Math.min(channelCount, Math.floor(payload.length / 4));
            for (let i = 0; i < count; i++)
                channelValues.push(fromTenThousandths(payload.readInt32LE(i * 4)));
        }
        else if (marker === MARKER_Vd || marker === MARKER_VD) {
            fields.push(...parseFields(payload));
        }
    }
    return {
        descriptions,
        ascii: descriptions.find((item) => item.lang === 0)?.text ?? null,
        markers,
        bookmarks,
        script,
        panel,
        channelOrder,
        channelValues,
        fields,
    };
}
function channelCount(total, overhead) {
    if (total < overhead)
        return null;
    const span = total - overhead;
    if (span % CHANNEL_RECORD_SIZE !== 0)
        return null;
    const count = span / CHANNEL_RECORD_SIZE;
    if (count < 1 || count > 8)
        return null;
    return count;
}
function channelName(record, offset, length) {
    return decodeAnsi(record.subarray(offset, offset + length)).trim();
}
function parseModernHeader(buf) {
    if (buf.length < 6 || buf.subarray(0, 2).toString('ascii') !== 'Mw') {
        throw new MwfError('Not an oscillogram file');
    }
    const total = buf.readUInt32LE(2) + 6;
    if (buf.length < total)
        throw new MwfError('The oscillogram header is truncated');
    const modeFlags = buf.readUInt32LE(6);
    const sampleRate = buf.readUInt32LE(10);
    const count = channelCount(total, EXT_HEADER_SIZE) ?? channelCount(total, BASE_HEADER_SIZE);
    if (count === null)
        throw new MwfError('The oscillogram channel table is not a known size');
    const channelList = [];
    for (let i = 0; i < count; i++) {
        const at = BASE_HEADER_SIZE + i * CHANNEL_RECORD_SIZE;
        const rec = buf.subarray(at, at + CHANNEL_RECORD_SIZE);
        channelList.push({
            index: i,
            name: channelName(rec, 4, 64),
            voltageOffset: rec.readInt16LE(0),
            calibration: rec.readUInt16LE(2),
        });
    }
    return { modeFlags, sampleRate, channelList };
}
function scanDataBlock(src) {
    for (;;) {
        const hdr = src.read(10);
        const marker = hdr.readUInt16LE(0);
        const size = u64(hdr, 2);
        if (marker === MARKER_SO)
            continue;
        if (marker === MARKER_WD) {
            src.skip(size);
            return { originalSize: size, delta: false };
        }
        if (marker === MARKER_PD || marker === MARKER_Pd) {
            const originalSize = u64(src.read(8), 0);
            if (size < 8)
                throw new MwfError('The oscillogram is truncated');
            src.skip(size - 8);
            return { originalSize, delta: marker === MARKER_Pd };
        }
        throw new MwfError('The oscillogram sample block is not a known kind');
    }
}
function legacyMode(flag) {
    const mode = flag & 7;
    if (mode >= 3 && mode <= 5)
        return 3;
    return mode | 0x30000;
}
function finish(path, bytes, header, tail) {
    const total = interleavedSampleCount(header.originalSize, header.modeFlags, header.channelList.length);
    const samples = header.channelList.length ? Math.floor(total / header.channelList.length) : 0;
    const rate = header.sampleRate;
    const parsed = readTail(tail, header.modeFlags, samples, rate, header.channelList.length);
    return {
        path,
        bytes,
        signature: header.signature,
        sampleRate: rate,
        channels: header.channelList.length,
        samples,
        durationSec: rate > 0 ? Math.round((samples / rate) * 1e9) / 1e9 : 0,
        bitsPerSample: bitsPerSample(header.modeFlags),
        delta: header.delta === true,
        channelList: header.channelList,
        ...parsed,
    };
}
function readTailBytes(src) {
    const n = Math.min(src.remaining(), TAIL_CAP);
    return n > 0 ? src.read(n) : Buffer.alloc(0);
}
function parseSource(src, path, bytes) {
    const magic = src.read(2).toString('ascii');
    if (magic === 'Mw') {
        const remaining = src.read(4).readUInt32LE(0);
        if (remaining > 4096)
            throw new MwfError('The oscillogram header is not a known size');
        const rest = src.read(remaining);
        const headerBuf = Buffer.concat([Buffer.from('Mw'), uint32(remaining), rest]);
        const header = parseModernHeader(headerBuf);
        const block = scanDataBlock(src);
        return finish(path, bytes, {
            signature: 'Mw',
            modeFlags: header.modeFlags,
            sampleRate: header.sampleRate,
            channelList: header.channelList,
            originalSize: block.originalSize,
            delta: block.delta,
        }, readTailBytes(src));
    }
    if (magic === 'MW' || magic === 'PW') {
        return parseLegacy(src, magic, path, bytes);
    }
    throw new MwfError('Not an oscillogram file');
}
function uint32(value) {
    const buf = Buffer.alloc(4);
    buf.writeUInt32LE(value, 0);
    return buf;
}
function parseLegacy(src, magic, path, bytes) {
    const sizeField = src.read(4).readUInt32LE(0);
    const group = src.read(6);
    const rate = group.readUInt32LE(1);
    const count = group[5] & 0xf;
    if (count < 1 || count > 8)
        throw new MwfError(`Unsupported channel count ${count}`);
    const records = src.read(count * LEGACY_CHANNEL_STRIDE);
    const channelList = [];
    for (let i = 0; i < count; i++) {
        const rec = records.subarray(i * LEGACY_CHANNEL_STRIDE, (i + 1) * LEGACY_CHANNEL_STRIDE);
        channelList.push({
            index: i,
            name: channelName(rec, 0, rec.length),
            voltageOffset: 0,
            calibration: 0,
        });
    }
    let originalSize = sizeField;
    let delta = false;
    if (magic === 'MW') {
        src.skip(sizeField);
    }
    else {
        const blk = src.read(6);
        const marker = blk.readUInt16LE(0);
        const compressed = blk.readUInt32LE(2);
        if (marker !== MARKER_PD && marker !== MARKER_Pd) {
            throw new MwfError('A PW oscillogram does not start its samples with a known block');
        }
        src.skip(compressed);
        originalSize = sizeField;
        delta = marker === MARKER_Pd;
    }
    return finish(path, bytes, {
        signature: magic,
        modeFlags: legacyMode(group[0]),
        sampleRate: rate,
        channelList,
        originalSize,
        delta,
    }, readTailBytes(src));
}
function readMwfMeta(bytes, path = '') {
    return parseSource(new BufferSource(bytes), path, bytes.length);
}
function readMwfMetaFile(filePath) {
    const src = new FileSource(filePath);
    try {
        return parseSource(src, filePath, src.remaining());
    }
    finally {
        src.close();
    }
}
function buildOscillogramIndex(roots) {
    const files = [];
    const unreadable = [];
    let seen = 0;
    for (const root of roots) {
        let info;
        try {
            info = (0, node_fs_1.statSync)(root);
        }
        catch {
            throw new Error(`Not a directory: ${root}`);
        }
        if (!info.isDirectory())
            throw new Error(`Not a directory: ${root}`);
        walkMwf(root, (file) => {
            seen += 1;
            try {
                files.push(readMwfMetaFile(file));
            }
            catch {
                unreadable.push(file);
            }
            if (seen % 200 === 0) {
                process.stderr.write(`indexed ${seen} files (${files.length} readable, ${unreadable.length} unreadable)\n`);
            }
        });
    }
    files.sort((a, b) => a.path.localeCompare(b.path, undefined, { sensitivity: 'accent' }));
    unreadable.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'accent' }));
    return {
        version: 2,
        builtAt: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
        roots: [...roots],
        files,
        unreadable,
    };
}
function walkMwf(dir, onFile) {
    for (const entry of (0, node_fs_1.readdirSync)(dir, { withFileTypes: true })) {
        const full = (0, node_path_1.join)(dir, entry.name);
        if (entry.isDirectory())
            walkMwf(full, onFile);
        else if (entry.isFile() && entry.name.toLowerCase().endsWith('.mwf'))
            onFile(full);
    }
}
function defaultIndexPath() {
    const override = process.env['ISCOPE_OSCILLOGRAM_INDEX']?.trim();
    if (override)
        return override;
    const base = process.env['LOCALAPPDATA']?.trim() || (0, node_path_1.join)((0, node_os_1.homedir)(), 'AppData', 'Local');
    return (0, node_path_1.join)(base, 'iScope', 'oscillogram-index.json');
}
function writeIndex(index, dest) {
    (0, node_fs_1.mkdirSync)((0, node_path_1.dirname)(dest), { recursive: true });
    const tmp = `${dest}.tmp`;
    (0, node_fs_1.writeFileSync)(tmp, `${JSON.stringify(index)}\n`, 'utf8');
    (0, node_fs_1.renameSync)(tmp, dest);
}
function usage() {
    process.stderr.write('Usage: node mwf-meta.cjs read <file>\n       node mwf-meta.cjs index <root> [root...] [-o index.json]\n');
    process.exit(1);
}
function main() {
    const argv = process.argv.slice(2);
    const command = argv[0];
    if (command === 'read') {
        const file = argv[1];
        if (!file || argv.length !== 2)
            usage();
        try {
            process.stdout.write(JSON.stringify(readMwfMetaFile(file)));
        }
        catch (e) {
            const message = e instanceof Error ? e.message : 'The oscillogram could not be read';
            process.stderr.write(`${message}\n`);
            process.exit(1);
        }
        return;
    }
    if (command === 'index') {
        const roots = [];
        let output = defaultIndexPath();
        for (let i = 1; i < argv.length; i++) {
            const arg = argv[i];
            if (arg === '-o' || arg === '--output') {
                const next = argv[i + 1];
                if (!next)
                    usage();
                output = next;
                i += 1;
                continue;
            }
            if (arg === '-h' || arg === '--help')
                usage();
            roots.push(arg);
        }
        if (roots.length === 0)
            usage();
        try {
            const index = buildOscillogramIndex(roots);
            writeIndex(index, output);
            process.stdout.write(`Index:         ${output}\n` +
                `Readable:      ${index.files.length}\n` +
                `Unreadable:    ${index.unreadable.length}\n`);
        }
        catch (e) {
            const message = e instanceof Error ? e.message : 'The oscillogram index could not be built';
            process.stderr.write(`${message}\n`);
            process.exit(1);
        }
        return;
    }
    usage();
}
const entry = (0, node_path_1.basename)(process.argv[1] ?? '');
if (entry === 'mwf-meta.cjs' || entry === 'mwf-meta.js' || entry === 'mwf-meta.ts') {
    main();
}
