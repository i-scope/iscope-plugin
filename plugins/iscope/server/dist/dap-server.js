#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// packages/com-protocol-types/dist/src/ui-modal.js
var require_ui_modal = __commonJS({
  "packages/com-protocol-types/dist/src/ui-modal.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.UI_GRAPH_DATA = exports2.UI_REPORT_TAB = exports2.UI_VIEW_SCROLL = exports2.UI_REPORT_SHOW = exports2.UI_PANEL_OPEN = exports2.UI_SCRIPT_STOP = exports2.UI_MODAL_DISMISS = exports2.UI_MODAL_FILL = exports2.UI_MODAL_CLICK = exports2.UI_SCREENSHOT = exports2.UI_MODAL_LIST = void 0;
    exports2.UI_MODAL_LIST = "ui/modalList";
    exports2.UI_SCREENSHOT = "ui/screenshot";
    exports2.UI_MODAL_CLICK = "ui/modalClick";
    exports2.UI_MODAL_FILL = "ui/modalFill";
    exports2.UI_MODAL_DISMISS = "ui/modalDismiss";
    exports2.UI_SCRIPT_STOP = "ui/scriptStop";
    exports2.UI_PANEL_OPEN = "ui/panelOpen";
    exports2.UI_REPORT_SHOW = "ui/reportShow";
    exports2.UI_VIEW_SCROLL = "ui/viewScroll";
    exports2.UI_REPORT_TAB = "ui/reportTab";
    exports2.UI_GRAPH_DATA = "ui/graphData";
  }
});

// packages/com-protocol-types/dist/src/preflight.js
var require_preflight = __commonJS({
  "packages/com-protocol-types/dist/src/preflight.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.OSC_PATCH_PLUGIN_FONTS = exports2.OSC_PATCH_TOUCH_DRAG = exports2.OSC_PATCH_BREAKPOINT_CONTEXT = exports2.OSC_PATCH_SETTINGS_KEYS = exports2.OSC_PATCH_PRESET_RATE = exports2.OSC_PATCH_SAVE_ALL = exports2.OSC_PATCH_CLOSE_SCRIPT = exports2.OSC_PATCH_USER_SENSORS_AUTO_ACTIVATE = exports2.OSC_PATCH_USER_SENSORS_VALIDATE = exports2.OSC_PATCH_USER_SENSORS_EMPTY_INI = exports2.OSC_PATCH_DEVICE_START = exports2.OSC_PATCH_RECENT_REOPEN = exports2.OSC_PATCH_STORAGE_LOC = exports2.OSC_PATCH_BOOKMARKS = exports2.OSC_PATCH_ANTITAMPER = exports2.OSC_PATCH_MEASURE_PANEL = exports2.OSC_PATCH_TOOLBAR_SHEET = exports2.OSC_PATCH_HELPER_PANEL = exports2.OSC_PATCH_REPORT_FONT = exports2.OSC_PATCH_RECORD_NAME = exports2.OSC_PATCH_CHANNEL_CHORD = exports2.OSC_PATCH_TOOLTIP_SHADOW = exports2.OSC_PATCH_NOTATION_BROWSER = exports2.OSC_PATCH_WAVEFORM_RUN = exports2.OSC_PATCH_ATTACHED_MISS = exports2.OSC_PATCH_REPORT_CLICK = exports2.OSC_PATCH_REPORT_MENU = exports2.OSC_PATCH_REPORT_COPY = exports2.OSC_PATCH_FILE_VAR_COLUMNS = exports2.OSC_PATCH_FILE_VARIABLES = exports2.OSC_PATCH_MWF_COMPRESS = exports2.OSC_PATCH_PLUGIN_LOAD = exports2.OSC_PATCH_SCRIPT_PANEL = exports2.OSC_PATCH_AVERAGE = exports2.OSC_PATCH_SELECTION = exports2.OSC_PATCH_WAVEFORM_FIRST = exports2.OSC_PATCH_SCRIPT_NAME = exports2.OSC_PATCH_REPORTOUT_EMPTY = exports2.OSC_PATCH_FILE_SHARE = exports2.OSC_PATCH_SCRIPT_ERROR = exports2.OSC_PATCH_ASC_AJS = exports2.OSC_PATCH_PROGRESS = exports2.OSC_PATCH_SAVEAS = exports2.OSC_PATCH_HOST_TRACE = exports2.OSC_PATCH_REPORTOUT = exports2.OSC_PATCH_EXECSCRIPT = exports2.OSC_PATCH_Q5 = exports2.SCOPE_APP_DBG_CTRL_CLSID = exports2.MDM_CLSID = exports2.PREFLIGHT_CHECK = void 0;
    exports2.OSC_PATCH_PRESET_PATH = exports2.OSC_PATCH_SCRIPT_STOP = exports2.OSC_PATCH_TRACE_HOLD = exports2.OSC_PATCH_PLUGIN_START = exports2.OSC_PATCH_LIVE_BUFFERS = void 0;
    exports2.PREFLIGHT_CHECK = "preflight/check";
    exports2.MDM_CLSID = "{0BFCC060-8C1D-11D0-ACCD-00AA0060275C}";
    exports2.SCOPE_APP_DBG_CTRL_CLSID = "{176ED004-4A4D-439F-BDEC-5A78CC5BFC7B}";
    exports2.OSC_PATCH_Q5 = 1;
    exports2.OSC_PATCH_EXECSCRIPT = 16;
    exports2.OSC_PATCH_REPORTOUT = 32;
    exports2.OSC_PATCH_HOST_TRACE = 64;
    exports2.OSC_PATCH_SAVEAS = 256;
    exports2.OSC_PATCH_PROGRESS = 512;
    exports2.OSC_PATCH_ASC_AJS = 1024;
    exports2.OSC_PATCH_SCRIPT_ERROR = 2048;
    exports2.OSC_PATCH_FILE_SHARE = 4096;
    exports2.OSC_PATCH_REPORTOUT_EMPTY = 8192;
    exports2.OSC_PATCH_SCRIPT_NAME = 16384;
    exports2.OSC_PATCH_WAVEFORM_FIRST = 32768;
    exports2.OSC_PATCH_SELECTION = 65536;
    exports2.OSC_PATCH_AVERAGE = 131072;
    exports2.OSC_PATCH_SCRIPT_PANEL = 262144;
    exports2.OSC_PATCH_PLUGIN_LOAD = 524288;
    exports2.OSC_PATCH_MWF_COMPRESS = 1048576;
    exports2.OSC_PATCH_FILE_VARIABLES = 2097152;
    exports2.OSC_PATCH_FILE_VAR_COLUMNS = 4194304;
    exports2.OSC_PATCH_REPORT_COPY = 8388608;
    exports2.OSC_PATCH_REPORT_MENU = 16777216;
    exports2.OSC_PATCH_REPORT_CLICK = 33554432;
    exports2.OSC_PATCH_ATTACHED_MISS = 67108864;
    exports2.OSC_PATCH_WAVEFORM_RUN = 134217728;
    exports2.OSC_PATCH_NOTATION_BROWSER = 268435456;
    exports2.OSC_PATCH_TOOLTIP_SHADOW = 536870912;
    exports2.OSC_PATCH_CHANNEL_CHORD = 1073741824;
    exports2.OSC_PATCH_RECORD_NAME = 2147483648;
    exports2.OSC_PATCH_REPORT_FONT = 1;
    exports2.OSC_PATCH_HELPER_PANEL = 2;
    exports2.OSC_PATCH_TOOLBAR_SHEET = 4;
    exports2.OSC_PATCH_MEASURE_PANEL = 8;
    exports2.OSC_PATCH_ANTITAMPER = 16;
    exports2.OSC_PATCH_BOOKMARKS = 32;
    exports2.OSC_PATCH_STORAGE_LOC = 64;
    exports2.OSC_PATCH_RECENT_REOPEN = 128;
    exports2.OSC_PATCH_DEVICE_START = 256;
    exports2.OSC_PATCH_USER_SENSORS_EMPTY_INI = 512;
    exports2.OSC_PATCH_USER_SENSORS_VALIDATE = 1024;
    exports2.OSC_PATCH_USER_SENSORS_AUTO_ACTIVATE = 2048;
    exports2.OSC_PATCH_CLOSE_SCRIPT = 4096;
    exports2.OSC_PATCH_SAVE_ALL = 8192;
    exports2.OSC_PATCH_PRESET_RATE = 16384;
    exports2.OSC_PATCH_SETTINGS_KEYS = 32768;
    exports2.OSC_PATCH_BREAKPOINT_CONTEXT = 65536;
    exports2.OSC_PATCH_TOUCH_DRAG = 131072;
    exports2.OSC_PATCH_PLUGIN_FONTS = 262144;
    exports2.OSC_PATCH_LIVE_BUFFERS = 524288;
    exports2.OSC_PATCH_PLUGIN_START = 1048576;
    exports2.OSC_PATCH_TRACE_HOLD = 2097152;
    exports2.OSC_PATCH_SCRIPT_STOP = 4194304;
    exports2.OSC_PATCH_PRESET_PATH = 8388608;
  }
});

// packages/com-protocol-types/dist/src/abi.js
var require_abi = __commonJS({
  "packages/com-protocol-types/dist/src/abi.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PROTOCOL_VERSION_METHOD = exports2.ISCOPE_BRIDGE_ABI_VERSION = void 0;
    exports2.ISCOPE_BRIDGE_ABI_VERSION = "1.21.0";
    exports2.PROTOCOL_VERSION_METHOD = "protocol/version";
  }
});

// packages/com-protocol-types/dist/src/index.js
var require_src = __commonJS({
  "packages/com-protocol-types/dist/src/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    } : function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    });
    var __exportStar = exports2 && exports2.__exportStar || function(m, exports3) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p)) __createBinding(exports3, m, p);
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GSTID_NAMES = exports2.GSTID_ERROR = exports2.GSTID_ON_BREAK = exports2.GSTID_IN_DEBUG = exports2.GSTID_IN_EXECUTION = exports2.GSTID_IDLE = exports2.RTID_PARCE_EXPRESSIONS = exports2.RTID_LOCAL_VAR_SCOPE = exports2.BRKREASON_ERROR = exports2.BRKREASON_DEBUGGER_HALT = exports2.BRKREASON_BREAKPOINT = exports2.STEPACT_STEP_OUT = exports2.STEPACT_STEP_OVER = exports2.STEPACT_STEP_INTO = exports2.STEPACT_RUN = exports2.BGBCID_CNTXT_ID = exports2.BGBCID_SRC_LENGTH = exports2.BGBCID_SRC_START = exports2.BGBCID_CHAR_OFFS = exports2.BGBCID_LINE_NUMB = exports2.BGBCID_GET_ERROR_INFO = exports2.BGBCID_GET_CONTEXT_STACK = exports2.BGBCID_BRK_REASON = exports2.DBGEID_TRACE = exports2.DBGEID_STOP = exports2.DBGEID_ERROR = exports2.DBGEID_BRKEXECUTION = exports2.DBGEID_BRKPNT_ERR_LST = exports2.CLEAR_BOOKMARKS = exports2.DELETE_BOOKMARK = exports2.GET_BOOKMARKS = exports2.GET_SELECTION = exports2.SET_SELECTION = exports2.SACID_EXECUTE_CMD = exports2.SACID_OPEN_FILE = exports2.SDBGMID_GET_STATUS = exports2.SDBGMID_STOP = exports2.SDBGMID_GET_STACK_CONTENT = exports2.SDBGMID_RESUME_EXEC = exports2.SDBGMID_SET_RESET_BRKPNT = exports2.SDBGMID_EXECUTE_FILE = void 0;
    exports2.SDBGMID_EXECUTE_FILE = 1;
    exports2.SDBGMID_SET_RESET_BRKPNT = 2;
    exports2.SDBGMID_RESUME_EXEC = 3;
    exports2.SDBGMID_GET_STACK_CONTENT = 4;
    exports2.SDBGMID_STOP = 5;
    exports2.SDBGMID_GET_STATUS = 6;
    exports2.SACID_OPEN_FILE = 1;
    exports2.SACID_EXECUTE_CMD = 2;
    exports2.SET_SELECTION = "setSelection";
    exports2.GET_SELECTION = "getSelection";
    exports2.GET_BOOKMARKS = "getBookmarks";
    exports2.DELETE_BOOKMARK = "deleteBookmark";
    exports2.CLEAR_BOOKMARKS = "clearBookmarks";
    exports2.DBGEID_BRKPNT_ERR_LST = 1;
    exports2.DBGEID_BRKEXECUTION = 2;
    exports2.DBGEID_ERROR = 3;
    exports2.DBGEID_STOP = 4;
    exports2.DBGEID_TRACE = 5;
    exports2.BGBCID_BRK_REASON = 1;
    exports2.BGBCID_GET_CONTEXT_STACK = 2;
    exports2.BGBCID_GET_ERROR_INFO = 3;
    exports2.BGBCID_LINE_NUMB = 4;
    exports2.BGBCID_CHAR_OFFS = 5;
    exports2.BGBCID_SRC_START = 6;
    exports2.BGBCID_SRC_LENGTH = 7;
    exports2.BGBCID_CNTXT_ID = 8;
    exports2.STEPACT_RUN = 1;
    exports2.STEPACT_STEP_INTO = 2;
    exports2.STEPACT_STEP_OVER = 3;
    exports2.STEPACT_STEP_OUT = 4;
    exports2.BRKREASON_BREAKPOINT = 1;
    exports2.BRKREASON_DEBUGGER_HALT = 3;
    exports2.BRKREASON_ERROR = 4;
    exports2.RTID_LOCAL_VAR_SCOPE = 0;
    exports2.RTID_PARCE_EXPRESSIONS = 1;
    exports2.GSTID_IDLE = 0;
    exports2.GSTID_IN_EXECUTION = 1;
    exports2.GSTID_IN_DEBUG = 2;
    exports2.GSTID_ON_BREAK = 3;
    exports2.GSTID_ERROR = 4;
    exports2.GSTID_NAMES = {
      [exports2.GSTID_IDLE]: "Idle",
      [exports2.GSTID_IN_EXECUTION]: "InExecution",
      [exports2.GSTID_IN_DEBUG]: "InDebug",
      [exports2.GSTID_ON_BREAK]: "OnBreak",
      [exports2.GSTID_ERROR]: "Error"
    };
    __exportStar(require_ui_modal(), exports2);
    __exportStar(require_preflight(), exports2);
    __exportStar(require_abi(), exports2);
  }
});

// packages/iscope-bridge-client/dist/src/abi-compat.js
var require_abi_compat = __commonJS({
  "packages/iscope-bridge-client/dist/src/abi-compat.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ProtocolVersionMismatchError = void 0;
    exports2.parseAbiVersion = parseAbiVersion;
    exports2.checkAbiCompat = checkAbiCompat;
    exports2.applyAbiPolicy = applyAbiPolicy;
    var com_protocol_types_1 = require_src();
    var ProtocolVersionMismatchError = class extends Error {
      constructor(message, clientAbi, serverAbi, kind) {
        super(message);
        this.clientAbi = clientAbi;
        this.serverAbi = serverAbi;
        this.kind = kind;
        this.name = "ProtocolVersionMismatchError";
      }
    };
    exports2.ProtocolVersionMismatchError = ProtocolVersionMismatchError;
    function parseAbiVersion(abi) {
      const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(abi.trim());
      if (!m)
        return null;
      return {
        major: Number(m[1]),
        minor: Number(m[2]),
        patch: Number(m[3])
      };
    }
    function checkAbiCompat(clientAbi, serverAbi) {
      const client = parseAbiVersion(clientAbi);
      const server = parseAbiVersion(serverAbi);
      if (!client || !server) {
        return {
          kind: "fatal",
          reason: `invalid ABI semver (client=${clientAbi}, server=${serverAbi})`
        };
      }
      if (server.major !== client.major) {
        return {
          kind: "fatal",
          reason: `ABI major mismatch (client=${clientAbi}, server=${serverAbi})`
        };
      }
      if (server.minor < client.minor) {
        return {
          kind: "warn",
          reason: `server ABI minor older than client (client=${clientAbi}, server=${serverAbi})`
        };
      }
      return { kind: "ok", reason: "" };
    }
    function applyAbiPolicy(serverAbi, policy, onWarning, clientAbi = com_protocol_types_1.ISCOPE_BRIDGE_ABI_VERSION) {
      if (policy === "ignore")
        return;
      const result = checkAbiCompat(clientAbi, serverAbi);
      if (result.kind === "ok")
        return;
      const payload = {
        clientAbi,
        serverAbi,
        reason: result.reason
      };
      if (result.kind === "warn") {
        onWarning(payload);
        return;
      }
      if (policy === "warn") {
        onWarning(payload);
        return;
      }
      throw new ProtocolVersionMismatchError(result.reason, clientAbi, serverAbi, "major");
    }
  }
});

// packages/iscope-bridge-client/dist/src/bridge.js
var require_bridge = __commonJS({
  "packages/iscope-bridge-client/dist/src/bridge.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.IScopeBridge = exports2.ErrorCodes = exports2.JsonRpcError = exports2.BridgeBindingError = exports2.ProtocolVersionMismatchError = void 0;
    var node_child_process_1 = require("node:child_process");
    var node_events_1 = require("node:events");
    var node_fs_1 = require("node:fs");
    var node_path_1 = require("node:path");
    var com_protocol_types_1 = require_src();
    var abi_compat_js_1 = require_abi_compat();
    var abi_compat_js_2 = require_abi_compat();
    Object.defineProperty(exports2, "ProtocolVersionMismatchError", { enumerable: true, get: function() {
      return abi_compat_js_2.ProtocolVersionMismatchError;
    } });
    var NEW_INSTANCE_INIT_TIMEOUT_MS = 25e3;
    var BridgeBindingError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "BridgeBindingError";
      }
    };
    exports2.BridgeBindingError = BridgeBindingError;
    var JsonRpcError = class extends Error {
      constructor(code, message) {
        super(`JSON-RPC error ${code}: ${message}`);
        this.code = code;
        this.name = "JsonRpcError";
      }
    };
    exports2.JsonRpcError = JsonRpcError;
    exports2.ErrorCodes = {
      ParseError: -32700,
      InvalidRequest: -32600,
      MethodNotFound: -32601,
      InvalidParams: -32602,
      InternalError: -32603,
      ComError: -32e3,
      NotConnected: -32001,
      FileNotFound: -32002
    };
    var IScopeBridge2 = class extends node_events_1.EventEmitter {
      constructor(opts) {
        super();
        this.opts = opts;
        this.proc = null;
        this.nextId = 1;
        this.pending = /* @__PURE__ */ new Map();
        this.exitError = null;
        this.shutdownSent = false;
        this.rxBuffer = Buffer.alloc(0);
        this.timeoutMs = opts.requestTimeoutMs ?? 1e4;
        this.abiPolicy = opts.abiPolicy ?? "strict";
      }
      enforceAbi(serverAbi) {
        if (!serverAbi)
          return;
        (0, abi_compat_js_1.applyAbiPolicy)(serverAbi, this.abiPolicy, (e) => {
          this.emit("abi-warning", e);
        });
      }
      // EventEmitter typing: re-declare on/off/emit with our event map. The
      // implementation is delegated to EventEmitter.
      on(event, listener) {
        return super.on(event, listener);
      }
      off(event, listener) {
        return super.off(event, listener);
      }
      emit(event, ...args) {
        return super.emit(event, ...args);
      }
      // ---- Lifecycle --------------------------------------------------------
      async start() {
        if (this.proc)
          throw new Error("bridge already started");
        const helperPath = (0, node_path_1.resolve)(this.opts.helperPath);
        if (!(0, node_fs_1.existsSync)(helperPath)) {
          throw new Error(`helper.exe not found: ${helperPath}`);
        }
        const serveArgs = ["serve"];
        if (this.opts.window === "hidden") {
          const desk = `iscope${process.pid}x${Date.now().toString(36)}`;
          serveArgs.push("--desktop", desk);
        }
        this.exitError = null;
        this.shutdownSent = false;
        this.proc = (0, node_child_process_1.spawn)(helperPath, serveArgs, {
          stdio: ["pipe", "pipe", "pipe"],
          windowsHide: true
        });
        this.proc.stdin.on("error", (err) => this.emit("rpc-error", err));
        this.proc.stdout.on("data", (chunk) => this.onStdout(chunk));
        this.proc.stderr.on("data", (chunk) => {
          this.opts.onStderr?.(chunk.toString("utf8"));
        });
        this.proc.on("exit", (code) => {
          this.exitError = new Error(`helper exited with code ${code}`);
          this.emit("exit", code);
          this.failAllPending(this.exitError);
        });
        this.proc.on("error", (err) => {
          this.emit("rpc-error", err);
        });
      }
      async stop() {
        if (!this.proc)
          return;
        if (this.shutdownSent) {
          await this.waitForExit(2e3);
        } else {
          try {
            await this.shutdown();
          } catch {
          }
        }
        if (this.proc && !this.proc.killed) {
          try {
            this.proc.kill();
          } catch {
          }
        }
        this.proc = null;
      }
      /**
       * Issue 4 (2026-05-13): immediate force-kill of the helper without
       * attempting the graceful `shutdown` RPC handshake.
       *
       * Use this from the adapter's teardown() path when the launch
       * failed BEFORE executeFile returned successfully. In that
       * scenario the helper's main thread is almost certainly blocked
       * in a synchronous COM Invoke against Oscilloscope (typically
       * because Oscilloscope is itself blocked on an internal modal
       * like "Please load oscillogram file..."). A graceful shutdown
       * RPC would just queue up behind the blocked Invoke and stall
       * for the full 10 s request timeout before the regular `stop()`
       * fell back to a kill anyway - 15 s of debug-session-can't-
       * close-can't-retry-F5 limbo for the user.
       *
       * Side effects on the Oscilloscope side: the COM client proxy
       * for our sink disappears mid-Invoke, so Oscilloscope's STA
       * will see RPC_E_DISCONNECTED when it next tries to call back.
       * Empirically this is benign as long as we are not the launcher;
       * for `weLaunched=true` we additionally pass `closePolicy:
       * 'never'` from the failed-launch path so Oscilloscope.exe
       * survives and the user can recover (dismiss modal, load .mwf,
       * retry F5 against the same instance).
       */
      forceStop() {
        if (!this.proc)
          return;
        if (!this.proc.killed) {
          try {
            this.proc.kill();
          } catch {
          }
        }
        this.proc = null;
      }
      // ---- Public API (matches helper.exe method inventory) ----------------
      ping(echo = {}) {
        return this.request("ping", echo);
      }
      async protocolVersion() {
        const result = await this.request(com_protocol_types_1.PROTOCOL_VERSION_METHOD, {});
        this.enforceAbi(result.abi);
        return result;
      }
      async initialize(args = {}) {
        const wantsBinding = args.targetPid !== void 0 || args.newInstance === true;
        if (args.targetPid !== void 0 && args.newInstance === true) {
          throw new BridgeBindingError("targetPid and newInstance are mutually exclusive");
        }
        if (args.targetPid !== void 0 && (!Number.isInteger(args.targetPid) || args.targetPid <= 0)) {
          throw new BridgeBindingError(`targetPid must be a positive integer, got ${args.targetPid}`);
        }
        const timeoutOverride = args.newInstance === true ? Math.max(this.timeoutMs, NEW_INSTANCE_INIT_TIMEOUT_MS) : void 0;
        const result = await this.request("initialize", args, timeoutOverride);
        this.enforceAbi(result.abi);
        if (wantsBinding && result.pinned !== true) {
          throw new BridgeBindingError(`helper (abi ${result.abi}) did not bind to the requested Oscilloscope process; targetPid / newInstance need @i-scope/iscope-bridge with wire ABI 1.1.0 or newer`);
        }
        if (args.targetPid !== void 0 && result.pid !== args.targetPid) {
          throw new BridgeBindingError(`helper bound to pid ${result.pid} instead of requested pid ${args.targetPid}`);
        }
        return result;
      }
      shutdown(args = {}) {
        this.shutdownSent = true;
        return this.request("shutdown", args);
      }
      getStatus() {
        return this.request("getStatus", {});
      }
      /** Turn Host tracing on or off in the connected process. */
      setHostTrace(enabled) {
        return this.request("hostTrace", { enabled });
      }
      /** Write the waveform selection in seconds from the start of the recording. */
      setSelection(beginSec, endSec) {
        return this.request("setSelection", { beginSec, endSec });
      }
      /** Read that selection. Seconds match setSelection. Does not run a script. */
      getSelection() {
        return this.request("getSelection", {});
      }
      /** Live bookmarks on the open document. Does not read the .mwf and does not run a script. */
      getBookmarks() {
        return this.request("getBookmarks", {});
      }
      /** Remove one live bookmark. sec is seconds from the start of the recording. */
      deleteBookmark(sec) {
        return this.request("deleteBookmark", { sec });
      }
      /** Remove every live bookmark on the open document. */
      clearBookmarks() {
        return this.request("clearBookmarks", {});
      }
      openFile(args) {
        return this.request("openFile", args);
      }
      executeFile(args) {
        const hiddenBudget = this.opts.window === "hidden" ? Math.max(2e4, (this.opts.blockedDialogTimeoutMs ?? 15e3) + 8e3) : 15e3;
        return this.request("executeFile", { breakpoints: "", ...args }, hiddenBudget);
      }
      setBreakpoint(args) {
        return this.request("setBreakpoint", args);
      }
      resumeExec(args) {
        return this.request("resumeExec", args);
      }
      getStackContent(args) {
        return this.request("getStackContent", args);
      }
      // ---- UI modal control (MCP UI plan, 2026-05-19) ----------------------
      // Surface Oscilloscope's child dialogs (Configure() forms, Win32
      // MessageBoxes, "Save changes?" prompts) as a programmatically driveable
      // tree. The C++ side enforces every safety check (oscPid match, main-
      // HWND reject, SendMessageTimeout); these wrappers are just typed
      // request-forwarders. See `packages/iscope-bridge/src/Server.cpp`
      // `handleUIModal*` for the wire contract and
      // `@i-scope/com-protocol-types` for the payload type definitions.
      uiModalList(args = {}) {
        return this.request(com_protocol_types_1.UI_MODAL_LIST, args);
      }
      uiModalClick(args) {
        return this.request(com_protocol_types_1.UI_MODAL_CLICK, args);
      }
      uiModalFill(args) {
        return this.request(com_protocol_types_1.UI_MODAL_FILL, args);
      }
      screenshot(args = {}) {
        return this.request(com_protocol_types_1.UI_SCREENSHOT, args);
      }
      uiModalDismiss(args) {
        return this.request(com_protocol_types_1.UI_MODAL_DISMISS, args);
      }
      /**
       * Analysis → Abort script (command 32830) on the main window of `pid`.
       * Does not use `ui/modalClick` (that call refuses the main window).
       */
      uiScriptStop(args) {
        return this.request(com_protocol_types_1.UI_SCRIPT_STOP, args);
      }
      /**
       * Analysis → Load analyzer panel (command 32925) on `pid`, then
       * confirm the file dialog with `file`. The call waits for that
       * dialog, so the timeout is longer than a single click.
       */
      uiPanelOpen(args) {
        return this.request(com_protocol_types_1.UI_PANEL_OPEN, args, 2e4);
      }
      /**
       * Show the Report page on `pid`. Sends Shift+F6 (57681) then F6
       * (57680). Does not run a script.
       */
      uiReportShow(args) {
        return this.request(com_protocol_types_1.UI_REPORT_SHOW, args);
      }
      /** Home, End, Page Up, or Page Down on the waveform frame. */
      uiViewScroll(args) {
        return this.request(com_protocol_types_1.UI_VIEW_SCROLL, args);
      }
      /** Select one inner report tab, or list them. Ctrl+Tab is not a menu command. */
      uiReportTab(args) {
        return this.request(com_protocol_types_1.UI_REPORT_TAB, args);
      }
      /**
       * File, Save on the graphic report page that is on screen. Writes a
       * temporary `.gdf` and returns its path. The call waits for the
       * file, so the timeout covers a long graph.
       */
      uiGraphData(args) {
        return this.request(com_protocol_types_1.UI_GRAPH_DATA, args, 7e4);
      }
      // Plugin host. No initialize and no COM. Each call belongs to the
      // process host/open created on this helper.
      hostOpen(args) {
        return this.request("host/open", args, 2e4);
      }
      /**
       * A recording that is in no file keeps the window open: `closed` is
       * false and `unsaved` has the program's question. `discard` closes it.
       */
      hostClose(args = {}) {
        return this.request("host/close", args, 15e3);
      }
      hostCommand(args) {
        return this.request("host/command", args, 2e4);
      }
      /** The helper presses a key at most 40 times in one call, so a longer run goes in parts. */
      async hostKey(args) {
        const wanted = args.times ?? 1;
        let sent = 0;
        for (; ; ) {
          const times = Math.min(wanted - sent, 40);
          const reply = await this.request("host/key", { ...args, times }, 15e3);
          sent += times;
          if (sent >= wanted || reply["posted"] !== true)
            return { ...reply, times: sent };
        }
      }
      hostWindows() {
        return this.request("host/windows", {});
      }
      /** Dialog ids on the visible plugin panels. Combo items included. */
      hostPanelControls(args = {}) {
        return this.request("host/panelControls", args);
      }
      /** BN_CLICKED for a push button. A check uses BM_CLICK, or BM_SETCHECK when mode is set. */
      hostPanelClick(args) {
        return this.request("host/panelClick", args);
      }
      /** CB_SETCURSEL or LB_SETCURSEL, then the requested notify. Pass index or text, not both. */
      hostPanelSelect(args) {
        return this.request("host/panelSelect", args);
      }
      /** WM_SETTEXT, then EN_CHANGE. notify killfocus or both also sends EN_KILLFOCUS. */
      hostPanelSetText(args) {
        return this.request("host/panelSetText", args);
      }
      /** Read one control, or every id in ids. Does not change the control. */
      hostPanelGet(args) {
        return this.request("host/panelGet", args);
      }
      /** Up-down, trackbar, tab, or a check set to value. Other classes return not supported. */
      hostPanelSet(args) {
        return this.request("host/panelSet", args);
      }
      hostModules() {
        return this.request("host/modules", {});
      }
      hostPlugins() {
        return this.request("host/plugins", {});
      }
      hostOpenFile(args) {
        return this.request("host/openFile", args, 7e4);
      }
      /** Apply device settings when requested, then send the start command to the host window. */
      hostDeviceCommand(args) {
        return this.request("host/deviceCommand", args, 2e4);
      }
      /** Status bar, page title, dialogs, and a crash record when the process has exited. No screenshot. */
      hostStatus() {
        return this.request("host/status", {});
      }
      /** Arm WER LocalDumps for the next crash of Oscilloscope.exe. Does nothing to a crash that already happened. */
      hostArmDump() {
        return this.request("host/armDump", {});
      }
      hostTrace(args = {}) {
        return this.request("host/trace", args);
      }
      // ---- Pre-flight check (Phase 1, MDM detection) -----------------------
      // Registry-only probe for the Windows Script Debugger (Machine Debug
      // Manager) and the Oscilloscope ScopeAppDbgCtrl CLSID. Safe to call
      // BEFORE `initialize()` — the helper handler does not depend on a live
      // COM connection and does not require Oscilloscope.exe to be running.
      // Use this from a pre-launch hook to surface a clear diagnostic before
      // the user (or AI) sees Oscilloscope's "Unable to create debuger
      // object!" modal. See `packages/iscope-bridge/src/PdmProbe.{h,cpp}`
      // for the C++ implementation.
      preflightCheck() {
        return this.request(com_protocol_types_1.PREFLIGHT_CHECK, {});
      }
      // ---- Internals --------------------------------------------------------
      request(method, params, timeoutMsOverride) {
        if (!this.proc || this.proc.killed) {
          return Promise.reject(new Error("bridge not started"));
        }
        if (this.exitError)
          return Promise.reject(this.exitError);
        const id = this.nextId++;
        const msg = { jsonrpc: "2.0", id, method, params };
        const body = Buffer.from(JSON.stringify(msg), "utf8");
        const header = Buffer.from(`Content-Length: ${body.length}\r
\r
`, "ascii");
        this.proc.stdin.write(header);
        this.proc.stdin.write(body);
        const effectiveTimeoutMs = timeoutMsOverride ?? this.timeoutMs;
        return new Promise((resolve4, reject) => {
          const timer = setTimeout(() => {
            this.pending.delete(id);
            reject(new Error(`timeout for request '${method}' (id=${id}, after ${effectiveTimeoutMs}ms)`));
          }, effectiveTimeoutMs);
          this.pending.set(id, { resolve: resolve4, reject, timer, method });
        });
      }
      waitForExit(ms) {
        const proc = this.proc;
        if (!proc || this.exitError)
          return Promise.resolve();
        return new Promise((done) => {
          const finish = () => {
            clearTimeout(timer);
            proc.off("exit", finish);
            done();
          };
          const timer = setTimeout(finish, ms);
          proc.on("exit", finish);
        });
      }
      failAllPending(err) {
        for (const [, p] of this.pending) {
          clearTimeout(p.timer);
          p.reject(err);
        }
        this.pending.clear();
      }
      onStdout(chunk) {
        this.rxBuffer = this.rxBuffer.length === 0 ? chunk : Buffer.concat([this.rxBuffer, chunk]);
        while (true) {
          const headerEnd = this.rxBuffer.indexOf("\r\n\r\n");
          if (headerEnd < 0)
            return;
          const header = this.rxBuffer.subarray(0, headerEnd).toString("ascii");
          const m = header.match(/Content-Length:\s*(\d+)/);
          if (!m) {
            this.emit("rpc-error", new Error(`bad header: ${header}`));
            this.rxBuffer = this.rxBuffer.subarray(headerEnd + 4);
            continue;
          }
          const bodyLen = parseInt(m[1], 10);
          const frameEnd = headerEnd + 4 + bodyLen;
          if (this.rxBuffer.length < frameEnd)
            return;
          const bodyBuf = this.rxBuffer.subarray(headerEnd + 4, frameEnd);
          this.rxBuffer = this.rxBuffer.subarray(frameEnd);
          try {
            const msg = JSON.parse(bodyBuf.toString("utf8"));
            this.dispatchMessage(msg);
          } catch (err) {
            this.emit("rpc-error", err instanceof Error ? err : new Error(String(err)));
          }
        }
      }
      dispatchMessage(msg) {
        if ("id" in msg) {
          const pending = this.pending.get(msg.id);
          if (!pending) {
            this.emit("rpc-error", new Error(`response for unknown id=${msg.id}`));
            return;
          }
          clearTimeout(pending.timer);
          this.pending.delete(msg.id);
          if (msg.error) {
            pending.reject(new JsonRpcError(msg.error.code, msg.error.message));
          } else {
            pending.resolve(msg.result);
          }
          return;
        }
        switch (msg.method) {
          case "dbg/trace":
            this.emit("trace", msg.params);
            break;
          case "dbg/stop":
            this.emit("stop");
            break;
          case "dbg/breakHit":
            this.emit("breakHit", msg.params);
            break;
          case "dbg/error":
            this.emit("error", msg.params);
            break;
          case "dbg/breakpointErrors":
            this.emit("breakpointErrors", msg.params);
            break;
          case "dbg/attention":
            this.emit("attention", msg.params);
            break;
          default:
            this.emit("rpc-error", new Error(`unknown notification: ${msg.method}`));
        }
      }
    };
    exports2.IScopeBridge = IScopeBridge2;
  }
});

