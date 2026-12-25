---
name: check-recordings
description: Run one Autoscope .ajs analyzer over many .mwf recordings and report the result for each file. Use when the user wants to test a script on a folder of oscillograms or compare results before and after a change.
---

# Check an analyzer on many recordings

1. Before the first launch in a chat, call `system_guide` with topic `overview`.
2. List the `.mwf` files the user named. Read each one with `osc_meta`. Set aside a file that cannot fit the script, for example with too few channels, and say so.
3. Run one file first and check that the result makes sense. Learn here which dialogs the script opens.
4. Run the rest with `debug_run`, `newInstance: true` and `window: "hidden"`, so that the user's own window stays untouched. Give each run its own `session`. Start with one run at a time, and use at most 3 at once.
5. Answer the script's own dialogs with `modalRules`. A rule works once, so two dialogs need two rules. Never add a rule that confirms a Save changes dialog.
6. After each run read `transition` and `output`, then call `debug_disconnect` for that `session`, also when the run failed.
7. Report a table with one row per file: file name, how the run ended, the main values, and the error text when there is one. Count the files that passed, failed and were set aside. Do not leave out a file.

A run passed only when `transition.state` is `terminated` and `exitInfo.reason` is `script-finished`. `running` means it needs more time: call `debug_wait` with the same `session`. `blockedByDialog` means a dialog nobody answered. `paused` with reason `exception` is a runtime error.

To compare two versions of a script, run both on the same files with the same dialog answers and list only the files where the values differ.
