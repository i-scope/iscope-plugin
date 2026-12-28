# iScope MCP agent guide

<!-- topic:overview -->

When `iscope-debug` and `debug_run` are available, do not ask the user to open Oscilloscope. When no process is running, `debug_run` with the default `autoLaunch` starts the program. `mwfFile` and `openFileBeforeRun` open the file. `debug_disconnect` closes the window only when this session opened it.

Several windows are normal. The limit is 8. Each window has its own `session`. `newInstance` opens an extra window, and `debug_disconnect` closes that window. `targetPid` attaches to a window that is already open and leaves it open. The same `session` is for later calls to one window. A second window is another session.

Call `system_guide` with topic `overview` before the first Oscilloscope launch or debug session. A known `.mwf` metadata read uses `osc_meta` and does not need that lookup. For several windows, read topic `windows`.

In Claude, ChatGPT and Codex the iScope plugin starts the server. In Visual Studio Code and Cursor the iScope extension registers it. The next two paragraphs are about the extension.

When the namespace is missing, the iScope extension registers the server when the editor starts. `iScopeAjs.mcpRegistration` must be `always`. A new chat is needed after a reload. In Visual Studio Code the server starts when a chat uses it. Do not ask the user to edit `mcp.json`.

When the Extensions row for iScope shows Restart Extensions, tell the user to click it. Reload Window keeps the previous extension running, so `system_guide` stays on the previous text. That click starts the new version. Do not edit `mcp.json`.

An `osc_meta` result "The oscillogram reader is not available" means `mwf-meta.cjs` is missing. The server is up. `debug_run` does not use that reader.

This server drives an `.ajs` script inside Oscilloscope. A transition's `next` field names the tool to call and why. `timeout` means the script is still running. `terminated` means it finished.

Tools by task:

- Run and wait: `debug_run` (start and wait in one call), `debug_launch`, `debug_wait`, `debug_read_output`
- Session: `debug_disconnect`, `debug_current_state`, `debug_sessions_list`
- Breakpoints: `debug_set_breakpoints`
- Step: `debug_continue`, `debug_step_over`, `debug_step_into`, `debug_step_out`
- Inspect: `debug_stack_trace`, `debug_scopes`, `debug_variables`, `debug_evaluate`, `debug_snapshot`
- Source maps: `debug_resolve_source`
- Oscillograms: `osc_find`, `osc_meta`
- Dialogs: `ui_modal_list`, `ui_modal_click`, `ui_modal_fill`, `ui_modal_dismiss`
- Window: `ui_screenshot`, `ui_report_show`, `ui_report_tab`, `ui_graph_data`, `ui_view_scroll`, `ui_set_selection`, `ui_get_selection`, `ui_get_bookmarks`, `ui_delete_bookmark`, `ui_clear_bookmarks`
- Stop the script: `ui_script_stop`
- Analyzer panel: `ui_panel_open`
- Plugin host: `host_open`, `host_close`, `device_start`, `device_confirm`, `device_wait`, `device_stop`, `device_state`, `emulation_mode`, `preset_list`, `preset_load`, `plugin_list`, `plugin_load`, `plugin_unload`, `plugin_state`, `plugin_panel_shot`, `plugin_controls`, `plugin_control_get`, `plugin_control_click`, `plugin_control_select`, `plugin_control_set_text`, `plugin_control_set`, `host_status`, `host_signal`, `host_crash_report`, `host_trace`
- Guide: `system_guide` (this text; an `update` field there means a newer plugin is published, see topic `update`) and the resource `iscope://guide`, `host_types`
- Diagnostics: `system_preflight_check`, `system_abi_check`

<!-- topic:run -->

To run a script and wait for the end, call `debug_run`. It launches, waits until the script pauses or finishes (default 30 s), and returns the transition, the `next` tool, and the tail of Host.ReportOut. `debug_launch` is for breakpoints and stepping.

`debug_launch` returns after about 1.5 seconds. `paused` means the script halted (entry, breakpoint, or exception). `running` means it is still going, including when `waitedMs` is set: call `debug_wait`. That wait is how you learn that the script finished. `terminated` with `exitInfo.reason` `script-finished` means the script ended. `terminated` with `exitInfo.reason` `blockedByDialog` means an unmatched dialog on a hidden window outlived `blockedDialogTimeoutMs`. `exitInfo.title`, `exitInfo.signature`, `exitInfo.hwnd`, and `exitInfo.screenshot` describe that dialog. That reason wins over `script-finished`. Then `debug_read_output` (Host.ReportOut and adapter lines) and `debug_disconnect`. `disconnected` means the session was closed while a wait was still pending.

`debug_continue` and `debug_step_over` / `debug_step_into` / `debug_step_out` already wait for the next pause. Use `debug_wait` when that wait returns `running`, and after `debug_launch`.

Pass `.ts` as `program` when a sibling `.ajs` exists. Frames then use `sourceOrigin` `mapped`. `unmapped-fallback` means the map has a gap for that line. `debug_resolve_source` translates a position without a session.

<!-- topic:results -->