// packages/iscope-bridge-client/dist/src/helper-path.js
var require_helper_path = __commonJS({
  "packages/iscope-bridge-client/dist/src/helper-path.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    } : function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    });
    var __setModuleDefault = exports2 && exports2.__setModuleDefault || (Object.create ? function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    } : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports2 && exports2.__importStar || /* @__PURE__ */ function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    }();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.resolveHelperPath = resolveHelperPath2;
    var node_fs_1 = require("node:fs");
    var path5 = __importStar(require("node:path"));
    var node_module_1 = require("node:module");
    function resolveHelperPath2(a, b) {
      const opts = typeof a === "object" && a !== null ? a : { bundledRoot: a, userOverride: b };
      const trimmed = (opts.userOverride ?? "").trim();
      if (trimmed)
        return trimmed;
      if (opts.bundledRoot && opts.bundledRoot.length > 0) {
        const bundled = path5.join(opts.bundledRoot, "bin", "iScopeBridge.exe");
        if ((0, node_fs_1.existsSync)(bundled))
          return bundled;
      }
      return resolveFromIscopeBridgePackage();
    }
    function resolveFromIscopeBridgePackage() {
      const req = (0, node_module_1.createRequire)(__filename);
      try {
        const pkgJson = req.resolve("@i-scope/iscope-bridge/package.json");
        const pkgDir = path5.dirname(pkgJson);
        return path5.join(pkgDir, "bin", "Win32", "Release", "iScopeBridge.exe");
      } catch {
        return path5.resolve(__dirname, "..", "..", "..", "iscope-bridge", "bin", "Win32", "Release", "iScopeBridge.exe");
      }
    }
  }
});

// packages/iscope-bridge-client/dist/src/osc-detect.js
var require_osc_detect = __commonJS({
  "packages/iscope-bridge-client/dist/src/osc-detect.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.OSC_UPDATE_REQUIRED_MARKER = exports2.OSC_NOT_FOUND_MARKER = void 0;
    exports2.launchMsgNeedsOscPrompt = launchMsgNeedsOscPrompt2;
    exports2.oscUpdateNotice = oscUpdateNotice2;
    exports2.oscUpdateButton = oscUpdateButton2;
    exports2.OSC_NOT_FOUND_MARKER = "OSC_NOT_FOUND";
    function launchMsgNeedsOscPrompt2(message) {
      return message.includes(exports2.OSC_NOT_FOUND_MARKER);
    }
    exports2.OSC_UPDATE_REQUIRED_MARKER = "OSC_UPDATE_REQUIRED";
    var OSC_UPDATE_URLS = [
      "https://injectorservice.com.ua/",
      "https://usbautoscope.eu/"
    ];
    function oscUpdateNotice2(message) {
      const at = message.indexOf(exports2.OSC_UPDATE_REQUIRED_MARKER);
      if (at < 0)
        return null;
      const rest = message.slice(at + exports2.OSC_UPDATE_REQUIRED_MARKER.length).replace(/^:\s*/, "");
      const url = OSC_UPDATE_URLS.find((u) => rest.includes(u));
      if (!url)
        return null;
      const end = rest.indexOf(url) + url.length;
      return { text: rest.slice(0, end).trim(), url };
    }
    function oscUpdateButton2(notice) {
      const text = notice.text;
      if (text.includes("\u0412\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430"))
        return "\u0421\u0430\u0439\u0442";
      if (text.includes("\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u0430\u044F"))
        return "\u0421\u0430\u0439\u0442";
      if (text.includes("Actualice"))
        return "Sitio";
      if (text.includes("Actualize"))
        return "S\xEDtio";
      if (text.includes("Atualize"))
        return "Site";
      if (text.includes("veraltet"))
        return "Webseite";
      if (text.includes("obsol\xE8te"))
        return "Site";
      if (text.includes("nieaktualna"))
        return "Strona";
      if (text.includes("zastaral\xE1"))
        return "Web";
      if (text.includes("zastaran\xE1"))
        return "Web";
      return "Website";
    }
  }
});

// packages/vlst-parser/dist/src/index.js
var require_src2 = __commonJS({
  "packages/vlst-parser/dist/src/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.decodeVlstBase64 = decodeVlstBase642;
    exports2.parseVlst = parseVlst2;
    exports2.packEvalReqData = packEvalReqData2;
    exports2.dumpVlst = dumpVlst;
    var FLG_ITM = 32768;
    var FLG_SLEV = 16384;
    var FLG_ULEV = 8192;
    var SIZE_MASK = 8191;
    function decodeVlstBase642(b64) {
      const bytes = Buffer.from(b64, "base64");
      if ((bytes.length & 1) !== 0) {
        throw new Error(`VLST: odd byte length ${bytes.length}, expected even (UTF-16-LE)`);
      }
      const out = new Uint16Array(bytes.length / 2);
      for (let i = 0, j = 0; j < out.length; i += 2, j++) {
        out[j] = bytes[i] | bytes[i + 1] << 8;
      }
      return out;
    }
    function parseVlst2(words) {
      const limit = words.length > 0 && words[words.length - 1] === 0 ? words.length - 1 : words.length;
      const ctx = { words, pos: 0, limit };
      const roots = parseLevel(ctx);
      return { roots, consumed: ctx.pos };
    }
    function parseLevel(ctx) {
      const items = [];
      while (ctx.pos < ctx.limit) {
        const nameHdr = ctx.words[ctx.pos];
        if (!(nameHdr & FLG_ITM)) {
          throw vlstErr(ctx, `expected ITM header at start of item, got 0x${nameHdr.toString(16).padStart(4, "0")}`);
        }
        const moveUp = (nameHdr & FLG_ULEV) !== 0;
        const name = readChunk(ctx);
        const type = ctx.pos < ctx.limit ? readChunk(ctx) : "";
        let item;
        if (ctx.pos >= ctx.limit) {
          item = { name, type, value: "" };
        } else {
          const valHdr = ctx.words[ctx.pos];
          if (valHdr & FLG_ITM) {
            if (!(valHdr & FLG_SLEV)) {
              throw vlstErr(ctx, `value slot for "${name}": got ITM without SLEV (0x${valHdr.toString(16).padStart(4, "0")}); engine bug or stale state`);
            }
            const children = parseLevel(ctx);
            item = { name, type, children };
          } else {
            const value = readChunk(ctx);
            item = { name, type, value };
          }
        }
        items.push(item);
        if (moveUp)
          return items;
      }
      return items;
    }
    function readChunk(ctx) {
      const header = ctx.words[ctx.pos];
      const len = header & SIZE_MASK;
      const start = ctx.pos + 1;
      const end = start + len;
      if (end > ctx.limit) {
        throw vlstErr(ctx, `payload of ${len} WCHARs at header WORD ${ctx.pos} overruns blob (would end at ${end}, limit=${ctx.limit})`);
      }
      ctx.pos = end;
      return utf16leSliceToString(ctx.words, start, end);
    }
    function utf16leSliceToString(words, start, end) {
      if (end - start <= 8192) {
        return String.fromCharCode(...words.subarray(start, end));
      }
      let out = "";
      for (let i = start; i < end; i += 8192) {
        out += String.fromCharCode(...words.subarray(i, Math.min(end, i + 8192)));
      }
      return out;
    }
    function vlstErr(ctx, msg) {
      const around = [];
      const lo = Math.max(0, ctx.pos - 3);
      const hi = Math.min(ctx.words.length, ctx.pos + 4);
      for (let i = lo; i < hi; i++) {
        const w = ctx.words[i];
        around.push(`${i === ctx.pos ? ">" : " "}[${i}]=0x${w.toString(16).padStart(4, "0")}`);
      }
      return Object.assign(new Error(`VLST parse error at WORD ${ctx.pos}/${ctx.words.length}: ${msg}
  context: ${around.join(" ")}`), { vlstPos: ctx.pos });
    }
    function packEvalReqData2(args = {}) {
      const ctx = (args.contextId ?? 0) & 255;
      const ty = (args.typeId ?? 0) & 255;
      const rx = (args.radix ?? 0) & 3;
      return ctx | ty << 8 | rx << 16;
    }
    function dumpVlst(nodes, indent = "") {
      const lines = [];
      for (const n of nodes) {
        const head = `${indent}- name="${n.name}" type="${n.type}"`;
        if (n.children !== void 0) {
          lines.push(`${head} (${n.children.length} children)`);
          lines.push(dumpVlst(n.children, indent + "  "));
        } else {
          lines.push(`${head} value="${n.value ?? ""}"`);
        }
      }
      return lines.join("\n");
    }
  }
});

// packages/iscope-bridge-client/dist/src/index.js
var require_src3 = __commonJS({
  "packages/iscope-bridge-client/dist/src/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.parseAbiVersion = exports2.applyAbiPolicy = exports2.checkAbiCompat = exports2.ProtocolVersionMismatchError = exports2.SCOPE_APP_DBG_CTRL_CLSID = exports2.MDM_CLSID = exports2.PREFLIGHT_CHECK = exports2.PROTOCOL_VERSION_METHOD = exports2.ISCOPE_BRIDGE_ABI_VERSION = exports2.OSC_PATCH_PRESET_PATH = exports2.UI_GRAPH_DATA = exports2.UI_VIEW_SCROLL = exports2.UI_REPORT_TAB = exports2.UI_REPORT_SHOW = exports2.UI_PANEL_OPEN = exports2.UI_SCRIPT_STOP = exports2.UI_MODAL_DISMISS = exports2.UI_MODAL_FILL = exports2.UI_MODAL_CLICK = exports2.UI_MODAL_LIST = exports2.dumpVlst = exports2.parseVlst = exports2.packEvalReqData = exports2.decodeVlstBase64 = exports2.OSC_UPDATE_REQUIRED_MARKER = exports2.oscUpdateButton = exports2.oscUpdateNotice = exports2.OSC_NOT_FOUND_MARKER = exports2.launchMsgNeedsOscPrompt = exports2.resolveHelperPath = exports2.ErrorCodes = exports2.BridgeBindingError = exports2.JsonRpcError = exports2.IScopeBridge = void 0;
    var bridge_js_1 = require_bridge();
    Object.defineProperty(exports2, "IScopeBridge", { enumerable: true, get: function() {
      return bridge_js_1.IScopeBridge;
    } });
    Object.defineProperty(exports2, "JsonRpcError", { enumerable: true, get: function() {
      return bridge_js_1.JsonRpcError;
    } });
    Object.defineProperty(exports2, "BridgeBindingError", { enumerable: true, get: function() {
      return bridge_js_1.BridgeBindingError;
    } });
    Object.defineProperty(exports2, "ErrorCodes", { enumerable: true, get: function() {
      return bridge_js_1.ErrorCodes;
    } });
    var helper_path_js_1 = require_helper_path();
    Object.defineProperty(exports2, "resolveHelperPath", { enumerable: true, get: function() {
      return helper_path_js_1.resolveHelperPath;
    } });
    var osc_detect_js_1 = require_osc_detect();
    Object.defineProperty(exports2, "launchMsgNeedsOscPrompt", { enumerable: true, get: function() {
      return osc_detect_js_1.launchMsgNeedsOscPrompt;
    } });
    Object.defineProperty(exports2, "OSC_NOT_FOUND_MARKER", { enumerable: true, get: function() {
      return osc_detect_js_1.OSC_NOT_FOUND_MARKER;
    } });
    Object.defineProperty(exports2, "oscUpdateNotice", { enumerable: true, get: function() {
      return osc_detect_js_1.oscUpdateNotice;
    } });
    Object.defineProperty(exports2, "oscUpdateButton", { enumerable: true, get: function() {
      return osc_detect_js_1.oscUpdateButton;
    } });
    Object.defineProperty(exports2, "OSC_UPDATE_REQUIRED_MARKER", { enumerable: true, get: function() {
      return osc_detect_js_1.OSC_UPDATE_REQUIRED_MARKER;
    } });
    var vlst_parser_1 = require_src2();
    Object.defineProperty(exports2, "decodeVlstBase64", { enumerable: true, get: function() {
      return vlst_parser_1.decodeVlstBase64;
    } });
    Object.defineProperty(exports2, "packEvalReqData", { enumerable: true, get: function() {
      return vlst_parser_1.packEvalReqData;
    } });
    Object.defineProperty(exports2, "parseVlst", { enumerable: true, get: function() {
      return vlst_parser_1.parseVlst;
    } });
    Object.defineProperty(exports2, "dumpVlst", { enumerable: true, get: function() {
      return vlst_parser_1.dumpVlst;
    } });
    var com_protocol_types_1 = require_src();
    Object.defineProperty(exports2, "UI_MODAL_LIST", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_MODAL_LIST;
    } });
    Object.defineProperty(exports2, "UI_MODAL_CLICK", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_MODAL_CLICK;
    } });
    Object.defineProperty(exports2, "UI_MODAL_FILL", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_MODAL_FILL;
    } });
    Object.defineProperty(exports2, "UI_MODAL_DISMISS", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_MODAL_DISMISS;
    } });
    Object.defineProperty(exports2, "UI_SCRIPT_STOP", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_SCRIPT_STOP;
    } });
    Object.defineProperty(exports2, "UI_PANEL_OPEN", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_PANEL_OPEN;
    } });
    Object.defineProperty(exports2, "UI_REPORT_SHOW", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_REPORT_SHOW;
    } });
    Object.defineProperty(exports2, "UI_REPORT_TAB", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_REPORT_TAB;
    } });
    Object.defineProperty(exports2, "UI_VIEW_SCROLL", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_VIEW_SCROLL;
    } });
    Object.defineProperty(exports2, "UI_GRAPH_DATA", { enumerable: true, get: function() {
      return com_protocol_types_1.UI_GRAPH_DATA;
    } });
    var com_protocol_types_2 = require_src();
    Object.defineProperty(exports2, "OSC_PATCH_PRESET_PATH", { enumerable: true, get: function() {
      return com_protocol_types_2.OSC_PATCH_PRESET_PATH;
    } });
    Object.defineProperty(exports2, "ISCOPE_BRIDGE_ABI_VERSION", { enumerable: true, get: function() {
      return com_protocol_types_2.ISCOPE_BRIDGE_ABI_VERSION;
    } });
    Object.defineProperty(exports2, "PROTOCOL_VERSION_METHOD", { enumerable: true, get: function() {
      return com_protocol_types_2.PROTOCOL_VERSION_METHOD;
    } });
    Object.defineProperty(exports2, "PREFLIGHT_CHECK", { enumerable: true, get: function() {
      return com_protocol_types_2.PREFLIGHT_CHECK;
    } });
    Object.defineProperty(exports2, "MDM_CLSID", { enumerable: true, get: function() {
      return com_protocol_types_2.MDM_CLSID;
    } });
    Object.defineProperty(exports2, "SCOPE_APP_DBG_CTRL_CLSID", { enumerable: true, get: function() {
      return com_protocol_types_2.SCOPE_APP_DBG_CTRL_CLSID;
    } });
    var abi_compat_js_1 = require_abi_compat();
    Object.defineProperty(exports2, "ProtocolVersionMismatchError", { enumerable: true, get: function() {
      return abi_compat_js_1.ProtocolVersionMismatchError;
    } });
    Object.defineProperty(exports2, "checkAbiCompat", { enumerable: true, get: function() {
      return abi_compat_js_1.checkAbiCompat;
    } });
    Object.defineProperty(exports2, "applyAbiPolicy", { enumerable: true, get: function() {
      return abi_compat_js_1.applyAbiPolicy;
    } });
    Object.defineProperty(exports2, "parseAbiVersion", { enumerable: true, get: function() {
      return abi_compat_js_1.parseAbiVersion;
    } });
  }
});

// node_modules/@vscode/debugadapter/lib/messages.js
var require_messages = __commonJS({
  "node_modules/@vscode/debugadapter/lib/messages.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Event = exports2.Response = exports2.Message = void 0;
    var Message = class {
      constructor(type) {
        this.seq = 0;
        this.type = type;
      }
    };
    exports2.Message = Message;
    var Response = class extends Message {
      constructor(request, message) {
        super("response");
        this.request_seq = request.seq;
        this.command = request.command;
        if (message) {
          this.success = false;
          this.message = message;
        } else {
          this.success = true;
        }
      }
    };
    exports2.Response = Response;
    var Event2 = class extends Message {
      constructor(event, body) {
        super("event");
        this.event = event;
        if (body) {
          this.body = body;
        }
      }
    };
    exports2.Event = Event2;
  }
});

// node_modules/@vscode/debugadapter/lib/protocol.js
var require_protocol = __commonJS({
  "node_modules/@vscode/debugadapter/lib/protocol.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ProtocolServer = void 0;
    var ee = require("events");
    var messages_1 = require_messages();
    var Emitter = class {
      get event() {
        if (!this._event) {
          this._event = (listener, thisArg) => {
            this._listener = listener;
            this._this = thisArg;
            let result;
            result = {
              dispose: () => {
                this._listener = void 0;
                this._this = void 0;
              }
            };
            return result;
          };
        }
        return this._event;
      }
      fire(event) {
        if (this._listener) {
          try {
            this._listener.call(this._this, event);
          } catch (e) {
          }
        }
      }
      hasListener() {
        return !!this._listener;
      }
      dispose() {
        this._listener = void 0;
        this._this = void 0;
      }
    };
    var ProtocolServer = class _ProtocolServer extends ee.EventEmitter {
      constructor() {
        super();
        this._sendMessage = new Emitter();
        this._sequence = 1;
        this._pendingRequests = /* @__PURE__ */ new Map();
        this.onDidSendMessage = this._sendMessage.event;
      }
      // ---- implements vscode.Debugadapter interface ---------------------------
      dispose() {
      }
      handleMessage(msg) {
        if (msg.type === "request") {
          this.dispatchRequest(msg);
        } else if (msg.type === "response") {
          const response = msg;
          const clb = this._pendingRequests.get(response.request_seq);
          if (clb) {
            this._pendingRequests.delete(response.request_seq);
            clb(response);
          }
        }
      }
      _isRunningInline() {
        return this._sendMessage && this._sendMessage.hasListener();
      }
      //--------------------------------------------------------------------------
      start(inStream, outStream) {
        this._writableStream = outStream;
        this._rawData = Buffer.alloc(0);
        inStream.on("data", (data) => this._handleData(data));
        inStream.on("close", () => {
          this._emitEvent(new messages_1.Event("close"));
        });
        inStream.on("error", (error) => {
          this._emitEvent(new messages_1.Event("error", "inStream error: " + (error && error.message)));
        });
        outStream.on("error", (error) => {
          this._emitEvent(new messages_1.Event("error", "outStream error: " + (error && error.message)));
        });
        inStream.resume();
      }
      stop() {
        if (this._writableStream) {
          this._writableStream.end();
        }
      }
      sendEvent(event) {
        this._send("event", event);
      }
      sendResponse(response) {
        if (response.seq > 0) {
          console.error(`attempt to send more than one response for command ${response.command}`);
        } else {
          this._send("response", response);
        }
      }
      sendRequest(command, args, timeout, cb) {
        const request = {
          command
        };
        if (args && Object.keys(args).length > 0) {
          request.arguments = args;
        }
        this._send("request", request);
        if (cb) {
          this._pendingRequests.set(request.seq, cb);
          const timer = setTimeout(() => {
            clearTimeout(timer);
            const clb = this._pendingRequests.get(request.seq);
            if (clb) {
              this._pendingRequests.delete(request.seq);
              clb(new messages_1.Response(request, "timeout"));
            }
          }, timeout);
        }
      }
      // ---- protected ----------------------------------------------------------
      dispatchRequest(request) {
      }
      // ---- private ------------------------------------------------------------
      _emitEvent(event) {
        this.emit(event.event, event);
      }
      _send(typ, message) {
        message.type = typ;
        message.seq = this._sequence++;
        if (this._writableStream) {
          const json = JSON.stringify(message);
          this._writableStream.write(`Content-Length: ${Buffer.byteLength(json, "utf8")}\r
\r
${json}`, "utf8");
        }
        this._sendMessage.fire(message);
      }
      _handleData(data) {
        this._rawData = Buffer.concat([this._rawData, data]);
        while (true) {
          if (this._contentLength >= 0) {
            if (this._rawData.length >= this._contentLength) {
              const message = this._rawData.toString("utf8", 0, this._contentLength);
              this._rawData = this._rawData.slice(this._contentLength);
              this._contentLength = -1;
              if (message.length > 0) {
                try {
                  let msg = JSON.parse(message);
                  this.handleMessage(msg);
                } catch (e) {
                  this._emitEvent(new messages_1.Event("error", "Error handling data: " + (e && e.message)));
                }
              }
              continue;
            }
          } else {
            const idx = this._rawData.indexOf(_ProtocolServer.TWO_CRLF);
            if (idx !== -1) {
              const header = this._rawData.toString("utf8", 0, idx);
              const lines = header.split("\r\n");
              for (let i = 0; i < lines.length; i++) {
                const pair = lines[i].split(/: +/);
                if (pair[0] == "Content-Length") {
                  this._contentLength = +pair[1];
                }
              }
              this._rawData = this._rawData.slice(idx + _ProtocolServer.TWO_CRLF.length);
              continue;
            }
          }
          break;
        }
      }
    };
    exports2.ProtocolServer = ProtocolServer;
    ProtocolServer.TWO_CRLF = "\r\n\r\n";
  }
});

// node_modules/@vscode/debugadapter/lib/runDebugAdapter.js
var require_runDebugAdapter = __commonJS({
  "node_modules/@vscode/debugadapter/lib/runDebugAdapter.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.runDebugAdapter = void 0;
    var Net = require("net");
    function runDebugAdapter(debugSession) {
      let port = 0;
      const args = process.argv.slice(2);
      args.forEach(function(val, index, array) {
        const portMatch = /^--server=(\d{4,5})$/.exec(val);
        if (portMatch) {
          port = parseInt(portMatch[1], 10);
        }
      });
      if (port > 0) {
        console.error(`waiting for debug protocol on port ${port}`);
        Net.createServer((socket) => {
          console.error(">> accepted connection from client");
          socket.on("end", () => {
            console.error(">> client connection closed\n");
          });
          const session2 = new debugSession(false, true);
          session2.setRunAsServer(true);
          session2.start(socket, socket);
        }).listen(port);
      } else {
        const session2 = new debugSession(false);
        process.on("SIGTERM", () => {
          session2.shutdown();
        });
        session2.start(process.stdin, process.stdout);
      }
    }
    exports2.runDebugAdapter = runDebugAdapter;
  }
});

// node_modules/@vscode/debugadapter/lib/debugSession.js
var require_debugSession = __commonJS({
  "node_modules/@vscode/debugadapter/lib/debugSession.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DebugSession = exports2.ErrorDestination = exports2.MemoryEvent = exports2.InvalidatedEvent = exports2.ProgressEndEvent = exports2.ProgressUpdateEvent = exports2.ProgressStartEvent = exports2.CapabilitiesEvent = exports2.LoadedSourceEvent = exports2.ModuleEvent = exports2.BreakpointEvent = exports2.ThreadEvent = exports2.OutputEvent = exports2.ExitedEvent = exports2.TerminatedEvent = exports2.InitializedEvent = exports2.ContinuedEvent = exports2.StoppedEvent = exports2.CompletionItem = exports2.Module = exports2.Breakpoint = exports2.Variable = exports2.Thread = exports2.StackFrame = exports2.Scope = exports2.Source = void 0;
    var protocol_1 = require_protocol();
    var messages_1 = require_messages();
    var runDebugAdapter_1 = require_runDebugAdapter();
    var url_1 = require("url");
    var Source2 = class {
      constructor(name, path5, id = 0, origin, data) {
        this.name = name;
        this.path = path5;
        this.sourceReference = id;
        if (origin) {
          this.origin = origin;
        }
        if (data) {
          this.adapterData = data;
        }
      }
    };
    exports2.Source = Source2;
    var Scope = class {
      constructor(name, reference, expensive = false) {
        this.name = name;
        this.variablesReference = reference;
        this.expensive = expensive;
      }
    };
    exports2.Scope = Scope;
    var StackFrame = class {
      constructor(i, nm, src, ln = 0, col = 0) {
        this.id = i;
        this.source = src;
        this.line = ln;
        this.column = col;
        this.name = nm;
      }
    };
    exports2.StackFrame = StackFrame;
    var Thread2 = class {
      constructor(id, name) {
        this.id = id;
        if (name) {
          this.name = name;
        } else {
          this.name = "Thread #" + id;
        }
      }
    };
    exports2.Thread = Thread2;
    var Variable = class {
      constructor(name, value, ref = 0, indexedVariables, namedVariables) {
        this.name = name;
        this.value = value;
        this.variablesReference = ref;
        if (typeof namedVariables === "number") {
          this.namedVariables = namedVariables;
        }
        if (typeof indexedVariables === "number") {
          this.indexedVariables = indexedVariables;
        }
      }
    };
    exports2.Variable = Variable;
    var Breakpoint = class {
      constructor(verified, line, column, source) {
        this.verified = verified;
        const e = this;
        if (typeof line === "number") {
          e.line = line;
        }
        if (typeof column === "number") {
          e.column = column;
        }
        if (source) {
          e.source = source;
        }
      }
      setId(id) {
        this.id = id;
      }
    };
    exports2.Breakpoint = Breakpoint;
    var Module = class {
      constructor(id, name) {
        this.id = id;
        this.name = name;
      }
    };
    exports2.Module = Module;
    var CompletionItem = class {
      constructor(label, start, length = 0) {
        this.label = label;
        this.start = start;
        this.length = length;
      }
    };
    exports2.CompletionItem = CompletionItem;
    var StoppedEvent2 = class extends messages_1.Event {
      constructor(reason, threadId, exceptionText) {
        super("stopped");
        this.body = {
          reason
        };
        if (typeof threadId === "number") {
          this.body.threadId = threadId;
        }
        if (typeof exceptionText === "string") {
          this.body.text = exceptionText;
        }
      }
    };
    exports2.StoppedEvent = StoppedEvent2;
    var ContinuedEvent2 = class extends messages_1.Event {
      constructor(threadId, allThreadsContinued) {
        super("continued");
        this.body = {
          threadId
        };
        if (typeof allThreadsContinued === "boolean") {
          this.body.allThreadsContinued = allThreadsContinued;
        }
      }
    };
    exports2.ContinuedEvent = ContinuedEvent2;
    var InitializedEvent2 = class extends messages_1.Event {
      constructor() {
        super("initialized");
      }
    };
    exports2.InitializedEvent = InitializedEvent2;
    var TerminatedEvent = class extends messages_1.Event {
      constructor(restart) {
        super("terminated");
        if (typeof restart === "boolean" || restart) {
          const e = this;
          e.body = {
            restart
          };
        }
      }
    };
    exports2.TerminatedEvent = TerminatedEvent;
    var ExitedEvent = class extends messages_1.Event {
      constructor(exitCode) {
        super("exited");
        this.body = {
          exitCode
        };
      }
    };
    exports2.ExitedEvent = ExitedEvent;
    var OutputEvent2 = class extends messages_1.Event {
      constructor(output, category = "console", data) {
        super("output");
        this.body = {
          category,
          output
        };
        if (data !== void 0) {
          this.body.data = data;
        }
      }
    };
    exports2.OutputEvent = OutputEvent2;
    var ThreadEvent = class extends messages_1.Event {
      constructor(reason, threadId) {
        super("thread");
        this.body = {
          reason,
          threadId
        };
      }
    };
    exports2.ThreadEvent = ThreadEvent;
    var BreakpointEvent = class extends messages_1.Event {
      constructor(reason, breakpoint) {
        super("breakpoint");
        this.body = {
          reason,
          breakpoint
        };
      }
    };
    exports2.BreakpointEvent = BreakpointEvent;
    var ModuleEvent = class extends messages_1.Event {
      constructor(reason, module3) {
        super("module");
        this.body = {
          reason,
          module: module3
        };
      }
    };
    exports2.ModuleEvent = ModuleEvent;
    var LoadedSourceEvent = class extends messages_1.Event {
      constructor(reason, source) {
        super("loadedSource");
        this.body = {
          reason,
          source
        };
      }
    };
    exports2.LoadedSourceEvent = LoadedSourceEvent;
    var CapabilitiesEvent = class extends messages_1.Event {
      constructor(capabilities) {
        super("capabilities");
        this.body = {
          capabilities
        };
      }
    };
    exports2.CapabilitiesEvent = CapabilitiesEvent;
    var ProgressStartEvent = class extends messages_1.Event {
      constructor(progressId, title, message) {
        super("progressStart");
        this.body = {
          progressId,
          title
        };
        if (typeof message === "string") {
          this.body.message = message;
        }
      }
    };
    exports2.ProgressStartEvent = ProgressStartEvent;
    var ProgressUpdateEvent = class extends messages_1.Event {
      constructor(progressId, message) {
        super("progressUpdate");
        this.body = {
          progressId
        };
        if (typeof message === "string") {
          this.body.message = message;
        }
      }
    };
    exports2.ProgressUpdateEvent = ProgressUpdateEvent;
    var ProgressEndEvent = class extends messages_1.Event {
      constructor(progressId, message) {
        super("progressEnd");
        this.body = {
          progressId
        };
        if (typeof message === "string") {
          this.body.message = message;
        }
      }
    };
    exports2.ProgressEndEvent = ProgressEndEvent;
    var InvalidatedEvent = class extends messages_1.Event {
      constructor(areas, threadId, stackFrameId) {
        super("invalidated");
        this.body = {};
        if (areas) {
          this.body.areas = areas;
        }
        if (threadId) {
          this.body.threadId = threadId;
        }
        if (stackFrameId) {
          this.body.stackFrameId = stackFrameId;
        }
      }
    };
    exports2.InvalidatedEvent = InvalidatedEvent;
    var MemoryEvent = class extends messages_1.Event {
      constructor(memoryReference, offset, count) {
        super("memory");
        this.body = { memoryReference, offset, count };
      }
    };
    exports2.MemoryEvent = MemoryEvent;
    var ErrorDestination;
    (function(ErrorDestination2) {
      ErrorDestination2[ErrorDestination2["User"] = 1] = "User";
      ErrorDestination2[ErrorDestination2["Telemetry"] = 2] = "Telemetry";
    })(ErrorDestination = exports2.ErrorDestination || (exports2.ErrorDestination = {}));
    var DebugSession = class _DebugSession extends protocol_1.ProtocolServer {
      constructor(obsolete_debuggerLinesAndColumnsStartAt1, obsolete_isServer) {
        super();
        const linesAndColumnsStartAt1 = typeof obsolete_debuggerLinesAndColumnsStartAt1 === "boolean" ? obsolete_debuggerLinesAndColumnsStartAt1 : false;
        this._debuggerLinesStartAt1 = linesAndColumnsStartAt1;
        this._debuggerColumnsStartAt1 = linesAndColumnsStartAt1;
        this._debuggerPathsAreURIs = false;
        this._clientLinesStartAt1 = true;
        this._clientColumnsStartAt1 = true;
        this._clientPathsAreURIs = false;
        this._isServer = typeof obsolete_isServer === "boolean" ? obsolete_isServer : false;
        this.on("close", () => {
          this.shutdown();
        });
        this.on("error", (error) => {
          this.shutdown();
        });
      }
      setDebuggerPathFormat(format) {
        this._debuggerPathsAreURIs = format !== "path";
      }
      setDebuggerLinesStartAt1(enable) {
        this._debuggerLinesStartAt1 = enable;
      }
      setDebuggerColumnsStartAt1(enable) {
        this._debuggerColumnsStartAt1 = enable;
      }
      setRunAsServer(enable) {
        this._isServer = enable;
      }
      /**
       * A virtual constructor...
       */
      static run(debugSession) {
        (0, runDebugAdapter_1.runDebugAdapter)(debugSession);
      }
      shutdown() {
        if (this._isServer || this._isRunningInline()) {
        } else {
          setTimeout(() => {
            process.exit(0);
          }, 100);
        }
      }
      sendErrorResponse(response, codeOrMessage, format, variables, dest = ErrorDestination.User) {
        let msg;
        if (typeof codeOrMessage === "number") {
          msg = {
            id: codeOrMessage,
            format
          };
          if (variables) {
            msg.variables = variables;
          }
          if (dest & ErrorDestination.User) {
            msg.showUser = true;
          }
          if (dest & ErrorDestination.Telemetry) {
            msg.sendTelemetry = true;
          }
        } else {
          msg = codeOrMessage;
        }
        response.success = false;
        response.message = _DebugSession.formatPII(msg.format, true, msg.variables);
        if (!response.body) {
          response.body = {};
        }
        response.body.error = msg;
        this.sendResponse(response);
      }
      runInTerminalRequest(args, timeout, cb) {
        this.sendRequest("runInTerminal", args, timeout, cb);
      }
      dispatchRequest(request) {
        const response = new messages_1.Response(request);
        try {
          if (request.command === "initialize") {
            var args = request.arguments;
            if (typeof args.linesStartAt1 === "boolean") {
              this._clientLinesStartAt1 = args.linesStartAt1;
            }
            if (typeof args.columnsStartAt1 === "boolean") {
              this._clientColumnsStartAt1 = args.columnsStartAt1;
            }
            if (args.pathFormat !== "path") {
              this.sendErrorResponse(response, 2018, "debug adapter only supports native paths", null, ErrorDestination.Telemetry);
            } else {
              const initializeResponse = response;
              initializeResponse.body = {};
              this.initializeRequest(initializeResponse, args);
            }
          } else if (request.command === "launch") {
            this.launchRequest(response, request.arguments, request);
          } else if (request.command === "attach") {
            this.attachRequest(response, request.arguments, request);
          } else if (request.command === "disconnect") {
            this.disconnectRequest(response, request.arguments, request);
          } else if (request.command === "terminate") {
            this.terminateRequest(response, request.arguments, request);
          } else if (request.command === "restart") {
            this.restartRequest(response, request.arguments, request);
          } else if (request.command === "setBreakpoints") {
            this.setBreakPointsRequest(response, request.arguments, request);
          } else if (request.command === "setFunctionBreakpoints") {
            this.setFunctionBreakPointsRequest(response, request.arguments, request);
          } else if (request.command === "setExceptionBreakpoints") {
            this.setExceptionBreakPointsRequest(response, request.arguments, request);
          } else if (request.command === "configurationDone") {
            this.configurationDoneRequest(response, request.arguments, request);
          } else if (request.command === "continue") {
            this.continueRequest(response, request.arguments, request);
          } else if (request.command === "next") {
            this.nextRequest(response, request.arguments, request);
          } else if (request.command === "stepIn") {
            this.stepInRequest(response, request.arguments, request);
          } else if (request.command === "stepOut") {
            this.stepOutRequest(response, request.arguments, request);
          } else if (request.command === "stepBack") {
            this.stepBackRequest(response, request.arguments, request);
          } else if (request.command === "reverseContinue") {
            this.reverseContinueRequest(response, request.arguments, request);
          } else if (request.command === "restartFrame") {
            this.restartFrameRequest(response, request.arguments, request);
          } else if (request.command === "goto") {
            this.gotoRequest(response, request.arguments, request);
          } else if (request.command === "pause") {
            this.pauseRequest(response, request.arguments, request);
          } else if (request.command === "stackTrace") {
            this.stackTraceRequest(response, request.arguments, request);
          } else if (request.command === "scopes") {
            this.scopesRequest(response, request.arguments, request);
          } else if (request.command === "variables") {
            this.variablesRequest(response, request.arguments, request);
          } else if (request.command === "setVariable") {
            this.setVariableRequest(response, request.arguments, request);
          } else if (request.command === "setExpression") {
            this.setExpressionRequest(response, request.arguments, request);
          } else if (request.command === "source") {
            this.sourceRequest(response, request.arguments, request);
          } else if (request.command === "threads") {
            this.threadsRequest(response, request);
          } else if (request.command === "terminateThreads") {
            this.terminateThreadsRequest(response, request.arguments, request);
          } else if (request.command === "evaluate") {
            this.evaluateRequest(response, request.arguments, request);
          } else if (request.command === "stepInTargets") {
            this.stepInTargetsRequest(response, request.arguments, request);
          } else if (request.command === "gotoTargets") {
            this.gotoTargetsRequest(response, request.arguments, request);
          } else if (request.command === "completions") {
            this.completionsRequest(response, request.arguments, request);
          } else if (request.command === "exceptionInfo") {
            this.exceptionInfoRequest(response, request.arguments, request);
          } else if (request.command === "loadedSources") {
            this.loadedSourcesRequest(response, request.arguments, request);
          } else if (request.command === "dataBreakpointInfo") {
            this.dataBreakpointInfoRequest(response, request.arguments, request);
          } else if (request.command === "setDataBreakpoints") {
            this.setDataBreakpointsRequest(response, request.arguments, request);
          } else if (request.command === "readMemory") {
            this.readMemoryRequest(response, request.arguments, request);
          } else if (request.command === "writeMemory") {
            this.writeMemoryRequest(response, request.arguments, request);
          } else if (request.command === "disassemble") {
            this.disassembleRequest(response, request.arguments, request);
          } else if (request.command === "cancel") {
            this.cancelRequest(response, request.arguments, request);
          } else if (request.command === "breakpointLocations") {
            this.breakpointLocationsRequest(response, request.arguments, request);
          } else if (request.command === "setInstructionBreakpoints") {
            this.setInstructionBreakpointsRequest(response, request.arguments, request);
          } else {
            this.customRequest(request.command, response, request.arguments, request);
          }
        } catch (e) {
          this.sendErrorResponse(response, 1104, "{_stack}", { _exception: e.message, _stack: e.stack }, ErrorDestination.Telemetry);
        }
      }
      initializeRequest(response, args) {
        response.body.supportsConditionalBreakpoints = false;
        response.body.supportsHitConditionalBreakpoints = false;
        response.body.supportsFunctionBreakpoints = false;
        response.body.supportsConfigurationDoneRequest = true;
        response.body.supportsEvaluateForHovers = false;
        response.body.supportsStepBack = false;
        response.body.supportsSetVariable = false;
        response.body.supportsRestartFrame = false;
        response.body.supportsStepInTargetsRequest = false;
        response.body.supportsGotoTargetsRequest = false;
        response.body.supportsCompletionsRequest = false;
        response.body.supportsRestartRequest = false;
        response.body.supportsExceptionOptions = false;
        response.body.supportsValueFormattingOptions = false;
        response.body.supportsExceptionInfoRequest = false;
        response.body.supportTerminateDebuggee = false;
        response.body.supportsDelayedStackTraceLoading = false;
        response.body.supportsLoadedSourcesRequest = false;
        response.body.supportsLogPoints = false;
        response.body.supportsTerminateThreadsRequest = false;
        response.body.supportsSetExpression = false;
        response.body.supportsTerminateRequest = false;
        response.body.supportsDataBreakpoints = false;
        response.body.supportsReadMemoryRequest = false;
        response.body.supportsDisassembleRequest = false;
        response.body.supportsCancelRequest = false;
        response.body.supportsBreakpointLocationsRequest = false;
        response.body.supportsClipboardContext = false;
        response.body.supportsSteppingGranularity = false;
        response.body.supportsInstructionBreakpoints = false;
        response.body.supportsExceptionFilterOptions = false;
        this.sendResponse(response);
      }
      disconnectRequest(response, args, request) {
        this.sendResponse(response);
        this.shutdown();
      }
      launchRequest(response, args, request) {
        this.sendResponse(response);
      }
      attachRequest(response, args, request) {
        this.sendResponse(response);
      }
      terminateRequest(response, args, request) {
        this.sendResponse(response);
      }
      restartRequest(response, args, request) {
        this.sendResponse(response);
      }
      setBreakPointsRequest(response, args, request) {
        this.sendResponse(response);
      }
      setFunctionBreakPointsRequest(response, args, request) {
        this.sendResponse(response);
      }
      setExceptionBreakPointsRequest(response, args, request) {
        this.sendResponse(response);
      }
      configurationDoneRequest(response, args, request) {
        this.sendResponse(response);
      }
      continueRequest(response, args, request) {
        this.sendResponse(response);
      }
      nextRequest(response, args, request) {
        this.sendResponse(response);
      }
      stepInRequest(response, args, request) {
        this.sendResponse(response);
      }
      stepOutRequest(response, args, request) {
        this.sendResponse(response);
      }
      stepBackRequest(response, args, request) {
        this.sendResponse(response);
      }
      reverseContinueRequest(response, args, request) {
        this.sendResponse(response);
      }
      restartFrameRequest(response, args, request) {
        this.sendResponse(response);
      }
      gotoRequest(response, args, request) {
        this.sendResponse(response);
      }
      pauseRequest(response, args, request) {
        this.sendResponse(response);
      }
      sourceRequest(response, args, request) {
        this.sendResponse(response);
      }
      threadsRequest(response, request) {
        this.sendResponse(response);
      }
      terminateThreadsRequest(response, args, request) {
        this.sendResponse(response);
      }
      stackTraceRequest(response, args, request) {
        this.sendResponse(response);
      }
      scopesRequest(response, args, request) {
        this.sendResponse(response);
      }
      variablesRequest(response, args, request) {
        this.sendResponse(response);
      }
      setVariableRequest(response, args, request) {
        this.sendResponse(response);
      }
      setExpressionRequest(response, args, request) {
        this.sendResponse(response);
      }
      evaluateRequest(response, args, request) {
        this.sendResponse(response);
      }
      stepInTargetsRequest(response, args, request) {
        this.sendResponse(response);
      }
      gotoTargetsRequest(response, args, request) {
        this.sendResponse(response);
      }
      completionsRequest(response, args, request) {
        this.sendResponse(response);
      }
      exceptionInfoRequest(response, args, request) {
        this.sendResponse(response);
      }
      loadedSourcesRequest(response, args, request) {
        this.sendResponse(response);
      }
      dataBreakpointInfoRequest(response, args, request) {
        this.sendResponse(response);
      }
      setDataBreakpointsRequest(response, args, request) {
        this.sendResponse(response);
      }
      readMemoryRequest(response, args, request) {
        this.sendResponse(response);
      }
      writeMemoryRequest(response, args, request) {
        this.sendResponse(response);
      }
      disassembleRequest(response, args, request) {
        this.sendResponse(response);
      }
      cancelRequest(response, args, request) {
        this.sendResponse(response);
      }
      breakpointLocationsRequest(response, args, request) {
        this.sendResponse(response);
      }
      setInstructionBreakpointsRequest(response, args, request) {
        this.sendResponse(response);
      }
      /**
       * Override this hook to implement custom requests.
       */
      customRequest(command, response, args, request) {
        this.sendErrorResponse(response, 1014, "unrecognized request", null, ErrorDestination.Telemetry);
      }
      //---- protected -------------------------------------------------------------------------------------------------
      convertClientLineToDebugger(line) {
        if (this._debuggerLinesStartAt1) {
          return this._clientLinesStartAt1 ? line : line + 1;
        }
        return this._clientLinesStartAt1 ? line - 1 : line;
      }
      convertDebuggerLineToClient(line) {
        if (this._debuggerLinesStartAt1) {
          return this._clientLinesStartAt1 ? line : line - 1;
        }
        return this._clientLinesStartAt1 ? line + 1 : line;
      }
      convertClientColumnToDebugger(column) {
        if (this._debuggerColumnsStartAt1) {
          return this._clientColumnsStartAt1 ? column : column + 1;
        }
        return this._clientColumnsStartAt1 ? column - 1 : column;
      }
      convertDebuggerColumnToClient(column) {
        if (this._debuggerColumnsStartAt1) {
          return this._clientColumnsStartAt1 ? column : column - 1;
        }
        return this._clientColumnsStartAt1 ? column + 1 : column;
      }
      convertClientPathToDebugger(clientPath) {
        if (this._clientPathsAreURIs !== this._debuggerPathsAreURIs) {
          if (this._clientPathsAreURIs) {
            return _DebugSession.uri2path(clientPath);
          } else {
            return _DebugSession.path2uri(clientPath);
          }
        }
        return clientPath;
      }
      convertDebuggerPathToClient(debuggerPath) {
        if (this._debuggerPathsAreURIs !== this._clientPathsAreURIs) {
          if (this._debuggerPathsAreURIs) {
            return _DebugSession.uri2path(debuggerPath);
          } else {
            return _DebugSession.path2uri(debuggerPath);
          }
        }
        return debuggerPath;
      }
      //---- private -------------------------------------------------------------------------------
      static path2uri(path5) {
        if (process.platform === "win32") {
          if (/^[A-Z]:/.test(path5)) {
            path5 = path5[0].toLowerCase() + path5.substr(1);
          }
          path5 = path5.replace(/\\/g, "/");
        }
        path5 = encodeURI(path5);
        let uri = new url_1.URL(`file:`);
        uri.pathname = path5;
        return uri.toString();
      }
      static uri2path(sourceUri) {
        let uri = new url_1.URL(sourceUri);
        let s = decodeURIComponent(uri.pathname);
        if (process.platform === "win32") {
          if (/^\/[a-zA-Z]:/.test(s)) {
            s = s[1].toLowerCase() + s.substr(2);
          }
          s = s.replace(/\//g, "\\");
        }
        return s;
      }
      /*
      * If argument starts with '_' it is OK to send its value to telemetry.
      */
      static formatPII(format, excludePII, args) {
        return format.replace(_DebugSession._formatPIIRegexp, function(match, paramName) {
          if (excludePII && paramName.length > 0 && paramName[0] !== "_") {
            return match;
          }
          return args[paramName] && args.hasOwnProperty(paramName) ? args[paramName] : match;
        });
      }
    };
    exports2.DebugSession = DebugSession;
    DebugSession._formatPIIRegexp = /{([^}]+)}/g;
  }
});

