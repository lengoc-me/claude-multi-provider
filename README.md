<p align="center">
  <img src="./assets/cover-banner.png" alt="Claude Multi-Provider" width="100%" />
</p>

<h1 align="center">Claude Multi-Provider</h1>

<p align="center">
  <a href="https://github.com/lengoc-me/claude-multi-provider/releases"><img src="https://img.shields.io/github/v/release/lengoc-me/claude-multi-provider?style=flat-square&color=c96442" alt="Latest Release" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Elastic_2.0_(ELv2)-18696a?style=flat-square" alt="Elastic License 2.0 (ELv2)" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D18.0.0-4b4f9e?style=flat-square" alt="Node >= 18" />
  <img src="https://img.shields.io/badge/dependencies-0-16a34a?style=flat-square" alt="Zero Dependencies" />
</p>

<p align="center">
  Use external OpenAI-compatible and Anthropic-compatible LLM providers—<strong>CLIProxyAPI (CPA)</strong>, <strong>OpenRouter</strong>, <strong>OpenAI</strong>, <strong>Google Gemini</strong>, <strong>DeepSeek</strong>, <strong>Groq</strong>, <strong>LiteLLM</strong>, <strong>Ollama</strong>, and <strong>LM Studio</strong>—directly inside <strong>Official Claude Desktop</strong> and <strong>Claude Code</strong>, <strong>100% without binary patching</strong>.
</p>

---

## What You Get

