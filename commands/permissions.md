---
description: Preview or apply a safe project-local acceptEdits + permissions.allow preset for non-Claude models ahead of Anthropic's 2027-02-16 Auto Mode server-side cutoff
argument-hint: "[preview | apply]"
---

Inspect or apply the `claude-multi-provider` Auto Mode readiness & permission preset:

- Intercepted locally by `hooks/hooks.json` (`UserPromptSubmit`) with **0 Claude tokens**.
- `/mp:permissions` (or `/mp:permissions preview`) displays the non-destructive `.claude/settings.local.json` preset (`defaultMode: "acceptEdits"` + safe read/search/MCP allow rules paired with `lnc-guard` guardrails) and Hybrid Orchestration (`/mp:use <model> --agentic`) options.
- `/mp:permissions apply` merges the preset into `<workspace>/.claude/settings.local.json` (creating a `.bak` backup if the file already exists) while keeping deploy, destructive shell, and protected config mutations gated.
