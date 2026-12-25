---
name: write-analyzer
description: Write or change an Autoscope .ajs analyzer script for USB Oscilloscope. Use when the user wants a script that measures, searches or reports something on an .mwf oscillogram.
---

# Write an analyzer script

An `.ajs` analyzer runs inside USB Oscilloscope, reads the open oscillogram through the `Host` object and writes a report.

1. Read the recording with `osc_meta` when the user names an `.mwf` file: channel names, channel count, sample rate, duration. Do not guess which channel holds which signal. Ask when the names do not say.
2. Call `host_types`. Use only `Host` names and signatures from that text.
3. If the project already builds `.ajs` from TypeScript, change the `.ts` source and use the project's own build. Otherwise write the `.ajs` file directly.
4. Run it with `debug_run` on the recording and read the report. For the first run in a chat, call `system_guide` with topic `overview` before that.
5. Compare the result with the signal. A script that ends without an error can still measure the wrong edge.
6. Call `debug_disconnect`.

## Rules for the script

- The engine is ECMAScript 3. Do not use `let`, `const`, arrow functions, template strings, classes, `JSON`, `Object.keys`, `String.trim`, or array methods such as `forEach`, `map` and `indexOf`. Do not leave a trailing comma in an array or object.
- There is no `console`. `Host.ReportOut(text)` writes to the report. End a line with `\n`. Text sent with level 2 or higher does not reach the report.
- Channels start at 1. Positions and lengths are sample indexes. Seconds are `samples / Host.Frequency`.
- `Host.FindFront`, `Host.SynchBy` and `Host.FindPeak` return -1 when nothing is found. Check for it before using the position.
- In a loop over fronts, move the start past the front just found, and leave the loop when `Host.CanContinue()` is false.
- Check that `Host.Channels` covers the channel you read. A channel or position outside the file reads as 0, not as an error.

## Example

Measures the period between rising edges on channel 1.

```javascript
function measurePeriods(channel, level) {
    var pos = Host.FindFront(channel, 1, level, 0, 0, 2, 0.1);
    var count = 0;
    var next;
    while (pos >= 0 && Host.CanContinue()) {
        next = Host.FindFront(channel, 1, level, pos + 1, 0, 2, 0.1);
        if (next < 0) break;
        count = count + 1;
        Host.ReportOut(count + ": " + ((next - pos) * 1000 / Host.Frequency).toFixed(3) + " ms\n");
        if (next <= pos) break;
        pos = next;
    }
    if (count === 0) Host.ReportOut("No period found on channel " + channel + "\n");
}

measurePeriods(1, 2.5);
```