| What happened | What you see | Next |
| --- | --- | --- |
| The script finished | `terminated`, reason `script-finished` | `debug_read_output`, then `debug_disconnect` |
| Runtime error (`throw`, missing name, null method) | `paused`, `stopped.reason` `exception`. The script will not finish by itself | `debug_read_output`, then `debug_disconnect` |
| Syntax error | `debug_launch` fails. A dialog may stay open | `debug_disconnect`, dismiss with `ui_modal_dismiss`, launch again |
| Caught error | The script keeps running and can still reach `terminated` | `debug_wait` |
| Dialog while running | `running` with `waitedMs`, and `modal` when a dialog is visible | `ui_modal_list`, fill, click |
| Hidden window, dialog nobody answered | `debug_run` and `debug_wait` return `terminated`. `exitInfo.reason` is `blockedByDialog` after `blockedDialogTimeoutMs` (default 15 s). `exitInfo.title`, `exitInfo.signature` (`configure`, `diagnostic`, or `unknown`), `exitInfo.hwnd`, and `exitInfo.screenshot` are that dialog. This reason wins over `script-finished` | `debug_disconnect`. The next `modalRules.title` is a substring of `exitInfo.title`. Do not confirm Save |

A launch `timeout` is not a rejection. The script may still be inside `executeFile`.

<!-- topic:oscillograms -->

For a known binary `.mwf` recording, use `osc_meta` directly for metadata, channels, sample rate, duration, markers and bookmarks. No script, host launch or guide lookup is needed. A text-file reader cannot interpret a `.mwf`. No custom binary parser is needed for the supported metadata. `osc_meta` reads one `.mwf` file. It does not start Oscilloscope, run a script, or open a debug session. The result has the sampling frequency, recording duration, sample count, channel count, channel names, bits per sample, file size, every description stored in the file (`ascii` is the text whose language id is 0), level and range markers with both bounds and the comment, bookmarks with the sample, the seconds and the text, the associated script and the analyzer panel when the file has them, text records such as `Recorded`, and `delta`. `delta` is true only when the sample marker is `Pd`. `PD` and `WD` are false. The reader does not unpack the samples, measure voltages, detect signal edges, or analyze signals.

`osc_find` searches a local index of oscillogram files. It does not open those files and does not start Oscilloscope. The index is `%LOCALAPPDATA%\iScope\oscillogram-index.json`, unless `ISCOPE_OSCILLOGRAM_INDEX` names another file. A version 2 index stores the same record `osc_meta` reads from the file. `text` matches the path, a channel name, a marker comment, a bookmark comment, a description, the ASCII field, `Recorded`, `InDes`, the script, or the panel. `sampleRate`, `channels`, `minDurationSec`, and `maxDurationSec` narrow the same search. Rebuild the index with `npm run index:oscillograms` in `@i-scope/mcp-server`. A version 1 index still searches the fields it has, and the result says it is incomplete: bookmarks, marker bounds, the script, and the panel are absent until that rebuild. When the index is missing, the tool names that path and does not scan the disk.

<!-- topic:dialogs -->

`ui_modal_list` lists visible dialogs and their controls. A session that launched a hidden window is served by that session's helper, so a dialog on the private desktop is listed and can be filled, clicked, and dismissed. Pass the same `session` on all four calls. A name from `host_open` works too: when a tool returns `modal`, the program waits for an answer, `modal.text` is its question, `ui_modal_list` has the buttons, and `ui_modal_click` answers. `modal.save` is true only for a question about saving; do not answer Yes to it unless the user asked to save. `modal` on `debug_run` and `debug_wait` uses the same helper. `ui_modal_fill` sets an Edit, ComboBox, or ComboBoxEx32. The Vista file-name field is control id 1148. `ui_modal_click` clicks a button (1 is OK, 2 is Cancel, 6 is Yes, 7 is No) and refuses the main window. `ui_modal_dismiss` closes a dialog. `ui_screenshot` returns a PNG in physical pixels. Pass a dialog `hwnd` from `ui_modal_list`. Pass `session` when this session launched the window, so a hidden window is in the PNG. The default `mode` is `print`: PrintWindow paints the window into the bitmap and can fill a graph dock that is empty on the screen. `mode` `screen` copies the window DC with BitBlt after the window has drawn itself and does not send that paint. Accept graphs and the dock only from `mode` `screen`, on `ui_screenshot`, `plugin_state`, and `plugin_panel_shot`. Do not call GetWindowRect or PrintWindow from a process that is not per-monitor DPI aware: at 250% the picture is only the top-left fragment.

Never confirm a Save changes dialog (Yes or OK, control id 6 or 1), in any language. That writes the oscillogram. Leave it, or dismiss with No (id 7), unless the user asked to save that file. Do not put that dialog in `modalRules` with button 1 or 6.

A form the script opens itself, even as its first action, does not fail the launch. `debug_run` returns `running` with `modal`. Answer it with `ui_modal_fill` and `ui_modal_click`, or leave it to the user, then call `debug_wait`. A `Host.ReportOut` line written right before `Configure()` can be missing from `debug_read_output` when Oscilloscope has no `trace-hold` capability: it drops the debugger event. The line is on the Report page, and the lines after the form arrive.

On a hidden window `blockedDialogTimeoutMs` (default 15 s) counts from the moment the dialog appears. `ui_modal_fill` does not extend it, and a dialog that is still open at the end is closed and reported as `blockedByDialog`. Each new dialog has its own time. Use `modalRules` for a dialog you know in advance. To answer a dialog by hand, pass a longer `blockedDialogTimeoutMs` to `debug_run` or `debug_launch`, for example 120000.

A dialog that was open before the launch, or that Oscilloscope shows instead of starting the script, fails that launch. The click does not resume the failed launch, but Oscilloscope may already have the script and start it once the dialog is gone. Call `debug_disconnect`, close the dialog, and check `ui_modal_list` and the report. Call `debug_launch` again only if the script did not start. A dialog with `signature` `configure` belongs to a script that is already running: answer it and do not launch it again.

<!-- topic:windows -->