// node_modules/@vscode/debugadapter/lib/internalLogger.js
var require_internalLogger = __commonJS({
  "node_modules/@vscode/debugadapter/lib/internalLogger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.InternalLogger = void 0;
    var fs = require("fs");
    var path5 = require("path");
    var logger_1 = require_logger();
    var InternalLogger = class {
      constructor(logCallback, isServer) {
        this.beforeExitCallback = () => this.dispose();
        this._logCallback = logCallback;
        this._logToConsole = isServer;
        this._minLogLevel = logger_1.LogLevel.Warn;
        this.disposeCallback = (signal, code) => {
          this.dispose();
          code = code || 2;
          code += 128;
          process.exit(code);
        };
      }
      async setup(options) {
        this._minLogLevel = options.consoleMinLogLevel;
        this._prependTimestamp = options.prependTimestamp;
        if (options.logFilePath) {
          if (!path5.isAbsolute(options.logFilePath)) {
            this.log(`logFilePath must be an absolute path: ${options.logFilePath}`, logger_1.LogLevel.Error);
          } else {
            const handleError = (err) => this.sendLog(`Error creating log file at path: ${options.logFilePath}. Error: ${err.toString()}
`, logger_1.LogLevel.Error);
            try {
              await fs.promises.mkdir(path5.dirname(options.logFilePath), { recursive: true });
              this.log(`Verbose logs are written to:
`, logger_1.LogLevel.Warn);
              this.log(options.logFilePath + "\n", logger_1.LogLevel.Warn);
              this._logFileStream = fs.createWriteStream(options.logFilePath);
              this.logDateTime();
              this.setupShutdownListeners();
              this._logFileStream.on("error", (err) => {
                handleError(err);
              });
            } catch (err) {
              handleError(err);
            }
          }
        }
      }
      logDateTime() {
        let d = /* @__PURE__ */ new Date();
        let dateString = d.getUTCFullYear() + `-${d.getUTCMonth() + 1}-` + d.getUTCDate();
        const timeAndDateStamp = dateString + ", " + getFormattedTimeString();
        this.log(timeAndDateStamp + "\n", logger_1.LogLevel.Verbose, false);
      }
      setupShutdownListeners() {
        process.on("beforeExit", this.beforeExitCallback);
        process.on("SIGTERM", this.disposeCallback);
        process.on("SIGINT", this.disposeCallback);
      }
      removeShutdownListeners() {
        process.removeListener("beforeExit", this.beforeExitCallback);
        process.removeListener("SIGTERM", this.disposeCallback);
        process.removeListener("SIGINT", this.disposeCallback);
      }
      dispose() {
        return new Promise((resolve4) => {
          this.removeShutdownListeners();
          if (this._logFileStream) {
            this._logFileStream.end(resolve4);
            this._logFileStream = null;
          } else {
            resolve4();
          }
        });
      }
      log(msg, level, prependTimestamp = true) {
        if (this._minLogLevel === logger_1.LogLevel.Stop) {
          return;
        }
        if (level >= this._minLogLevel) {
          this.sendLog(msg, level);
        }
        if (this._logToConsole) {
          const logFn = level === logger_1.LogLevel.Error ? console.error : level === logger_1.LogLevel.Warn ? console.warn : null;
          if (logFn) {
            logFn((0, logger_1.trimLastNewline)(msg));
          }
        }
        if (level === logger_1.LogLevel.Error) {
          msg = `[${logger_1.LogLevel[level]}] ${msg}`;
        }
        if (this._prependTimestamp && prependTimestamp) {
          msg = "[" + getFormattedTimeString() + "] " + msg;
        }
        if (this._logFileStream) {
          this._logFileStream.write(msg);
        }
      }
      sendLog(msg, level) {
        if (msg.length > 1500) {
          const endsInNewline = !!msg.match(/(\n|\r\n)$/);
          msg = msg.substr(0, 1500) + "[...]";
          if (endsInNewline) {
            msg = msg + "\n";
          }
        }
        if (this._logCallback) {
          const event = new logger_1.LogOutputEvent(msg, level);
          this._logCallback(event);
        }
      }
    };
    exports2.InternalLogger = InternalLogger;
    function getFormattedTimeString() {
      let d = /* @__PURE__ */ new Date();
      let hourString = _padZeroes(2, String(d.getUTCHours()));
      let minuteString = _padZeroes(2, String(d.getUTCMinutes()));
      let secondString = _padZeroes(2, String(d.getUTCSeconds()));
      let millisecondString = _padZeroes(3, String(d.getUTCMilliseconds()));
      return hourString + ":" + minuteString + ":" + secondString + "." + millisecondString + " UTC";
    }
    function _padZeroes(minDesiredLength, numberToPad) {
      if (numberToPad.length >= minDesiredLength) {
        return numberToPad;
      } else {
        return String("0".repeat(minDesiredLength) + numberToPad).slice(-minDesiredLength);
      }
    }
  }
});

// node_modules/@vscode/debugadapter/lib/logger.js
var require_logger = __commonJS({
  "node_modules/@vscode/debugadapter/lib/logger.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.trimLastNewline = exports2.LogOutputEvent = exports2.logger = exports2.Logger = exports2.LogLevel = void 0;
    var internalLogger_1 = require_internalLogger();
    var debugSession_1 = require_debugSession();
    var LogLevel;
    (function(LogLevel2) {
      LogLevel2[LogLevel2["Verbose"] = 0] = "Verbose";
      LogLevel2[LogLevel2["Log"] = 1] = "Log";
      LogLevel2[LogLevel2["Warn"] = 2] = "Warn";
      LogLevel2[LogLevel2["Error"] = 3] = "Error";
      LogLevel2[LogLevel2["Stop"] = 4] = "Stop";
    })(LogLevel = exports2.LogLevel || (exports2.LogLevel = {}));
    var Logger = class {
      constructor() {
        this._pendingLogQ = [];
      }
      log(msg, level = LogLevel.Log) {
        msg = msg + "\n";
        this._write(msg, level);
      }
      verbose(msg) {
        this.log(msg, LogLevel.Verbose);
      }
      warn(msg) {
        this.log(msg, LogLevel.Warn);
      }
      error(msg) {
        this.log(msg, LogLevel.Error);
      }
      dispose() {
        if (this._currentLogger) {
          const disposeP = this._currentLogger.dispose();
          this._currentLogger = null;
          return disposeP;
        } else {
          return Promise.resolve();
        }
      }
      /**
       * `log` adds a newline, `write` doesn't
       */
      _write(msg, level = LogLevel.Log) {
        msg = msg + "";
        if (this._pendingLogQ) {
          this._pendingLogQ.push({ msg, level });
        } else if (this._currentLogger) {
          this._currentLogger.log(msg, level);
        }
      }
      /**
       * Set the logger's minimum level to log in the console, and whether to log to the file. Log messages are queued before this is
       * called the first time, because minLogLevel defaults to Warn.
       */
      setup(consoleMinLogLevel, _logFilePath, prependTimestamp = true) {
        const logFilePath = typeof _logFilePath === "string" ? _logFilePath : _logFilePath && this._logFilePathFromInit;
        if (this._currentLogger) {
          const options = {
            consoleMinLogLevel,
            logFilePath,
            prependTimestamp
          };
          this._currentLogger.setup(options).then(() => {
            if (this._pendingLogQ) {
              const logQ = this._pendingLogQ;
              this._pendingLogQ = null;
              logQ.forEach((item) => this._write(item.msg, item.level));
            }
          });
        }
      }
      init(logCallback, logFilePath, logToConsole) {
        this._pendingLogQ = this._pendingLogQ || [];
        this._currentLogger = new internalLogger_1.InternalLogger(logCallback, logToConsole);
        this._logFilePathFromInit = logFilePath;
      }
    };
    exports2.Logger = Logger;
    exports2.logger = new Logger();
    var LogOutputEvent = class extends debugSession_1.OutputEvent {
      constructor(msg, level) {
        const category = level === LogLevel.Error ? "stderr" : level === LogLevel.Warn ? "console" : "stdout";
        super(msg, category);
      }
    };
    exports2.LogOutputEvent = LogOutputEvent;
    function trimLastNewline(str) {
      return str.replace(/(\n|\r\n)$/, "");
    }
    exports2.trimLastNewline = trimLastNewline;
  }
});

// node_modules/@vscode/debugadapter/lib/loggingDebugSession.js
var require_loggingDebugSession = __commonJS({
  "node_modules/@vscode/debugadapter/lib/loggingDebugSession.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.LoggingDebugSession = void 0;
    var Logger = require_logger();
    var logger = Logger.logger;
    var debugSession_1 = require_debugSession();
    var LoggingDebugSession2 = class extends debugSession_1.DebugSession {
      constructor(obsolete_logFilePath, obsolete_debuggerLinesAndColumnsStartAt1, obsolete_isServer) {
        super(obsolete_debuggerLinesAndColumnsStartAt1, obsolete_isServer);
        this.obsolete_logFilePath = obsolete_logFilePath;
        this.on("error", (event) => {
          logger.error(event.body);
        });
      }
      start(inStream, outStream) {
        super.start(inStream, outStream);
        logger.init((e) => this.sendEvent(e), this.obsolete_logFilePath, this._isServer);
      }
      /**
       * Overload sendEvent to log
       */
      sendEvent(event) {
        if (!(event instanceof Logger.LogOutputEvent)) {
          let objectToLog = event;
          if (event instanceof debugSession_1.OutputEvent && event.body && event.body.data && event.body.data.doNotLogOutput) {
            delete event.body.data.doNotLogOutput;
            objectToLog = { ...event };
            objectToLog.body = { ...event.body, output: "<output not logged>" };
          }
          logger.verbose(`To client: ${JSON.stringify(objectToLog)}`);
        }
        super.sendEvent(event);
      }
      /**
       * Overload sendRequest to log
       */
      sendRequest(command, args, timeout, cb) {
        logger.verbose(`To client: ${JSON.stringify(command)}(${JSON.stringify(args)}), timeout: ${timeout}`);
        super.sendRequest(command, args, timeout, cb);
      }
      /**
       * Overload sendResponse to log
       */
      sendResponse(response) {
        logger.verbose(`To client: ${JSON.stringify(response)}`);
        super.sendResponse(response);
      }
      dispatchRequest(request) {
        logger.verbose(`From client: ${request.command}(${JSON.stringify(request.arguments)})`);
        super.dispatchRequest(request);
      }
    };
    exports2.LoggingDebugSession = LoggingDebugSession2;
  }
});

// node_modules/@vscode/debugadapter/lib/handles.js
var require_handles = __commonJS({
  "node_modules/@vscode/debugadapter/lib/handles.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Handles = void 0;
    var Handles = class {
      constructor(startHandle) {
        this.START_HANDLE = 1e3;
        this._handleMap = /* @__PURE__ */ new Map();
        this._nextHandle = typeof startHandle === "number" ? startHandle : this.START_HANDLE;
      }
      reset() {
        this._nextHandle = this.START_HANDLE;
        this._handleMap = /* @__PURE__ */ new Map();
      }
      create(value) {
        var handle = this._nextHandle++;
        this._handleMap.set(handle, value);
        return handle;
      }
      get(handle, dflt) {
        return this._handleMap.get(handle) || dflt;
      }
    };
    exports2.Handles = Handles;
  }
});

// node_modules/@vscode/debugadapter/lib/main.js
var require_main = __commonJS({
  "node_modules/@vscode/debugadapter/lib/main.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Handles = exports2.Response = exports2.Event = exports2.ErrorDestination = exports2.CompletionItem = exports2.Module = exports2.Source = exports2.Breakpoint = exports2.Variable = exports2.Scope = exports2.StackFrame = exports2.Thread = exports2.MemoryEvent = exports2.InvalidatedEvent = exports2.ProgressEndEvent = exports2.ProgressUpdateEvent = exports2.ProgressStartEvent = exports2.CapabilitiesEvent = exports2.LoadedSourceEvent = exports2.ModuleEvent = exports2.BreakpointEvent = exports2.ThreadEvent = exports2.OutputEvent = exports2.ContinuedEvent = exports2.StoppedEvent = exports2.ExitedEvent = exports2.TerminatedEvent = exports2.InitializedEvent = exports2.logger = exports2.Logger = exports2.LoggingDebugSession = exports2.DebugSession = void 0;
    var debugSession_1 = require_debugSession();
    Object.defineProperty(exports2, "DebugSession", { enumerable: true, get: function() {
      return debugSession_1.DebugSession;
    } });
    Object.defineProperty(exports2, "InitializedEvent", { enumerable: true, get: function() {
      return debugSession_1.InitializedEvent;
    } });
    Object.defineProperty(exports2, "TerminatedEvent", { enumerable: true, get: function() {
      return debugSession_1.TerminatedEvent;
    } });
    Object.defineProperty(exports2, "ExitedEvent", { enumerable: true, get: function() {
      return debugSession_1.ExitedEvent;
    } });
    Object.defineProperty(exports2, "StoppedEvent", { enumerable: true, get: function() {
      return debugSession_1.StoppedEvent;
    } });
    Object.defineProperty(exports2, "ContinuedEvent", { enumerable: true, get: function() {
      return debugSession_1.ContinuedEvent;
    } });
    Object.defineProperty(exports2, "OutputEvent", { enumerable: true, get: function() {
      return debugSession_1.OutputEvent;
    } });
    Object.defineProperty(exports2, "ThreadEvent", { enumerable: true, get: function() {
      return debugSession_1.ThreadEvent;
    } });
    Object.defineProperty(exports2, "BreakpointEvent", { enumerable: true, get: function() {
      return debugSession_1.BreakpointEvent;
    } });
    Object.defineProperty(exports2, "ModuleEvent", { enumerable: true, get: function() {
      return debugSession_1.ModuleEvent;
    } });
    Object.defineProperty(exports2, "LoadedSourceEvent", { enumerable: true, get: function() {
      return debugSession_1.LoadedSourceEvent;
    } });
    Object.defineProperty(exports2, "CapabilitiesEvent", { enumerable: true, get: function() {
      return debugSession_1.CapabilitiesEvent;
    } });
    Object.defineProperty(exports2, "ProgressStartEvent", { enumerable: true, get: function() {
      return debugSession_1.ProgressStartEvent;
    } });
    Object.defineProperty(exports2, "ProgressUpdateEvent", { enumerable: true, get: function() {
      return debugSession_1.ProgressUpdateEvent;
    } });
    Object.defineProperty(exports2, "ProgressEndEvent", { enumerable: true, get: function() {
      return debugSession_1.ProgressEndEvent;
    } });
    Object.defineProperty(exports2, "InvalidatedEvent", { enumerable: true, get: function() {
      return debugSession_1.InvalidatedEvent;
    } });
    Object.defineProperty(exports2, "MemoryEvent", { enumerable: true, get: function() {
      return debugSession_1.MemoryEvent;
    } });
    Object.defineProperty(exports2, "Thread", { enumerable: true, get: function() {
      return debugSession_1.Thread;
    } });
    Object.defineProperty(exports2, "StackFrame", { enumerable: true, get: function() {
      return debugSession_1.StackFrame;
    } });
    Object.defineProperty(exports2, "Scope", { enumerable: true, get: function() {
      return debugSession_1.Scope;
    } });
    Object.defineProperty(exports2, "Variable", { enumerable: true, get: function() {
      return debugSession_1.Variable;
    } });
    Object.defineProperty(exports2, "Breakpoint", { enumerable: true, get: function() {
      return debugSession_1.Breakpoint;
    } });
    Object.defineProperty(exports2, "Source", { enumerable: true, get: function() {
      return debugSession_1.Source;
    } });
    Object.defineProperty(exports2, "Module", { enumerable: true, get: function() {
      return debugSession_1.Module;
    } });
    Object.defineProperty(exports2, "CompletionItem", { enumerable: true, get: function() {
      return debugSession_1.CompletionItem;
    } });
    Object.defineProperty(exports2, "ErrorDestination", { enumerable: true, get: function() {
      return debugSession_1.ErrorDestination;
    } });
    var loggingDebugSession_1 = require_loggingDebugSession();
    Object.defineProperty(exports2, "LoggingDebugSession", { enumerable: true, get: function() {
      return loggingDebugSession_1.LoggingDebugSession;
    } });
    var Logger = require_logger();
    exports2.Logger = Logger;
    var messages_1 = require_messages();
    Object.defineProperty(exports2, "Event", { enumerable: true, get: function() {
      return messages_1.Event;
    } });
    Object.defineProperty(exports2, "Response", { enumerable: true, get: function() {
      return messages_1.Response;
    } });
    var handles_1 = require_handles();
    Object.defineProperty(exports2, "Handles", { enumerable: true, get: function() {
      return handles_1.Handles;
    } });
    var logger = Logger.logger;
    exports2.logger = logger;
  }
});

// node_modules/source-map/lib/base64.js
var require_base64 = __commonJS({
  "node_modules/source-map/lib/base64.js"(exports2) {
    var intToCharMap = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    exports2.encode = function(number) {
      if (0 <= number && number < intToCharMap.length) {
        return intToCharMap[number];
      }
      throw new TypeError("Must be between 0 and 63: " + number);
    };
  }
});

// node_modules/source-map/lib/base64-vlq.js
var require_base64_vlq = __commonJS({
  "node_modules/source-map/lib/base64-vlq.js"(exports2) {
    var base64 = require_base64();
    var VLQ_BASE_SHIFT = 5;
    var VLQ_BASE = 1 << VLQ_BASE_SHIFT;
    var VLQ_BASE_MASK = VLQ_BASE - 1;
    var VLQ_CONTINUATION_BIT = VLQ_BASE;
    function toVLQSigned(aValue) {
      return aValue < 0 ? (-aValue << 1) + 1 : (aValue << 1) + 0;
    }
    exports2.encode = function base64VLQ_encode(aValue) {
      let encoded = "";
      let digit;
      let vlq = toVLQSigned(aValue);
      do {
        digit = vlq & VLQ_BASE_MASK;
        vlq >>>= VLQ_BASE_SHIFT;
        if (vlq > 0) {
          digit |= VLQ_CONTINUATION_BIT;
        }
        encoded += base64.encode(digit);
      } while (vlq > 0);
      return encoded;
    };
  }
});

// node_modules/source-map/lib/url.js
var require_url = __commonJS({
  "node_modules/source-map/lib/url.js"(exports2, module2) {
    "use strict";
    module2.exports = typeof URL === "function" ? URL : require("url").URL;
  }
});

