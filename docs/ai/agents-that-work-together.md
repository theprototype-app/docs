# Recipe: agents that work together

*New in 2.5.0.* Talk to Claude on your phone, and let it hand a job to a Claude Code agent on your computer: *"make this a real sofa in
Blender"*. The agent builds the model in Blender and swaps it into your scene in place of the block-out.

What you need:

- theprototype open in a session you host, on your phone or computer.
- The Claude connector for theprototype in the Claude app ([Claude connector](claude-connector.md)).
- Claude Code on your computer, with Blender installed. Claude Code can run as a **remote-control** session, so you start
  and watch it from the Claude app on your phone.

## Set it up once

On your computer, in a terminal:

```bash
npx -y degit theprototype-app/agent-skills/skills/take-jobs-from-voice ~/tp-agent
cd ~/tp-agent && sh scripts/setup.sh
```

The setup makes one folder, `~/tp-agent/exports`, adds the theprototype MCP server to Claude Code for this folder (it may
read files in `exports` only), and writes a Claude Code **permission allowlist**: the theprototype tools and file writes in
`exports`. Claude Code works without asking you at every step, and without full bypass. Each Blender run still asks you
once, on your phone, with the script it wants to run; `sh scripts/setup.sh --trust-blender` allows Blender runs from
`exports` too.

## Every session

1. In theprototype: **Connect ▸ Invite ▸ AI agent**, role **Edit**. Copy the invite link.
2. Optional: switch on **Let my AI apps give this agent tasks without asking me**. It lasts this session only and counts
   for the first agent that joins by this invite. A task may swap the model of the one object it is about; you are still
   asked before anything else is removed or replaced.
3. On your phone, in the Claude app, open a remote-control session to Claude Code in `~/tp-agent`, and paste:

    > Connect to `<the invite link>` and listen for tasks.

   The agent joins and shows in **Users** as listening.
4. Talk to Claude (voice works). Block out a sofa from boxes, then say *"make it a real sofa in Blender"*.

## What happens

- Claude hands the task to the agent and tells you: *"I have handed it over, ask me how it is going any time."* Ask
  whenever you like; it reads the agent's latest line.
- The sofa shows as being built, for everyone in the session.
- The agent builds `sofa.glb` in Blender, in `exports`, and replaces the block-out with it. The object keeps its name,
  place, flows and physics. One undo puts the block-out back.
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
- One undo takes back the replace.

!!! warning "Blender in the background, not a live socket"
    The recipe runs Blender as `blender --background --python <script>` for each step. The live Blender MCP add-on runs any
    Python that reaches its port; use it only on a trusted machine, with its safe mode on. See [Agents + Blender](agents-and-blender.md).