The default window is visible. `window: "hidden"` runs Oscilloscope on a private desktop (version level 1 or newer). An unmatched dialog there ends `debug_run` and `debug_wait` as `terminated` with `exitInfo.reason` `blockedByDialog`, including `title`, `signature`, `hwnd`, and `screenshot`. `script-finished` does not replace that reason. A rule fires once: two dialogs with the same title need two rules. Do not add a Save changes rule that clicks button 1 or 6.

`newInstance: true` starts a private extra window and `debug_disconnect` closes it. `targetPid` attaches to a window that is already open and never closes it. Give each window its own `session` and pass that name on later calls. Two sessions do not share a window. `debug_sessions_list` shows them. `debug_current_state` is a snapshot and does not wait. The cap defaults to 8 (`ISCOPE_MCP_MAX_SESSIONS`).

`ui_report_show` shows the Report page on the window this session launched. Call it after `debug_run`, then use `ui_screenshot` to capture the page or `ui_report_tab` to select a tab. It works with hidden windows. Dismiss any modal first. It does not run the script again.

`ui_report_tab` shows one tab inside the Report page. `title` is the caption or a unique part of it. An exact caption wins. `key` `next` is Ctrl+Tab and `key` `previous` is Ctrl+Shift+Tab. Pass `title` or `key`, not both. With neither, the call lists the captions and which one is selected, and sends no key. The report frame reads Ctrl+Tab while that frame is focused. Plain Tab does not change the tab. The helper focuses the frame and injects the chord. It does not run a script and it does not switch between the oscillogram and the Report page. The Report page has to be on screen, so call `ui_report_show` first. It runs on this session's helper, so a hidden window still receives the chord. A modal that is already open makes the call fail. Then `ui_screenshot` is the picture of that tab.

`ui_graph_data` reads the points of the graphic tab on screen. Pass `title` to show that tab first; the call then does `ui_report_show` and `ui_report_tab`. With no `title`, the page already on screen has to be a graphic tab. The helper sends File, Save to that page only and writes a temporary coordinate file. The tool returns the axis label and each series as a name, a unit, and the points, then deletes the file. It does not run a script and it does not save the oscillogram. Oscilloscope 5.2.3.0 or newer writes this file. A modal that is already open makes the call fail. A comma or a line break inside a name is part of the name.

`ui_view_scroll` moves the visible part of the recording. `key` is `home`, `end`, `pageUp`, or `pageDown`. Home goes to the start of the recording and End goes to its end. Page Up and Page Down step one page. The helper posts that key to the waveform frame. These keys are not menu commands. It does not run a script and it does not switch between the oscillogram and the Report page. The oscillogram page has to be the one on screen. On the Report page the same key does not move the recording. It runs on this session's helper, so a hidden window still receives the key. A modal that is already open makes the call fail. Then `ui_screenshot` is the picture of the view.

`OSC_UPDATE_REQUIRED` means the installed Oscilloscope.exe is too old. Repeat the sentence after that marker, including its URL, unchanged.

<!-- topic:panels -->

`ui_panel_open` chooses Analysis → Load analyzer panel and fills the file dialog with an existing `.aps`, `.apn`, or `.apc`. It works on a hidden window and leaves the `.mwf` unsaved. Dismiss any modal first.

`executeFile` runs a script without opening an analyzer panel. If an error replaces the Report tab with source, check whether the script was launched through Open script → Execute.

<!-- topic:plugins -->

A plugin host is a private Oscilloscope window for a 32-bit DLL. Pass the absolute path of `Oscilloscope.exe` to `host_open`. Use `window: "hidden"` for a private desktop. The host runs independently of script debugging. Give each concurrent window its own `session` (default `host`). `host_close` closes only that process, stops a running device, and does not save changes to an opened file. A recording that is in no file, such as a capture from an instrument, keeps the window and the session open: `closed` is false and `unsaved` has the question. Save the recording, or ask the user before you pass `discard: true`, which loses it. When the session ends, a hidden window is closed and its unsaved recording is lost. Use disposable recordings and never terminate processes by image name.

Each Oscilloscope window has its own Software Emulator. Windows that play recordings run in parallel, also across sessions, and do not wait for each other. A connected instrument serves one window at a time. With two instruments, two windows can each use their own. While a window uses the instrument, do not call `device_start` or `preset_load` in another one, not even for the emulator: selecting a device opens every connected instrument for a moment, and a refused open leaves the instrument busy until it is plugged in again.

Use a writable copy with `Presets` and `Plugins` beside the executable. Under Program Files, the application keeps data in `%LOCALAPPDATA%\USB Oscilloscope v5`. `device_state` checks both locations for `LastMode.upc` and lists files changed since `host_open`.

`device_start` defaults to `source: "emulator"`. Pass `mwf`, `channels` (1, 2, 4, or 8), and `cycling` (default true for repeated playback). Use an Oscilloscope version that supports starting Software Emulator from an open recording. `device_start` and `device_confirm` stop emulation that this session started before they send the command, because a second start over a playing emulator closes the program with 0xC0000005. Check `ok` and `reason`, then confirm playback with `host_status` and `host_signal`. `device_confirm` confirms the current configuration. `source: "device"` starts the connected instrument. The program chooses the device itself, and in a window that used the emulator it chooses the emulator again: then `ok` is false, and `preset_load` or a new `host_open` session starts the instrument.

`device_wait` accepts `until` values `data`, `end`, and `either`. The default timeout is 40 seconds. Choose `end` to wait for playback to stop, or `either` to return on the first start or stop condition. Compare `statusBefore` and `statusAfter`. Only a file-end transition sets `endedBecauseFileEnded` and `timeToEndMs`. A user stop gives `stopReason: "user"` and `device_stop` gives `stopReason: "device-stop"`.