- **Pin Any External Model with `0` Claude Tokens (`/mp:use`)**: Pin a model once in Claude Code (or Claude Desktop's **Code** tab) and chat normally—works even when your Claude account quota is 100% exhausted. Type `/mp:off` anytime to return to Claude.
- **Built-In Settings & Model Catalog Dashboard**: Add unlimited providers with 1-click presets, fetch model catalogs automatically, tune context windows & `90%` auto-compact thresholds, and test latency from a clean local web UI.
- **Parallel Multi-Model Council**: Ask 2–5 external models the same question concurrently and synthesize consensus with `@mp-council`.
- **Full Claude Code CLI Native `/model` Sync**: Optionally sync your enabled models into Claude Code's `/model` picker through the built-in local gateway.
- **Zero Setup Friction**: Pure Node.js (`>= 18`) with zero external npm dependencies and a one-click `.mcpb` Desktop Extension bundle.

---

## Screenshots

*Real screenshots captured from the built-in Settings & Model Catalog Dashboard:*

| Model Catalog (Context, Auto-Compact & Effort) | LLM Providers & 1-Click Presets |
| :---: | :---: |
| <img src="./.docs/test_evidence/2026-11-13-v1-release/screenshots/desktop-catalog-1440x900.png" alt="Claude Multi-Provider — Model Catalog" width="100%" /> | <img src="./.docs/test_evidence/2026-11-13-v1-release/screenshots/desktop-providers-1440x900.png" alt="Claude Multi-Provider — LLM Providers" width="100%" /> |

<p align="center">
  <img src="./.docs/test_evidence/2026-11-13-v1-release/screenshots/desktop-integration-1440x900.png" alt="Claude Multi-Provider — Integration & Live Telemetry" width="85%" />
</p>

---

## Quick Start

> **Prerequisite**: [Node.js 18+](https://nodejs.org/) installed on your machine.

### Option A: Claude Code & Claude Desktop (`Code` / `Cowork` Tabs)

Run this inside Claude Code:

```text
/plugin install mp --marketplace lengoc-me/claude-multi-provider
```

*(On older Claude Code versions: `/plugin marketplace add lengoc-me/claude-multi-provider`, then `/plugin install mp`.)*

### Option B: Official Claude Desktop (`.mcpb` Extension)

1. Download `claude-multi-provider.mcpb` from [GitHub Releases](https://github.com/lengoc-me/claude-multi-provider/releases).
2. In **Claude Desktop**, open **Extensions → Install Extension…** (or double-click the `.mcpb` file).
3. Enter your initial provider URL & API key in **Settings → Customize**, or run `node ./bin/cli.mjs install-desktop` from a cloned repo to register automatically.

### Configure Providers & Models

Open the **Settings & Model Catalog Dashboard** anytime by typing `/mp:settings` inside Claude (or running `node ./bin/cli.mjs dashboard` in your terminal):
1. Click a preset (**CLIProxyAPI**, **OpenRouter**, **OpenAI**, **Google Gemini**, **DeepSeek**, **Groq**, **Ollama**), save your API key, and click **Fetch Models**.
2. Toggle on the models you want in **Model Catalog** and click **Save Catalog**.

---

## Everyday Usage

| Command | Mode | Claude Tokens | What It Does |
| :--- | :--- | :---: | :--- |
| `/mp:use <model>` | **Direct Mode (Default)** | **`0` tokens** | Pins `<model>` (supports fuzzy matching like `/mp:use gemini`). Every normal message goes straight to your external provider—works even at **0% Claude quota**. Supports `@path/to/file` attachments. |
| `/mp:use <model> --agentic` | **Agentic Tool Mode** | Minimal wrapper | Keeps Claude's native file-editing & terminal tools active while delegating heavy reasoning to `<model>`. |
| `/mp:off` *(or `/mp:claude`)* | **Native Claude** | **`0` tokens** | Unpins the external model and returns to Claude's bottom model picker. |
| `/mp:settings` | **Dashboard UI** | — | Opens the local Settings & Model Catalog Web UI. |
| `/mp:models` | **Model List** | — | Lists enabled external models, context windows, and `90%` auto-compact limits. |
| `@mp-council` | **Parallel Compare** | — | Queries 2–5 external models concurrently and synthesizes trade-offs. |

### Optional: Native Claude Code CLI `/model` Mode

To run full Claude Code CLI sessions with your external models in `/model`:

```bash
node ./bin/cli.mjs sync-cli
node ./bin/cli.mjs serve --no-open
```

Then start Claude Code with the synced gateway URL shown in the **Claude Integration** tab.

---

## Security & Privacy

- **100% Local Execution**: All configuration (`~/.claude/multi-provider.json`) and session history (`~/.claude/mp-sessions/`) stay strictly on your machine with zero third-party telemetry.
- **Protected Credentials**: Stored with `0600` file permissions and masked (`sk-••••abcd`) across all UI views, logs, and tool outputs.
- **Safe File Attachments**: `@file` mentions in `/mp:use` stay strictly inside your workspace and automatically block `.env`, `.pem`, `.key`, and credential files.
- **Non-Destructive Host Sync**: Automatically backs up `claude_desktop_config.json` before modifying it and never touches `~/.claude/settings.json` unless you opt in via `sync-cli`.

---

<details>
<summary><strong>Advanced &amp; Developer Reference</strong> (Architecture, CLI Flags, Default Ports, MCP Tools &amp; Tests)</summary>

### Architecture

<p align="center">
  <img src="./assets/architecture-diagram.png" alt="Claude Multi-Provider Architecture" width="100%" />
</p>

### Default Local Endpoints
- **Settings & Model Catalog Dashboard**: `http://127.0.0.1:18320` *(loopback-only, `HttpOnly; SameSite=Strict` cookie + `X-CMP-Token` CSRF protection)*
- **Local Anthropic-Compatible Gateway**: `http://127.0.0.1:18329` *(translates Anthropic `/v1/messages` ↔ OpenAI `/v1/chat/completions` with SSE streaming, thinking blocks & tool calls; native `claude-*` passes through to `api.anthropic.com`)*

### Complete CLI Reference

```bash
node ./bin/cli.mjs serve [--no-open]   # Start Settings Dashboard (18320) + Local Gateway (18329)
node ./bin/cli.mjs dashboard           # Start Settings Dashboard only
node ./bin/cli.mjs gateway             # Start Local Anthropic Gateway only
node ./bin/cli.mjs install-desktop     # Register MCP server in claude_desktop_config.json (creates .bak)
node ./bin/cli.mjs sync-cli            # Opt-in sync of enabled models into ~/.claude/settings.json
node ./bin/cli.mjs status              # Print redacted provider & catalog summary
```

### Bundled Commands, Subagents & MCP Tools
- **Slash Commands (`commands/*.md`)**: `/mp:use`, `/mp:off`, `/mp:claude`, `/mp:settings`, `/mp:models`, `/mp:ask`, `/mp:code`, `/mp:review`, `/mp:cli-gateway`
- **Subagents (`agents/*.md`)**: `@mp-coder`, `@mp-reviewer`, `@mp-council`
- **MCP Tools (`7`)**: `mp_list_models`, `mp_chat`, `mp_compare_models`, `mp_fetch_catalog`, `mp_configure_provider`, `mp_open_settings`, `mp_gateway_status`

### Verification & Testing

```bash
claude plugin validate --strict --profile directory .
npm test                # Unit + E2E Gateway, Dashboard Auth, MCP stdio & UserPromptSubmit Hook
npm run pack:mcpb       # Build dist/claude-multi-provider.mcpb
npm run test:scorecard  # Live Headless Chromium QA scorecard
npm run security:audit  # Secret & private-endpoint audit across tree & git history
```

</details>

---

## License

Copyright © 2026 [lengoc-me](https://github.com/lengoc-me).

Licensed under the [Elastic License 2.0 (ELv2)](./LICENSE). Free to use, copy, modify, and distribute for local or internal use; you may not provide the software to third parties as a hosted or managed service.

## Auto Mode readiness (1.4.1)

Run `/mp:doctor` in the Code plugin to inspect the host, external pin, session mode and local settings. It does not contact a provider. Hook entries and MCP namespace hints from permission rules do not prove live availability or enforcement. `/mp:use <model> --agentic` requests delegation, not a host switch. Select a supported Claude host separately for Auto Mode.

Review `/mp:permissions preview` before `/mp:permissions apply`. The latter merges read/search rules into `.claude/settings.local.json`, preserving existing modes and grants. Without a local, project or user default it sets `acceptEdits`, which can allow automatic edits without Auto Mode review. Managed policy and session overrides may differ. MCP searches may send data off-device. Grant any inference tools separately in the host UI after checking their actual namespace, data policy and costs. Keep local settings and their `settings.local.json.*.bak` backups private and out of version control.