// node_modules/source-map/lib/util.js
var require_util = __commonJS({
  "node_modules/source-map/lib/util.js"(exports2) {
    var URL2 = require_url();
    function getArg(aArgs, aName, aDefaultValue) {
      if (aName in aArgs) {
        return aArgs[aName];
      } else if (arguments.length === 3) {
        return aDefaultValue;
      }
      throw new Error('"' + aName + '" is a required argument.');
    }
    exports2.getArg = getArg;
    var supportsNullProto = function() {
      const obj = /* @__PURE__ */ Object.create(null);
      return !("__proto__" in obj);
    }();
    function identity(s) {
      return s;
    }
    function toSetString(aStr) {
      if (isProtoString(aStr)) {
        return "$" + aStr;
      }
      return aStr;
    }
    exports2.toSetString = supportsNullProto ? identity : toSetString;
    function fromSetString(aStr) {
      if (isProtoString(aStr)) {
        return aStr.slice(1);
      }
      return aStr;
    }
    exports2.fromSetString = supportsNullProto ? identity : fromSetString;
    function isProtoString(s) {
      if (!s) {
        return false;
      }
      const length = s.length;
      if (length < 9) {
        return false;
      }
      if (s.charCodeAt(length - 1) !== 95 || s.charCodeAt(length - 2) !== 95 || s.charCodeAt(length - 3) !== 111 || s.charCodeAt(length - 4) !== 116 || s.charCodeAt(length - 5) !== 111 || s.charCodeAt(length - 6) !== 114 || s.charCodeAt(length - 7) !== 112 || s.charCodeAt(length - 8) !== 95 || s.charCodeAt(length - 9) !== 95) {
        return false;
      }
      for (let i = length - 10; i >= 0; i--) {
        if (s.charCodeAt(i) !== 36) {
          return false;
        }
      }
      return true;
    }
    function strcmp(aStr1, aStr2) {
      if (aStr1 === aStr2) {
        return 0;
      }
      if (aStr1 === null) {
        return 1;
      }
      if (aStr2 === null) {
        return -1;
      }
      if (aStr1 > aStr2) {
        return 1;
      }
      return -1;
    }
    function compareByGeneratedPositionsInflated(mappingA, mappingB) {
      let cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports2.compareByGeneratedPositionsInflated = compareByGeneratedPositionsInflated;
    function parseSourceMapInput(str) {
      return JSON.parse(str.replace(/^\)]}'[^\n]*\n/, ""));
    }
    exports2.parseSourceMapInput = parseSourceMapInput;
    var PROTOCOL = "http:";
    var PROTOCOL_AND_HOST = `${PROTOCOL}//host`;
    function createSafeHandler(cb) {
      return (input) => {
        const type = getURLType(input);
        const base = buildSafeBase(input);
        const url = new URL2(input, base);
        cb(url);
        const result = url.toString();
        if (type === "absolute") {
          return result;
        } else if (type === "scheme-relative") {
          return result.slice(PROTOCOL.length);
        } else if (type === "path-absolute") {
          return result.slice(PROTOCOL_AND_HOST.length);
        }
        return computeRelativeURL(base, result);
      };
    }
    function withBase(url, base) {
      return new URL2(url, base).toString();
    }
    function buildUniqueSegment(prefix, str) {
      let id = 0;
      do {
        const ident = prefix + id++;
        if (str.indexOf(ident) === -1) return ident;
      } while (true);
    }
    function buildSafeBase(str) {
      const maxDotParts = str.split("..").length - 1;
      const segment = buildUniqueSegment("p", str);
      let base = `${PROTOCOL_AND_HOST}/`;
      for (let i = 0; i < maxDotParts; i++) {
        base += `${segment}/`;
      }
      return base;
    }
    var ABSOLUTE_SCHEME = /^[A-Za-z0-9\+\-\.]+:/;
    function getURLType(url) {
      if (url[0] === "/") {
        if (url[1] === "/") return "scheme-relative";
        return "path-absolute";
      }
      return ABSOLUTE_SCHEME.test(url) ? "absolute" : "path-relative";
    }
    function computeRelativeURL(rootURL, targetURL) {
      if (typeof rootURL === "string") rootURL = new URL2(rootURL);
      if (typeof targetURL === "string") targetURL = new URL2(targetURL);
      const targetParts = targetURL.pathname.split("/");
      const rootParts = rootURL.pathname.split("/");
      if (rootParts.length > 0 && !rootParts[rootParts.length - 1]) {
        rootParts.pop();
      }
      while (targetParts.length > 0 && rootParts.length > 0 && targetParts[0] === rootParts[0]) {
        targetParts.shift();
        rootParts.shift();
      }
      const relativePath = rootParts.map(() => "..").concat(targetParts).join("/");
      return relativePath + targetURL.search + targetURL.hash;
    }
    var ensureDirectory = createSafeHandler((url) => {
      url.pathname = url.pathname.replace(/\/?$/, "/");
    });
    var trimFilename = createSafeHandler((url) => {
      url.href = new URL2(".", url.toString()).toString();
    });
    var normalize = createSafeHandler((url) => {
    });
    exports2.normalize = normalize;
    function join(aRoot, aPath) {
      const pathType = getURLType(aPath);
      const rootType = getURLType(aRoot);
      aRoot = ensureDirectory(aRoot);
      if (pathType === "absolute") {
        return withBase(aPath, void 0);
      }
      if (rootType === "absolute") {
        return withBase(aPath, aRoot);
      }
      if (pathType === "scheme-relative") {
        return normalize(aPath);
      }
      if (rootType === "scheme-relative") {
        return withBase(aPath, withBase(aRoot, PROTOCOL_AND_HOST)).slice(
          PROTOCOL.length
        );
      }
      if (pathType === "path-absolute") {
        return normalize(aPath);
      }
      if (rootType === "path-absolute") {
        return withBase(aPath, withBase(aRoot, PROTOCOL_AND_HOST)).slice(
          PROTOCOL_AND_HOST.length
        );
      }
      const base = buildSafeBase(aPath + aRoot);
      const newPath = withBase(aPath, withBase(aRoot, base));
      return computeRelativeURL(base, newPath);
    }
    exports2.join = join;
    function relative(rootURL, targetURL) {
      const result = relativeIfPossible(rootURL, targetURL);
      return typeof result === "string" ? result : normalize(targetURL);
    }
    exports2.relative = relative;
    function relativeIfPossible(rootURL, targetURL) {
      const urlType = getURLType(rootURL);
      if (urlType !== getURLType(targetURL)) {
        return null;
      }
      const base = buildSafeBase(rootURL + targetURL);
      const root = new URL2(rootURL, base);
      const target = new URL2(targetURL, base);
      try {
        new URL2("", target.toString());
      } catch (err) {
        return null;
      }
      if (target.protocol !== root.protocol || target.user !== root.user || target.password !== root.password || target.hostname !== root.hostname || target.port !== root.port) {
        return null;
      }
      return computeRelativeURL(root, target);
    }
    function computeSourceURL(sourceRoot, sourceURL, sourceMapURL) {
      if (sourceRoot && getURLType(sourceURL) === "path-absolute") {
        sourceURL = sourceURL.replace(/^\//, "");
      }
      let url = normalize(sourceURL || "");
      if (sourceRoot) url = join(sourceRoot, url);
      if (sourceMapURL) url = join(trimFilename(sourceMapURL), url);
      return url;
    }
    exports2.computeSourceURL = computeSourceURL;
  }
});

// node_modules/source-map/lib/array-set.js
var require_array_set = __commonJS({
  "node_modules/source-map/lib/array-set.js"(exports2) {
    var ArraySet = class _ArraySet {
      constructor() {
        this._array = [];
        this._set = /* @__PURE__ */ new Map();
      }
      /**
       * Static method for creating ArraySet instances from an existing array.
       */
      static fromArray(aArray, aAllowDuplicates) {
        const set = new _ArraySet();
        for (let i = 0, len = aArray.length; i < len; i++) {
          set.add(aArray[i], aAllowDuplicates);
        }
        return set;
      }
      /**
       * Return how many unique items are in this ArraySet. If duplicates have been
       * added, than those do not count towards the size.
       *
       * @returns Number
       */
      size() {
        return this._set.size;
      }
      /**
       * Add the given string to this set.
       *
       * @param String aStr
       */
      add(aStr, aAllowDuplicates) {
        const isDuplicate = this.has(aStr);
        const idx = this._array.length;
        if (!isDuplicate || aAllowDuplicates) {
          this._array.push(aStr);
        }
        if (!isDuplicate) {
          this._set.set(aStr, idx);
        }
      }
      /**
       * Is the given string a member of this set?
       *
       * @param String aStr
       */
      has(aStr) {
        return this._set.has(aStr);
      }
      /**
       * What is the index of the given string in the array?
       *
       * @param String aStr
       */
      indexOf(aStr) {
        const idx = this._set.get(aStr);
        if (idx >= 0) {
          return idx;
        }
        throw new Error('"' + aStr + '" is not in the set.');
      }
      /**
       * What is the element at the given index?
       *
       * @param Number aIdx
       */
      at(aIdx) {
        if (aIdx >= 0 && aIdx < this._array.length) {
          return this._array[aIdx];
        }
        throw new Error("No element indexed by " + aIdx);
      }
      /**
       * Returns the array representation of this set (which has the proper indices
       * indicated by indexOf). Note that this is a copy of the internal array used
       * for storing the members so that no one can mess with internal state.
       */
      toArray() {
        return this._array.slice();
      }
    };
    exports2.ArraySet = ArraySet;
  }
});

// node_modules/source-map/lib/mapping-list.js
var require_mapping_list = __commonJS({
  "node_modules/source-map/lib/mapping-list.js"(exports2) {
    var util = require_util();
    function generatedPositionAfter(mappingA, mappingB) {
      const lineA = mappingA.generatedLine;
      const lineB = mappingB.generatedLine;
      const columnA = mappingA.generatedColumn;
      const columnB = mappingB.generatedColumn;
      return lineB > lineA || lineB == lineA && columnB >= columnA || util.compareByGeneratedPositionsInflated(mappingA, mappingB) <= 0;
    }
    var MappingList = class {
      constructor() {
        this._array = [];
        this._sorted = true;
        this._last = { generatedLine: -1, generatedColumn: 0 };
      }
      /**
       * Iterate through internal items. This method takes the same arguments that
       * `Array.prototype.forEach` takes.
       *
       * NOTE: The order of the mappings is NOT guaranteed.
       */
      unsortedForEach(aCallback, aThisArg) {
        this._array.forEach(aCallback, aThisArg);
      }
      /**
       * Add the given source mapping.
       *
       * @param Object aMapping
       */
      add(aMapping) {
        if (generatedPositionAfter(this._last, aMapping)) {
          this._last = aMapping;
          this._array.push(aMapping);
        } else {
          this._sorted = false;
          this._array.push(aMapping);
        }
      }
      /**
       * Returns the flat, sorted array of mappings. The mappings are sorted by
       * generated position.
       *
       * WARNING: This method returns internal data without copying, for
       * performance. The return value must NOT be mutated, and should be treated as
       * an immutable borrow. If you want to take ownership, you must make your own
       * copy.
       */
      toArray() {
        if (!this._sorted) {
          this._array.sort(util.compareByGeneratedPositionsInflated);
          this._sorted = true;
        }
        return this._array;
      }
    };
    exports2.MappingList = MappingList;
  }
});

// node_modules/source-map/lib/source-map-generator.js
var require_source_map_generator = __commonJS({
  "node_modules/source-map/lib/source-map-generator.js"(exports2) {
    var base64VLQ = require_base64_vlq();
    var util = require_util();
    var ArraySet = require_array_set().ArraySet;
    var MappingList = require_mapping_list().MappingList;
    var SourceMapGenerator = class _SourceMapGenerator {
      constructor(aArgs) {
        if (!aArgs) {
          aArgs = {};
        }
        this._file = util.getArg(aArgs, "file", null);
        this._sourceRoot = util.getArg(aArgs, "sourceRoot", null);
        this._skipValidation = util.getArg(aArgs, "skipValidation", false);
        this._sources = new ArraySet();
        this._names = new ArraySet();
        this._mappings = new MappingList();
        this._sourcesContents = null;
      }
      /**
       * Creates a new SourceMapGenerator based on a SourceMapConsumer
       *
       * @param aSourceMapConsumer The SourceMap.
       */
      static fromSourceMap(aSourceMapConsumer) {
        const sourceRoot = aSourceMapConsumer.sourceRoot;
        const generator = new _SourceMapGenerator({
          file: aSourceMapConsumer.file,
          sourceRoot
        });
        aSourceMapConsumer.eachMapping(function(mapping) {
          const newMapping = {
            generated: {
              line: mapping.generatedLine,
              column: mapping.generatedColumn
            }
          };
          if (mapping.source != null) {
            newMapping.source = mapping.source;
            if (sourceRoot != null) {
              newMapping.source = util.relative(sourceRoot, newMapping.source);
            }
            newMapping.original = {
              line: mapping.originalLine,
              column: mapping.originalColumn
            };
            if (mapping.name != null) {
              newMapping.name = mapping.name;
            }
          }
          generator.addMapping(newMapping);
        });
        aSourceMapConsumer.sources.forEach(function(sourceFile) {
          let sourceRelative = sourceFile;
          if (sourceRoot != null) {
            sourceRelative = util.relative(sourceRoot, sourceFile);
          }
          if (!generator._sources.has(sourceRelative)) {
            generator._sources.add(sourceRelative);
          }
          const content = aSourceMapConsumer.sourceContentFor(sourceFile);
          if (content != null) {
            generator.setSourceContent(sourceFile, content);
          }
        });
        return generator;
      }
      /**
       * Add a single mapping from original source line and column to the generated
       * source's line and column for this source map being created. The mapping
       * object should have the following properties:
       *
       *   - generated: An object with the generated line and column positions.
       *   - original: An object with the original line and column positions.
       *   - source: The original source file (relative to the sourceRoot).
       *   - name: An optional original token name for this mapping.
       */
      addMapping(aArgs) {
        const generated = util.getArg(aArgs, "generated");
        const original = util.getArg(aArgs, "original", null);
        let source = util.getArg(aArgs, "source", null);
        let name = util.getArg(aArgs, "name", null);
        if (!this._skipValidation) {
          this._validateMapping(generated, original, source, name);
        }
        if (source != null) {
          source = String(source);
          if (!this._sources.has(source)) {
            this._sources.add(source);
          }
        }
        if (name != null) {
          name = String(name);
          if (!this._names.has(name)) {
            this._names.add(name);
          }
        }
        this._mappings.add({
          generatedLine: generated.line,
          generatedColumn: generated.column,
          originalLine: original && original.line,
          originalColumn: original && original.column,
          source,
          name
        });
      }
      /**
       * Set the source content for a source file.
       */
      setSourceContent(aSourceFile, aSourceContent) {
        let source = aSourceFile;
        if (this._sourceRoot != null) {
          source = util.relative(this._sourceRoot, source);
        }
        if (aSourceContent != null) {
          if (!this._sourcesContents) {
            this._sourcesContents = /* @__PURE__ */ Object.create(null);
          }
          this._sourcesContents[util.toSetString(source)] = aSourceContent;
        } else if (this._sourcesContents) {
          delete this._sourcesContents[util.toSetString(source)];
          if (Object.keys(this._sourcesContents).length === 0) {
            this._sourcesContents = null;
          }
        }
      }
      /**
       * Applies the mappings of a sub-source-map for a specific source file to the
       * source map being generated. Each mapping to the supplied source file is
       * rewritten using the supplied source map. Note: The resolution for the
       * resulting mappings is the minimium of this map and the supplied map.
       *
       * @param aSourceMapConsumer The source map to be applied.
       * @param aSourceFile Optional. The filename of the source file.
       *        If omitted, SourceMapConsumer's file property will be used.
       * @param aSourceMapPath Optional. The dirname of the path to the source map
       *        to be applied. If relative, it is relative to the SourceMapConsumer.
       *        This parameter is needed when the two source maps aren't in the same
       *        directory, and the source map to be applied contains relative source
       *        paths. If so, those relative source paths need to be rewritten
       *        relative to the SourceMapGenerator.
       */
      applySourceMap(aSourceMapConsumer, aSourceFile, aSourceMapPath) {
        let sourceFile = aSourceFile;
        if (aSourceFile == null) {
          if (aSourceMapConsumer.file == null) {
            throw new Error(
              `SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`
            );
          }
          sourceFile = aSourceMapConsumer.file;
        }
        const sourceRoot = this._sourceRoot;
        if (sourceRoot != null) {
          sourceFile = util.relative(sourceRoot, sourceFile);
        }
        const newSources = this._mappings.toArray().length > 0 ? new ArraySet() : this._sources;
        const newNames = new ArraySet();
        this._mappings.unsortedForEach(function(mapping) {
          if (mapping.source === sourceFile && mapping.originalLine != null) {
            const original = aSourceMapConsumer.originalPositionFor({
              line: mapping.originalLine,
              column: mapping.originalColumn
            });
            if (original.source != null) {
              mapping.source = original.source;
              if (aSourceMapPath != null) {
                mapping.source = util.join(aSourceMapPath, mapping.source);
              }
              if (sourceRoot != null) {
                mapping.source = util.relative(sourceRoot, mapping.source);
              }
              mapping.originalLine = original.line;
              mapping.originalColumn = original.column;
              if (original.name != null) {
                mapping.name = original.name;
              }
            }
          }
          const source = mapping.source;
          if (source != null && !newSources.has(source)) {
            newSources.add(source);
          }
          const name = mapping.name;
          if (name != null && !newNames.has(name)) {
            newNames.add(name);
          }
        }, this);
        this._sources = newSources;
        this._names = newNames;
        aSourceMapConsumer.sources.forEach(function(srcFile) {
          const content = aSourceMapConsumer.sourceContentFor(srcFile);
          if (content != null) {
            if (aSourceMapPath != null) {
              srcFile = util.join(aSourceMapPath, srcFile);
            }
            if (sourceRoot != null) {
              srcFile = util.relative(sourceRoot, srcFile);
            }
            this.setSourceContent(srcFile, content);
          }
        }, this);
      }
      /**
       * A mapping can have one of the three levels of data:
       *
       *   1. Just the generated position.
       *   2. The Generated position, original position, and original source.
       *   3. Generated and original position, original source, as well as a name
       *      token.
       *
       * To maintain consistency, we validate that any new mapping being added falls
       * in to one of these categories.
       */
      _validateMapping(aGenerated, aOriginal, aSource, aName) {
        if (aOriginal && typeof aOriginal.line !== "number" && typeof aOriginal.column !== "number") {
          throw new Error(
            "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values."
          );
        }
        if (aGenerated && "line" in aGenerated && "column" in aGenerated && aGenerated.line > 0 && aGenerated.column >= 0 && !aOriginal && !aSource && !aName) {
        } else if (aGenerated && "line" in aGenerated && "column" in aGenerated && aOriginal && "line" in aOriginal && "column" in aOriginal && aGenerated.line > 0 && aGenerated.column >= 0 && aOriginal.line > 0 && aOriginal.column >= 0 && aSource) {
        } else {
          throw new Error(
            "Invalid mapping: " + JSON.stringify({
              generated: aGenerated,
              source: aSource,
              original: aOriginal,
              name: aName
            })
          );
        }
      }
      /**
       * Serialize the accumulated mappings in to the stream of base 64 VLQs
       * specified by the source map format.
       */
      _serializeMappings() {
        let previousGeneratedColumn = 0;
        let previousGeneratedLine = 1;
        let previousOriginalColumn = 0;
        let previousOriginalLine = 0;
        let previousName = 0;
        let previousSource = 0;
        let result = "";
        let next;
        let mapping;
        let nameIdx;
        let sourceIdx;
        const mappings = this._mappings.toArray();
        for (let i = 0, len = mappings.length; i < len; i++) {
          mapping = mappings[i];
          next = "";
          if (mapping.generatedLine !== previousGeneratedLine) {
            previousGeneratedColumn = 0;
            while (mapping.generatedLine !== previousGeneratedLine) {
              next += ";";
              previousGeneratedLine++;
            }
          } else if (i > 0) {
            if (!util.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) {
              continue;
            }
            next += ",";
          }
          next += base64VLQ.encode(
            mapping.generatedColumn - previousGeneratedColumn
          );
          previousGeneratedColumn = mapping.generatedColumn;
          if (mapping.source != null) {
            sourceIdx = this._sources.indexOf(mapping.source);
            next += base64VLQ.encode(sourceIdx - previousSource);
            previousSource = sourceIdx;
            next += base64VLQ.encode(
              mapping.originalLine - 1 - previousOriginalLine
            );
            previousOriginalLine = mapping.originalLine - 1;
            next += base64VLQ.encode(
              mapping.originalColumn - previousOriginalColumn
            );
            previousOriginalColumn = mapping.originalColumn;
            if (mapping.name != null) {
              nameIdx = this._names.indexOf(mapping.name);
              next += base64VLQ.encode(nameIdx - previousName);
              previousName = nameIdx;
            }
          }
          result += next;
        }
        return result;
      }
      _generateSourcesContent(aSources, aSourceRoot) {
        return aSources.map(function(source) {
          if (!this._sourcesContents) {
            return null;
          }
          if (aSourceRoot != null) {
            source = util.relative(aSourceRoot, source);
          }
          const key = util.toSetString(source);
          return Object.prototype.hasOwnProperty.call(this._sourcesContents, key) ? this._sourcesContents[key] : null;
        }, this);
      }
      /**
       * Externalize the source map.
       */
      toJSON() {
        const map = {
          version: this._version,
          sources: this._sources.toArray(),
          names: this._names.toArray(),
          mappings: this._serializeMappings()
        };
        if (this._file != null) {
          map.file = this._file;
        }
        if (this._sourceRoot != null) {
          map.sourceRoot = this._sourceRoot;
        }
        if (this._sourcesContents) {
          map.sourcesContent = this._generateSourcesContent(
            map.sources,
            map.sourceRoot
          );
        }
        return map;
      }
      /**
       * Render the source map being generated to a string.
       */
      toString() {
        return JSON.stringify(this.toJSON());
      }
    };
    SourceMapGenerator.prototype._version = 3;
    exports2.SourceMapGenerator = SourceMapGenerator;
  }
});

// node_modules/source-map/lib/binary-search.js
var require_binary_search = __commonJS({
  "node_modules/source-map/lib/binary-search.js"(exports2) {
    exports2.GREATEST_LOWER_BOUND = 1;
    exports2.LEAST_UPPER_BOUND = 2;
    function recursiveSearch(aLow, aHigh, aNeedle, aHaystack, aCompare, aBias) {
      const mid = Math.floor((aHigh - aLow) / 2) + aLow;
      const cmp = aCompare(aNeedle, aHaystack[mid], true);
      if (cmp === 0) {
        return mid;
      } else if (cmp > 0) {
        if (aHigh - mid > 1) {
          return recursiveSearch(mid, aHigh, aNeedle, aHaystack, aCompare, aBias);
        }
        if (aBias === exports2.LEAST_UPPER_BOUND) {
          return aHigh < aHaystack.length ? aHigh : -1;
        }
        return mid;
      }
      if (mid - aLow > 1) {
        return recursiveSearch(aLow, mid, aNeedle, aHaystack, aCompare, aBias);
      }
      if (aBias == exports2.LEAST_UPPER_BOUND) {
        return mid;
      }
      return aLow < 0 ? -1 : aLow;
    }
    exports2.search = function search(aNeedle, aHaystack, aCompare, aBias) {
      if (aHaystack.length === 0) {
        return -1;
      }
      let index = recursiveSearch(
        -1,
        aHaystack.length,
        aNeedle,
        aHaystack,
        aCompare,
        aBias || exports2.GREATEST_LOWER_BOUND
      );
      if (index < 0) {
        return -1;
      }
      while (index - 1 >= 0) {
        if (aCompare(aHaystack[index], aHaystack[index - 1], true) !== 0) {
          break;
        }
        --index;
      }
      return index;
    };
  }
});

// node_modules/source-map/lib/read-wasm.js
var require_read_wasm = __commonJS({
  "node_modules/source-map/lib/read-wasm.js"(exports2, module2) {
    "use strict";
    var fs = require("fs");
    var path5 = require("path");
    module2.exports = function readWasm() {
      return new Promise((resolve4, reject) => {
        const wasmPath = path5.join(__dirname, "mappings.wasm");
        fs.readFile(wasmPath, null, (error, data) => {
          if (error) {
            reject(error);
            return;
          }
          resolve4(data.buffer);
        });
      });
    };
    module2.exports.initialize = (_) => {
      console.debug(
        "SourceMapConsumer.initialize is a no-op when running in node.js"
      );
    };
  }
});

// node_modules/source-map/lib/wasm.js
var require_wasm = __commonJS({
  "node_modules/source-map/lib/wasm.js"(exports2, module2) {
    var readWasm = require_read_wasm();
    function Mapping() {
      this.generatedLine = 0;
      this.generatedColumn = 0;
      this.lastGeneratedColumn = null;
      this.source = null;
      this.originalLine = null;
      this.originalColumn = null;
      this.name = null;
    }
    var cachedWasm = null;
    module2.exports = function wasm() {
      if (cachedWasm) {
        return cachedWasm;
      }
      const callbackStack = [];
      cachedWasm = readWasm().then((buffer) => {
        return WebAssembly.instantiate(buffer, {
          env: {
            mapping_callback(generatedLine, generatedColumn, hasLastGeneratedColumn, lastGeneratedColumn, hasOriginal, source, originalLine, originalColumn, hasName, name) {
              const mapping = new Mapping();
              mapping.generatedLine = generatedLine + 1;
              mapping.generatedColumn = generatedColumn;
              if (hasLastGeneratedColumn) {
                mapping.lastGeneratedColumn = lastGeneratedColumn - 1;
              }
              if (hasOriginal) {
                mapping.source = source;
                mapping.originalLine = originalLine + 1;
                mapping.originalColumn = originalColumn;
                if (hasName) {
                  mapping.name = name;
                }
              }
              callbackStack[callbackStack.length - 1](mapping);
            },
            start_all_generated_locations_for() {
              console.time("all_generated_locations_for");
            },
            end_all_generated_locations_for() {
              console.timeEnd("all_generated_locations_for");
            },
            start_compute_column_spans() {
              console.time("compute_column_spans");
            },
            end_compute_column_spans() {
              console.timeEnd("compute_column_spans");
            },
            start_generated_location_for() {
              console.time("generated_location_for");
            },
            end_generated_location_for() {
              console.timeEnd("generated_location_for");
            },
            start_original_location_for() {
              console.time("original_location_for");
            },
            end_original_location_for() {
              console.timeEnd("original_location_for");
            },
            start_parse_mappings() {
              console.time("parse_mappings");
            },
            end_parse_mappings() {
              console.timeEnd("parse_mappings");
            },
            start_sort_by_generated_location() {
              console.time("sort_by_generated_location");
            },
            end_sort_by_generated_location() {
              console.timeEnd("sort_by_generated_location");
            },
            start_sort_by_original_location() {
              console.time("sort_by_original_location");
            },
            end_sort_by_original_location() {
              console.timeEnd("sort_by_original_location");
            }
          }
        });
      }).then((Wasm) => {
        return {
          exports: Wasm.instance.exports,
          withMappingCallback: (mappingCallback, f) => {
            callbackStack.push(mappingCallback);
            try {
              f();
            } finally {
              callbackStack.pop();
            }
          }
        };
      }).then(null, (e) => {
        cachedWasm = null;
        throw e;
      });
      return cachedWasm;
    };
  }
});

// node_modules/source-map/lib/source-map-consumer.js
var require_source_map_consumer = __commonJS({
  "node_modules/source-map/lib/source-map-consumer.js"(exports2) {
    var util = require_util();
    var binarySearch = require_binary_search();
    var ArraySet = require_array_set().ArraySet;
    var base64VLQ = require_base64_vlq();
    var readWasm = require_read_wasm();
    var wasm = require_wasm();
    var INTERNAL = Symbol("smcInternal");
    var SourceMapConsumer = class _SourceMapConsumer {
      constructor(aSourceMap, aSourceMapURL) {
        if (aSourceMap == INTERNAL) {
          return Promise.resolve(this);
        }
        return _factory(aSourceMap, aSourceMapURL);
      }
      static initialize(opts) {
        readWasm.initialize(opts["lib/mappings.wasm"]);
      }
      static fromSourceMap(aSourceMap, aSourceMapURL) {
        return _factoryBSM(aSourceMap, aSourceMapURL);
      }
      /**
       * Construct a new `SourceMapConsumer` from `rawSourceMap` and `sourceMapUrl`
       * (see the `SourceMapConsumer` constructor for details. Then, invoke the `async
       * function f(SourceMapConsumer) -> T` with the newly constructed consumer, wait
       * for `f` to complete, call `destroy` on the consumer, and return `f`'s return
       * value.
       *
       * You must not use the consumer after `f` completes!
       *
       * By using `with`, you do not have to remember to manually call `destroy` on
       * the consumer, since it will be called automatically once `f` completes.
       *
       * ```js
       * const xSquared = await SourceMapConsumer.with(
       *   myRawSourceMap,
       *   null,
       *   async function (consumer) {
       *     // Use `consumer` inside here and don't worry about remembering
       *     // to call `destroy`.
       *
       *     const x = await whatever(consumer);
       *     return x * x;
       *   }
       * );
       *
       * // You may not use that `consumer` anymore out here; it has
       * // been destroyed. But you can use `xSquared`.
       * console.log(xSquared);
       * ```
       */
      static async with(rawSourceMap, sourceMapUrl, f) {
        const consumer = await new _SourceMapConsumer(rawSourceMap, sourceMapUrl);
        try {
          return await f(consumer);
        } finally {
          consumer.destroy();
        }
      }
      /**
       * Iterate over each mapping between an original source/line/column and a
       * generated line/column in this source map.
       *
       * @param Function aCallback
       *        The function that is called with each mapping.
       * @param Object aContext
       *        Optional. If specified, this object will be the value of `this` every
       *        time that `aCallback` is called.
       * @param aOrder
       *        Either `SourceMapConsumer.GENERATED_ORDER` or
       *        `SourceMapConsumer.ORIGINAL_ORDER`. Specifies whether you want to
       *        iterate over the mappings sorted by the generated file's line/column
       *        order or the original's source/line/column order, respectively. Defaults to
       *        `SourceMapConsumer.GENERATED_ORDER`.
       */
      eachMapping(aCallback, aContext, aOrder) {
        throw new Error("Subclasses must implement eachMapping");
      }
      /**
       * Returns all generated line and column information for the original source,
       * line, and column provided. If no column is provided, returns all mappings
       * corresponding to a either the line we are searching for or the next
       * closest line that has any mappings. Otherwise, returns all mappings
       * corresponding to the given line and either the column we are searching for
       * or the next closest column that has any offsets.
       *
       * The only argument is an object with the following properties:
       *
       *   - source: The filename of the original source.
       *   - line: The line number in the original source.  The line number is 1-based.
       *   - column: Optional. the column number in the original source.
       *    The column number is 0-based.
       *
       * and an array of objects is returned, each with the following properties:
       *
       *   - line: The line number in the generated source, or null.  The
       *    line number is 1-based.
       *   - column: The column number in the generated source, or null.
       *    The column number is 0-based.
       */
      allGeneratedPositionsFor(aArgs) {
        throw new Error("Subclasses must implement allGeneratedPositionsFor");
      }
      destroy() {
        throw new Error("Subclasses must implement destroy");
      }
    };
    SourceMapConsumer.prototype._version = 3;
    SourceMapConsumer.GENERATED_ORDER = 1;
    SourceMapConsumer.ORIGINAL_ORDER = 2;
    SourceMapConsumer.GREATEST_LOWER_BOUND = 1;
    SourceMapConsumer.LEAST_UPPER_BOUND = 2;
    exports2.SourceMapConsumer = SourceMapConsumer;
    var BasicSourceMapConsumer = class _BasicSourceMapConsumer extends SourceMapConsumer {
      constructor(aSourceMap, aSourceMapURL) {
        return super(INTERNAL).then((that) => {
          let sourceMap = aSourceMap;
          if (typeof aSourceMap === "string") {
            sourceMap = util.parseSourceMapInput(aSourceMap);
          }
          const version = util.getArg(sourceMap, "version");
          const sources = util.getArg(sourceMap, "sources").map(String);
          const names = util.getArg(sourceMap, "names", []);
          const sourceRoot = util.getArg(sourceMap, "sourceRoot", null);
          const sourcesContent = util.getArg(sourceMap, "sourcesContent", null);
          const mappings = util.getArg(sourceMap, "mappings");
          const file = util.getArg(sourceMap, "file", null);
          const x_google_ignoreList = util.getArg(
            sourceMap,
            "x_google_ignoreList",
            null
          );
          if (version != that._version) {
            throw new Error("Unsupported version: " + version);
          }
          that._sourceLookupCache = /* @__PURE__ */ new Map();
          that._names = ArraySet.fromArray(names.map(String), true);
          that._sources = ArraySet.fromArray(sources, true);
          that._absoluteSources = ArraySet.fromArray(
            that._sources.toArray().map(function(s) {
              return util.computeSourceURL(sourceRoot, s, aSourceMapURL);
            }),
            true
          );
          that.sourceRoot = sourceRoot;
          that.sourcesContent = sourcesContent;
          that._mappings = mappings;
          that._sourceMapURL = aSourceMapURL;
          that.file = file;
          that.x_google_ignoreList = x_google_ignoreList;
          that._computedColumnSpans = false;
          that._mappingsPtr = 0;
          that._wasm = null;
          return wasm().then((w) => {
            that._wasm = w;
            return that;
          });
        });
      }
      /**
       * Utility function to find the index of a source.  Returns -1 if not
       * found.
       */
      _findSourceIndex(aSource) {
        const cachedIndex = this._sourceLookupCache.get(aSource);
        if (typeof cachedIndex === "number") {
          return cachedIndex;
        }
        const sourceAsMapRelative = util.computeSourceURL(
          null,
          aSource,
          this._sourceMapURL
        );
        if (this._absoluteSources.has(sourceAsMapRelative)) {
          const index = this._absoluteSources.indexOf(sourceAsMapRelative);
          this._sourceLookupCache.set(aSource, index);
          return index;
        }
        const sourceAsSourceRootRelative = util.computeSourceURL(
          this.sourceRoot,
          aSource,
          this._sourceMapURL
        );
        if (this._absoluteSources.has(sourceAsSourceRootRelative)) {
          const index = this._absoluteSources.indexOf(sourceAsSourceRootRelative);
          this._sourceLookupCache.set(aSource, index);
          return index;
        }
        return -1;
      }
      /**
       * Create a BasicSourceMapConsumer from a SourceMapGenerator.
       *
       * @param SourceMapGenerator aSourceMap
       *        The source map that will be consumed.
       * @param String aSourceMapURL
       *        The URL at which the source map can be found (optional)
       * @returns BasicSourceMapConsumer
       */
      static fromSourceMap(aSourceMap, aSourceMapURL) {
        return new _BasicSourceMapConsumer(aSourceMap.toString());
      }
      get sources() {
        return this._absoluteSources.toArray();
      }
      _getMappingsPtr() {
        if (this._mappingsPtr === 0) {
          this._parseMappings();
        }
        return this._mappingsPtr;
      }
      /**
       * Parse the mappings in a string in to a data structure which we can easily
       * query (the ordered arrays in the `this.__generatedMappings` and
       * `this.__originalMappings` properties).
       */
      _parseMappings() {
        const aStr = this._mappings;
        const size = aStr.length;
        const mappingsBufPtr = this._wasm.exports.allocate_mappings(size) >>> 0;
        const mappingsBuf = new Uint8Array(
          this._wasm.exports.memory.buffer,
          mappingsBufPtr,
          size
        );
        for (let i = 0; i < size; i++) {
          mappingsBuf[i] = aStr.charCodeAt(i);
        }
        const mappingsPtr = this._wasm.exports.parse_mappings(mappingsBufPtr);
        if (!mappingsPtr) {
          const error = this._wasm.exports.get_last_error();
          let msg = `Error parsing mappings (code ${error}): `;
          switch (error) {
            case 1:
              msg += "the mappings contained a negative line, column, source index, or name index";
              break;
            case 2:
              msg += "the mappings contained a number larger than 2**32";
              break;
            case 3:
              msg += "reached EOF while in the middle of parsing a VLQ";
              break;
            case 4:
              msg += "invalid base 64 character while parsing a VLQ";
              break;
            default:
              msg += "unknown error code";
              break;
          }
          throw new Error(msg);
        }
        this._mappingsPtr = mappingsPtr;
      }
      eachMapping(aCallback, aContext, aOrder) {
        const context = aContext || null;
        const order = aOrder || SourceMapConsumer.GENERATED_ORDER;
        this._wasm.withMappingCallback(
          (mapping) => {
            if (mapping.source !== null) {
              mapping.source = this._absoluteSources.at(mapping.source);
              if (mapping.name !== null) {
                mapping.name = this._names.at(mapping.name);
              }
            }
            if (this._computedColumnSpans && mapping.lastGeneratedColumn === null) {
              mapping.lastGeneratedColumn = Infinity;
            }
            aCallback.call(context, mapping);
          },
          () => {
            switch (order) {
              case SourceMapConsumer.GENERATED_ORDER:
                this._wasm.exports.by_generated_location(this._getMappingsPtr());
                break;
              case SourceMapConsumer.ORIGINAL_ORDER:
                this._wasm.exports.by_original_location(this._getMappingsPtr());
                break;
              default:
                throw new Error("Unknown order of iteration.");
            }
          }
        );
      }
      allGeneratedPositionsFor(aArgs) {
        let source = util.getArg(aArgs, "source");
        const originalLine = util.getArg(aArgs, "line");
        const originalColumn = aArgs.column || 0;
        source = this._findSourceIndex(source);
        if (source < 0) {
          return [];
        }
        if (originalLine < 1) {
          throw new Error("Line numbers must be >= 1");
        }
        if (originalColumn < 0) {
          throw new Error("Column numbers must be >= 0");
        }
        const mappings = [];
        this._wasm.withMappingCallback(
          (m) => {
            let lastColumn = m.lastGeneratedColumn;
            if (this._computedColumnSpans && lastColumn === null) {
              lastColumn = Infinity;
            }
            mappings.push({
              line: m.generatedLine,
              column: m.generatedColumn,
              lastColumn
            });
          },
          () => {
            this._wasm.exports.all_generated_locations_for(
              this._getMappingsPtr(),
              source,
              originalLine - 1,
              "column" in aArgs,
              originalColumn
            );
          }
        );
        return mappings;
      }
      destroy() {
        if (this._mappingsPtr !== 0) {
          this._wasm.exports.free_mappings(this._mappingsPtr);
          this._mappingsPtr = 0;
        }
      }
      /**
       * Compute the last column for each generated mapping. The last column is
       * inclusive.
       */
      computeColumnSpans() {
        if (this._computedColumnSpans) {
          return;
        }
        this._wasm.exports.compute_column_spans(this._getMappingsPtr());
        this._computedColumnSpans = true;
      }
      /**
       * Returns the original source, line, and column information for the generated
       * source's line and column positions provided. The only argument is an object
       * with the following properties:
       *
       *   - line: The line number in the generated source.  The line number
       *     is 1-based.
       *   - column: The column number in the generated source.  The column
       *     number is 0-based.
       *   - bias: Either 'SourceMapConsumer.GREATEST_LOWER_BOUND' or
       *     'SourceMapConsumer.LEAST_UPPER_BOUND'. Specifies whether to return the
       *     closest element that is smaller than or greater than the one we are
       *     searching for, respectively, if the exact element cannot be found.
       *     Defaults to 'SourceMapConsumer.GREATEST_LOWER_BOUND'.
       *
       * and an object is returned with the following properties:
       *
       *   - source: The original source file, or null.
       *   - line: The line number in the original source, or null.  The
       *     line number is 1-based.
       *   - column: The column number in the original source, or null.  The
       *     column number is 0-based.
       *   - name: The original identifier, or null.
       */
      originalPositionFor(aArgs) {
        const needle = {
          generatedLine: util.getArg(aArgs, "line"),
          generatedColumn: util.getArg(aArgs, "column")
        };
        if (needle.generatedLine < 1) {
          throw new Error("Line numbers must be >= 1");
        }
        if (needle.generatedColumn < 0) {
          throw new Error("Column numbers must be >= 0");
        }
        let bias = util.getArg(
          aArgs,
          "bias",
          SourceMapConsumer.GREATEST_LOWER_BOUND
        );
        if (bias == null) {
          bias = SourceMapConsumer.GREATEST_LOWER_BOUND;
        }
        let mapping;
        this._wasm.withMappingCallback(
          (m) => mapping = m,
          () => {
            this._wasm.exports.original_location_for(
              this._getMappingsPtr(),
              needle.generatedLine - 1,
              needle.generatedColumn,
              bias
            );
          }
        );
        if (mapping) {
          if (mapping.generatedLine === needle.generatedLine) {
            let source = util.getArg(mapping, "source", null);
            if (source !== null) {
              source = this._absoluteSources.at(source);
            }
            let name = util.getArg(mapping, "name", null);
            if (name !== null) {
              name = this._names.at(name);
            }
            return {
              source,
              line: util.getArg(mapping, "originalLine", null),
              column: util.getArg(mapping, "originalColumn", null),
              name
            };
          }
        }
        return {
          source: null,
          line: null,
          column: null,
          name: null
        };
      }
      /**
       * Return true if we have the source content for every source in the source
       * map, false otherwise.
       */
      hasContentsOfAllSources() {
        if (!this.sourcesContent) {
          return false;
        }
        return this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(sc) {
          return sc == null;
        });
      }
      /**
       * Returns the original source content. The only argument is the url of the
       * original source file. Returns null if no original source content is
       * available.
       */
      sourceContentFor(aSource, nullOnMissing) {
        if (!this.sourcesContent) {
          return null;
        }
        const index = this._findSourceIndex(aSource);
        if (index >= 0) {
          return this.sourcesContent[index];
        }
        if (nullOnMissing) {
          return null;
        }
        throw new Error('"' + aSource + '" is not in the SourceMap.');
      }
      /**
       * Returns the generated line and column information for the original source,
       * line, and column positions provided. The only argument is an object with
       * the following properties:
       *
       *   - source: The filename of the original source.
       *   - line: The line number in the original source.  The line number
       *     is 1-based.
       *   - column: The column number in the original source.  The column
       *     number is 0-based.
       *   - bias: Either 'SourceMapConsumer.GREATEST_LOWER_BOUND' or
       *     'SourceMapConsumer.LEAST_UPPER_BOUND'. Specifies whether to return the
       *     closest element that is smaller than or greater than the one we are
       *     searching for, respectively, if the exact element cannot be found.
       *     Defaults to 'SourceMapConsumer.GREATEST_LOWER_BOUND'.
       *
       * and an object is returned with the following properties:
       *
       *   - line: The line number in the generated source, or null.  The
       *     line number is 1-based.
       *   - column: The column number in the generated source, or null.
       *     The column number is 0-based.
       */
      generatedPositionFor(aArgs) {
        let source = util.getArg(aArgs, "source");
        source = this._findSourceIndex(source);
        if (source < 0) {
          return {
            line: null,
            column: null,
            lastColumn: null
          };
        }
        const needle = {
          source,
          originalLine: util.getArg(aArgs, "line"),
          originalColumn: util.getArg(aArgs, "column")
        };
        if (needle.originalLine < 1) {
          throw new Error("Line numbers must be >= 1");
        }
        if (needle.originalColumn < 0) {
          throw new Error("Column numbers must be >= 0");
        }
        let bias = util.getArg(
          aArgs,
          "bias",
          SourceMapConsumer.GREATEST_LOWER_BOUND
        );
        if (bias == null) {
          bias = SourceMapConsumer.GREATEST_LOWER_BOUND;
        }
        let mapping;
        this._wasm.withMappingCallback(
          (m) => mapping = m,
          () => {
            this._wasm.exports.generated_location_for(
              this._getMappingsPtr(),
              needle.source,
              needle.originalLine - 1,
              needle.originalColumn,
              bias
            );
          }
        );
        if (mapping) {
          if (mapping.source === needle.source) {
            let lastColumn = mapping.lastGeneratedColumn;
            if (this._computedColumnSpans && lastColumn === null) {
              lastColumn = Infinity;
            }
            return {
              line: util.getArg(mapping, "generatedLine", null),
              column: util.getArg(mapping, "generatedColumn", null),
              lastColumn
            };
          }
        }
        return {
          line: null,
          column: null,
          lastColumn: null
        };
      }
    };
    BasicSourceMapConsumer.prototype.consumer = SourceMapConsumer;
    exports2.BasicSourceMapConsumer = BasicSourceMapConsumer;
    var IndexedSourceMapConsumer = class extends SourceMapConsumer {
      constructor(aSourceMap, aSourceMapURL) {
        return super(INTERNAL).then((that) => {
          let sourceMap = aSourceMap;
          if (typeof aSourceMap === "string") {
            sourceMap = util.parseSourceMapInput(aSourceMap);
          }
          const version = util.getArg(sourceMap, "version");
          const sections = util.getArg(sourceMap, "sections");
          if (version != that._version) {
            throw new Error("Unsupported version: " + version);
          }
          let lastOffset = {
            line: -1,
            column: 0
          };
          return Promise.all(
            sections.map((s) => {
              if (s.url) {
                throw new Error(
                  "Support for url field in sections not implemented."
                );
              }
              const offset = util.getArg(s, "offset");
              const offsetLine = util.getArg(offset, "line");
              const offsetColumn = util.getArg(offset, "column");
              if (offsetLine < lastOffset.line || offsetLine === lastOffset.line && offsetColumn < lastOffset.column) {
                throw new Error(
                  "Section offsets must be ordered and non-overlapping."
                );
              }
              lastOffset = offset;
              const cons = new SourceMapConsumer(
                util.getArg(s, "map"),
                aSourceMapURL
              );
              return cons.then((consumer) => {
                return {
                  generatedOffset: {
                    // The offset fields are 0-based, but we use 1-based indices when
                    // encoding/decoding from VLQ.
                    generatedLine: offsetLine + 1,
                    generatedColumn: offsetColumn + 1
                  },
                  consumer
                };
              });
            })
          ).then((s) => {
            that._sections = s;
            return that;
          });
        });
      }
      /**
       * The list of original sources.
       */
      get sources() {
        const sources = [];
        for (let i = 0; i < this._sections.length; i++) {
          for (let j = 0; j < this._sections[i].consumer.sources.length; j++) {
            sources.push(this._sections[i].consumer.sources[j]);
          }
        }
        return sources;
      }
      /**
       * Returns the original source, line, and column information for the generated
       * source's line and column positions provided. The only argument is an object
       * with the following properties:
       *
       *   - line: The line number in the generated source.  The line number
       *     is 1-based.
       *   - column: The column number in the generated source.  The column
       *     number is 0-based.
       *
       * and an object is returned with the following properties:
       *
       *   - source: The original source file, or null.
       *   - line: The line number in the original source, or null.  The
       *     line number is 1-based.
       *   - column: The column number in the original source, or null.  The
       *     column number is 0-based.
       *   - name: The original identifier, or null.
       */
      originalPositionFor(aArgs) {
        const needle = {
          generatedLine: util.getArg(aArgs, "line"),
          generatedColumn: util.getArg(aArgs, "column")
        };
        const sectionIndex = binarySearch.search(
          needle,
          this._sections,
          function(aNeedle, section2) {
            const cmp = aNeedle.generatedLine - section2.generatedOffset.generatedLine;
            if (cmp) {
              return cmp;
            }
            return aNeedle.generatedColumn - (section2.generatedOffset.generatedColumn - 1);
          }
        );
        const section = this._sections[sectionIndex];
        if (!section) {
          return {
            source: null,
            line: null,
            column: null,
            name: null
          };
        }
        return section.consumer.originalPositionFor({
          line: needle.generatedLine - (section.generatedOffset.generatedLine - 1),
          column: needle.generatedColumn - (section.generatedOffset.generatedLine === needle.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
          bias: aArgs.bias
        });
      }
      /**
       * Return true if we have the source content for every source in the source
       * map, false otherwise.
       */
      hasContentsOfAllSources() {
        return this._sections.every(function(s) {
          return s.consumer.hasContentsOfAllSources();
        });
      }
      /**
       * Returns the original source content. The only argument is the url of the
       * original source file. Returns null if no original source content is
       * available.
       */
      sourceContentFor(aSource, nullOnMissing) {
        for (let i = 0; i < this._sections.length; i++) {
          const section = this._sections[i];
          const content = section.consumer.sourceContentFor(aSource, true);
          if (content) {
            return content;
          }
        }
        if (nullOnMissing) {
          return null;
        }
        throw new Error('"' + aSource + '" is not in the SourceMap.');
      }
      _findSectionIndex(source) {
        for (let i = 0; i < this._sections.length; i++) {
          const { consumer } = this._sections[i];
          if (consumer._findSourceIndex(source) !== -1) {
            return i;
          }
        }
        return -1;
      }
      /**
       * Returns the generated line and column information for the original source,
       * line, and column positions provided. The only argument is an object with
       * the following properties:
       *
       *   - source: The filename of the original source.
       *   - line: The line number in the original source.  The line number
       *     is 1-based.
       *   - column: The column number in the original source.  The column
       *     number is 0-based.
       *
       * and an object is returned with the following properties:
       *
       *   - line: The line number in the generated source, or null.  The
       *     line number is 1-based.
       *   - column: The column number in the generated source, or null.
       *     The column number is 0-based.
       */
      generatedPositionFor(aArgs) {
        const index = this._findSectionIndex(util.getArg(aArgs, "source"));
        const section = index >= 0 ? this._sections[index] : null;
        const nextSection = index >= 0 && index + 1 < this._sections.length ? this._sections[index + 1] : null;
        const generatedPosition = section && section.consumer.generatedPositionFor(aArgs);
        if (generatedPosition && generatedPosition.line !== null) {
          const lineShift = section.generatedOffset.generatedLine - 1;
          const columnShift = section.generatedOffset.generatedColumn - 1;
          if (generatedPosition.line === 1) {
            generatedPosition.column += columnShift;
            if (typeof generatedPosition.lastColumn === "number") {
              generatedPosition.lastColumn += columnShift;
            }
          }
          if (generatedPosition.lastColumn === Infinity && nextSection && generatedPosition.line === nextSection.generatedOffset.generatedLine) {
            generatedPosition.lastColumn = nextSection.generatedOffset.generatedColumn - 2;
          }
          generatedPosition.line += lineShift;
          return generatedPosition;
        }
        return {
          line: null,
          column: null,
          lastColumn: null
        };
      }
      allGeneratedPositionsFor(aArgs) {
        const index = this._findSectionIndex(util.getArg(aArgs, "source"));
        const section = index >= 0 ? this._sections[index] : null;
        const nextSection = index >= 0 && index + 1 < this._sections.length ? this._sections[index + 1] : null;
        if (!section) return [];
        return section.consumer.allGeneratedPositionsFor(aArgs).map((generatedPosition) => {
          const lineShift = section.generatedOffset.generatedLine - 1;
          const columnShift = section.generatedOffset.generatedColumn - 1;
          if (generatedPosition.line === 1) {
            generatedPosition.column += columnShift;
            if (typeof generatedPosition.lastColumn === "number") {
              generatedPosition.lastColumn += columnShift;
            }
          }
          if (generatedPosition.lastColumn === Infinity && nextSection && generatedPosition.line === nextSection.generatedOffset.generatedLine) {
            generatedPosition.lastColumn = nextSection.generatedOffset.generatedColumn - 2;
          }
          generatedPosition.line += lineShift;
          return generatedPosition;
        });
      }
      eachMapping(aCallback, aContext, aOrder) {
        this._sections.forEach((section, index) => {
          const nextSection = index + 1 < this._sections.length ? this._sections[index + 1] : null;
          const { generatedOffset } = section;
          const lineShift = generatedOffset.generatedLine - 1;
          const columnShift = generatedOffset.generatedColumn - 1;
          section.consumer.eachMapping(
            function(mapping) {
              if (mapping.generatedLine === 1) {
                mapping.generatedColumn += columnShift;
                if (typeof mapping.lastGeneratedColumn === "number") {
                  mapping.lastGeneratedColumn += columnShift;
                }
              }
              if (mapping.lastGeneratedColumn === Infinity && nextSection && mapping.generatedLine === nextSection.generatedOffset.generatedLine) {
                mapping.lastGeneratedColumn = nextSection.generatedOffset.generatedColumn - 2;
              }
              mapping.generatedLine += lineShift;
              aCallback.call(this, mapping);
            },
            aContext,
            aOrder
          );
        });
      }
      computeColumnSpans() {
        for (let i = 0; i < this._sections.length; i++) {
          this._sections[i].consumer.computeColumnSpans();
        }
      }
      destroy() {
        for (let i = 0; i < this._sections.length; i++) {
          this._sections[i].consumer.destroy();
        }
      }
    };
    exports2.IndexedSourceMapConsumer = IndexedSourceMapConsumer;
    function _factory(aSourceMap, aSourceMapURL) {
      let sourceMap = aSourceMap;
      if (typeof aSourceMap === "string") {
        sourceMap = util.parseSourceMapInput(aSourceMap);
      }
      const consumer = sourceMap.sections != null ? new IndexedSourceMapConsumer(sourceMap, aSourceMapURL) : new BasicSourceMapConsumer(sourceMap, aSourceMapURL);
      return Promise.resolve(consumer);
    }
    function _factoryBSM(aSourceMap, aSourceMapURL) {
      return BasicSourceMapConsumer.fromSourceMap(aSourceMap, aSourceMapURL);
    }
  }
});

// node_modules/source-map/lib/source-node.js
var require_source_node = __commonJS({
  "node_modules/source-map/lib/source-node.js"(exports2) {
    var SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
    var util = require_util();
    var REGEX_NEWLINE = /(\r?\n)/;
    var NEWLINE_CODE = 10;
    var isSourceNode = "$$$isSourceNode$$$";
    var SourceNode = class _SourceNode {
      constructor(aLine, aColumn, aSource, aChunks, aName) {
        this.children = [];
        this.sourceContents = {};
        this.line = aLine == null ? null : aLine;
        this.column = aColumn == null ? null : aColumn;
        this.source = aSource == null ? null : aSource;
        this.name = aName == null ? null : aName;
        this[isSourceNode] = true;
        if (aChunks != null) this.add(aChunks);
      }
      /**
       * Creates a SourceNode from generated code and a SourceMapConsumer.
       *
       * @param aGeneratedCode The generated code
       * @param aSourceMapConsumer The SourceMap for the generated code
       * @param aRelativePath Optional. The path that relative sources in the
       *        SourceMapConsumer should be relative to.
       */
      static fromStringWithSourceMap(aGeneratedCode, aSourceMapConsumer, aRelativePath) {
        const node = new _SourceNode();
        const remainingLines = aGeneratedCode.split(REGEX_NEWLINE);
        let remainingLinesIndex = 0;
        const shiftNextLine = function() {
          const lineContents = getNextLine();
          const newLine = getNextLine() || "";
          return lineContents + newLine;
          function getNextLine() {
            return remainingLinesIndex < remainingLines.length ? remainingLines[remainingLinesIndex++] : void 0;
          }
        };
        let lastGeneratedLine = 1, lastGeneratedColumn = 0;
        let lastMapping = null;
        let nextLine;
        aSourceMapConsumer.eachMapping(function(mapping) {
          if (lastMapping !== null) {
            if (lastGeneratedLine < mapping.generatedLine) {
              addMappingWithCode(lastMapping, shiftNextLine());
              lastGeneratedLine++;
              lastGeneratedColumn = 0;
            } else {
              nextLine = remainingLines[remainingLinesIndex] || "";
              const code = nextLine.substr(
                0,
                mapping.generatedColumn - lastGeneratedColumn
              );
              remainingLines[remainingLinesIndex] = nextLine.substr(
                mapping.generatedColumn - lastGeneratedColumn
              );
              lastGeneratedColumn = mapping.generatedColumn;
              addMappingWithCode(lastMapping, code);
              lastMapping = mapping;
              return;
            }
          }
          while (lastGeneratedLine < mapping.generatedLine) {
            node.add(shiftNextLine());
            lastGeneratedLine++;
          }
          if (lastGeneratedColumn < mapping.generatedColumn) {
            nextLine = remainingLines[remainingLinesIndex] || "";
            node.add(nextLine.substr(0, mapping.generatedColumn));
            remainingLines[remainingLinesIndex] = nextLine.substr(
              mapping.generatedColumn
            );
            lastGeneratedColumn = mapping.generatedColumn;
          }
          lastMapping = mapping;
        }, this);
        if (remainingLinesIndex < remainingLines.length) {
          if (lastMapping) {
            addMappingWithCode(lastMapping, shiftNextLine());
          }
          node.add(remainingLines.splice(remainingLinesIndex).join(""));
        }
        aSourceMapConsumer.sources.forEach(function(sourceFile) {
          const content = aSourceMapConsumer.sourceContentFor(sourceFile);
          if (content != null) {
            if (aRelativePath != null) {
              sourceFile = util.join(aRelativePath, sourceFile);
            }
            node.setSourceContent(sourceFile, content);
          }
        });
        return node;
        function addMappingWithCode(mapping, code) {
          if (mapping === null || mapping.source === void 0) {
            node.add(code);
          } else {
            const source = aRelativePath ? util.join(aRelativePath, mapping.source) : mapping.source;
            node.add(
              new _SourceNode(
                mapping.originalLine,
                mapping.originalColumn,
                source,
                code,
                mapping.name
              )
            );
          }
        }
      }
      /**
       * Add a chunk of generated JS to this source node.
       *
       * @param aChunk A string snippet of generated JS code, another instance of
       *        SourceNode, or an array where each member is one of those things.
       */
      add(aChunk) {
        if (Array.isArray(aChunk)) {
          aChunk.forEach(function(chunk) {
            this.add(chunk);
          }, this);
        } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
          if (aChunk) {
            this.children.push(aChunk);
          }
        } else {
          throw new TypeError(
            "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk
          );
        }
        return this;
      }
      /**
       * Add a chunk of generated JS to the beginning of this source node.
       *
       * @param aChunk A string snippet of generated JS code, another instance of
       *        SourceNode, or an array where each member is one of those things.
       */
      prepend(aChunk) {
        if (Array.isArray(aChunk)) {
          for (let i = aChunk.length - 1; i >= 0; i--) {
            this.prepend(aChunk[i]);
          }
        } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
          this.children.unshift(aChunk);
        } else {
          throw new TypeError(
            "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk
          );
        }
        return this;
      }
      /**
       * Walk over the tree of JS snippets in this node and its children. The
       * walking function is called once for each snippet of JS and is passed that
       * snippet and the its original associated source's line/column location.
       *
       * @param aFn The traversal function.
       */
      walk(aFn) {
        let chunk;
        for (let i = 0, len = this.children.length; i < len; i++) {
          chunk = this.children[i];
          if (chunk[isSourceNode]) {
            chunk.walk(aFn);
          } else if (chunk !== "") {
            aFn(chunk, {
              source: this.source,
              line: this.line,
              column: this.column,
              name: this.name
            });
          }
        }
      }
      /**
       * Like `String.prototype.join` except for SourceNodes. Inserts `aStr` between
       * each of `this.children`.
       *
       * @param aSep The separator.
       */
      join(aSep) {
        let newChildren;
        let i;
        const len = this.children.length;
        if (len > 0) {
          newChildren = [];
          for (i = 0; i < len - 1; i++) {
            newChildren.push(this.children[i]);
            newChildren.push(aSep);
          }
          newChildren.push(this.children[i]);
          this.children = newChildren;
        }
        return this;
      }
      /**
       * Call String.prototype.replace on the very right-most source snippet. Useful
       * for trimming whitespace from the end of a source node, etc.
       *
       * @param aPattern The pattern to replace.
       * @param aReplacement The thing to replace the pattern with.
       */
      replaceRight(aPattern, aReplacement) {
        const lastChild = this.children[this.children.length - 1];
        if (lastChild[isSourceNode]) {
          lastChild.replaceRight(aPattern, aReplacement);
        } else if (typeof lastChild === "string") {
          this.children[this.children.length - 1] = lastChild.replace(
            aPattern,
            aReplacement
          );
        } else {
          this.children.push("".replace(aPattern, aReplacement));
        }
        return this;
      }
      /**
       * Set the source content for a source file. This will be added to the SourceMapGenerator
       * in the sourcesContent field.
       *
       * @param aSourceFile The filename of the source file
       * @param aSourceContent The content of the source file
       */
      setSourceContent(aSourceFile, aSourceContent) {
        this.sourceContents[util.toSetString(aSourceFile)] = aSourceContent;
      }
      /**
       * Walk over the tree of SourceNodes. The walking function is called for each
       * source file content and is passed the filename and source content.
       *
       * @param aFn The traversal function.
       */
      walkSourceContents(aFn) {
        for (let i = 0, len = this.children.length; i < len; i++) {
          if (this.children[i][isSourceNode]) {
            this.children[i].walkSourceContents(aFn);
          }
        }
        const sources = Object.keys(this.sourceContents);
        for (let i = 0, len = sources.length; i < len; i++) {
          aFn(util.fromSetString(sources[i]), this.sourceContents[sources[i]]);
        }
      }
      /**
       * Return the string representation of this source node. Walks over the tree
       * and concatenates all the various snippets together to one string.
       */
      toString() {
        let str = "";
        this.walk(function(chunk) {
          str += chunk;
        });
        return str;
      }
      /**
       * Returns the string representation of this source node along with a source
       * map.
       */
      toStringWithSourceMap(aArgs) {
        const generated = {
          code: "",
          line: 1,
          column: 0
        };
        const map = new SourceMapGenerator(aArgs);
        let sourceMappingActive = false;
        let lastOriginalSource = null;
        let lastOriginalLine = null;
        let lastOriginalColumn = null;
        let lastOriginalName = null;
        this.walk(function(chunk, original) {
          generated.code += chunk;
          if (original.source !== null && original.line !== null && original.column !== null) {
            if (lastOriginalSource !== original.source || lastOriginalLine !== original.line || lastOriginalColumn !== original.column || lastOriginalName !== original.name) {
              map.addMapping({
                source: original.source,
                original: {
                  line: original.line,
                  column: original.column
                },
                generated: {
                  line: generated.line,
                  column: generated.column
                },
                name: original.name
              });
            }
            lastOriginalSource = original.source;
            lastOriginalLine = original.line;
            lastOriginalColumn = original.column;
            lastOriginalName = original.name;
            sourceMappingActive = true;
          } else if (sourceMappingActive) {
            map.addMapping({
              generated: {
                line: generated.line,
                column: generated.column
              }
            });
            lastOriginalSource = null;
            sourceMappingActive = false;
          }
          for (let idx = 0, length = chunk.length; idx < length; idx++) {
            if (chunk.charCodeAt(idx) === NEWLINE_CODE) {
              generated.line++;
              generated.column = 0;
              if (idx + 1 === length) {
                lastOriginalSource = null;
                sourceMappingActive = false;
              } else if (sourceMappingActive) {
                map.addMapping({
                  source: original.source,
                  original: {
                    line: original.line,
                    column: original.column
                  },
                  generated: {
                    line: generated.line,
                    column: generated.column
                  },
                  name: original.name
                });
              }
            } else {
              generated.column++;
            }
          }
        });
        this.walkSourceContents(function(sourceFile, sourceContent) {
          map.setSourceContent(sourceFile, sourceContent);
        });
        return { code: generated.code, map };
      }
    };
    exports2.SourceNode = SourceNode;
  }
});