Use `emulation_mode` for Control → Forced emulation mode. This is a toggle. Send `on` once in a fresh session. The `read` action reports only the state requested by this session. Confirm actual playback by checking the status text.

`preset_list` reads `Presets` beside the executable in dialog order. `preset_load` chooses the file by its full stem, caption or `folder/name`, up to three folders deep. It stops emulation that this session started before it opens the list, because the program finds no Software Emulator while a file is playing. `loaded` is null when the preset was not loaded: `error` says why and `modal` is the dialog on screen. Answer that dialog before the next call.

`host_status` reports the active page, status text, whether the device is running, and visible dialogs. It does not take a screenshot. `stopReason` is null until a stop is observed. `device_state` also reports `running` and `endedBecauseFileEnded`.

`plugin_state` reports the DLL, the text of its child windows, and a PNG of the first large child. That child is the waveform. `plugin_panel_shot` writes a PNG of the plugin dialog itself. Pass `hwnd`, or `controlId` to pick the dialog that contains it. Both pictures stay available. Pass `mode` `screen` when the picture is how the dock or a graph is accepted. That mode is BitBlt from the window DC. The default `print` uses PrintWindow and can show a dock the user does not see.

A plugin panel is a visible `#32770` child of the main frame. The waveform (`ScView`), the measure bar, and the status bar are not panels. `includeUnnamed` also returns controls whose id is 0. A label is a static to the left on the same row, or a short static directly above the control. A static that is only a number or a number plus a unit is not a label, a static longer than 32 characters or containing a period is not used as a z-order caption, and a static already used for one control is not reused. `labelSource` is `geometry`, `zorder`, or `none`. `labelScore` is higher when the static sits closer. Address a control by `controlId`, `hwnd`, or `label`. Two matches return `candidates` and do not act.

| Class | Read | Action | Notification | Limit |
| --- | --- | --- | --- | --- |
| Edit | `text` | `plugin_control_set_text` | `WM_SETTEXT`, then `EN_CHANGE`. `notify` `killfocus` or `both` also sends `WM_KILLFOCUS` and `EN_KILLFOCUS` | multiline and `ES_NUMBER` use the same messages |
| Button | `text` | `plugin_control_click` | `BN_CLICKED` | a group box is `not supported` |
| CheckBox, RadioButton | `checked` is `unchecked`, `checked`, or `indeterminate` | `mode` `click` is `BM_CLICK`. `mode` `set` is `BM_SETCHECK` plus `BN_CLICKED`. A radio set also clears the other radios on that parent and returns `extra.group` | the messages above | `checked` is 0, 1, or 2 |
| ComboBox, ComboBoxEx32 | `selectedIndex`, `items` | `plugin_control_select` by `index` or item `text` | `notify` `selchange` sends `CBN_SELCHANGE`, `selendok` sends `CBN_SELENDOK`, `both` sends both. An editable combo with no matching item gets `WM_SETTEXT` and `CBN_EDITCHANGE` | default 512 items and 2048 characters; `maxItems` and `maxChars` raise that |
| ListBox | `selectedIndex`, `items` | `plugin_control_select` | `LBN_SELCHANGE` only. `selendok` is refused | same item cap |
| msctls_updown32 | `value` | `plugin_control_set` | `UDM_SETPOS32` and `WM_VSCROLL` `SB_THUMBPOSITION` | Does not send `UDN_DELTAPOS` |
| msctls_trackbar32 | `value` | `plugin_control_set` | `TBM_SETPOS`, then `WM_HSCROLL` or `WM_VSCROLL` | |
| SysTabControl32 | `selectedIndex` | `plugin_control_set` | `TCM_SETCURSEL` followed by `TCN_SELCHANGE` | |
| SysListView32, SysTreeView32 | refused | refused | | `error` is `not supported` and `className` is the real class |

`plugin_control_get` reads one control or `ids` and does not act. Every action returns `ok`, `sent`, `before`, and `after`. `watchId` adds the text of that id afterwards. `ok: false` is the error result. These calls work while the file is playing.

`system_abi_check` compares the client and helper versions. An older minor version with the same major allows a session to open with a warning. An unavailable method fails when called. ABI `1.18.0` supports listing, clicking and selecting direct child controls. ABI `1.19.0` adds nested controls, label matching, text entry, check state, lists, up-down controls, trackbars and tabs. After updating the extension, use Reload Window and check `clientAbi`, `serverAbi` and `compatKind` again.

`iscope-host-run --steps <file.json>` or repeated `--step "<sec>:<action>"` runs the actions on the playback clock, in `--isolated`. A step does not change exit codes 0, 1, 2, or 3. The JSON `scenario` array has `ok`, the returned value, and `screenshot` when the action is `snapshot`. Example for Honda, with `IDC_SYNC` 1008:

```json
[
  { "atSec": 5, "action": "dump" },
  { "atSec": 5, "action": "snapshot", "png": "t5.png" },
  { "atSec": 6, "action": "select", "id": 1008, "text": "1 (CKP/CMP)" },
  { "atSec": 7, "action": "snapshot", "png": "t7.png" }
]
```

The same seconds on the command line are `--step "5:dump" --step "5:snapshot t5.png" --step "6:select id=1008 text \"1 (CKP/CMP)\"" --step "7:snapshot t7.png"`. `snapshot t5.png` is the whole window. `snapshot panel t5.png` is the plugin dialog, and `snapshot panel id=1008` or `hwnd=` picks which dialog. `0:watch id=1008 every=0.5` records that control's text and index on the playback clock until the file ends. One `watch` result holds the samples. Other actions are `click id=1003`, `settext id=1001 "12"`, `check id=1003 set 1`, `check id=1003 click`, and `get id=1002`. `hwnd=` and `label=` address the same way.

