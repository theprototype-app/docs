---
description: The console agent (the light Node peer) was removed in ThePrototype 2.0. Use the agent package instead.
---

# Console Agent

The console agent was the light Node.js peer of the agent package: it joined a session from a terminal without a
browser and listed a small tool set of its own.

**It was removed in 2.0.** The agent package now has one engine and one tool list. Every call goes through the real
app in a headless browser, so an agent always gets the tools of the app it joins.

- To connect Claude Code or another MCP client, or to drive a scene from your own model, see
  [Build with an AI agent](build-with-an-agent.md). The same package has the `mcp`, `repl` and `smoke` modes.
- What changed and what to do with an old start line: [Upgrade to 2.0](../upgrade-to-2-0.md#the-agent-package).