// node_modules/source-map/source-map.js
var require_source_map = __commonJS({
  "node_modules/source-map/source-map.js"(exports2) {
    exports2.SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
    exports2.SourceMapConsumer = require_source_map_consumer().SourceMapConsumer;
    exports2.SourceNode = require_source_node().SourceNode;
  }
});

// packages/source-map-bridge/dist/src/index.js
var require_src4 = __commonJS({
  "packages/source-map-bridge/dist/src/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    } : function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    });
    var __setModuleDefault = exports2 && exports2.__setModuleDefault || (Object.create ? function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    } : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports2 && exports2.__importStar || /* @__PURE__ */ function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    }();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SourceMapManager = void 0;
    exports2.resolveOriginalSource = resolveOriginalSource2;
    var node_fs_1 = require("node:fs");
    var path5 = __importStar(require("node:path"));
    var source_map_1 = require_source_map();
    var NO_LOG = (_) => {
    };
    function canonicalKey(p) {
      return path5.resolve(p).toLowerCase();
    }
    function resolveOriginalSource2(mapDir, sourceRoot, source) {
      if (source.startsWith("file:///")) {
        const tail = decodeURI(source.slice("file:///".length));
        return path5.normalize(/^[A-Za-z]:/.test(tail) ? tail : `/${tail}`);
      }
      if (source.startsWith("file://")) {
        return path5.normalize(decodeURI(source.slice("file://".length)));
      }
      if (source.startsWith("webpack:///")) {
        const stripped = source.slice("webpack:///".length);
        const withRoot = sourceRoot && sourceRoot.length > 0 ? sourceRoot : "";
        return path5.normalize(path5.resolve(mapDir, withRoot, stripped));
      }
      if (path5.isAbsolute(source))
        return path5.normalize(source);
      const root = sourceRoot && sourceRoot.length > 0 ? sourceRoot : "";
      return path5.normalize(path5.resolve(mapDir, root, source));
    }
    var SOURCEMAP_URL_RE = /(?:^|\n)[ \t]*\/\/[#@][ \t]*sourceMappingURL[ \t]*=[ \t]*([^\s'"]+)[ \t]*\r?\n?\s*$/;
    function parseDataUri(uri) {
      const comma = uri.indexOf(",");
      if (comma < 0)
        return null;
      const header = uri.slice(0, comma);
      const body = uri.slice(comma + 1);
      let json;
      if (/;base64\b/i.test(header)) {
        try {
          json = Buffer.from(body, "base64").toString("utf8");
        } catch {
          return null;
        }
      } else {
        try {
          json = decodeURIComponent(body);
        } catch {
          return null;
        }
      }
      try {
        return JSON.parse(json);
      } catch {
        return null;
      }
    }
    function listConsumerSources(consumer) {
      const direct = consumer.sources;
      if (Array.isArray(direct))
        return direct.slice();
      const seen = /* @__PURE__ */ new Set();
      consumer.eachMapping((m) => {
        if (m.source)
          seen.add(m.source);
      });
      return Array.from(seen);
    }
    function consumerSourceRoot(consumer) {
      const sr = consumer.sourceRoot;
      return typeof sr === "string" && sr.length > 0 ? sr : void 0;
    }
    var SourceMapManager2 = class {
      constructor(opts = {}) {
        this.cache = /* @__PURE__ */ new Map();
        this.originalIndex = /* @__PURE__ */ new Map();
        this.log = opts.log ?? NO_LOG;
      }
      /**
       * Load a source map for ONE generated file. Idempotent and
       * concurrency-safe. Returns `true` when a map was found AND parsed,
       * `false` otherwise (no map present, or load failed — see `log`
       * for details).
       */
      async loadFor(generatedPath) {
        const key = canonicalKey(generatedPath);
        let pending = this.cache.get(key);
        if (!pending) {
          pending = this.doLoad(path5.resolve(generatedPath));
          this.cache.set(key, pending);
        }
        return await pending !== null;
      }
      /**
       * Preload every `.ajs` matched by an `outFiles`-style glob array.
       * `${workspaceFolder}` is substituted with `workspaceRoot`; the
       * supported wildcards are `**` (recursive) and `*` (single path
       * component). Files for which `loadFor()` finds no map are silently
       * skipped — they will be re-checked on first use anyway, this is
       * purely a warm-up.
       */
      async preload(outFilesGlobs, workspaceRoot) {
        if (outFilesGlobs.length === 0)
          return;
        const candidates = await this.expandGlobs(outFilesGlobs, workspaceRoot);
        if (candidates.length === 0)
          return;
        this.log(`[sourcemap] preload: ${candidates.length} candidate .ajs file(s)`);
        await Promise.all(candidates.map((p) => this.loadFor(p)));
      }
      /**
       * Translate a position in the generated `.ajs` back to its original
       * `.ts` location. Returns `null` if no map is loaded for that file
       * OR if there is no mapping for the given position (e.g. an
       * engine-injected helper line that the bundler did not annotate).
       *
       * Input `column` is 1-based (DAP convention); output `column` is
       * 1-based as well. The library's internal 0-based column convention
       * is hidden here.
       */
      async toOriginal(loc) {
        const loaded = await this.cache.get(canonicalKey(loc.generatedPath));
        if (!loaded)
          return null;
        const orig = loaded.consumer.originalPositionFor({
          line: loc.line,
          column: Math.max(0, loc.column - 1)
        });
        if (orig.source === null || orig.line === null || orig.column === null)
          return null;
        const idx = loaded.originalSourcesAsStored.indexOf(orig.source);
        const abs = idx >= 0 ? loaded.originalSourcesAbs[idx] : resolveOriginalSource2(path5.dirname(loc.generatedPath), consumerSourceRoot(loaded.consumer), orig.source);
        return { originalPath: abs, line: orig.line, column: orig.column + 1 };
      }
      /**
       * Translate a position in an original `.ts` to its location in the
       * generated `.ajs`. Returns `null` if no map knows about the given
       * original source, or if the position has no mapping (rare — the
       * column gets nudged via `LEAST_UPPER_BOUND` so any mapping on the
       * same line wins).
       *
       * Used by `setBreakPointsRequest` to translate user breakpoints on a
       * `.ts` file into the `.ajs` lines the engine actually understands.
       */
      async toGenerated(originalPath, line, column) {
        const key = canonicalKey(originalPath);
        const entry = this.originalIndex.get(key);
        if (!entry)
          return null;
        const pos = entry.loaded.consumer.generatedPositionFor({
          source: entry.sourceAsStored,
          line,
          column: Math.max(0, column - 1),
          bias: source_map_1.SourceMapConsumer.LEAST_UPPER_BOUND
        });
        if (pos.line === null || pos.column === null)
          return null;
        return {
          generatedPath: entry.loaded.generatedPath,
          line: pos.line,
          column: pos.column + 1
        };
      }
      /** Return every `.ajs` path that has a loaded map. Useful for the
       *  adapter to log which bundles it knows about. */
      listLoadedGenerated() {
        const out = [];
        for (const promise of this.cache.values()) {
        }
        const seen = /* @__PURE__ */ new Set();
        for (const entry of this.originalIndex.values()) {
          seen.add(entry.loaded.generatedPath);
        }
        for (const p of seen)
          out.push(p);
        return out;
      }
      /** Destroy every consumer (frees the WASM-backed mapping tables).
       *  After `dispose()`, the manager is unusable. */
      async dispose() {
        const loads = Array.from(this.cache.values());
        this.cache.clear();
        this.originalIndex.clear();
        for (const p of loads) {
          try {
            const loaded = await p;
            if (loaded)
              loaded.consumer.destroy();
          } catch {
          }
        }
      }
      // ---- internals -------------------------------------------------------
      async doLoad(generatedAbsPath) {
        let text;
        try {
          text = await node_fs_1.promises.readFile(generatedAbsPath, "utf8");
        } catch (e) {
          this.log(`[sourcemap] cannot read ${generatedAbsPath}: ${errMsg(e)}`);
          return null;
        }
        const tail = text.slice(Math.max(0, text.length - 4096));
        const m = SOURCEMAP_URL_RE.exec(tail);
        const urlSpec = m ? m[1] : null;
        let raw = null;
        let mapDir = path5.dirname(generatedAbsPath);
        if (urlSpec) {
          if (urlSpec.startsWith("data:")) {
            raw = parseDataUri(urlSpec);
            if (!raw) {
              this.log(`[sourcemap] ${path5.basename(generatedAbsPath)}: malformed inline data URI`);
              return null;
            }
          } else {
            const resolved = path5.resolve(mapDir, urlSpec);
            raw = await readJsonMap(resolved, this.log);
            mapDir = path5.dirname(resolved);
          }
        } else {
          const implicit = generatedAbsPath + ".map";
          if ((0, node_fs_1.existsSync)(implicit)) {
            raw = await readJsonMap(implicit, this.log);
            mapDir = path5.dirname(implicit);
          }
        }
        if (!raw)
          return null;
        let consumer;
        try {
          consumer = await new source_map_1.SourceMapConsumer(raw);
        } catch (e) {
          this.log(`[sourcemap] ${path5.basename(generatedAbsPath)}: parse failed: ${errMsg(e)}`);
          return null;
        }
        const sources = listConsumerSources(consumer);
        const sourceRoot = consumerSourceRoot(consumer);
        const abs = [];
        const key = [];
        for (const s of sources) {
          const a = resolveOriginalSource2(mapDir, sourceRoot, s);
          abs.push(a);
          key.push(canonicalKey(a));
        }
        const loaded = {
          generatedPath: generatedAbsPath,
          consumer,
          originalSourcesAbs: abs,
          originalSourcesKey: key,
          originalSourcesAsStored: sources
        };
        for (let i = 0; i < key.length; i++) {
          if (!this.originalIndex.has(key[i])) {
            this.originalIndex.set(key[i], {
              loaded,
              sourceAsStored: sources[i]
            });
          }
        }
        this.log(`[sourcemap] loaded ${path5.basename(generatedAbsPath)} -> ${sources.length} source(s): ${abs.map((p) => path5.basename(p)).join(", ")}`);
        return loaded;
      }
      async expandGlobs(globs, workspaceRoot) {
        const expanded = globs.map((g) => normaliseSep(g.replace(/\$\{workspaceFolder\}/g, normaliseSep(workspaceRoot))));
        const regexes = expanded.map(globToRegex);
        const out = [];
        await walkDir(workspaceRoot, (filePath) => {
          const normalised = normaliseSep(filePath);
          for (const rx of regexes) {
            if (rx.test(normalised)) {
              out.push(filePath);
              return;
            }
          }
        });
        return out;
      }
    };
    exports2.SourceMapManager = SourceMapManager2;
    async function readJsonMap(mapPath, log) {
      let buf;
      try {
        buf = await node_fs_1.promises.readFile(mapPath, "utf8");
      } catch (e) {
        log(`[sourcemap] cannot read ${mapPath}: ${errMsg(e)}`);
        return null;
      }
      const cleaned = buf.replace(/^\)\]\}'?\s*/, "");
      try {
        return JSON.parse(cleaned);
      } catch (e) {
        log(`[sourcemap] ${path5.basename(mapPath)}: invalid JSON: ${errMsg(e)}`);
        return null;
      }
    }
    function errMsg(e) {
      if (e instanceof Error)
        return e.message;
      if (typeof e === "string")
        return e;
      try {
        return JSON.stringify(e);
      } catch {
        return String(e);
      }
    }
    function normaliseSep(p) {
      return p.replace(/\\/g, "/");
    }
    function globToRegex(pattern) {
      let out = "";
      let i = 0;
      while (i < pattern.length) {
        const c = pattern[i];
        if (c === "*" && pattern[i + 1] === "*") {
          out += ".*";
          i += 2;
          if (pattern[i] === "/")
            i++;
        } else if (c === "*") {
          out += "[^/]*";
          i++;
        } else if (c === "?") {
          out += "[^/]";
          i++;
        } else if (".+^${}()|[]\\".includes(c)) {
          out += `\\${c}`;
          i++;
        } else {
          out += c;
          i++;
        }
      }
      return new RegExp(`^${out}$`, "i");
    }
    async function walkDir(root, visit) {
      const SKIP = /* @__PURE__ */ new Set(["node_modules", ".git", ".idea", ".vscode-test"]);
      const stack = [path5.resolve(root)];
      while (stack.length > 0) {
        const dir = stack.pop();
        let entries;
        try {
          entries = await node_fs_1.promises.readdir(dir, { withFileTypes: true });
        } catch {
          continue;
        }
        for (const e of entries) {
          const full = path5.join(dir, e.name);
          if (e.isDirectory()) {
            if (!SKIP.has(e.name))
              stack.push(full);
          } else if (e.isFile()) {
            visit(full);
          }
        }
      }
    }
  }
});