A programmatic change of a combo is not a user action. `select` of the item that is already selected does not count as one. `settext` sends `EN_CHANGE` and `EN_KILLFOCUS` when `notify` is `both`. `expect=revert` marks the step ok when the edit returns to the text it had before the call. `zz` on the sync-cylinder field is that case: the helper still reports that the edit did not take the text, and the field stays on the previous value. Example for the sync-cylinder edit `IDC_SYNC_CYL` 1009, then a read and a picture of the plugin dialog:

```text
--step "3:settext id=1009 notify=both \"1\"" --step "5:get id=1009" --step "11:settext id=1009 expect=revert \"zz\"" --step "5:snapshot panel t5.png"
```

Repeat `--env KEY=VAL` to pass environment settings to the plugin. For CSS builds that support diagnostic logging, set `CSS_DIAG_LOG` to a writable log path. In `--live` mode the default is `css-diag.log` in the isolated folder. Use `--env CSS_DIAG_LOG=` to leave the variable empty.

`--live --preset <file.upc> [--duration 30]` starts capture from a connected device. Use it only with authorization to use the instrument. This mode opens no recording. Existing Oscilloscope processes appear in `oscilloscopes` and are left running. The command loads the preset in an isolated host, checks for `Record time available`, samples status and log output once per second, and saves screenshots at the start and end. It stops capture and closes its own host. A dialog other than the recognized device-type question is recorded and left unanswered (exit 2).

A preset with `DevID=0` can start a connected USB device. For file playback, `--emulate --preset <file.upc> --mwf <file.mwf>` opens the file first, toggles Forced emulation mode and loads the preset. Check `statusText` and `fileLine` for `Total file time`. If the status shows `Record time available`, the command requests a stop and exits with code 2.

`--device-menu` opens the device menu without clicking a selection. `--emulator-command` starts Software Emulator directly on the open file. With `--channels` omitted it uses the file’s own channel count and sample rate. A preset with a different rate or channel count can prevent playback. `--preset-dev-id`, `--channel-tetrad` and `--sync` change only the isolated copy.

For live capture, compare the reported stop times. `stopAMs` measures the first observed stop, `stopBMs` the last change in the status text, and `stopCMs` the first sustained 500 ms of UI responses. `uiGapMs` measures the longest response gap. `stopMs` may include time spent waiting for the picture to stabilize. A null measurement means the corresponding observation was unavailable.

When CSS diagnostic logging is available, `stopDelayMs` measures the interval from the stop request to `StreamStop`. `rendGapMs` describes the gap since the last render. `pluginLastMs` comes from the last plugin timing entry. A missing `StreamStop` leaves `stopDelayMs` null. During emulation, stream seconds refer to playback position.

`host_crash_report` is filled after the process exits: exit code, Application Error event 1000 (exception code, module, offset), and the WER report id. `arm: true`, or `host_open` with `minidump: true`, writes WER LocalDumps for `Oscilloscope.exe` so a later crash can leave a minidump. A crash that already happened is not dumped. The session stays in `debug_sessions_list` with `kind` `host` and `state` `crashed` until `host_close`.

`host_crash_report` reads the exit result after the process has gone. To capture a native stack, attach your 32-bit debugger to the PID returned by `host_open` before reproducing the crash.

`plugin_list` reads the `Plugins` directory beside the selected executable. Check the localized `caption` and full path. An empty caption can change the menu order. `commandBefore` and `commandAfter` describe the commands available before and after opening the menu. `plugin_load` handles the choice automatically. For a plugin that needs data, set `requiresSignal: true`. If `host_signal` cannot confirm advancing waveform frames, loading stops. `SignalParams` and `DecodeCAN` always need it: without a running device the program accepts them into an empty tab, starts nothing from that tab, and crashes at the next start once the tab is closed. Verify the exact DLL path in the returned modules. If `startRequested` is true, the device start panel still needs confirmation. `plugin_state` reports the DLL path, visible panel and a PNG.

### Verify release and reload

1. Use `host_open` with `window: "hidden"` and a disposable copy. For a plugin that needs a signal, start Software Emulator with `device_start` and `channels: 2`, then check `host_signal` for advancing waveform frames on the active Emulation tab. `host_status({ includeWindows: true })` shows the visible windows when `page` names a side panel. Keep the session and PID for the whole cycle.
2. Load the plugin with `plugin_load` and verify its full path in `modules`. Use that exact path as `modulePath` below. Use `plugin_state` or `plugin_controls` to identify the panel or its controls if the plugin has a panel.
3. `plugin_unload({ modulePath })` returns `supported: false`, `unloaded: false` and `moduleLoaded`. A `name` from `plugin_list` can also resolve the path when the match is unique. An omitted selector lists loaded plugin modules.
4. Call `device_stop({ modulePath })` and read `release`. `released-after-device-stop` requires the full path to be present before stopping and absent afterward in a module snapshot of the same responsive PID. `already-absent` means the module was absent before the action. `still-loaded` means it was present in the final snapshot, even if a panel closed. `unverified` covers inconclusive observations. Compare the specific panel or controls separately. `device_stop.panelClosed` describes the device start panel.
5. When the module was released and the host remains responsive, restart the same source, check the signal again and call `plugin_load` with the full path as `name`. Verify the original `pid`, `loaded: true`, `alreadyLoaded: false`, and the full path in `modules`.
6. Call `host_close({ modulePath })`. Check `processExited: true` and the original PID. `released-on-host-exit` records a module present before the process exited. `loadedAfter` is null at exit because the process has no further module snapshot.

