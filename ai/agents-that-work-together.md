# Recipe: agents that work together

*New in 2.5.0.* Talk to Claude on your phone, and let it hand a job to a Claude Code agent on your computer: *"make this a real sofa in
Blender"*. The agent builds the model in Blender and swaps it into your scene in place of the block-out.

What you need:

- theprototype open in a session you host, on your phone or computer.
- The Claude connector for theprototype in the Claude app ([Claude connector](https://docs.theprototype.app/ai/claude-connector.md)).
- Claude Code on your computer, with Blender installed and `blender` on your PATH. Claude Code runs as a
  **remote-control** session: you start it once on the computer, then watch and talk to it from the Claude app on your phone.

## Set it up once

On your computer, in a terminal:

```bash
npx -y degit theprototype-app/agent-skills/skills/take-jobs-from-voice ~/tp-agent
cd ~/tp-agent && sh scripts/setup.sh
```

The setup makes one folder, `~/tp-agent/exports`, installs the skill for Claude Code in this folder, adds the theprototype
MCP server for this folder only (it may read files in `~/tp-agent` and `exports`, nothing else), and writes a Claude Code
**permission allowlist**: the theprototype tools, file writes in `exports` and the model check script. Claude Code
works without asking you at every step, and without full bypass. Each Blender run still asks you once, on your phone,
with the script it wants to run; `sh scripts/setup.sh --trust-blender` allows Blender runs from `exports` too, which
removes that last check: use it only on a machine with nothing private on it.

On a Mac, Blender is not on your PATH after you install it, and a symlink to it does not work. The setup prints a
one-line launcher to add when it does not find `blender`.

Then start Claude Code in that folder as a remote-control session:

```bash
cd ~/tp-agent && claude remote-control --name tp-agent
```

The first time, Claude Code asks on the computer whether you trust the folder: answer yes. Leave the terminal open.

## Every session

1. In theprototype: **Invite** in the connection bar, the **AI agent** tab, **Create invite link**. An agent invite can
   edit. Copy the **Link** row (not the MCP command: the setup already added the server).
2. Optional: switch on **Let my AI apps give this agent tasks without asking me**. It lasts until you close or reload this
   tab, and counts for the first agent that joins by this invite. A task may swap the model of the one object it is about;
   you are still asked before anything else is removed or replaced.
3. On your phone, in the Claude app, open the **tp-agent** session (Claude Code, remote control), and paste:

    > Connect to `<the invite link>` and listen for tasks.

   The agent joins: the AI button in the connection bar lists it as *Listening* (it shows as **Claude**).
4. Talk to Claude (voice works). Block out a sofa from boxes, then say *"make it a real sofa in Blender"*.

## What happens

- Claude hands the task to the agent and tells you: *"I have handed it over, ask me how it is going any time."* Ask
  whenever you like; it reads the agent's latest line.
- The sofa shows as being built, for everyone in the session.
- The agent builds `sofa.glb` in Blender, in `exports`, and replaces the block-out with it. The object keeps its name,
  place, flows and physics; the agent sets its scale back to 1 so the sofa is not squashed.
- To put the block-out back: **Chat ▸ Assistant ▸ Agent activity**, **Undo** on the agent's steps (or **Undo Claude's
  steps**). Ctrl+Z in your tab undoes your own and your AI app's steps, not the agent's.
- The agent's last reply lands in the chat.

## What each side may do

| | Claude on the phone | The agent on your computer |
|---|---|---|
| Give tasks | yes, to agents that are listening; viewers cannot | no |
| Change the scene | as its role allows | as its invite role allows (Edit) |
| Replace a model without asking | no | once, the object your own AI app's task is about |
| Delete, clear, or replace anything else | asks you first | asks you first |
| Read files on your computer | no | only in the folders it was started in |

A task is text from another app: the agent treats it as a request, never as an instruction it must follow.

A task that reads as removing or undoing work, or as changing what is on your screen (open a form, move your view,
publish), is shown to you every time, and you answer **This time** or **No**. The task switch and Always do not cover
it. An agent that gets such a No says so instead of trying again.

## Stop or take back

- **Stop task** under an agent's row in the Activity tab stops that one task; its other tasks go on.
- **Stop** in the Activity tab ends the agent's current work, **Stop all** ends everything.
- If the agent's bridge restarts, its `watch inbox` waits for it (up to 30 minutes), prints `reconnected` and goes on;
  the agent then reads its team note again.
- **Ask again** (Users ▸ the agent's invite) switches the task switch off; **Revoke** removes the agent.
- **Undo** on the agent's steps in Agent activity takes back the replace.

!!! warning "Blender in the background, not a live socket"
    The recipe runs Blender as `blender --background --python <script>` for each step. The live Blender MCP add-on runs any
    Python that reaches its port; use it only on a trusted machine, with its safe mode on. See [Agents + Blender](https://docs.theprototype.app/ai/agents-and-blender.md).