// packages/dap-adapter/src/server.ts
var import_node_fs3 = require("node:fs");
var path4 = __toESM(require("node:path"));
var import_iscope_bridge_client2 = __toESM(require_src3());

// packages/dap-adapter/src/dap-session/adapter.ts
var import_node_child_process = require("node:child_process");
var import_node_fs2 = require("node:fs");
var path3 = __toESM(require("node:path"));
var import_debugadapter = __toESM(require_main());
var import_iscope_bridge_client = __toESM(require_src3());

// packages/dap-adapter/src/dap-session/sourceMap.ts
var import_source_map_bridge = __toESM(require_src4());

// packages/dap-adapter/src/dap-session/statement-highlight.ts
var import_node_fs = require("node:fs");
var path = __toESM(require("node:path"));
var LineOffsetCache = class {
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
  }
  /**
   * Returns line-start offsets in the same unit the engine uses for
   * `BreakHitEvent.srcStart` / `srcLength`:
   *   - BYTE offsets when the file does NOT start with a `// USE_UTF8`
   *     directive. Engine in this mode treats the source as raw bytes
   *     and a multi-byte UTF-8 char (e.g. em-dash = 3 bytes) counts
   *     as its raw byte length.
   *   - CHARACTER (UTF-16 code unit) offsets when the first non-blank
   *     line is `// USE_UTF8`. Engine in this mode decodes the source
   *     as UTF-8 and reports positions in characters; the em-dash from
   *     the previous case now counts as 1.
   *
   * Returns `null` if the file cannot be read.
   */
  getLineOffsets(filePath) {
    const key = path.resolve(filePath).toLowerCase();
    if (this.cache.has(key)) {
      return this.cache.get(key) ?? null;
    }
    let buf;
    try {
      buf = (0, import_node_fs.readFileSync)(filePath);
    } catch {
      this.cache.set(key, null);
      return null;
    }
    const offsets = [0];
    if (hasUseUtf8Directive(buf)) {
      const text = buf.toString("utf8");
      for (let i = 0; i < text.length; i++) {
        if (text.charCodeAt(i) === 10) offsets.push(i + 1);
      }
      offsets.push(text.length);
    } else {
      for (let i = 0; i < buf.length; i++) {
        if (buf[i] === 10) offsets.push(i + 1);
      }
      offsets.push(buf.length);
    }
    this.cache.set(key, offsets);
    return offsets;
  }
  /** Drop cached data for a specific file (e.g. after a save-on-disk). */
  invalidate(filePath) {
    this.cache.delete(path.resolve(filePath).toLowerCase());
  }
  /** Clear the entire cache. */
  clear() {
    this.cache.clear();
  }
};
function offsetToLineCol(cache, filePath, engineOffset) {
  const offsets = cache.getLineOffsets(filePath);
  if (!offsets || offsets.length === 0) return null;
  if (engineOffset < 0) return null;
  let lo = 0;
  let hi = offsets.length - 1;
  while (lo < hi) {
    const mid = lo + hi + 1 >>> 1;
    if (offsets[mid] <= engineOffset) lo = mid;
    else hi = mid - 1;
  }
  return { line: lo + 1, column: engineOffset - offsets[lo] + 1 };
}
function hasUseUtf8Directive(buf) {
  const scan = buf.slice(0, Math.min(buf.length, 256));
  const lines = scan.toString("utf8").split(/\r?\n/);
  for (const ln of lines) {
    const t = ln.trim();
    if (t === "") continue;
    return /^\/\/\s*USE_UTF8\b/.test(t);
  }
  return false;
}

// packages/dap-adapter/src/dap-session/exec-trace.ts
var EXEC_TRACE_PREFIX = "[iscope:exec] ";
function parseExecTraceLine(text) {
  const line = text.endsWith("\n") ? text.replace(/\r?\n$/, "") : text;
  if (!line.startsWith(EXEC_TRACE_PREFIX)) return null;
  const childPath = line.slice(EXEC_TRACE_PREFIX.length).trimEnd();
  if (childPath.length === 0) return null;
  return childPath;
}
var ExecTraceStack = class {
  constructor() {
    this.stack = [];
  }
  note(text) {
    const childPath = parseExecTraceLine(text);
    if (childPath === null) return null;
    this.stack.push(childPath);
    return childPath;
  }
  /** Innermost child, or null while only the launch script is running. */
  current() {
    if (this.stack.length === 0) return null;
    return this.stack[this.stack.length - 1] ?? null;
  }
  /** Active child paths, outermost first. */
  paths() {
    return this.stack.slice();
  }
  pop() {
    return this.stack.pop();
  }
  clear() {
    this.stack.length = 0;
  }
};

// packages/dap-adapter/src/dap-session/host-trace.ts
var HOST_TRACE_PREFIX = "[iscope:host] ";
function isHostTraceLine(text) {
  const line = text.endsWith("\n") ? text.replace(/\r?\n$/, "") : text;
  return line.startsWith(HOST_TRACE_PREFIX) && line.length > HOST_TRACE_PREFIX.length;
}

// packages/dap-adapter/src/dap-session/eval-assign.ts
function withoutStringLiterals(expression) {
  return expression.replace(/'(?:\\.|[^'\\])*'/g, "''").replace(/"(?:\\.|[^"\\])*"/g, '""');
}
function hoverWouldChangeState(expression) {
  const code = withoutStringLiterals(expression);
  if (code.includes("(")) return true;
  if (code.includes("++") || code.includes("--")) return true;
  return /(?<![=!<>])=(?!=)/.test(code);
}
var IDENT = String.raw`[$_\p{L}][$_\p{L}\p{N}]*`;
var ACCESS = new RegExp(String.raw`^(?:\[\d+\]|${IDENT})$`, "u");
var PRIMITIVE = /^(?:-?\d+(?:\.\d+)?|null|undefined|true|false)$/;
function joinAccess(container, name) {
  if (!ACCESS.test(name)) return null;
  if (name.startsWith("[")) return `${container}${name}`;
  return container.length === 0 ? name : `${container}.${name}`;
}
function escapeString(text) {
  return text.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r/g, "\\r").replace(/\n/g, "\\n");
}
function encodePrimitive(raw) {
  const text = raw.trim();
  if (PRIMITIVE.test(text)) return text;
  const quoted = /^"(?:\\.|[^"\\])*"$/.test(text) || /^'(?:\\.|[^'\\])*'$/.test(text);
  const body = quoted ? text.slice(1, -1).replace(/\\(.)/g, "$1") : text;
  return `"${escapeString(body)}"`;
}
function buildAssignment(container, name, rawValue) {
  const slot = joinAccess(container, name);
  if (slot === null) return null;
  return `${slot} = ${encodePrimitive(rawValue)}`;
}

// packages/dap-adapter/src/dap-session/exception-info.ts
function buildExceptionInfoBody(state) {
  if (!state) return void 0;
  return {
    exceptionId: "JScriptRuntimeError",
    description: state.text,
    breakMode: "always",
    details: {
      message: state.text,
      typeName: "JScriptRuntimeError"
    }
  };
}

// packages/dap-adapter/src/dap-session/startup-halt-policy.ts
function resolveStartupHaltAction(haltLine, pendingBreakpoints, stopOnEntryRequested) {
  if (pendingBreakpoints && pendingBreakpoints.includes(haltLine)) {
    return "breakpoint";
  }
  if (stopOnEntryRequested) {
    return "entry";
  }
  return "resume";
}

// packages/dap-adapter/src/dap-session/open-dialog.ts
function openDialogSummary(modals) {
  const titles = [];
  for (const modal of modals) {
    const title = (modal.title ?? "").replace(/\s+/g, " ").trim();
    if (!title || titles.includes(title)) continue;
    titles.push(title);
  }
  return { count: modals.length, titles: titles.join("; ") };
}
function oscilloscopeDidNotStartMessage(summary) {
  if (!summary || summary.count === 0) return "Oscilloscope did not respond.";
  const later = "The script may start after it closes.";
  if (!summary.titles) return `Oscilloscope did not start the script. A dialog is open. ${later}`;
  const noun = summary.count === 1 ? "A dialog is open" : "Dialogs are open";
  return `Oscilloscope did not start the script. ${noun}: ${summary.titles}. ${later}`;
}

// packages/dap-adapter/src/dap-session/previous-script.ts
var import_com_protocol_types = __toESM(require_src());
var PREVIOUS_SCRIPT_WAIT_MS = 5e3;
var POLL_MS = 100;
async function previousScriptEnded(getStatus, waitMs = PREVIOUS_SCRIPT_WAIT_MS) {
  for (const end = Date.now() + waitMs; ; ) {
    const { status } = await getStatus();
    if (status !== import_com_protocol_types.GSTID_IN_EXECUTION && status !== import_com_protocol_types.GSTID_IN_DEBUG) return true;
    if (Date.now() >= end) return false;
    await new Promise((r) => setTimeout(r, POLL_MS));
  }
}
function previousScriptRunningMessage(dialogs) {
  const waits = dialogs && dialogs.count > 0 ? ` It waits for an answer${dialogs.titles ? `: ${dialogs.titles}` : " in a dialog"}.` : "";
  return `Oscilloscope is still running another script, so this one was not sent.${waits} Let that script finish or stop it in Oscilloscope, then start this one again.`;
}

// packages/dap-adapter/src/dap-session/blocked-dialog.ts
var SIGNATURES = /* @__PURE__ */ new Set(["configure", "diagnostic", "unknown"]);
function blockedDialogFromAttention(e) {
  if (!e || e.status !== "blockedByDialog") return null;
  const signature = typeof e.signature === "string" && SIGNATURES.has(e.signature) ? e.signature : "unknown";
  const info = {
    title: typeof e.title === "string" ? e.title : "",
    signature,
    hwnd: typeof e.hwnd === "string" ? e.hwnd : ""
  };
  if (typeof e.screenshot === "string" && e.screenshot !== "") info.screenshot = e.screenshot;
  return info;
}
function terminationBody(engineReason, blocked) {
  if (blocked && (engineReason === "script-finished" || engineReason === "blockedByDialog")) {
    const body = {
      reason: "blockedByDialog",
      title: blocked.title,
      signature: blocked.signature,
      hwnd: blocked.hwnd
    };
    if (blocked.screenshot) body.screenshot = blocked.screenshot;
    return body;
  }
  return { reason: engineReason };
}

// packages/dap-adapter/src/resolver/program-resolver.ts
var import_fs = require("fs");
var import_path = __toESM(require("path"));
var RUNNABLE_EXTENSIONS = [".ajs", ".apn", ".aps", ".ts"];
function isRunnableProgram(program) {
  if (!program) return false;
  const lower = program.toLowerCase();
  const m = lower.match(/\.([a-z0-9]+)$/);
  if (!m) return false;
  return RUNNABLE_EXTENSIONS.includes(`.${m[1]}`);
}
function resolveAjsProgram(program) {
  if (!program) {
    return { resolved: program ?? "", renamed: false };
  }
  const lower = program.toLowerCase();
  const extMatch = lower.match(/\.([a-z0-9]+)$/);
  const ext = extMatch ? `.${extMatch[1]}` : "";
  if (ext === ".ts") {
    const sibling = program.replace(/\.ts$/i, ".ajs");
    if ((0, import_fs.existsSync)(sibling)) {
      return { resolved: sibling, renamed: true };
    }
    let dir = import_path.default.dirname(import_path.default.resolve(program));
    const fsRoot = import_path.default.parse(dir).root;
    while (dir !== fsRoot) {
      if ((0, import_fs.existsSync)(import_path.default.join(dir, "package.json"))) {
        const distDir = import_path.default.join(dir, "dist");
        if ((0, import_fs.existsSync)(distDir)) {
          const candidates = (0, import_fs.readdirSync)(distDir).filter(
            (f) => f.toLowerCase().endsWith(".ajs")
          );
          if (candidates.length === 1) {
            return {
              resolved: import_path.default.join(distDir, candidates[0]),
              renamed: true
            };
          }
          if (candidates.length > 1) {
            throw new Error(
              `Multiple .ajs bundles found in "${distDir}": ${candidates.join(", ")}. Set launch.json "program" to the specific bundle.`
            );
          }
        }
        break;
      }
      dir = import_path.default.dirname(dir);
    }
    throw new Error(
      `"${program}" is a TypeScript source. Build it to .ajs first (or set launch.json "program" to the generated bundle). No .ajs bundle found next to "${sibling}" or in a dist/ above it. F5 runs an "iscope", "iscope:build", or "build:ajs" npm script when package.json has one.`
    );
  }
  if (!RUNNABLE_EXTENSIONS.includes(ext)) {
    const displayExt = ext.length > 0 ? ext : "(none)";
    throw new Error(
      `launch.json: "program" must be a runnable script (${RUNNABLE_EXTENSIONS.join(", ")}). Got "${program}" with extension ${displayExt}. Common cause: F5 fired while a non-script tab was active. Either focus the .ajs/.ts editor tab before F5, or pin "program" to an explicit path in launch.json (not "\${file}").`
    );
  }
  return { resolved: program, renamed: false };
}