On builds that start playback from a preset, use `emulation_mode({ action: "on" })` once in a fresh host, then `preset_load` with a C1/C2 preset prepared without a plugin. The host can name the waveform tab after the preset. `host_signal` checks for that visible preset tab, the file-playback status and advancing frames when the host does not report a running state.

The verification fields require a bridge that reports complete module snapshots and confirms process exit. A missing snapshot or an older bridge can yield `unverified` or a null `processExited`. To try a local bridge build, set `ISCOPE_MCP_HOST_HELPER` to its absolute path in the MCP server's environment.

If a plugin is busy, the host may ignore a command. Loading retries once when no plugin loaded and no dialog opened. A dialog or an unexpected DLL stops the retry.

`device_stop` is the exception. It sends Start/stop device again after a pause, so a later attempt can land between plugin samples. Eight attempts. When every one is dropped, `reason` is `rejected while a plugin call was in progress` and `attempts` is how many were sent. A dialog is returned as text and is not retried. A missing command bar stays that error.

`host_trace` reads `OutputDebugString` from this process. Debug `TRACE` of a plugin comes through here. Release `TRACE` is empty. If another program already listens, `listener` is `busy`. While a native debugger is attached, that debugger receives the lines and this tool sees none for the process.

The script launch argument `hostTrace` journals `Host` calls as `[iscope:host]` in the iScope Trace channel. It does not read plugin `TRACE`. A breakpoint in a plugin DLL belongs to a native debugger. Start the emulator for that session. The USB instrument keeps sampling while the plugin thread is stopped.

### Play a file and load a plugin

1. `host_open` with `exe` and `session`.
2. `emulation_mode` with `action` `on`.
3. `device_start` with `mwf`, `channels`, and `cycling`. Check `ok` and verify advancing frames with `host_signal`.
4. `plugin_load` with the plugin name.
5. `device_wait`, then `plugin_state` and `host_trace`.
6. `host_close`. A session whose process has exited stays listed as `crashed` until this call.

The equivalent CLI is `iscope-host-run`. By default it uses `device-first` order on a hidden desktop with cycling off. It starts the emulator, loads the plugin, waits for the file to end, reads the crash report and closes its host. `--timeout-ms` defaults to 180000. `playbackMs` measures actual playback until the end signal. `elapsedMs` includes opening, setup and closing.

`--plugin-first` is rejected. `plugin_load` before the emulator does not keep the DLL. The dialog is `Any device is not found.` The same dialog is returned when `plugin_load` runs after the file is open and before the emulator. `plugin_load` sends the menu command id (`commandBefore` or `commandAfter`). It does not send a path. Starting the emulator and the plugin together is `--preset`. Loading the plugin after the emulator is already running is `device-first`. `--no-plugin` plays the emulator only. With `--preset` it removes the `[Plugin]` section. JSON `order` is `device-first` or `preset`. `host-run` copies `Presets\LastMode.upc` before the launch and writes that copy back after close, including when the process crashes.

