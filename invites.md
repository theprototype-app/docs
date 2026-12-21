# Invite people and agents

An **invite link** lets someone into your session without an approval card: a friend you send it to, or an AI agent
you paste it into. You decide what it allows (**View** or **Edit**, how long it lasts and how many may use it), and you
can see who used it and take it back.

!!! info "New in 1.48"
    Invite links for people and for AI agents, one sheet with two tabs.

A plain session link (your peer id, with no invite) works as before: whoever opens it knocks, and you get the
approval card. See [Inviting someone](https://docs.theprototype.app/connection.md#inviting-someone).

## Make an invite

**Connect bar ▸ Invite** (the person-plus button) opens the invite sheet. *New in 1.64:* one Invite button replaces the
robot "Request AI" button, and the sheet opens on **Person**. It has two tabs over one kind of link:

| tab | made for | role preselected |
|---|---|---|
| **Person** | a friend, a colleague, your other device | **View** |
| **AI agent** | Claude Code, Claude Desktop or any MCP client. See [Build with an AI agent](https://docs.theprototype.app/ai/build-with-an-agent.md) | **Edit** |

On the **Person** tab the sheet also shows a **QR code** of the join link once you create it: a phone can scan it to
join. The code is made on your device; the link goes nowhere else.

![The invite sheet, Invite to this session. 1: the Person and AI agent tabs. 2: Expires and Can be used by. 3: the Create invite link button.](https://docs.theprototype.app/img/invites/request-ai-sheet.webp)
*Figure: The invite sheet, open on the AI agent tab.*

1. The **Person** and **AI agent** tabs: who the link is for.
2. How long until it **expires**, and how many may use it (a session with roles also picks the **Role** above).
3. **Create invite link** makes the link to send.

1. Pick the settings:
    - **Role**: **View** or **Edit**. On theprototype.app (accounts and roles) the person or agent joins with exactly
      this role, with no approval. In the open-source build everyone edits, so the choice is hidden.
      *Since 2.4.0* the Edit choice reads "Editors can use any file the scene can reference." The same line shows in the
      role list and on a connection request.
      *Since 2.5.0*, with [My files in a scene](https://docs.theprototype.app/connection.md#my-files-in-a-scene) set to **Only ones I added or
      shared**, it reads "Editors can use the files you added or shared. You are asked about any other."
    - **Expires**: 10 min / **30 min** / 24 h.
    - **Can be used by**: **1** person (the default) / 5 / 10 / 25. Each use is listed in Users.
    - *New in 2.5.0, AI agent tab:* **Let my AI apps give this agent tasks without asking me** (off by default). It
      lasts this session only, in this tab only, and counts for the first agent that joins by this invite. Another
      person's AI apps still ask them. A task may swap the model of
      the one object it is about; you are still asked before anything else is removed or replaced. **Ask again** on
      the agent's invite in Users, **Revoke**, or a reload switches it off. See [Agents that work together](https://docs.theprototype.app/ai/agents-that-work-together.md).
2. Press **Create invite link**, then copy one of three ways to hand it over:
    - the **link**: `https://theprototype.app/#A1B2C&agent&invite=…`;
    - the **MCP command** (AI agent tab):
      `claude mcp add theprototype -- npx -y @theprototype/agent mcp '<link>'`;
    - a **sentence for any chat**: "Join my theprototype session and build with me: ‹link›".

Whoever opens the link joins **straight away**, with the role the link carries. Since 1.65 they can also paste it into
**Connect bar ▸ Join…** in a tab that is already open. The sheet and Users then say who used it ("Used by Claude
(E6F54)") and the join is announced by name (*Guest 2 joined with your invite (view-only).*), not by an id.

Who can make invites: whoever can approve joins, meaning admins on theprototype.app, anyone in the open-source build.

## See and revoke invites

The **Connected** panel (the people button) lists every invite that can still be used, with its role, expiry and
uses, and who used it. **Revoke** stops one link at once; **Revoke all** stops every one. On theprototype.app the people
an invite let in also lose the Edit it gave them. Removing someone who came by an invite uses that invite up. See
[Users and moderation](https://docs.theprototype.app/people.md).

## AI agents and automatic joining

An AI agent that knocks with a plain link gets the approval card (with a robot on it), **even when your room lets
guests join automatically**, unless you turn on **Settings ▸ Connection ▸ Let AI agents join as guests** (off by
default). An invite link always lets it in. See [Public rooms](https://docs.theprototype.app/connection.md#public-rooms-theprototypeapp).

"AI agent" is what the joining app says about itself. It decides what you see (the robot, the card), never what it
may do: an agent that hides it is just a guest, view-only like any other.

## Security notes

- **The key never reaches a server.** It lives in the part of the link after `#`, which browsers never send to any
  server, and the app removes it from the address bar and history the moment it reads it.
- **Only your app checks it.** The joiner sends a proof made for both peer ids; your device (the one that holds the
  key) verifies it. A proof copied off the signaling server is useless to anybody else.
- **Link previews cannot use it.** Slack, Discord or Telegram preview bots would need a full WebRTC client and your
  live check to join.
- **The real risk is a link forwarded on.** Single use, a short expiry, the "used by" line, **Revoke** and
  View-by-default for people are what limit it.
- No valid proof means no automatic entry, ever. Since 1.76 a wrong, reused, expired or revoked invite is counted in
  one [failed invite joins](https://docs.theprototype.app/connection.md#failed-invite-joins) row, saying why, where you can still **Let in** someone
  you expected.
- A device keeps at most 20 invite links that still work and makes at most 10 in 10 minutes; see
  [Invite link limits](https://docs.theprototype.app/connection.md#invite-link-limits).

A [room code](https://docs.theprototype.app/connection.md#public-rooms-theprototypeapp) stays the long-lived key for a group; invites are per person
and short-lived.

## Limits

- An invite belongs to the device and the session id that made it: a reload keeps it, a new session id does not.
- In the open-source build there are no roles: an invite simply admits, and everyone edits.
