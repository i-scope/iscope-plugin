---
name: debug-analyzer
description: Find and fix a fault in an Autoscope .ajs analyzer, using breakpoints and variables in USB Oscilloscope. Use when a script fails, hangs, opens an unexpected dialog, or reports a wrong value.
---

# Debug an analyzer script

1. Before the first launch in a chat, call `system_guide` with topic `overview`.
2. Reproduce the fault with `debug_run`: pass `program` and, when the user named a recording, `mwfFile`. Read `transition` and `output`. The field `transition.next` names the next tool.
3. Act on what happened:
   - `paused` with reason `exception`: a runtime error. Read `debug_read_output`, `debug_stack_trace` and `debug_variables` before you disconnect. The script will not finish by itself.
   - `running`: the script is still going. Look at `modal` for an open dialog, otherwise call `debug_wait`.
   - The launch failed: often a syntax error. Call `debug_disconnect`, dismiss the dialog with `ui_modal_dismiss`, fix the file, launch again.
   - It finished with a wrong value: go to step 4.
4. For a wrong value, call `debug_disconnect`, then `debug_launch` with `stopOnEntry: true`. Set breakpoints with `debug_set_breakpoints` where the value is computed, and continue. Read `debug_variables` or `debug_evaluate` and compare with what the signal should give. Pass the `.ts` file as `program` when the script is built from TypeScript.
5. State the cause with the values you saw. Then fix the source, not the generated `.ajs`, and build again when the project has a build.
6. Repeat the run from step 2 on the same recording. Say which recording and which result confirm the fix.
7. Call `debug_disconnect`.

## Limits

- Never confirm a Save changes dialog unless the user asked to save that recording.
- Do not stop `Oscilloscope.exe` or `iScopeBridge.exe` by image name. The user may have their own window open.
- There is no pause command for a running script. Use breakpoints. `ui_script_stop` aborts the script.
- For dialogs, several windows and the meaning of each result, read the `system_guide` topics `dialogs`, `windows` and `results`.