`--isolated` copies application files, `Presets`, `AnalyserScriptFiles`, `InputTypes`, `content*`, the recording and one plugin into a temporary directory. Language files (`*.lng`) stay out, so that window is in English. `--preset` needs an English window and refuses to run beside the chosen language file without `--isolated`. Use `--isolated-root` to choose its parent. Avoid a parent path containing `Plugins\`. Pass `--plugin-dll` to test a different build without replacing the installed DLL. JSON reports `isolatedDir` and `pluginSha256`. The copy is removed on completion unless you pass `--keep`. Source presets stay unchanged. `--no-plugin` removes `[Plugin]` from the copied `LastMode.upc`.

| Code | Meaning |
| --- | --- |
| Exit 0 | The file ended and the process is alive. |
| Exit 1 | The process crashed. JSON `crash` has `code`, `module`, and `offset`. |
| Exit 2 | The device did not start, or the plugin did not load. The error is that failure, not a timeout. |
| Exit 3 | `--timeout-ms` elapsed while the process was alive. If playback had started, the error is `timeout, the plugin was still running` (or `timeout, playback was still running` with `--no-plugin`). If playback had not started, the error is `timeout, playback had not started`. |

For live runs, exit 0 means capture completed and the device stopped. Exit 2 also covers an unexpected dialog. Exit 3 includes a device that did not stop within 60 seconds.

```text
iscope-host-run --exe <Oscilloscope.exe> --mwf <file.mwf> --plugin CSS --channels 2 --timeout-ms 180000 --json
```

If the host crashes during startup or loading, the result is Exit 1. `host_trace` is a debug log and is not required for a successful run.

Pass `--exe` with the absolute path of a compatible `Oscilloscope.exe`. If omitted, `iscope-host-run` looks for its default emulator executable in `ISCOPE_RUN_DIR`. If unavailable, the command exits with code 2. For an unsupported playback operation, update Oscilloscope and retry with the explicit path.

### Preset files

In a `.upc` file, `[DevMD]` contains the device ID `DevID`, mode `MGen`, and sampling rate `SFreq` in hertz. `[ChanN]` describes a channel, `[Sync]` configures synchronization, and `[Plugin]` selects the DLL. Set `MName` relative to `Plugins`, for example `CSS\CSS.dll`. Including `Plugins\` again can cause `Unable to load Plug-In module`. `CkpSample` and `SyncSample` are plugin settings. `[SetFVars]` lists file variables and `[ViewCfg]` stores the view.

A preset rate above the file rate can cause `Unable to start emulation of requested mode with current file parameters` or `Unable to run device`. `make-preset` sets `SFreq` from `osc_meta.sampleRate` and warns when the base rate is higher.

Use the complete preset stem, caption, relative path or `sortKey`. Omit the `.upc` suffix when using a stem. The match must be exact. `Last mode` comes first and captions can vary with the interface language.

`--preset` answers Yes only to `Required device type is not found. Would you like to use current preset with another device?`. It leaves Save questions and other dialogs unanswered. The JSON `dialogs` field lists the messages encountered.

```text
iscope-make-preset --mwf <file.mwf> --base <LastMode.upc> --plugin CSS --out <dir> --plugin-key CkpSample=0 --set SyncCylNumber=14
iscope-host-run --exe <Oscilloscope.exe> --mwf <file.mwf> --emulate --preset <file.upc> --timeout-ms 180000 --json
```

`--preset` is JSON `order` `preset`. It opens the oscillogram, loads that `.upc`, answers Yes on the device-type question, and waits until the file ends. It does not call `device_start` or `plugin_load`. A copy is placed in `Presets` beside the exe and removed on close. The exit codes are the same. Another dialog, or a device that never starts, is exit 2. `dialogs` is the list of sentences.

`make-preset` writes the sample rate, channel names and mode from the recording. `--plugin CSS` becomes `CSS\CSS.dll`. Repeat `--plugin-key` and `--set` for multiple settings. `DevID` stays at its base value unless `--dev-id` is passed.

### Use a real device only when authorized

1. `host_open`.
2. `device_start` with `source: "device"` and `channels`.
3. If `modal` is set, stop. Do not call `device_start` again.
4. `device_stop`, then `host_close`.

<!-- topic:gdf-fork -->

`iscope-gdf-fork` compares a `CSS.dll` run with matching `.gdf` reference marks. It plays the recording on a hidden desktop using `iscope-host-run --emulator-command` without using the USB instrument or opening an MCP session. It interpolates `CSS fork` values from `CSS_DIAG_LOG` at each reference time within the plugin series, calculates relative errors for marks above 30 rpm and reports the median and 95th percentile. Logs containing `CSS eff` also produce `gdf-eff.md` with per-cylinder and ignition advance rows.

```text
iscope-gdf-fork --exe <Oscilloscope.exe> --gdf-dir <references> --mwf-root <recordings> --dll <CSS.dll> --configuration Debug --out <dir>
iscope-gdf-fork --exe <Oscilloscope.exe> --gdf-dir <references> --mwf-root <recordings> --dll <CSS.dll> --configuration Release --out <dir> --baseline <gdf-fork.json>
iscope-gdf-fork --exe <Oscilloscope.exe> --gdf-dir <references> --mwf-root <recordings> --dll <CSS.dll> --configuration Debug --out <dir> --file <file.mwf> --repeat 3 --include-murano
```

`--dll` selects the DLL to copy. `--configuration` records `Debug` or `Release` separately. Use `--gdf-dir` for references and repeat `--mwf-root` to search the top level of each recording directory. Repeat `--file` to specify individual files. Match the stems of the `.mwf` and `.gdf` files. `CSS Honda Civic.mwf` uses `CSS Honda Civic - Efficiency.gdf`. Names containing `Murano` are excluded unless `--include-murano` is set. `--out` receives `gdf-fork.json` and `gdf-fork.md` with the copied DLL hash, configuration and results.

The markdown columns are the file, the gate in seconds, N, plugin points, `.gdf` points, the lag of the first plugin point behind the first `.gdf` mark in seconds, the median and the 95th in percent, the first and last plugin point, the first and last `.gdf` mark, and a note. `--baseline` adds the difference of the median, the 95th, the plugin point count, and the first plugin time against the row with the same file and configuration.

`host_close` closes the window this command opened. A Save question is not confirmed. An `Oscilloscope.exe` this command did not start is left alone. The command does not stop a process by image name.

Before a manual test on a live instrument, check this DLL on the emulator. Leave the instrument unplugged. Do not start when any of these USB devices is present: `VID_04B4&PID_1111`, `VID_04B4&PID_1112`, `VID_10C4&PID_0001`, `VID_10C4&PID_5A01`. An `Oscilloscope.exe` that is already open stays open.

Hash the DLL with SHA-256 before the first launch. `iscope-gdf-fork` copies those bytes and stores `dllSha256` and `dllUnstable`. `dllUnstable` is true when the file changes while it is copied. `iscope-host-run` stores the same check as `pluginSha256` and `pluginUnstable`. After the last launch, hash the source file again. The hash before the run, the hash in the JSON, and the hash after the run are one value. A run with `dllUnstable` or `pluginUnstable` set is not a result.

Run Release and Debug separately. Each matched file is played once by default. Exit 0 means playback ended and the process was alive. Exit 1 indicates a crash. Exit 3 means the timeout elapsed while the process was still running. `playbackMs` measures the playback length. The diagnostic log supplies the gate (`CSS gate`), N (`CSS lock N`) and the fork points (`CSS fork`). Automatic file completion leaves `stopDelayMs` empty.

For a recording without a matching `.gdf`, use the second command separately. Allow at least 180000 ms and at least the file length plus three minutes. Skip known incompatible recordings such as `PX JETTA`.

```text
iscope-gdf-fork --exe <Oscilloscope.exe> --gdf-dir <references> --mwf-root <recordings> --dll <CSS.dll> --configuration Release --out <dir>
iscope-host-run --emulator-command --exe <Oscilloscope.exe> --mwf <file.mwf> --plugin CSS --plugin-dll <CSS.dll> --json --timeout-ms <ms> --env CSS_DIAG_LOG=<file.log>
```

Repeat both with `--configuration Debug` and the Debug DLL. `--emulator-command` turns isolation on, so `Presets\*.upc` beside the source exe are not written. A Save question is not confirmed. The process is not stopped by image name. The live instrument is next when both configurations exit 0 and the three DLL hashes match.

<!-- topic:stop -->

`ui_script_stop` chooses Analysis → Abort script on the window this session launched. The item is enabled only while a script is running and no modal is open. The result says that the command was queued: call `debug_wait` for the end of the script. With the `script-stop` capability a script that does not ask `Host.CanContinue()` ends too, usually within 3 s, `while (true) {}` included. A script that has asked it at least once gets 10 s to finish. One long call ends only when it returns. Without it only a script that asks `Host.CanContinue()` ends. The tool refuses a session that is already `terminated` ("script already finished") and a pause whose reason is `exception` ("script stopped by a runtime error, call debug_disconnect"). A pause on a breakpoint still sends the command and warns that the item may be disabled. `ui_modal_click` still refuses the main window. `debug_disconnect` does not choose this menu item.

<!-- topic:host -->

Before writing or changing a `Host.Something` call, call `host_types`. It returns the local copy of the declarations and refreshes that copy from the site at most once a day. Use only names from that text. When the copy could not be refreshed, the result says `stale`. The same text is the resource `iscope://host`.

