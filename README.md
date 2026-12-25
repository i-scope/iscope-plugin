# iScope for Claude, ChatGPT and Codex

iScope lets an AI agent work with [USB Oscilloscope](https://injectorservice.com.ua/downloads.php) on your Windows computer. The agent can write an Autoscope `.ajs` analyzer script, run it on an `.mwf` recording, stop it on a line, read variables, answer dialogs, read the report and take a screenshot of the program window.

Documentation: https://i-scope.gitlab.io/docs/

## What you need

- Windows with USB Oscilloscope 5 installed.
- [Node.js](https://nodejs.org/) 20 or newer, with the `node` command available. The iScope `.mcpb` file for the Claude chat does not need it.
- [Git](https://git-scm.com/downloads), only to install from this repository in Claude Code or Codex in a terminal.

## Install

Claude Code:

```text
/plugin install iscope --marketplace i-scope/iscope-plugin
```

Codex:

```text
codex plugin marketplace add https://github.com/i-scope/iscope-plugin.git
codex plugin add iscope@iscope
```

Claude for Windows and ChatGPT for Windows: open Plugins, add a marketplace, paste `https://github.com/i-scope/iscope-plugin` and add iScope. Then start a new chat.

## What is inside

- An MCP server, `server/dist/mcp-server.js`. Your program starts it with `node` and talks to it over standard input and output. It opens no network port.
- `server/bin/iScopeBridge.exe`, a signed native helper from AUTOSCOPE s.r.o. The server uses it to start USB Oscilloscope and control its windows.
- Three skills: write an analyzer, debug an analyzer, and check an analyzer on many recordings.

## What it sends and stores

iScope sends no recordings, scripts or usage data. It makes two kinds of requests, each at most once a day:

- to `i-scope.gitlab.io`, for the current list of `Host` functions;
- to this repository on GitHub, for the number of the latest version. When it is newer, the agent tells you. iScope never installs an update by itself. The program you installed it in may do that, if automatic updates are on there.

It keeps small state files in `%LOCALAPPDATA%\iScope` and `%LOCALAPPDATA%\i-scope`. Whatever the agent reads through iScope becomes part of your chat with that agent.

The agent does not save changes to a recording unless you ask for it.