// packages/dap-adapter/src/dap-session/adapter.ts
var import_com_protocol_types2 = __toESM(require_src());
var ISCOPE_TRACE_CATEGORY = "iScopeTrace";
function isScriptDebuggerInstalled() {
  if (process.platform !== "win32") return true;
  try {
    (0, import_node_child_process.execFileSync)("reg", [
      "query",
      "HKCR\\CLSID\\{0BFCC060-8C1D-11D0-ACCD-00AA0060275C}"
    ], { timeout: 3e3, stdio: "ignore", windowsHide: true });
    return true;
  } catch {
    return false;
  }
}
var SCOPE_LOCALS_HIDDEN = /* @__PURE__ */ new Set([
  "arguments",
  "[prototype]",
  "caller",
  "length",
  "[Globals]"
]);
function isGetVariableNoneRow(n) {
  if (n.name !== "[getVariable returned]") return false;
  const v = (n.value ?? "").trim();
  return v === "(none)" || v === '"(none)"';
}
function isHiddenTopLevelLocal(n) {
  return SCOPE_LOCALS_HIDDEN.has(n.name);
}
function localsPresentationHint(n, siblingNames, hideEngineNoise) {
  if (!hideEngineNoise) return void 0;
  if (n.name === "[prototype]" || n.name === "[Methods]" || n.name === "[Globals]") {
    return { visibility: "internal" };
  }
  const looksLikeFunctionObject = siblingNames.has("arguments") || siblingNames.has("caller");
  if (looksLikeFunctionObject && (n.name === "arguments" || n.name === "caller" || n.name === "length")) {
    return { visibility: "internal" };
  }
  return void 0;
}
function isEngineNoiseRow(n, siblingNames) {
  if (n.name === "[prototype]" || n.name === "[Methods]" || n.name === "[Globals]") {
    return true;
  }
  const looksLikeFunctionObject = siblingNames.has("arguments") || siblingNames.has("caller");
  return looksLikeFunctionObject && (n.name === "arguments" || n.name === "caller" || n.name === "length");
}
var ISCOPE_SESSION_EVENT = "iscopeSession";
var SCRIPT_THREAD_ID = 1;
var SCRIPT_THREAD_NAME = "iScope .ajs";
var AjsDebugSession = class extends import_debugadapter.LoggingDebugSession {
  constructor(deps2) {
    super(
      /* obsolete logFile arg */
      void 0,
      /* debuggerLinesStartAt1 */
      true,
      /* isServer */
      false
    );
    this.deps = deps2;
    this.bridge = null;
    /** True once configurationDoneRequest has been received and we may
     *  start the actual run. DAP requires us to wait for it before
     *  beginning execution so the client has a chance to install
     *  breakpoints first. */
    this.configurationDone = false;
    /** Buffered launch args, used when configurationDone arrives. */
    this.pendingLaunch = null;
    this.pendingLaunchResponse = null;
    /** Captured at launchRequest so stackTraceRequest can fabricate a
     *  Source object pointing at the .ajs file the user opened. */
    this.launchArgs = null;
    /** Issue 4 (2026-05-13): set true ONLY after `bridge.executeFile`
     *  succeeded AND we acknowledged the launchResponse to VS Code.
     *  Until then any teardown should treat the session as
     *  "never really started" so we:
     *    - bypass the graceful `shutdown` RPC handshake (helper main
     *      thread is almost certainly blocked in COM Invoke when
     *      launch fails, so the RPC would just stall for the full
     *      10s timeout before getting force-killed anyway);
     *    - pass `closePolicy: 'never'` so any Oscilloscope.exe we
     *      spawned with `weLaunched=true` survives the failed launch
     *      and remains available for the user to fix whatever caused
     *      the failure (load a .mwf, dismiss a modal, etc.) and
     *      retry F5 against the same instance.
     *  Reset to false at the start of each `beginRun`. */
    this.launchSucceeded = false;
    /** True when this session asked for `newInstance`: the Oscilloscope
     *  window is private to the session and is closed on teardown even if
     *  the launch failed (a disposable window must not be leaked, and no
     *  other session shares it). */
    this.ownsNewInstance = false;
    /** Process this session's helper is bound to. `ui/panelOpen`,
     *  `ui/reportShow`, `ui/reportTab`, `ui/viewScroll`, `ui/graphData`,
     *  `ui/screenshot` and `ui/modal*` run on that helper, so a hidden
     *  desktop sees its own file dialog, the Report page, its tabs, the
     *  waveform keys, the coordinate file, the PNG, and its dialogs. */
    this.oscPid = 0;
    this.oscWeLaunched = false;
    /** Unmatched dialog the helper noted on a hidden window. Wins over
     *  the engine's script-finished. */
    this.blockedDialog = null;
    /** Reason already sent on `terminated`, so a later script-finished
     *  cannot replace blockedByDialog. */
    this.terminatedReason = null;
    /** Issue 4 v2 (2026-05-13): one-shot timer started right after
     *  a successful executeFile sendResponse. If no engine event
     *  (BREAK/STOP/error/trace) arrives within the window, we
     *  treat the session as soft-failed and tear it down.
     *
     *  Concrete failure this catches: user opens Oscilloscope
     *  manually but forgets to load a .mwf. Pressing F5 triggers
     *  Osc's own "Please load oscillogram" MessageBox. If the
     *  user dismisses it FASTER than our 15s executeFile timeout,
     *  ExecuteFile returns S_OK but the engine never actually
     *  schedules the script (no .mwf -> nothing to analyse). The
     *  helper's sink stays silent forever and the debug session
     *  hangs in "running" state with no path forward except
     *  Shift+F5. The watchdog promotes that silent hang to a
     *  clean failed-launch teardown after a short grace period.
     *
     *  Cleared by any incoming sink event (Trace/Break/Stop/Error)
     *  or by the disconnect path. */
    this.engineStartWatchdog = null;
    // ---- D-3 breakpoint state -------------------------------------------
    /** Per-source breakpoint lines collected during the configuration
     *  phase (between `launchRequest` and `configurationDoneRequest`).
     *  Key is the normalised source path; value is the list of 1-based
     *  lines as requested by the client. Emptied after we fold them
     *  into the initial `executeFile.breakpoints` argument. */
    this.breakpointBuffer = /* @__PURE__ */ new Map();
    /** Last applied per-source breakpoint state. Used to diff against a
     *  fresh setBreakpointsRequest that arrives AFTER beginRun, so we
     *  only forward the actual deltas (add / remove) over RPC instead of
     *  the full list - the bridge's setBreakpoint RPC is per-line.
     *
     *  Key semantics depend on D-2 mapping:
     *    - "raw" requests (no source-map, or `args.source.path` ==
     *      program): key is the normalised client path, values are
     *      AJS-line numbers (since client == .ajs in this case).
     *    - "mapped" requests (`args.source.path` is a .ts under a
     *      loaded map): key is the normalised PROGRAM path, values are
     *      AJS-line numbers. All upstream consumers (`buildInitial
     *      BreakpointString`, mid-run diff) speak AJS, so this keeps a
     *      single coordinate system. The original-source provenance is
     *      tracked separately in `mappedSourceOwners`. */
    this.appliedBreakpoints = /* @__PURE__ */ new Map();
    /** Software-emulated conditional breakpoints. Engine has no native
     *  condition API; we install every BP as a plain line BP and evaluate
     *  the condition at the adapter level when the engine stops there.
     *  If the condition is falsy → auto-resume via STEPACT_RUN_AUTO;
     *  if truthy (or eval fails) → emit StoppedEvent as usual (fail-open).
     *
     *  Same coordinate system as `appliedBreakpoints`:
     *    outer key = storedKey (normalised AJS path)
     *    inner key = AJS line number (1-based, engine space)
     *    value     = raw JS expression string as typed by the user */
    this.breakpointConditions = /* @__PURE__ */ new Map();
    /** Software-emulated hit-count breakpoints (supportsHitConditionalBreakpoints).
     *  Engine has no native hit-count API; the adapter maintains a per-line
     *  counter and evaluates the user's condition each time the line is hit.
     *  Supported syntax (same as VS Code's built-in help text):
     *    "5"     — stop on the 5th hit (== 5)
     *    ">=5"   — stop on the 5th and every subsequent hit
     *    ">5"    — stop after the 5th hit (>5)
     *    "<5"    — stop before the 5th hit (<5)
     *    "<=5"   — stop on or before the 5th hit (<=5)
     *    "==5"   — same as "5" (exact match)
     *    "%5"    — stop every 5th hit (count % 5 == 0)
     *  Counter resets when the session starts (F5) or when the BP
     *  is removed/modified via setBreakpointsRequest.
     *  Same coordinate system as `breakpointConditions`. */
    this.breakpointHitConditions = /* @__PURE__ */ new Map();
    /** Logpoint message templates (supportsLogPoints). Engine has no native
     *  logpoint API; we install the line as a plain BP, emit the formatted
     *  message to the "iScope Trace" Output channel, then auto-resume.
     *  Template syntax: free text with `{expr}` placeholders evaluated via
     *  RTID_ParceExpressions (same engine path as Watch / hover).
     *  Example: "channel={channel}, val={arr[0]}"
     *  Same coordinate system as `breakpointConditions`. */
    this.breakpointLogMessages = /* @__PURE__ */ new Map();
    /** Per-line hit counter for `breakpointHitConditions`.
     *  outer key = storedKey (normalised AJS path)
     *  inner key = AJS line number (1-based)
     *  value     = number of times this line was hit in the current session */
    this.breakpointHitCounts = /* @__PURE__ */ new Map();
    /** Monotonic DAP `Breakpoint.id` allocator (per debug session). */
    this.nextDapBreakpointId = 1;
    /** Maps an engine (AJS) line to the `id` last returned in `setBreakpoints`
     *  for that line so `StoppedEvent.hitBreakpointIds` can be populated.
     *  VS Code / Cursor arm "Wait for Breakpoint" dependents client-side
     *  (`enableDependentBreakpoints`) using these ids — the adapter never
     *  receives `triggeredBy` in `SourceBreakpoint`. */
    this.breakpointHitIdByEngineLine = /* @__PURE__ */ new Map();
    /** Q4c fix (2026-05-13): user breakpoints to be applied AT the
     *  startup-halt rendezvous, rather than baked into the
     *  `executeFile.breakpoints` CSV.
     *
     *  Background: the engine treats a non-empty CSV in executeFile as
     *  "user has BPs, skip the startup `BRKREASON_DEBUGGER_HALT`, run
     *  straight to the first hit". That's fine as long as the engine
     *  actually reaches one of those BPs. If no break event arrives,
     *  the engine can reach a `Host.CreateConfigure().Configure()` dialog which
     *  blocks the STA and hangs the synchronous `SDBGMID_ExecuteFile`
     *  COM invoke until our 10-second JSON-RPC timeout fires. Result:
     *  Oscilloscope frozen with an invisible modal, the user sees only
     *  `[executeFile failed] timeout`.
     *
     *  The fix: ALWAYS send "0" as the executeFile CSV (forces a
     *  startup halt regardless of how many BPs the user has set), then
     *  install user BPs via `bridge.setBreakpoint({line, set:true})`
     *  individually while the engine is paused at that startup halt,
     *  and only then auto-resume. Predictable timing, no race, and we
     *  get a real `BRKPNT_ERR_LST` event per problematic line.
     *
     *  Lifecycle: populated by `beginRun` from `breakpointBuffer`,
     *  drained by `applyPendingBreakpointsAndResume` on the first
     *  `BRKREASON_DEBUGGER_HALT`. Always empty after first resume. */
    this.pendingStartupBreakpoints = null;
    /** Phase D-5 stopOnEntry. Resolved in `beginRun` from
     *  launch.stopOnEntry / iScopeAjs.stopOnEntry and consulted by
     *  `applyPendingBreakpointsAndResume`. true == halt at the synthetic
     *  startup-halt and emit StoppedEvent("entry"); false == auto-resume
     *  (legacy F5 behaviour). */
    this.stopOnEntryRequested = false;
    /** True after this session wrote the Host-trace flag on. Cleared on shutdown. */
    this.hostTraceArmed = false;
    /** D-2 bookkeeping: every client (TS) path that we have ever
     *  successfully mapped to a program (AJS) path. Used so that a
     *  follow-up `setBreakPointsRequest` with an empty array on the
     *  same TS file still triggers a wipe of the corresponding AJS
     *  lines instead of being silently misclassified as "raw client
     *  path with no breakpoints" (which would orphan the live engine
     *  state). Key = normalised TS path, value = normalised AJS path. */
    this.mappedSourceOwners = /* @__PURE__ */ new Map();
    /** Most recent break event - drives the synthetic stack frame in
     *  stackTraceRequest. Reset to null when we resume so a stale frame
     *  cannot leak into a subsequent stop. */
    this.lastBreakHit = null;
    /** Child scripts entered through `Host.ExecScript`. The trace
     *  identifies each child as `[iscope:exec] <path>`. Frames whose
     *  `srcStart` lands in that file are shown against it; the others
     *  stay on the launch program. */
    this.execTrace = new ExecTraceStack();
    /** Most recent runtime-error payload — populated when the helper
     *  reports `dbg/breakHit` with `reason == BRKREASON_ERROR` and
     *  consumed by `exceptionInfoRequest`. Cleared on session reset. */
    this.lastExceptionInfo = null;
    // ---- D-4 variable-handle state ---------------------------------------
    /** Variable-reference table consumed by `variablesRequest`. Keys are
     *  the positive integers we hand to DAP as `variablesReference`; zero
     *  is reserved by DAP to mean "no children". Two distinct entry
     *  shapes share the table:
     *    - `kind: 'scope-locals'` is created in `scopesRequest` and holds
     *      the engine context id (`cntxtId`) the user must drill into.
     *      The VLST blob is fetched on the first expand of THIS handle
     *      and cached in `cached`; subsequent variablesRequests on the
     *      same handle reuse the cache.
     *    - `kind: 'children'` is minted on-the-fly for each compound
     *      VlstNode that appears anywhere in the tree. `cached` already
     *      holds the child list — no further COM call is needed.
     *  The whole map is dropped on every resume / disconnect so a stale
     *  handle cannot point into a tree from a previous break. */
    this.variableHandles = /* @__PURE__ */ new Map();
    /** Monotonically increasing allocator for `variableHandles`. Resets
     *  to 1 alongside the map so handle reuse across breaks is impossible. */
    this.nextVariableHandle = 1;
    /** Lazy per-file line-start offset table used by `offsetToLineCol`.
     *  Extracted to `statement-highlight.ts`; the class keeps the cache
     *  instance so it is shared across all stack traces in one session. */
    this.lineOffsetCache = new LineOffsetCache();
    /** Resolves once `launchRequest` has finished kicking off the
     *  initial map loads (program map + `outFiles` preload). Every
     *  request that does TS<->AJS translation `await`s this once so a
     *  setBreakpoints that races the launch still maps correctly. */
    this.sourceMapReady = Promise.resolve();
    /**
     * Hook installed by the factory so it can drop us from its
     * activeSessions set as soon as we are done. Optional - tests
     * that drive AjsDebugSession standalone don't bother setting it.
     */
    this.onDidEnd = null;
    this.sourceMaps = new import_source_map_bridge.SourceMapManager({
      log: (line) => this.outputDebug(line.endsWith("\n") ? line : `${line}
`)
    });
  }
  // ---- initialize ------------------------------------------------------
  initializeRequest(response, args) {
    response.body = response.body ?? {};
    response.body.supportsConfigurationDoneRequest = true;
    response.body.supportsTerminateRequest = true;
    response.body.supportsStepBack = false;
    response.body.supportsRestartFrame = false;
    response.body.supportsRestartRequest = false;
    response.body.supportsConditionalBreakpoints = true;
    response.body.supportsHitConditionalBreakpoints = true;
    response.body.supportsLogPoints = true;
    response.body.supportsSetVariable = true;
    response.body.supportsEvaluateForHovers = true;
    response.body.supportsCompletionsRequest = false;
    response.body.supportsExceptionInfoRequest = true;
    response.body.supportsTriggeredBreakpoints = true;
    response.body.supportTerminateDebuggee = true;
    response.body.exceptionBreakpointFilters = [];
    this.sendResponse(response);
    this.sendEvent(new import_debugadapter.InitializedEvent());
  }
  configurationDoneRequest(response, _args) {
    this.configurationDone = true;
    this.sendResponse(response);
    if (this.pendingLaunch && this.pendingLaunchResponse) {
      const launch = this.pendingLaunch;
      const launchResp = this.pendingLaunchResponse;
      this.pendingLaunch = null;
      this.pendingLaunchResponse = null;
      void this.beginRun(launch, launchResp);
    }
  }
  // ---- launch ----------------------------------------------------------
  launchRequest(response, args) {
    if (!isRunnableProgram(args.program)) {
      const lastProgram = this.deps.getWorkspaceState("lastSuccessfulProgram");
      if (lastProgram && (0, import_node_fs2.existsSync)(lastProgram) && isRunnableProgram(lastProgram)) {
        this.outputDebug(
          `-- F5 with non-script tab "${path3.basename(args.program ?? "")}", falling back to last successful program "${path3.basename(lastProgram)}"
`
        );
        args.program = lastProgram;
      }
    }
    try {
      const originalProgram = args.program;
      const resolved = resolveAjsProgram(args.program);
      if (resolved.renamed) {
        this.outputDebug(`-- auto-resolved .ts -> .ajs: ${path3.basename(resolved.resolved)}
`);
        this.warnIfBundleStale(originalProgram, resolved.resolved);
        args.program = resolved.resolved;
      }
    } catch (e) {
      this.failLaunch(response, this.errMsg(e));
      return;
    }
    this.launchArgs = args;
    this.pendingLaunch = args;
    this.pendingLaunchResponse = response;
    this.sourceMapReady = this.preloadSourceMaps(args).catch((e) => {
      this.outputDebug(`[sourcemap] preload failed: ${this.errMsg(e)}
`);
    });
    if (this.configurationDone) {
      this.pendingLaunch = null;
      this.pendingLaunchResponse = null;
      void this.beginRun(args, response);
    }
  }
  /**
   * Resolve the program map and any `outFiles` preload candidates.
   * Idempotent and self-logging. Errors are caught by the caller in
   * `launchRequest` so a sourcemap glitch never fails the launch.
   */
  async preloadSourceMaps(args) {
    const program = args.program;
    if (!program) return;
    const hadProgramMap = await this.sourceMaps.loadFor(program);
    if (hadProgramMap) {
      this.outputDebug(`-- sourcemap for ${path3.basename(program)}: loaded
`);
    }
    const globs = args.outFiles ?? [];
    if (globs.length > 0) {
      const root = path3.dirname(path3.resolve(program));
      await this.sourceMaps.preload(globs, root);
    }
  }
  async beginRun(args, response) {
    this.launchSucceeded = false;
    this.blockedDialog = null;
    this.terminatedReason = null;
    this.execTrace.clear();
    this.ownsNewInstance = false;
    this.stopOnEntryRequested = false;
    this.hostTraceArmed = false;
    try {
      const program = args.program;
      if (!program) {
        this.failLaunch(response, 'launch.json: required field "program" is missing');
        return;
      }
      if (!(0, import_node_fs2.existsSync)(program)) {
        this.failLaunch(response, `launch.json: program not found: ${program}`);
        return;
      }
      const helperPath = this.deps.resolveHelperPath(args.helperPath);
      if (!(0, import_node_fs2.existsSync)(helperPath)) {
        this.failLaunch(response, `iScopeBridge.exe not found at "${helperPath}". Build packages/iscope-bridge/ or set iScopeAjs.helperPath.`);
        return;
      }
      const autoLaunch = args.autoLaunch ?? this.deps.getSetting("autoLaunch", true);
      const oscPath = (args.oscilloscopePath ?? this.deps.getSetting("oscilloscopePath", "")).trim();
      const windowMode = args.window ?? (process.env["ISCOPE_WINDOW"] === "hidden" ? "hidden" : void 0) ?? this.deps.getSetting("windowMode", "normal");
      const blockedDialogTimeoutMs = args.blockedDialogTimeoutMs ?? this.deps.getSetting("blockedDialogTimeoutMs", 15e3);
      const targetPid = args.targetPid;
      const newInstance = args.newInstance === true || process.env["ISCOPE_NEW_INSTANCE"] === "1";
      if (targetPid !== void 0 && targetPid !== null && (!Number.isInteger(targetPid) || targetPid <= 0)) {
        this.failLaunch(response, `launch.json: "targetPid" must be a positive integer, got ${String(targetPid)}`);
        return;
      }
      if (targetPid && newInstance) {
        this.failLaunch(response, 'launch.json: "targetPid" and "newInstance" are mutually exclusive');
        return;
      }
      this.ownsNewInstance = newInstance;
      const argVal = args.openFileBeforeRun;
      const setVal = this.deps.getSetting(
        "openFileBeforeRun",
        void 0
      );
      const rawExplicit = argVal ?? setVal;
      const openFileExplicit = rawExplicit === null ? void 0 : rawExplicit;
      const mwfFromArg = (args.mwfFile ?? "").trim();
      const mwfFromSetting = (this.deps.getSetting("mwfPath", "") ?? "").trim();
      const mwf = mwfFromArg || mwfFromSetting;
      const br = new import_iscope_bridge_client.IScopeBridge({
        helperPath,
        window: windowMode === "hidden" ? "hidden" : "normal",
        blockedDialogTimeoutMs,
        onStderr: (chunk) => this.deps.log?.(`[helper-stderr] ${chunk}`),
        requestTimeoutMs: windowMode === "hidden" ? Math.max(12e3, blockedDialogTimeoutMs + 8e3) : 12e3
      });
      this.bridge = br;
      br.on("trace", (e) => this.onTrace(e));
      br.on("breakHit", (e) => this.onBreakHit(e));
      br.on("error", (e) => this.onScriptError(e));
      br.on("stop", () => this.onStop());
      br.on("attention", (e) => this.onAttention(e));
      br.on("rpc-error", (err) => this.outputDebug(`[rpc-error] ${err.message}
`));
      br.on("exit", (code) => this.onHelperExit(code));
      await br.start();
      try {
        const preflight = await br.preflightCheck();
        if (!preflight.ok) {
          const msg = preflight.userHints.join("\n");
          const url = preflight.downloadUrl ?? "https://visualstudio.microsoft.com/downloads/";
          this.outputDebug(`-- preflight verdict: ${preflight.verdict}
`);
          for (const hint of preflight.userHints) {
            this.outputDebug(`-- preflight hint: ${hint}
`);
          }
          for (const dep of preflight.deprecatedAdvice) {
            this.outputDebug(`-- preflight note: ${dep}
`);
          }
          const haveRichModal = !!this.deps.showErrorWithDownloadLink;
          if (haveRichModal) {
            this.deps.showErrorWithDownloadLink(msg, url, "Download Page");
          }
          this.failLaunch(
            response,
            msg,
            /*showUser*/
            !haveRichModal
          );
          return;
        }
      } catch (e) {
        this.outputDebug(`-- preflight rpc failed (ignored): ${this.errMsg(e)}
`);
      }
      const initArgs = { autoLaunch };
      if ((autoLaunch || newInstance) && oscPath) initArgs.oscPath = oscPath;
      if (targetPid) initArgs.targetPid = targetPid;
      if (newInstance) initArgs.newInstance = true;
      if (windowMode === "hidden") initArgs.window = "hidden";
      if (args.modalRules && args.modalRules.length > 0) initArgs.modalRules = args.modalRules;
      if (blockedDialogTimeoutMs > 0) initArgs.blockedDialogTimeoutMs = blockedDialogTimeoutMs;
      const init = await br.initialize(initArgs);
      if (!init.connected) {
        this.failLaunch(response, "helper reported connected=false. Is Oscilloscope.exe installed?");
        return;
      }
      this.outputDebug(
        `[${init.server} v${init.version}] connected (weLaunched=${init.weLaunched}, pid=${init.pid}${init.pinned ? ", pinned" : ""}${init.clsid ? `, clsid=${init.clsid}` : ""})
`
      );
      this.oscPid = init.pid;
      this.oscWeLaunched = init.weLaunched;
      const hostTrace = args.hostTrace === true || args.hostTrace == null && this.deps.getSetting("hostTrace", false) === true;
      if (hostTrace) {
        await br.setHostTrace(true);
        this.hostTraceArmed = true;
        this.outputDebug("-- hostTrace=on\n");
      }
      const sessionBody = {
        pid: init.pid,
        weLaunched: init.weLaunched,
        pinned: init.pinned === true,
        clsid: init.clsid ?? "canonical"
      };
      this.sendEvent(new import_debugadapter.Event(ISCOPE_SESSION_EVENT, sessionBody));
      const canRun = init.weLaunched || await previousScriptEnded(() => br.getStatus()).catch(() => true);
      if (!canRun) {
        const dialogs = await this.readOpenDialog(helperPath, init.pid);
        this.failLaunch(response, previousScriptRunningMessage(dialogs));
        return;
      }
      const openFileBefore = openFileExplicit ?? (!!mwfFromArg || init.weLaunched && !!mwf);
      if (openFileBefore) {
        if (!mwf) {
          this.failLaunch(response, 'No .mwf path configured. Set "mwfFile" in launch.json or the "iScopeAjs.mwfPath" setting, or set "openFileBeforeRun": false to skip.');
          return;
        }
        if (!(0, import_node_fs2.existsSync)(mwf)) {
          this.failLaunch(response, `Configured oscillogram not found: ${mwf}`);
          return;
        }
        await br.openFile({ path: mwf });
        this.outputDebug(`-- openFile ${path3.basename(mwf)}
`);
      } else if (openFileExplicit === false) {
        this.outputDebug(`-- openFileBeforeRun=false (relying on Oscilloscope's currently loaded oscillogram)
`);
      } else if (!mwf) {
        this.outputDebug(`-- no .mwf configured \u2192 letting Oscilloscope prompt for one interactively
`);
      } else {
        this.outputDebug(`-- weLaunched=false, no launch.json mwfFile override \u2192 not touching attached Oscilloscope's state
`);
      }
      const rawBreakpoints = this.buildInitialBreakpointString(program, args.breakpoints);
      let breakpoints;
      if (typeof args.breakpoints === "string") {
        breakpoints = rawBreakpoints || "0";
        this.pendingStartupBreakpoints = null;
        if (rawBreakpoints) {
          this.outputDebug(`-- breakpoints: ${breakpoints} (explicit, baked into executeFile)
`);
        } else {
          this.outputDebug(`-- breakpoints: (none, sending "0" to enable debug mode)
`);
        }
      } else if (rawBreakpoints) {
        breakpoints = "0";
        this.pendingStartupBreakpoints = rawBreakpoints.split(",").map((s) => parseInt(s, 10)).filter((n) => Number.isFinite(n) && n > 0).sort((a, b) => a - b);
        this.outputDebug(
          `-- breakpoints: ${rawBreakpoints} (will install at startup halt)
`
        );
      } else {
        breakpoints = "0";
        this.pendingStartupBreakpoints = null;
        this.outputDebug(`-- breakpoints: (none, sending "0" to enable debug mode)
`);
      }
      const stopOnEntryArg = args.stopOnEntry ?? this.deps.getSetting("stopOnEntry", void 0);
      const hasUserBps = !!(this.pendingStartupBreakpoints && this.pendingStartupBreakpoints.length > 0);
      if (stopOnEntryArg === true) {
        this.stopOnEntryRequested = true;
      } else if (stopOnEntryArg === "auto") {
        this.stopOnEntryRequested = !hasUserBps;
      } else {
        this.stopOnEntryRequested = false;
      }
      if (this.stopOnEntryRequested) {
        const reason = stopOnEntryArg === "auto" ? "auto (no user breakpoints in program)" : "explicit";
        this.outputDebug(`-- stopOnEntry=true (${reason}) - will halt at first executable line
`);
      }
      const Q4F_MODAL_RE = /\[Q4F-FOCUS\][^\n]*"phase":"focus"/;
      let modalAbortReject = null;
      const onModalDetected = (te) => {
        if (!modalAbortReject) return;
        if (!Q4F_MODAL_RE.test(te.text)) return;
        const r = modalAbortReject;
        modalAbortReject = null;
        r(new Error("Oscilloscope is showing a modal dialog (Q4F-FOCUS detected). The COM Invoke that runs the script cannot return until the dialog is dismissed."));
      };
      br.on("trace", onModalDetected);
      const modalAbort = new Promise((_, reject) => {
        modalAbortReject = reject;
      });
      let abortedByModal = false;
      try {
        const execResult = await Promise.race([
          br.executeFile({ file: program, breakpoints }),
          modalAbort
        ]);
        if (execResult.status === "blockedByDialog") {
          const title = execResult.attention?.title ?? "";
          const shot = execResult.attention?.screenshot ? ` screenshot=${execResult.attention.screenshot}` : "";
          throw new Error(
            `blockedByDialog: ${title} (${execResult.attention?.signature ?? "unknown"})${shot}`
          );
        }
      } catch (e) {
        br.off("trace", onModalDetected);
        modalAbortReject = null;
        const msg = this.errMsg(e);
        abortedByModal = /Q4F-FOCUS detected/.test(msg);
        const isTimeout = /timeout for request 'executeFile'/.test(msg);
        const oscBusy = isTimeout || abortedByModal;
        const dialogText = oscBusy ? await this.readOpenDialog(helperPath, this.oscPid) : null;
        const busyText = oscilloscopeDidNotStartMessage(dialogText);
        if (oscBusy) {
          this.outputDebug(`-- hint: ${busyText}
`);
          this.deps.showError?.(busyText);
        }
        const suppressNative = oscBusy;
        const failMsg = oscBusy ? busyText : `executeFile failed: ${msg}`;
        this.failLaunch(
          response,
          failMsg,
          /*showUser*/
          !suppressNative
        );
        return;
      }
      br.off("trace", onModalDetected);
      modalAbortReject = null;
      this.sendResponse(response);
      this.launchSucceeded = true;
      try {
        this.deps.setWorkspaceState("lastSuccessfulProgram", program);
      } catch {
      }
      this.outputDebug(`-- run ${path3.basename(program)}
`);
      this.armEngineStartWatchdog();
    } catch (e) {
      const msg = this.errMsg(e);
      if ((0, import_iscope_bridge_client.launchMsgNeedsOscPrompt)(msg)) {
        await this.deps.promptOscMissing?.();
      }
      const update = (0, import_iscope_bridge_client.oscUpdateNotice)(msg);
      if (update) {
        const button = (0, import_iscope_bridge_client.oscUpdateButton)(update);
        this.outputDebug(`-- ${update.text}
`);
        const rich = !!this.deps.showErrorWithDownloadLink;
        if (rich) {
          this.deps.showErrorWithDownloadLink(update.text, update.url, button);
        }
        this.failLaunch(
          response,
          update.text,
          /*showUser*/
          !rich
        );
        return;
      }
      const isPinnedFailure = /\(pinned to pid \d+:/.test(msg);
      const isDbgCtrlBlocked = !isPinnedFailure && /ensureConnected failed: DbgCtrl, hr=0x80004005/.test(msg);
      const friendly = isDbgCtrlBlocked ? 'Oscilloscope is unresponsive \u2014 likely showing a modal dialog (e.g. "Please load oscillogram file...") from a previous run. Dismiss the dialog in Oscilloscope, then start the debug session again.' : `launch failed: ${msg}`;
      this.failLaunch(
        response,
        friendly,
        /*showUser*/
        !isDbgCtrlBlocked
      );
      if (isDbgCtrlBlocked) {
        this.outputDebug(`-- ${friendly}
`);
        this.outputDebug(`-- raw helper error: ${msg}
`);
      }
    }
  }
  /** A second helper, because the session helper is stuck in ExecuteFile.
   *  Returns null when the lookup itself fails. An empty list means no dialog. */
  async readOpenDialog(helperPath, pid) {
    if (!helperPath) return null;
    const probe = new import_iscope_bridge_client.IScopeBridge({ helperPath, requestTimeoutMs: 3e3 });
    try {
      await probe.start();
      const list = await probe.uiModalList(pid > 0 ? { pid } : {});
      return openDialogSummary(list.modals ?? []);
    } catch {
      return null;
    } finally {
      await probe.stop().catch(() => void 0);
    }
  }
  failLaunch(response, message, showUser = true) {
    response.success = false;
    if (showUser) {
      response.message = message;
      if (!response.body) response.body = {};
      response.body.error = {
        id: 1001,
        format: message,
        showUser: true
      };
    } else {
      if (!response.body) response.body = {};
      response.body.error = {
        id: 1001,
        format: message,
        showUser: false
      };
    }
    this.sendResponse(response);
    this.outputDebug(`[launch failed] ${message}
`);
    this.emitTerminated("launch-failed");
  }
  // ---- engine-start watchdog (Issue 4 v2) -------------------------------
  armEngineStartWatchdog() {
    this.clearEngineStartWatchdog();
    this.engineStartWatchdog = setTimeout(() => {
      this.engineStartWatchdog = null;
      if (!isScriptDebuggerInstalled()) {
        this.outputDebug(
          `-- Script Debugger (MDM) not found in registry \u2014 debug engine unavailable.
   (Pre-flight check should have caught this earlier; this is the
    legacy registry-only fallback for clients that bypass the
    pre-launch hook. See packages/dap-adapter/src/dap-session/
    adapter.ts:isScriptDebuggerInstalled().)
`
        );
      } else {
        this.outputDebug(
          `-- engine returned from executeFile but emitted no sink events within 4s
   (likely cause: Oscilloscope refused to schedule the script \u2014 e.g.
    the "Please load oscillogram" MessageBox was dismissed without
    actually loading a .mwf). Aborting the session.
`
        );
      }
      this.launchSucceeded = false;
      this.emitTerminated("engine-silent");
    }, 4e3);
  }
  clearEngineStartWatchdog() {
    if (this.engineStartWatchdog !== null) {
      clearTimeout(this.engineStartWatchdog);
      this.engineStartWatchdog = null;
    }
  }
  // ---- bridge -> DAP ---------------------------------------------------
  onTrace(e) {
    this.clearEngineStartWatchdog();
    const enteredChild = this.execTrace.note(e.text);
    if (enteredChild !== null || isHostTraceLine(e.text)) {
      const trackerEvent2 = new import_debugadapter.OutputEvent(e.text, ISCOPE_TRACE_CATEGORY);
      trackerEvent2.body.data = { level: e.level, text: e.text };
      this.sendEvent(trackerEvent2);
      return;
    }
    const tag = e.level === 1 ? "INFO" : e.level === 2 ? "WARN" : e.level === 3 ? "ERR " : `L${e.level}`;
    const body = e.text.endsWith("\n") ? e.text : `${e.text}
`;
    const category = e.level >= 3 ? "stderr" : "stdout";
    this.sendEvent(new import_debugadapter.OutputEvent(`[${tag}] ${body}`, category));
    const trackerEvent = new import_debugadapter.OutputEvent(e.text, ISCOPE_TRACE_CATEGORY);
    trackerEvent.body.data = { level: e.level, text: e.text };
    this.sendEvent(trackerEvent);
  }
  onBreakHit(e) {
    this.clearEngineStartWatchdog();
    this.lastBreakHit = e;
    this.outputDebug(
      `[BREAK] line=${e.line} col=${e.col} reason=${e.reason} cntxtId=${e.cntxtId} srcStart=${e.srcStart} srcLength=${e.srcLength} frames=${e.frames?.length ?? 0}` + (e.errorInfo ? ` errorInfo=${JSON.stringify(e.errorInfo)}` : "") + `
`
    );
    if (e.reason === import_com_protocol_types2.BRKREASON_DEBUGGER_HALT) {
      void this.applyPendingBreakpointsAndResume(e.line);
      return;
    }
    if (e.reason === import_com_protocol_types2.BRKREASON_ERROR) {
      const text = (e.errorInfo ?? "").trim() || "<no error text from engine>";
      this.lastExceptionInfo = { line: e.line, column: e.col, text };
      this.sendEvent(new import_debugadapter.OutputEvent(
        `[ERROR] line=${e.line} col=${e.col}: ${text}
`,
        "stderr"
      ));
      const ev = new import_debugadapter.StoppedEvent("exception", SCRIPT_THREAD_ID, text);
      this.sendEvent(ev);
      return;
    }
    const reason = e.reason === import_com_protocol_types2.BRKREASON_BREAKPOINT ? "breakpoint" : "step";
    if (e.reason === import_com_protocol_types2.BRKREASON_BREAKPOINT) {
      const logTemplate = this.findLogMessageForAjsLine(e.line);
      if (logTemplate !== void 0) {
        void this.emitLogPointAndResume(logTemplate, e);
        return;
      }
      const hitCondRaw = this.findHitConditionForAjsLine(e.line);
      if (hitCondRaw !== void 0) {
        const count = this.incrementHitCount(e.line);
        const parsed = this.parseHitCondition(hitCondRaw);
        const met = this.matchHitCondition(parsed, count);
        this.outputDebug(
          `[HIT-BP line=${e.line}] "${hitCondRaw}" count=${count} \u2192 ${met ? "stop" : "skip"}
`
        );
        if (!met) {
          this.bridge?.resumeExec({ action: import_com_protocol_types2.STEPACT_RUN }).catch((err) => {
            this.outputDebug(`[HIT-BP auto-resume failed] ${this.errMsg(err)}
`);
          });
          return;
        }
      }
      const condition = this.findConditionForAjsLine(e.line);
      if (condition) {
        void this.checkConditionAndStop(condition, e, reason);
        return;
      }
    }
    this.sendStoppedForDebugReason(
      reason,
      e.reason === import_com_protocol_types2.BRKREASON_BREAKPOINT ? e.line : void 0
    );
  }
  // ---- Q4c fix: install user BPs at startup halt, then auto-resume ------
  /**
   * Called from `onBreakHit` on the synthetic startup halt
   * (`BRKREASON_DEBUGGER_HALT`). Installs every line stashed in
   * `pendingStartupBreakpoints` via `bridge.setBreakpoint`, swallowing
   * per-line errors so a single bad line cannot deadlock the session,
   * then issues `STEPACT_RUN_AUTO` to let the script proceed.
   *
   * Sequential awaits: ~30 ms per BP through cross-process JSON-RPC,
   * so 24 BPs ~= 720 ms before the script resumes. Acceptable for the
   * typical "I just pressed F5" UX; if it ever becomes a bottleneck
   * we can batch through a new helper RPC `setBreakpoints(lines[])`.
   *
   * No-op when `pendingStartupBreakpoints` is null/empty - the resume
   * still fires immediately, matching the pre-Q4c behaviour for
   * launches without user BPs.
   */
  async applyPendingBreakpointsAndResume(haltLine) {
    const bridge = this.bridge;
    if (!bridge) {
      this.outputDebug(`-- startup halt, no bridge to resume
`);
      return;
    }
    const pending = this.pendingStartupBreakpoints;
    const pendingSnapshot = pending ? [...pending] : null;
    if (pending && pending.length > 0) {
      this.outputDebug(
        `-- startup halt, installing ${pending.length} user breakpoint(s) before resume
`
      );
      let okCount = 0;
      const failed = [];
      for (const line of pending) {
        try {
          const t0 = Date.now();
          await bridge.setBreakpoint({ line, set: true });
          const dt = Date.now() - t0;
          if (dt > 5e3) this.outputDebug(`[setBreakpoint ${line} set=true] slow: ${dt}ms
`);
          okCount++;
        } catch (err) {
          failed.push({ line, err: this.errMsg(err) });
        }
      }
      this.pendingStartupBreakpoints = null;
      if (failed.length > 0) {
        this.outputDebug(
          `-- [bp-install] ${okCount} ok, ${failed.length} failed: ` + failed.map((f) => `line ${f.line}=${f.err}`).join(", ") + `
`
        );
      } else {
        this.outputDebug(`-- [bp-install] all ${okCount} ok
`);
      }
    }
    const action = resolveStartupHaltAction(
      haltLine,
      pendingSnapshot,
      this.stopOnEntryRequested
    );
    if (action === "breakpoint") {
      this.outputDebug(
        `-- startup halt, user BP on line ${haltLine}: notifying client (breakpoint, no auto-resume)
`
      );
      this.sendStoppedForDebugReason("breakpoint", haltLine);
      return;
    }
    if (action === "entry") {
      this.outputDebug(`-- startup halt, stopOnEntry: notifying client (no auto-resume)
`);
      this.sendEvent(new import_debugadapter.StoppedEvent("entry", SCRIPT_THREAD_ID));
      return;
    }
    this.outputDebug(`-- startup halt, auto-resuming via STEPACT_RUN
`);
    try {
      await bridge.resumeExec({ action: import_com_protocol_types2.STEPACT_RUN });
    } catch (err) {
      this.outputDebug(`[auto-resume failed] ${this.errMsg(err)}
`);
    }
  }
  // ---- exceptionInfoRequest (D-5 / Q3) ----------------------------------
  /**
   * DAP `exceptionInfoRequest`: returns the most recent runtime-error
   * payload captured in `onBreakHit`. The IDE shows this in a
   * "Caught/Unhandled Exception" pane when the user hovers the call
   * stack or expands the exception node. Formatting logic lives in
   * `exception-info.ts` so it can be tested independently. */
  exceptionInfoRequest(response, args) {
    const body = buildExceptionInfoBody(this.lastExceptionInfo);
    if (body) response.body = body;
    this.sendResponse(response);
  }
  onScriptError(e) {
    this.clearEngineStartWatchdog();
    this.sendEvent(new import_debugadapter.OutputEvent(`[ERROR] line=${e.line} col=${e.col} info="${e.info}"
`, "stderr"));
  }
  onAttention(e) {
    const blocked = blockedDialogFromAttention(e);
    if (!blocked) return;
    this.blockedDialog = blocked;
    if (this.launchSucceeded) this.publishBlocked();
  }
  onStop() {
    this.clearEngineStartWatchdog();
    this.outputDebug("[STOP]\n");
    if (this.blockedDialog) {
      this.publishBlocked();
      return;
    }
    this.emitTerminated("script-finished");
  }
  onHelperExit(code) {
    this.outputDebug(`[helper] exit code=${code ?? "null"}
`);
    this.bridge = null;
    this.emitTerminated("helper-exited");
  }
  /** `terminated` plus our reason. The protocol body only documents
   *  `restart`; clients that read `reason` learn why the session ended.
   *  A hidden dialog's blockedByDialog is not replaced by script-finished. */
  publishBlocked() {
    if (!this.blockedDialog) return;
    if (this.terminatedReason === "blockedByDialog") return;
    this.clearEngineStartWatchdog();
    const body = terminationBody("blockedByDialog", this.blockedDialog);
    this.terminatedReason = "blockedByDialog";
    const shot = body.screenshot ? ` ${body.screenshot}` : "";
    this.outputDebug(`[blockedByDialog] ${body.title} (${body.signature}) ${body.hwnd}${shot}
`);
    this.sendEvent(new import_debugadapter.Event("terminated", body));
  }
  emitTerminated(reason) {
    if (this.terminatedReason === "blockedByDialog") return;
    if (reason === "script-finished" && this.blockedDialog) {
      this.publishBlocked();
      return;
    }
    this.terminatedReason = reason;
    this.sendEvent(new import_debugadapter.Event("terminated", { reason }));
  }
  // ---- threadsRequest (DAP requirement even for single-thread) ----------
  threadsRequest(response) {
    response.body = {
      threads: [new import_debugadapter.Thread(SCRIPT_THREAD_ID, SCRIPT_THREAD_NAME)]
    };
    this.sendResponse(response);
  }
  // ---- setBreakpointsRequest (D-3 + D-2) --------------------------------
  /**
   * DAP setBreakpointsRequest is the IDEMPOTENT full state for one
   * source: the array passed in is the entire set of breakpoints the
   * client currently wants for that file. Anything not in the list
   * has been removed by the user.
   *
   * Two timing regimes (unchanged from D-3):
   *   1. BEFORE beginRun (bridge=null): we are still in the
   *      configuration phase between launch and configurationDone.
   *      Buffer the lines; beginRun will fold them into
   *      executeFile.breakpoints.
   *   2. AFTER beginRun (bridge!=null): the script is running or
   *      paused. Diff against appliedBreakpoints and forward each
   *      change as bridge.setBreakpoint({line, set}). Bridge accepts
   *      this only during OnBreak state in practice; if RPC fails we
   *      mark only the failing line as verified=false.
   *
   * D-2 layer (TS->AJS translation):
   *   - We `await sourceMapReady` to make sure the program's map (if
   *     any) is loaded before we decide which path we are looking at.
   *   - If `args.source.path` is NOT the program itself AND we have a
   *     map that knows about it, every `line` is translated through
   *     `SourceMapManager.toGenerated`. The resulting AJS-line is
   *     what gets installed in the engine; the response stays
   *     anchored on the client's TS line so the IDE marker doesn't
   *     jump. Lines without a mapping come back `verified: false`.
   *   - Buffer / applied keys for mapped requests use the PROGRAM
   *     path, not the client TS path, so the comma-string built in
   *     `buildInitialBreakpointString` and the mid-run diff both work
   *     in AJS space without further translation.
   *   - When no map is available, behaviour is identical to D-3:
   *     client lines are AJS lines, key is the client path.
   */
  async setBreakPointsRequest(response, args) {
    const clientPath = args.source?.path ?? "";
    const clientKey = this.normalisePath(clientPath);
    const programPath = this.launchArgs?.program ?? "";
    const programKey = this.normalisePath(programPath);
    const rawBps = args.breakpoints ?? args.lines?.map((l) => ({ line: l })) ?? [];
    const seen = /* @__PURE__ */ new Set();
    const orderedClientLines = [];
    for (const bp of rawBps) {
      const ln = bp.line;
      if (typeof ln === "number" && ln > 0 && !seen.has(ln)) {
        seen.add(ln);
        orderedClientLines.push(ln);
      }
    }
    const requestedLines = new Set(orderedClientLines);
    await this.sourceMapReady;
    let storedKey = clientKey;
    const tsToAjs = /* @__PURE__ */ new Map();
    let isMapped = false;
    if (clientKey !== "" && programKey !== "" && clientKey !== programKey) {
      for (const tsLine of Array.from(requestedLines).sort((a, b) => a - b)) {
        const mapped = await this.sourceMaps.toGenerated(clientPath, tsLine, 1);
        if (mapped && this.normalisePath(mapped.generatedPath) === programKey) {
          tsToAjs.set(tsLine, mapped.line);
        }
      }
      isMapped = tsToAjs.size > 0 || this.mappedSourceOwners.has(clientKey);
      if (isMapped) {
        storedKey = programKey;
        this.mappedSourceOwners.set(clientKey, programKey);
      }
    }
    const clientLineToId = /* @__PURE__ */ new Map();
    const buildResponse = (perLineVerified2) => orderedClientLines.map((line) => {
      let id = clientLineToId.get(line);
      if (id === void 0) {
        id = this.mintDapBreakpointId();
        clientLineToId.set(line, id);
      }
      const bp = {
        id,
        verified: perLineVerified2.get(line) ?? true,
        line,
        source: args.source
      };
      if (isMapped && !tsToAjs.has(line)) {
        bp.message = "No source-map mapping for this line in the bundled .ajs";
      }
      return bp;
    });
    const ajsLines = isMapped ? new Set(
      orderedClientLines.map((tsl) => tsToAjs.get(tsl)).filter((ln) => typeof ln === "number")
    ) : new Set(orderedClientLines);
    const newConds = /* @__PURE__ */ new Map();
    for (const bp of args.breakpoints ?? []) {
      const cond = bp.condition?.trim();
      if (cond && cond.length > 0) {
        const ajsLine = isMapped ? tsToAjs.get(bp.line) ?? bp.line : bp.line;
        newConds.set(ajsLine, cond);
      }
    }
    if (newConds.size > 0) {
      this.breakpointConditions.set(storedKey, newConds);
    } else {
      this.breakpointConditions.delete(storedKey);
    }
    const newHitConds = /* @__PURE__ */ new Map();
    for (const bp of args.breakpoints ?? []) {
      const hc = bp.hitCondition?.trim();
      if (hc && hc.length > 0) {
        const ajsLine = isMapped ? tsToAjs.get(bp.line) ?? bp.line : bp.line;
        newHitConds.set(ajsLine, hc);
      }
    }
    if (newHitConds.size > 0) {
      this.breakpointHitConditions.set(storedKey, newHitConds);
      this.breakpointHitCounts.delete(storedKey);
    } else {
      this.breakpointHitConditions.delete(storedKey);
      this.breakpointHitCounts.delete(storedKey);
    }
    const newLogMsgs = /* @__PURE__ */ new Map();
    for (const bp of args.breakpoints ?? []) {
      const lm = bp.logMessage?.trim();
      if (lm && lm.length > 0) {
        const ajsLine = isMapped ? tsToAjs.get(bp.line) ?? bp.line : bp.line;
        newLogMsgs.set(ajsLine, lm);
      }
    }
    if (newLogMsgs.size > 0) {
      this.breakpointLogMessages.set(storedKey, newLogMsgs);
    } else {
      this.breakpointLogMessages.delete(storedKey);
    }
    if (!this.bridge) {
      if (ajsLines.size === 0) {
        this.breakpointBuffer.delete(storedKey);
      } else {
        this.breakpointBuffer.set(storedKey, ajsLines);
      }
      const perLineVerified2 = /* @__PURE__ */ new Map();
      for (const ln of orderedClientLines) {
        perLineVerified2.set(ln, !isMapped || tsToAjs.has(ln));
      }
      response.body = { breakpoints: buildResponse(perLineVerified2) };
      this.syncBreakpointHitIdRegistration(
        [],
        orderedClientLines,
        isMapped,
        tsToAjs,
        perLineVerified2,
        clientLineToId
      );
      this.sendResponse(response);
      return;
    }
    const previous = this.appliedBreakpoints.get(storedKey) ?? /* @__PURE__ */ new Set();
    const toAdd = [];
    const toRemove = [];
    for (const ln of ajsLines) if (!previous.has(ln)) toAdd.push(ln);
    for (const ln of previous) if (!ajsLines.has(ln)) toRemove.push(ln);
    const ajsOk = /* @__PURE__ */ new Map();
    for (const ln of ajsLines) ajsOk.set(ln, true);
    for (const line of toAdd) {
      try {
        const t0 = Date.now();
        await this.bridge.setBreakpoint({ line, set: true });
        const dt = Date.now() - t0;
        if (dt > 5e3) this.outputDebug(`[setBreakpoint ${line} set=true] slow: ${dt}ms
`);
      } catch (e) {
        this.outputDebug(`[setBreakpoint ${line} set=true failed] ${this.errMsg(e)}
`);
        ajsOk.set(line, false);
      }
    }
    for (const line of toRemove) {
      try {
        const t0 = Date.now();
        await this.bridge.setBreakpoint({ line, set: false });
        const dt = Date.now() - t0;
        if (dt > 5e3) this.outputDebug(`[setBreakpoint ${line} set=false] slow: ${dt}ms
`);
      } catch (e) {
        this.outputDebug(`[setBreakpoint ${line} set=false failed] ${this.errMsg(e)}
`);
      }
    }
    const nowApplied = /* @__PURE__ */ new Set();
    for (const ln of ajsLines) {
      if (ajsOk.get(ln) !== false) nowApplied.add(ln);
    }
    if (nowApplied.size === 0) this.appliedBreakpoints.delete(storedKey);
    else this.appliedBreakpoints.set(storedKey, nowApplied);
    const perLineVerified = /* @__PURE__ */ new Map();
    for (const ln of orderedClientLines) {
      if (isMapped) {
        const aj = tsToAjs.get(ln);
        perLineVerified.set(ln, aj !== void 0 && ajsOk.get(aj) !== false);
      } else {
        perLineVerified.set(ln, ajsOk.get(ln) !== false);
      }
    }
    response.body = { breakpoints: buildResponse(perLineVerified) };
    this.syncBreakpointHitIdRegistration(
      toRemove,
      orderedClientLines,
      isMapped,
      tsToAjs,
      perLineVerified,
      clientLineToId
    );
    this.sendResponse(response);
  }
  /** Statement highlight when `srcStart` falls on `engineLine` in `file`. */
  statementInFile(file, srcStart, srcLength, engineLine) {
    if (!file || srcStart < 0 || srcLength <= 0) return null;
    const startPos = offsetToLineCol(this.lineOffsetCache, file, srcStart);
    const endPos = offsetToLineCol(this.lineOffsetCache, file, srcStart + srcLength);
    if (!startPos || !endPos) return null;
    if (startPos.line !== engineLine || endPos.line < startPos.line) return null;
    return { column: startPos.column, endLine: endPos.line, endColumn: endPos.column };
  }
  /** Drop child paths that this stop no longer has a frame inside. */
  releaseFinishedChildren(frames) {
    while (this.execTrace.current()) {
      const child = this.execTrace.current();
      const inside = frames.some((f) => {
        const line = f.line > 0 ? f.line : 1;
        const hit = this.statementInFile(child, f.srcStart, f.srcLength, line);
        if (!hit) return false;
        const col = f.col > 0 ? f.col : 1;
        return hit.column === col;
      });
      if (inside) return;
      this.execTrace.pop();
    }
  }
  // ---- stackTraceRequest (D-3) ------------------------------------------
  /**
   * Multi-frame stack walk with per-frame statement-precise highlight
   * when the engine surfaces valid `srcStart`/`srcLength` pairs.
   *
   * The helper-cpp side iterates `BGBCID_GetContextStack` (DISPID=2)
   * to collect every JScript frame and emits them as `frames[]` on
   * the BreakHitEvent (innermost first, global script body last).
   *
   * Per-frame highlight:
   *   - `srcStart`/`srcLength` are in BYTE units by default and in
   *     CHARACTER units if the .ajs starts with the `// USE_UTF8`
   *     directive. `offsetToLineCol` consults `getLineOffsets`
   *     which auto-detects the directive and builds the lookup
   *     table in whichever unit matches.
   *   - A sanity gate (`startPos.line === engineLine`) falls back
   *     to plain `line`+`column` if the engine and file-on-disk
   *     disagree (e.g. the .ajs was edited after launch).
   */
  async stackTraceRequest(response, _args) {
    const program = this.launchArgs?.program ?? "";
    const programName = program ? path3.basename(program) : "<script>";
    const programSource = program ? new import_debugadapter.Source(programName, program) : { name: "<script>" };
    await this.sourceMapReady;
    const engineFrames = this.lastBreakHit?.frames ?? [];
    this.releaseFinishedChildren(engineFrames);
    const childFiles = [...this.execTrace.paths()].reverse();
    const stackFrames = [];
    for (let idx = 0; idx < engineFrames.length; idx++) {
      const f = engineFrames[idx];
      let frameName = f.name && f.name.length > 0 ? f.name : "Host script block";
      let frameLine = f.line > 0 ? f.line : 1;
      let frameColumn = f.col > 0 ? f.col : 1;
      let endLine;
      let endColumn;
      const candidates = program ? [...childFiles, program] : childFiles;
      const hits = candidates.flatMap((file) => {
        const hit = this.statementInFile(file, f.srcStart, f.srcLength, frameLine);
        return hit ? [{ file, hit }] : [];
      });
      const engineCol = f.col > 0 ? f.col : 1;
      const chosen = hits.find((item) => item.hit.column === engineCol) ?? hits[0];
      let frameFile = program;
      const placed = chosen !== void 0;
      if (chosen) {
        frameFile = chosen.file;
        frameColumn = chosen.hit.column;
        endLine = chosen.hit.endLine;
        endColumn = chosen.hit.endColumn;
      }
      const inChild = frameFile.length > 0 && frameFile !== program;
      if (!placed && this.execTrace.current()) {
        frameName = `${frameName} \u2014 in child ${this.execTrace.current()}`;
      }
      const generatedPath = frameFile;
      const generatedLine = frameLine;
      const generatedColumn = frameColumn;
      let mappedToOtherFile = false;
      let frameSource = inChild ? new import_debugadapter.Source(path3.basename(frameFile), frameFile) : programSource;
      if (frameFile) {
        const startOrig = await this.sourceMaps.toOriginal({
          generatedPath: frameFile,
          line: frameLine,
          column: frameColumn
        });
        if (startOrig) {
          mappedToOtherFile = startOrig.originalPath.toLowerCase() !== frameFile.toLowerCase();
          frameSource = new import_debugadapter.Source(path3.basename(startOrig.originalPath), startOrig.originalPath);
          frameLine = startOrig.line;
          frameColumn = startOrig.column;
          if (endLine !== void 0 && endColumn !== void 0) {
            const endOrig = await this.sourceMaps.toOriginal({
              generatedPath: frameFile,
              line: endLine,
              column: endColumn
            });
            if (endOrig && endOrig.originalPath.toLowerCase() === startOrig.originalPath.toLowerCase()) {
              endLine = endOrig.line;
              endColumn = endOrig.column;
            } else {
              endLine = void 0;
              endColumn = void 0;
            }
          }
        }
      }
      const frame = {
        // DAP frame ids must be unique within a stop event; 1
        // for innermost, increasing outward.
        id: idx + 1,
        name: frameName,
        source: frameSource,
        line: frameLine,
        column: frameColumn,
        ...endLine !== void 0 ? { endLine } : {},
        ...endColumn !== void 0 ? { endColumn } : {}
      };
      if (mappedToOtherFile && generatedPath) {
        frame.iscopeGenerated = {
          path: generatedPath,
          line: generatedLine,
          column: generatedColumn
        };
      }
      stackFrames.push(frame);
    }
    if (stackFrames.length === 0) {
      stackFrames.push({
        id: 1,
        name: programName,
        source: programSource,
        line: this.lastBreakHit?.line ?? 1,
        column: this.lastBreakHit?.col ?? 1
      });
    }
    response.body = {
      stackFrames,
      totalFrames: stackFrames.length
    };
    this.sendResponse(response);
  }
  // ---- scopesRequest (D-4) ----------------------------------------------
  /**
   * Returns one "Locals" scope for the requested frame. We do NOT
   * fetch the VLST blob here — DAP semantics let `variablesRequest`
   * do the heavy lifting on first expand, which means a user who
   * never opens the Variables pane pays nothing.
   *
   * Frame mapping: `args.frameId` is the 1-based id we minted in
   * `stackTraceRequest` (== `frames[].idx + 1`). We look up the same
   * frame in `lastBreakHit.frames` to pull its engine `cntxtId`,
   * which is what `EvalReqData.uContxtID` wants. An unknown frame
   * (very defensive — only possible if the IDE drops `frameId=0` on
   * a synthetic frame) gracefully degrades to "no scopes".
   */
  scopesRequest(response, args) {
    const frames = this.lastBreakHit?.frames ?? [];
    const frame = frames[(args.frameId | 0) - 1];
    if (!frame) {
      response.body = { scopes: [] };
      this.sendResponse(response);
      return;
    }
    const handle = this.allocVariableHandle({
      kind: "scope-locals",
      contextId: frame.cntxtId,
      path: ""
    });
    response.body = {
      scopes: [{
        name: "Locals",
        variablesReference: handle,
        // `expensive: false` makes VS Code auto-expand the scope
        // on first stop, matching the behaviour of every other
        // mainstream debug adapter (Node, Python, etc.).
        expensive: false,
        presentationHint: "locals"
      }]
    };
    this.sendResponse(response);
  }
  // ---- variablesRequest (D-4) -------------------------------------------
  /**
   * Returns the children for one variablesReference. The first call
   * for a `scope-locals` handle issues a single COM
   * `getStackContent({uType=RTID_LocalVarScope, uContxtID})` to grab
   * the full VLST blob for the frame; subsequent calls drilling into
   * compound nodes consume the cached parse tree and never hit COM
   * again until the next stop.
   */
  async variablesRequest(response, args) {
    const handle = this.variableHandles.get(args.variablesReference);
    if (!handle) {
      response.body = { variables: [] };
      this.sendResponse(response);
      return;
    }
    let nodes = handle.cached;
    if (!nodes) {
      if (handle.kind !== "scope-locals" || handle.contextId === void 0) {
        response.body = { variables: [] };
        this.sendResponse(response);
        return;
      }
      nodes = await this.fetchLocals(handle.contextId);
      handle.cached = nodes;
    }
    const hideNoise = this.deps.getSetting("locals.hideEngineNoise", true);
    const omitNoise = hideNoise && this.deps.getSetting("locals.omitEngineNoise", true);
    const rows = (nodes ?? []).filter((n) => !hideNoise || !isGetVariableNoneRow(n));
    const siblingNames = new Set(rows.map((c) => c.name));
    const displayRows = omitNoise ? rows.filter((n) => !isEngineNoiseRow(n, siblingNames)) : rows;
    const parentPath = handle.path ?? "";
    const variables = handle.kind === "scope-locals" ? displayRows.filter((n) => !isHiddenTopLevelLocal(n)).map((n) => this.nodeToVariable(
      n,
      omitNoise ? void 0 : localsPresentationHint(n, siblingNames, hideNoise),
      parentPath,
      handle.contextId
    )) : displayRows.map((n) => this.nodeToVariable(
      n,
      omitNoise ? void 0 : localsPresentationHint(n, siblingNames, hideNoise),
      parentPath,
      handle.contextId
    ));
    response.body = { variables };
    this.sendResponse(response);
  }
  // ---- evaluateRequest (D-4) --------------------------------------------
  /**
   * Evaluates a single expression in the context of the requested
   * stack frame and returns it as a DAP `Variable`-shaped result.
   *
   * Used by:
   *   - Watch pane (`context: 'watch'`): persistent user expressions.
   *   - Hover popups (`context: 'hover'`): the IDE picks an identifier
   *     under the cursor; we evaluate it and show the value inline.
   *   - Debug Console REPL (`context: 'repl'`): an arbitrary
   *     expression the user typed into the console.
   *   - Clipboard (`context: 'clipboard'`): unusual; treated like watch.
   *
   * For compound results we mint a children handle so the user can
   * expand them just like a Watch tree node.
   */
  async evaluateRequest(response, args) {
    if (!this.bridge) {
      response.body = { result: "<no active session>", variablesReference: 0 };
      this.sendResponse(response);
      return;
    }
    const expression = (args.expression ?? "").trim();
    if (expression.length === 0) {
      response.body = { result: "", variablesReference: 0 };
      this.sendResponse(response);
      return;
    }
    if (args.context === "hover" && hoverWouldChangeState(expression)) {
      response.body = { result: "", variablesReference: 0 };
      this.sendResponse(response);
      return;
    }
    const frames = this.lastBreakHit?.frames ?? [];
    const frame = frames[((args.frameId ?? 1) | 0) - 1] ?? frames[0];
    const contextId = frame?.cntxtId ?? 1;
    try {
      const result = await this.bridge.getStackContent({
        req: (0, import_iscope_bridge_client.packEvalReqData)({ contextId, typeId: import_com_protocol_types2.RTID_PARCE_EXPRESSIONS }),
        list: expression
      });
      const words = (0, import_iscope_bridge_client.decodeVlstBase64)(result.rawBase64);
      const parsed = (0, import_iscope_bridge_client.parseVlst)(words);
      const root = parsed.roots[0];
      if (!root) {
        response.body = { result: "<engine returned empty result>", variablesReference: 0 };
      } else {
        const variable = this.nodeToVariable(root, void 0, "", contextId);
        response.body = {
          result: variable.value,
          ...variable.type !== void 0 ? { type: variable.type } : {},
          variablesReference: variable.variablesReference
        };
      }
    } catch (e) {
      response.body = { result: `<eval failed: ${this.errMsg(e)}>`, variablesReference: 0 };
    }
    this.sendResponse(response);
  }
  /**
   * Writes one primitive leaf. The expression is `slot = literal`,
   * which Q10 showed the engine executes. A compound child, or a
   * name that is not an identifier or `[index]`, is refused.
   */
  async setVariableRequest(response, args) {
    const handle = this.variableHandles.get(args.variablesReference);
    const node = handle?.cached?.find((item) => item.name === args.name);
    if (!this.bridge || !handle || handle.contextId === void 0 || !node || node.children !== void 0) {
      response.success = false;
      response.message = "only a primitive local can be set";
      this.sendResponse(response);
      return;
    }
    const expression = buildAssignment(handle.path ?? "", args.name, args.value);
    if (expression === null) {
      response.success = false;
      response.message = "only a primitive local can be set";
      this.sendResponse(response);
      return;
    }
    try {
      const result = await this.bridge.getStackContent({
        req: (0, import_iscope_bridge_client.packEvalReqData)({ contextId: handle.contextId, typeId: import_com_protocol_types2.RTID_PARCE_EXPRESSIONS }),
        list: expression
      });
      const words = (0, import_iscope_bridge_client.decodeVlstBase64)(result.rawBase64);
      const root = (0, import_iscope_bridge_client.parseVlst)(words).roots[0];
      const shown = root?.value ?? args.value;
      node.value = shown;
      response.body = { value: shown, variablesReference: 0, ...root?.type ? { type: root.type } : {} };
    } catch (e) {
      response.success = false;
      response.message = this.errMsg(e);
    }
    this.sendResponse(response);
  }
  // ---- D-4 internals ----------------------------------------------------
  /**
   * Fetch + parse a scope's VLST blob for the given engine context id.
   * Returns an empty array on COM failure (logged to Debug Console)
   * so the Variables pane stays usable even when one specific scope
   * fetch trips up.
   */
  async fetchLocals(contextId) {
    if (!this.bridge) return [];
    try {
      const result = await this.bridge.getStackContent({
        req: (0, import_iscope_bridge_client.packEvalReqData)({ contextId, typeId: import_com_protocol_types2.RTID_LOCAL_VAR_SCOPE }),
        list: ""
      });
      if (result.rawByteLen === 0) {
        this.outputDebug(`[locals ctx=${contextId}] engine returned empty VLST (frame may be global / unsupported)
`);
        return [];
      }
      const words = (0, import_iscope_bridge_client.decodeVlstBase64)(result.rawBase64);
      const parsed = (0, import_iscope_bridge_client.parseVlst)(words);
      return parsed.roots;
    } catch (e) {
      this.outputDebug(`[getStackContent ctx=${contextId} failed] ${this.errMsg(e)}
`);
      return [];
    }
  }
  /**
   * Convert one parsed VlstNode into the DAP `Variable` shape. Compound
   * nodes (those with a `children` array, even empty) get a fresh
   * variablesReference so the IDE can drill in; primitives get
   * `variablesReference: 0` to mark "leaf, do not expand".
   *
   * Display value heuristic for compounds:
   *   - if the engine emitted a type tag (e.g. "Obj"), reuse it as
   *     the value so the Variables pane shows something like
   *     `arr  Obj  Obj (5)`. The trailing count is informative —
   *     mirrors Chrome/Node DevTools.
   *   - empty type collapses to `"{...}"` which is the same hint
   *     the engine itself uses for [Methods].
   */
  nodeToVariable(n, presentationHint, parentPath, contextId) {
    if (n.children !== void 0) {
      const handle = this.allocVariableHandle({
        kind: "children",
        cached: n.children,
        path: joinAccess(parentPath, n.name) ?? parentPath,
        contextId
      });
      const valueText = n.type && n.type.length > 0 ? `${n.type} (${n.children.length})` : `{...} (${n.children.length})`;
      const row2 = {
        name: n.name,
        type: n.type,
        value: valueText,
        variablesReference: handle
      };
      if (presentationHint) row2.presentationHint = presentationHint;
      return row2;
    }
    const row = {
      name: n.name,
      type: n.type,
      value: n.value ?? "",
      variablesReference: 0
    };
    if (presentationHint) row.presentationHint = presentationHint;
    return row;
  }
  /** Allocate a fresh variablesReference, register the handle, return
   *  the id the IDE will use to drill in. */
  allocVariableHandle(h) {
    const id = this.nextVariableHandle++;
    this.variableHandles.set(id, h);
    return id;
  }
  /** Drop the entire handle table and reset the allocator. Called on
   *  every resume / disconnect to guarantee that a handle from the
   *  previous stop cannot accidentally satisfy a stale variablesRequest. */
  clearVariableHandles() {
    this.variableHandles.clear();
    this.nextVariableHandle = 1;
  }
  // ---- step / continue (D-3) --------------------------------------------
  continueRequest(response, _args) {
    this.resumeWith(
      import_com_protocol_types2.STEPACT_RUN,
      response,
      /*allThreadsContinued*/
      true
    );
  }
  nextRequest(response, _args) {
    this.resumeWith(import_com_protocol_types2.STEPACT_STEP_OVER, response, true);
  }
  stepInRequest(response, _args) {
    this.resumeWith(import_com_protocol_types2.STEPACT_STEP_INTO, response, true);
  }
  stepOutRequest(response, _args) {
    this.resumeWith(import_com_protocol_types2.STEPACT_STEP_OUT, response, true);
  }
  /**
   * Shared body for continue/next/stepIn/stepOut. Acknowledges the
   * DAP request, drops cached stop state (we are no longer paused),
   * and emits ContinuedEvent so VS Code clears its UI before the next
   * breakHit arrives - the gap between resumeExec and the next stop
   * can be visible to the user if the script is slow.
   */
  // ---- conditional breakpoint helpers ------------------------------------
  /**
   * Look up the condition expression for an AJS line across all stored
   * sources. Returns `undefined` when the BP is unconditional.
   * Iterates `breakpointConditions` values — O(number of sources with
   * conditions), which in practice is always ≤ 1 for single-file .ajs
   * and ≤ number of .ts files for mapped bundles.
   */
  findConditionForAjsLine(ajsLine) {
    for (const condMap of this.breakpointConditions.values()) {
      const c = condMap.get(ajsLine);
      if (c !== void 0) return c;
    }
    return void 0;
  }
  /**
   * Evaluate a JS expression in the engine's current break context and
   * return whether it is truthy. Fail-open: if the bridge is gone or the
   * RPC throws, returns `true` so the unexpected stop is still visible.
   *
   * Truthy contract mirrors JScript loose-equality falsy values:
   *   false, 0, "", null, undefined, NaN → false; everything else → true.
   */
  async evaluateConditionAt(expr, contextId) {
    if (!this.bridge) return true;
    try {
      const result = await this.bridge.getStackContent({
        req: (0, import_iscope_bridge_client.packEvalReqData)({ contextId, typeId: import_com_protocol_types2.RTID_PARCE_EXPRESSIONS }),
        list: expr
      });
      const words = (0, import_iscope_bridge_client.decodeVlstBase64)(result.rawBase64);
      const parsed = (0, import_iscope_bridge_client.parseVlst)(words);
      const val = String(parsed.roots[0]?.value ?? "").trim().toLowerCase();
      const FALSY = /* @__PURE__ */ new Set(["false", "0", "", "null", "undefined", "nan"]);
      return !FALSY.has(val);
    } catch (e) {
      this.outputDebug(`[COND-BP] eval error for "${expr}": ${this.errMsg(e)}
`);
      return true;
    }
  }
  /**
   * Async entry point called from `onBreakHit` when a breakpoint with
   * a condition fires. Evaluates the condition and either emits
   * StoppedEvent (condition met or eval error) or silently auto-resumes.
   */
  async checkConditionAndStop(condition, e, reason) {
    const contextId = e.frames?.[0]?.cntxtId ?? e.cntxtId ?? 1;
    const met = await this.evaluateConditionAt(condition, contextId);
    if (!met) {
      this.outputDebug(
        `[COND-BP line=${e.line}] "${condition}" \u2192 false, auto-resume
`
      );
      this.bridge?.resumeExec({ action: import_com_protocol_types2.STEPACT_RUN }).catch((err) => {
        this.outputDebug(`[COND-BP auto-resume failed] ${this.errMsg(err)}
`);
      });
      return;
    }
    this.outputDebug(`[COND-BP line=${e.line}] "${condition}" \u2192 true, stopping
`);
    this.sendStoppedForDebugReason(reason, e.line);
  }
  // ---- logpoint helpers -------------------------------------------------
  /**
   * Look up the log-message template for an AJS line across all stored
   * sources. Returns `undefined` when no logMessage is set.
   */
  findLogMessageForAjsLine(ajsLine) {
    for (const msgMap of this.breakpointLogMessages.values()) {
      const m = msgMap.get(ajsLine);
      if (m !== void 0) return m;
    }
    return void 0;
  }
  /**
   * Format and emit a logpoint message then auto-resume.
   * Template syntax: `{expr}` placeholders are replaced by the value
   * returned from the engine's RTID_ParceExpressions for `expr`.
   * Evaluation failures are shown inline as `{expr=<error>}`.
   * Output goes to the "iScope Trace" channel as a `console` category
   * DAP OutputEvent so it appears alongside regular trace lines.
   */
  async emitLogPointAndResume(template, e) {
    const contextId = e.frames?.[0]?.cntxtId ?? e.cntxtId ?? 1;
    const placeholders = [...new Set(
      [...template.matchAll(/\{([^}]+)\}/g)].map((m) => m[1])
    )];
    const values = /* @__PURE__ */ new Map();
    for (const expr of placeholders) {
      if (!this.bridge) {
        values.set(expr, "<no bridge>");
        continue;
      }
      try {
        const result = await this.bridge.getStackContent({
          req: (0, import_iscope_bridge_client.packEvalReqData)({ contextId, typeId: import_com_protocol_types2.RTID_PARCE_EXPRESSIONS }),
          list: expr
        });
        const words = (0, import_iscope_bridge_client.decodeVlstBase64)(result.rawBase64);
        const parsed = (0, import_iscope_bridge_client.parseVlst)(words);
        values.set(expr, String(parsed.roots[0]?.value ?? "undefined"));
      } catch (err) {
        values.set(expr, `<${this.errMsg(err)}>`);
      }
    }
    const message = template.replace(
      /\{([^}]+)\}/g,
      (_, expr) => values.get(expr) ?? `{${expr}}`
    );
    this.sendEvent(new import_debugadapter.OutputEvent(`[LOG line=${e.line}] ${message}
`, "console"));
    this.bridge?.resumeExec({ action: import_com_protocol_types2.STEPACT_RUN }).catch((err) => {
      this.outputDebug(`[LOG-BP auto-resume failed] ${this.errMsg(err)}
`);
    });
  }
  // ---- hit-count breakpoint helpers -------------------------------------
  /**
   * Parse a VS Code hit-condition string into a {op, n} pair.
   * Accepted forms: "5", "==5", ">5", ">=5", "<5", "<=5", "%5".
   * Leading / trailing whitespace is ignored; the comparison is
   * case-insensitive for the operator characters (though in practice
   * VS Code always sends lowercase operators).
   * Returns `null` for unrecognised strings so callers can fall back
   * gracefully (fail-open — show the stop).
   */
  parseHitCondition(raw) {
    const m = raw.trim().match(/^(==|>=|<=|>|<|%)?(\d+)$/);
    if (!m) return null;
    const n = parseInt(m[2], 10);
    if (!Number.isFinite(n) || n < 1) return null;
    return { op: m[1] || "==", n };
  }
  /**
   * Returns whether the current `count` (already incremented for this
   * hit) satisfies the parsed hit-condition. Fail-open: if `parsed` is
   * null, always returns `true` so the stop is visible to the user.
   */
  matchHitCondition(parsed, count) {
    if (!parsed) return true;
    switch (parsed.op) {
      case "==":
        return count === parsed.n;
      case ">=":
        return count >= parsed.n;
      case ">":
        return count > parsed.n;
      case "<":
        return count < parsed.n;
      case "<=":
        return count <= parsed.n;
      case "%":
        return count % parsed.n === 0;
      default:
        return true;
    }
  }
  /**
   * Look up the hit-condition string for an AJS line across all
   * stored sources. Returns `undefined` when no hit-condition is set.
   */
  findHitConditionForAjsLine(ajsLine) {
    for (const condMap of this.breakpointHitConditions.values()) {
      const c = condMap.get(ajsLine);
      if (c !== void 0) return c;
    }
    return void 0;
  }
  /**
   * Increment the hit counter for `ajsLine` (creating it if needed) and
   * return the new count. Uses `breakpointHitCounts`, keyed the same way
   * as `breakpointHitConditions` (any-source lookup without an explicit
   * storedKey is fine because we always access via the line number).
   */
  incrementHitCount(ajsLine) {
    let key = "__hits__";
    for (const [k, condMap] of this.breakpointHitConditions) {
      if (condMap.has(ajsLine)) {
        key = k;
        break;
      }
    }
    let lineMap = this.breakpointHitCounts.get(key);
    if (!lineMap) {
      lineMap = /* @__PURE__ */ new Map();
      this.breakpointHitCounts.set(key, lineMap);
    }
    const prev = lineMap.get(ajsLine) ?? 0;
    const next = prev + 1;
    lineMap.set(ajsLine, next);
    return next;
  }
  resumeWith(action, response, allThreadsContinued) {
    if (!this.bridge) {
      response.success = false;
      response.message = "cannot resume: no active bridge";
      this.sendResponse(response);
      return;
    }
    this.lastBreakHit = null;
    this.lastExceptionInfo = null;
    this.clearVariableHandles();
    this.sendResponse(response);
    this.sendEvent(new import_debugadapter.ContinuedEvent(SCRIPT_THREAD_ID, allThreadsContinued));
    this.bridge.resumeExec({ action }).catch((e) => {
      this.outputDebug(`[resumeExec action=${action} failed] ${this.errMsg(e)}
`);
    });
  }
  // ---- breakpoint helpers (D-3) -----------------------------------------
  /**
   * Cross-platform path normalisation suitable for case-insensitive
   * equality on Windows (which is where Oscilloscope.exe runs).
   * VS Code can hand us either "C:\\path\\file.ajs" or "c:/path/file.ajs"
   * depending on protocol layer; we collapse both to a single
   * canonical form.
   */
  normalisePath(p) {
    if (!p) return "";
    return path3.resolve(p).toLowerCase();
  }
  mintDapBreakpointId() {
    return this.nextDapBreakpointId++;
  }
  /**
   * Keeps `breakpointHitIdByEngineLine` aligned with the last successful
   * setBreakpoints response so `StoppedEvent.hitBreakpointIds` resolves.
   */
  syncBreakpointHitIdRegistration(toRemove, orderedClientLines, isMapped, tsToAjs, perLineVerified, clientLineToId) {
    for (const ajsLn of toRemove) {
      this.breakpointHitIdByEngineLine.delete(ajsLn);
    }
    for (const clientLn of orderedClientLines) {
      const id = clientLineToId.get(clientLn);
      const ver = perLineVerified.get(clientLn) ?? false;
      let ajsLn;
      if (isMapped) {
        ajsLn = tsToAjs.get(clientLn);
        if (ajsLn === void 0) continue;
      } else {
        ajsLn = clientLn;
      }
      if (ver && id !== void 0) {
        this.breakpointHitIdByEngineLine.set(ajsLn, id);
      } else {
        this.breakpointHitIdByEngineLine.delete(ajsLn);
      }
    }
  }
  /**
   * Emits `StoppedEvent`, attaching `hitBreakpointIds` when the client
   * stopped on a line breakpoint so VS Code can arm dependent breakpoints.
   */
  sendStoppedForDebugReason(reason, engineBpLine) {
    const ev = new import_debugadapter.StoppedEvent(reason, SCRIPT_THREAD_ID);
    if (reason === "breakpoint" && engineBpLine !== void 0) {
      const hid = this.breakpointHitIdByEngineLine.get(engineBpLine);
      if (hid !== void 0) {
        ev.body.hitBreakpointIds = [hid];
      }
    }
    this.sendEvent(ev);
  }
  /**
   * Compose the initial breakpoints comma-string for executeFile.
   * Drains entries matching the program path from breakpointBuffer
   * into appliedBreakpoints so subsequent mid-run setBreakpoints
   * requests can diff correctly. Foreign-source entries (very rare
   * - we are single-file today) are dropped with a console note.
   */
  buildInitialBreakpointString(program, explicit) {
    if (explicit && explicit.length > 0) {
      return explicit;
    }
    const programKey = this.normalisePath(program);
    const lines = this.breakpointBuffer.get(programKey);
    if (lines && lines.size > 0) {
      this.appliedBreakpoints.set(programKey, new Set(lines));
    }
    for (const [key, set] of this.breakpointBuffer) {
      if (key !== programKey && set.size > 0) {
        this.outputDebug(`-- ignoring ${set.size} breakpoint(s) for non-program source "${key}"
`);
      }
    }
    this.breakpointBuffer.clear();
    if (!lines || lines.size === 0) return "";
    return Array.from(lines).sort((a, b) => a - b).join(",");
  }
  // ---- disconnect / terminate ------------------------------------------
  async disconnectRequest(response, _args) {
    await this.teardown();
    this.sendResponse(response);
    this.onDidEnd?.();
  }
  async terminateRequest(response, _args) {
    await this.teardown();
    this.sendResponse(response);
    this.onDidEnd?.();
  }
  /**
   * Called from the AjsDebugAdapterFactory when the extension is
   * deactivating and there is no time to wait for VS Code to drive
   * disconnect through the DAP protocol. Idempotent.
   */
  async externalShutdown() {
    await this.teardown();
    this.onDidEnd?.();
  }
  async teardown() {
    this.clearEngineStartWatchdog();
    this.clearVariableHandles();
    this.breakpointConditions.clear();
    this.breakpointHitConditions.clear();
    this.breakpointHitCounts.clear();
    this.breakpointLogMessages.clear();
    this.breakpointHitIdByEngineLine.clear();
    this.nextDapBreakpointId = 1;
    await this.sourceMaps.dispose().catch(() => {
    });
    if (!this.bridge) return;
    const br = this.bridge;
    this.bridge = null;
    if (!this.launchSucceeded) {
      this.detachAndShutdownInBackground(
        br,
        this.ownsNewInstance ? "ifWeLaunched" : "never"
      );
      return;
    }
    try {
      if (this.hostTraceArmed) {
        await br.setHostTrace(false).catch(() => {
        });
        this.hostTraceArmed = false;
      }
      await br.shutdown({ closePolicy: "ifWeLaunched" }).catch(() => {
      });
    } finally {
      await br.stop().catch(() => {
      });
    }
  }
  /**
   * Issue 4 v3: detached background shutdown for failed-launch
   * teardown. See teardown() comment for the full rationale.
   *
   * Lifecycle:
   *   - Fire bridge.shutdown(closePolicy) without await ('never' by
   *     default; 'ifWeLaunched' for sessions that own a newInstance).
   *   - Arm a 15s watchdog. If shutdown completes first the
   *     watchdog is cleared. If watchdog fires first the bridge
   *     is force-killed (residual rude-disconnect risk - but
   *     better than a forever-alive helper).
   *   - Either way the bridge object is no longer referenced by
   *     this AjsDebugSession, so it can be GC'd once the helper
   *     process exits.
   */
  detachAndShutdownInBackground(br, closePolicy = "never") {
    const SAFETY_TIMEOUT_MS = 15e3;
    let resolved = false;
    const killTimer = setTimeout(() => {
      if (resolved) return;
      resolved = true;
      try {
        br.forceStop();
      } catch {
      }
    }, SAFETY_TIMEOUT_MS);
    const unref = killTimer.unref;
    if (typeof unref === "function") unref.call(killTimer);
    if (this.hostTraceArmed) {
      this.hostTraceArmed = false;
      void br.setHostTrace(false).catch(() => {
      });
    }
    br.shutdown({ closePolicy }).catch(() => {
    }).finally(() => {
      if (resolved) return;
      resolved = true;
      clearTimeout(killTimer);
      try {
        br.forceStop();
      } catch {
      }
    });
  }
  // ---- session-desktop UI ----------------------------------------------
  customRequest(command, response, args, request) {
    if (command === "ui/panelOpen") {
      void this.handlePanelOpen(response, args);
      return;
    }
    if (command === "ui/reportShow") {
      void this.handleReportShow(response);
      return;
    }
    if (command === "ui/reportTab") {
      void this.handleReportTab(response, args);
      return;
    }
    if (command === "ui/viewScroll") {
      void this.handleViewScroll(response, args);
      return;
    }
    if (command === "ui/setSelection") {
      void this.handleSetSelection(response, args);
      return;
    }
    if (command === "ui/getSelection") {
      void this.handleGetSelection(response);
      return;
    }
    if (command === "ui/graphData") {
      void this.handleGraphData(response);
      return;
    }
    if (command === "ui/screenshot") {
      void this.handleScreenshot(response, args);
      return;
    }
    if (command === "ui/modalList") {
      void this.handleModalList(response);
      return;
    }
    if (command === "ui/modalClick" || command === "ui/modalFill" || command === "ui/modalDismiss") {
      void this.handleModalAction(command, response, args);
      return;
    }
    super.customRequest(command, response, args, request);
  }
  async handleSetSelection(response, args) {
    const beginSec = args && typeof args === "object" && "beginSec" in args ? args.beginSec : void 0;
    const endSec = args && typeof args === "object" && "endSec" in args ? args.endSec : void 0;
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/setSelection requires the Oscilloscope this session launched"
      );
      return;
    }
    if (typeof beginSec !== "number" || typeof endSec !== "number") {
      this.sendErrorResponse(
        response,
        1001,
        "ui/setSelection requires beginSec and endSec"
      );
      return;
    }
    try {
      const result = await this.bridge.setSelection(beginSec, endSec);
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/setSelection failed: ${this.errMsg(e)}`);
    }
  }
  async handleGetSelection(response) {
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/getSelection requires the Oscilloscope this session launched"
      );
      return;
    }
    try {
      response.body = await this.bridge.getSelection();
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/getSelection failed: ${this.errMsg(e)}`);
    }
  }
  async handleViewScroll(response, args) {
    const key = args && typeof args === "object" && "key" in args && typeof args.key === "string" ? args.key : "";
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/viewScroll requires the Oscilloscope this session launched"
      );
      return;
    }
    if (key !== "home" && key !== "end" && key !== "pageUp" && key !== "pageDown") {
      this.sendErrorResponse(
        response,
        1001,
        "ui/viewScroll key must be home, end, pageUp, or pageDown"
      );
      return;
    }
    try {
      const result = await this.bridge.uiViewScroll({ pid: this.oscPid, key });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/viewScroll failed: ${this.errMsg(e)}`);
    }
  }
  async handleReportTab(response, args) {
    const title = args && typeof args === "object" && "title" in args && typeof args.title === "string" ? args.title : void 0;
    const key = args && typeof args === "object" && "key" in args && typeof args.key === "string" ? args.key : void 0;
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/reportTab requires the Oscilloscope this session launched"
      );
      return;
    }
    if (title && key) {
      this.sendErrorResponse(response, 1001, "ui/reportTab accepts 'title' or 'key', not both");
      return;
    }
    if (key !== void 0 && key !== "next" && key !== "previous") {
      this.sendErrorResponse(response, 1001, "ui/reportTab key must be next or previous");
      return;
    }
    try {
      const result = await this.bridge.uiReportTab({
        pid: this.oscPid,
        title,
        key
      });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/reportTab failed: ${this.errMsg(e)}`);
    }
  }
  async handleGraphData(response) {
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/graphData requires the Oscilloscope this session launched"
      );
      return;
    }
    try {
      const result = await this.bridge.uiGraphData({ pid: this.oscPid });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/graphData failed: ${this.errMsg(e)}`);
    }
  }
  async handleModalList(response) {
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/modalList requires the Oscilloscope this session launched"
      );
      return;
    }
    try {
      const result = await this.bridge.uiModalList({ pid: this.oscPid });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/modalList failed: ${this.errMsg(e)}`);
    }
  }
  /** The helper checks the arguments and the window. `pid` is always
   *  this session's process, whatever the request says. */
  async handleModalAction(command, response, args) {
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        `${command} requires the Oscilloscope this session launched`
      );
      return;
    }
    const target = { ...args, pid: this.oscPid };
    try {
      response.body = command === "ui/modalClick" ? await this.bridge.uiModalClick(target) : command === "ui/modalFill" ? await this.bridge.uiModalFill(target) : await this.bridge.uiModalDismiss(target);
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `${command} failed: ${this.errMsg(e)}`);
    }
  }
  async handleScreenshot(response, args) {
    const hwnd = args && typeof args === "object" && "hwnd" in args && typeof args.hwnd === "string" ? args.hwnd : void 0;
    const mode = args && typeof args === "object" && "mode" in args && args.mode === "screen" ? "screen" : void 0;
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/screenshot requires the Oscilloscope this session launched"
      );
      return;
    }
    try {
      const result = await this.bridge.screenshot({ pid: this.oscPid, hwnd, ...mode ? { mode } : {} });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/screenshot failed: ${this.errMsg(e)}`);
    }
  }
  async handleReportShow(response) {
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/reportShow requires the Oscilloscope this session launched"
      );
      return;
    }
    try {
      const result = await this.bridge.uiReportShow({ pid: this.oscPid });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/reportShow failed: ${this.errMsg(e)}`);
    }
  }
  async handlePanelOpen(response, args) {
    const file = args && typeof args === "object" && "file" in args && typeof args.file === "string" ? args.file : "";
    if (!this.bridge || !this.oscWeLaunched || this.oscPid <= 0) {
      this.sendErrorResponse(
        response,
        1001,
        "ui/panelOpen requires the Oscilloscope this session launched"
      );
      return;
    }
    if (!file) {
      this.sendErrorResponse(response, 1001, "ui/panelOpen requires 'file'");
      return;
    }
    try {
      const result = await this.bridge.uiPanelOpen({ pid: this.oscPid, file });
      response.body = result;
      this.sendResponse(response);
    } catch (e) {
      this.sendErrorResponse(response, 1001, `ui/panelOpen failed: ${this.errMsg(e)}`);
    }
  }
  // ---- utilities -------------------------------------------------------
  outputDebug(text) {
    this.sendEvent(new import_debugadapter.OutputEvent(text, "console"));
  }
  /**
   * Phase 3 freshness check: emit a friendly warning when `.ts` is
   * newer than its resolved `.ajs` bundle. Best-effort — any stat
   * error is swallowed so a transient FS hiccup does not derail the
   * launch. The warning is informational only; we always proceed to
   * run the bundle that the resolver picked.
   */
  warnIfBundleStale(tsPath, ajsPath) {
    if (!tsPath || tsPath === ajsPath) return;
    try {
      const tsStat = (0, import_node_fs2.statSync)(tsPath);
      const ajsStat = (0, import_node_fs2.statSync)(ajsPath);
      if (tsStat.mtimeMs <= ajsStat.mtimeMs) return;
      const tsName = path3.basename(tsPath);
      const ajsName = path3.basename(ajsPath);
      this.outputDebug(
        `[stale-bundle] ${ajsName} is older than ${tsName}. The engine is about to run the previous build of your script. Add a "preLaunchTask" to launch.json (e.g. "npm: build") so F5 always re-bundles, or run your build command manually before F5.
`
      );
    } catch {
    }
  }
  errMsg(e) {
    if (e instanceof Error) return e.message;
    if (typeof e === "string") return e;
    try {
      return JSON.stringify(e);
    } catch {
      return String(e);
    }
  }
};