<!-- topic:missing -->

There is no pause. The Oscilloscope COM API has no Pause method. Use `debug_set_breakpoints` and the step tools.

`ui_set_selection` writes the waveform selection in seconds from the start of the recording. Pass `beginSec` and `endSec`. They do not depend on `CurPos`. `ui_get_selection` reads those same seconds back. It does not run a script. Pass the same `session` to both calls. That uses the helper already connected to the window `debug_launch` started. Omitting `session` keeps the shared helper. An unknown session name is an error. `beginSample` and `endSample` are the absolute samples, and `empty` is true when the selection is cleared. Equal bounds, including `0, 0`, clear the selection. The band is drawn only where that interval crosses the visible area of the horizontal scroller, so a picture without a band does not prove the selection is gone. Use a version of Oscilloscope that supports reading selections. If you receive "GetSelection was not applied", verify the target window and update Oscilloscope if needed. `ok` is returned only after `GetSelection` reads those same seconds back. While the script is paused the debugger holds the UI thread, and the tool says so instead of returning `ok`. A hidden window must register `ScopeAppControl` for its pid before the script starts. If it does not, `initialize` refuses with that sentence and does not start the script. An unreadable process path does not cancel a window whose COM already answers. When the path cannot be read, the reply names the Win32 code, the Oscilloscope pid, and the iScopeBridge pid.

`ui_get_bookmarks` reads the bookmarks on the open document. Each entry has an absolute `sample`, `sec` in seconds from the start of the recording, and `text`. `truncated` is true when a comment was cut at 127 characters or another entry did not fit. `ui_delete_bookmark` removes the one bookmark at `sec`. A time that matches nothing is an error and removes nothing. `ui_clear_bookmarks` removes every bookmark, including ones the user set. An empty list is success. None of the three runs a script or saves the file. These operations require a version of Oscilloscope with live bookmark support. `osc_meta` still reads the bookmarks stored in the `.mwf`, which do not include an unsaved edit.

Do not run a script, `debug_evaluate`, or `Host.ReportOut` to read Host state such as the selection, the sample rate, the sample count, or the open file. If no tool returns the value, add the read. A script that is the user's analysis, or the thing a test is exercising, is the work itself. Channel names, descriptions, the ASCII field, marker comments and bookmarks stored in a `.mwf` are `osc_meta`. Live bookmarks on the open document are `ui_get_bookmarks`.

Do not taskkill `Oscilloscope.exe` or `iScopeBridge.exe` by image name. `debug_disconnect` closes only the Oscilloscope this session launched.

<!-- topic:update -->

`system_guide` returns `update` when a newer iScope plugin is published. Tell the user both version numbers and ask whether to update. Do not update without a yes. Close debug sessions with `debug_disconnect` first.

| Where iScope is installed | How to update |
| --- | --- |
| Claude Code in a terminal | `claude plugin marketplace update iscope`, then `claude plugin update iscope@iscope` |
| Codex in a terminal | `codex plugin marketplace upgrade iscope`, then `codex plugin add iscope@iscope` |
| Claude for Windows, Plugins page | The user opens Plugins and selects Check for updates on the iscope marketplace |
| Claude for Windows, `.mcpb` file | The user downloads the new file from https://i-scope.gitlab.io/docs/ and installs it over the old one |
| ChatGPT for Windows | The user opens Plugins and updates the iscope marketplace |
| Visual Studio Code, Cursor | The editor updates the extension |

When the program does not find the `claude` or `codex` command, give the user the steps of the row for the Windows program. The new version works in a new chat.

<!-- topic:no-tools -->

## No tools

If there is no `iscope-debug` namespace or no `debug_run`, stop. Do not look for a workaround, run a probe script, or edit `mcp.json`.
In Claude, ChatGPT and Codex, tell the user to check that the iScope plugin is installed and turned on, that `node --version` prints 20 or newer when the program does not bring its own Node.js, and that a new chat is needed after installation.
In Visual Studio Code and Cursor, tell the user that the iScope extension registers the server when the editor starts, that `iScopeAjs.mcpRegistration` must be `always`, and that a new chat is needed after a reload. In Visual Studio Code the server starts when a chat uses it.