// packages/dap-adapter/src/server.ts
var headlessState = /* @__PURE__ */ new Map();
var bundledRoot = process.env["ISCOPE_EXTENSION_PATH"] ?? void 0;
var deps = {
  resolveHelperPath: (userOverride) => (0, import_iscope_bridge_client2.resolveHelperPath)({
    bundledRoot,
    userOverride
  }),
  // The headless harness passes its required settings through
  // `launch.json`-style arguments (`mwfFile` / `autoLaunch` /
  // `oscilloscopePath` / ...) so the persistent-settings lookup is
  // intentionally a no-op here. We fall back to the `fallback`
  // value the caller already supplied.
  getSetting: (_key, fallback) => fallback,
  getWorkspaceState: (key) => headlessState.get(key),
  setWorkspaceState: (key, value) => {
    headlessState.set(key, value);
  },
  log: (line) => process.stderr.write(`[dap-server] ${line}
`)
  // `promptOscMissing` deliberately omitted — there is no UI to
  // surface a "Browse for Oscilloscope.exe" dialog from a headless
  // process. The OSC_NOT_FOUND error simply propagates as a regular
  // DAP launch failure.
};
var session = new AjsDebugSession(deps);
session.start(process.stdin, process.stdout);
if (bundledRoot && !(0, import_node_fs3.existsSync)(path4.resolve(bundledRoot))) {
  process.stderr.write(`[dap-server] WARN: ISCOPE_EXTENSION_PATH does not exist: ${bundledRoot}
`);
}
