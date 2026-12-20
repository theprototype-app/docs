---
description: Find and add community kits (nodes, systems and scenes other people published), what the Add card means, and what a kit's code can and cannot do.
---

# Community library

*Since 2.5.0.* The community library holds **kits**: things people made in ThePrototype and published so anyone can
add them to a scene. A kit is one thing or a set of things that work together:

| Kind | What is inside | What you can do with it |
| --- | --- | --- |
| **Node** | one code node (a Script node written as `node({...})`) | **Add to My nodes**, **Add to scene** |
| **System** | objects with their code nodes, scene panels, behaviours and files: a door system, a race kit | **Add to scene**, **Open** |
| **Scene** | a whole scene | **Open** |

The library lives on **theprototype.app** with the [Community](community.md) pages. A copy you build yourself has no
library (the app shows none of it without the hosted site).

!!! note "Who publishes in 2.5.0"
    In this release the kits in the library are published by the ThePrototype team. Publishing by everyone opens in a
    later 2.5 update; [Publish a kit](publish-a-kit.md) describes how it works.

## Find a kit

- **In the app**: Templates ▸ **Community** has kind chips **Scenes / Systems / Nodes**. In the Node editor the palette
  has a **Community** group that opens the same browser, showing nodes only. Search finds kits by name, summary and
  tags; the lists sort by **Recent** and **Featured**.
- **On the web**: [theprototype.app/community](https://theprototype.app/community) has a **Library** tab (Recent,
  Featured, a kind filter and search). Each kit has its own page at `/l/<id>`. The pages work without JavaScript and
  load nothing from other sites.

Browsing and reading a kit never need an account.

## A kit's listing

A listing shows the kit's name, its author's handle, its licence, its versions with their dates, what is inside (code
nodes, panels with code, objects, files and their size), what it needs (an official module, for example), the
author's readme and up to six pictures. The pictures are the author's own: the listing says "Pictures supplied by the
author".

In the app the listing has **Add to scene**, **Add to My nodes** or **Open** (by kind), **View code** and **Report**.
On the web **Open in the app** opens the same listing in the app. Neither a web link nor a deep link (`#kit=<id>@<version>`)
adds anything: they only open the listing, and adding is always your own press.

Nothing a kit holds runs while you look at its listing: code is shown as text, and the pictures are the preview.

## Add a kit: the card

Every time you press **Add**, the app asks you on a card of its own:

> **Add "Door system" to this scene?**
> By @alice (joined Nov 2026), version 1.2.0, licence MIT. From the community library: ThePrototype has not checked it.
> Inside: 4 code nodes, 2 panels with code, 12 objects, 3 files (2.1 MB). Needs: Mesh booleans (official module).
> Its code runs in the sandbox. It cannot read your files, your account or the network.
> **View code** · **View listing** · **Add** · **Not now**

- The card is made only from what the library server says and from the kit's own files, after they were checked.
  The kit's name sits in a box in a fixed font, apart from the app's words, so a name cannot read as part of the question.
- The card asks every time, for the same kit too. It has no **Always**, and no trust level, **Allow everything**,
  **Bypass**, spoken answer or AI tool answers it. Its buttons work a moment after it shows, and only for your own
  click or key.
- **Not now** writes nothing: your scene, its nodes and your files stay as they were.
- **Add** puts the kit in as one undo step ("Add Door system"): its objects as one group at the cursor, its code nodes
  in the scene's node library, its files in the scene's files. If it needs an official module you do not have yet,
  the usual module question follows. A module you decline leaves the kit added, and the app says which part will not work.
- The other cards: **Add "Hinge" to My nodes?** and **Open "Race kit" as a new scene?**
- One card at a time: while a card is open, a second request is refused.

Before the card shows, the app checks the kit's files against the version that was published. When something is
wrong nothing is written, and one sentence says why:

- "This kit does not match its published version, so it was not added."
- "This kit was removed from the community library."
- "This kit needs a newer version of ThePrototype."
- "This kit has parts ThePrototype does not run (modules by other people)."
- "This scene already runs 8 community kits. Remove one to add another."

## What a kit's code can do

A kit's code is **sandboxed, not reviewed**: the card says so. It runs in the same sandbox as every scene script, with
stricter rules:

- It can see and change the objects of its own group, and what a node graph wires it to.
- In Play it can show HUD text (cleaned like any HUD text), keep a little data of its own (256 KB per kit) and send
  messages to its own copies on the other devices in a session.
- It cannot reach you, your account, your files, other panels, the network, links, the clipboard, or your keys and
  mouse outside Play.
- Each kit gets its own small memory and time budget. A kit that uses too much time is paused with a notice
  ("Door system was paused: it used too much time. **Resume**") instead of slowing the scene. A scene runs at most 8
  community kits.
- A panel that came from a kit is not yours: it shows "Scripts are off" with **Allow** until you allow it, as any
  [scene panel](make-your-own-tools.md) from someone else does. Adding the kit is not that Allow.

Your device decides what counts as yours, never a label in the scene: code you wrote or saved on this device runs as
yours, and all other code (from a kit, from someone in your session, from a scene file or a play link) runs with the
sandbox rules above. A copy of a kit's node in My nodes counts as yours only after you edit and save it.

Kits cannot hold code that runs outside the sandbox: no modules written by other people (yet), no web pages, no
addresses the app would fetch. A kit may need an official module; the app then offers it as usual.

## In a session

An Editor can add a kit; a Viewer cannot. Everyone in the session sees a line such as "Sam added Door system by @alice
(community)." Each device writes that line itself from the library's own record (when it cannot fetch it, it says
"code by someone else"), and each device runs the kit's code with the sandbox rules above.

A scene shows where its parts came from: "From the community: Door system by @alice 1.2.0". The line is for
information only. It travels with the scene, and nothing trusts it.

## Your AI and the library

A connected AI can search the library and read a kit's listing and readme, after you allow it for this session:

> **Let Claude search the community library?**
> It will read names, descriptions and code written by other people. It cannot add anything without asking you.
> **For this session** · **Not now**

It can then suggest a kit: the card above shows with a first line "Claude suggests adding "Door system" to this scene."
and only your **Add** adds it. After **Not now** it does not suggest the same kit again in that session. The AI cannot
read a kit's code (you can, with **View code**), and it cannot publish, report, or answer any of these cards.
Settings ▸ Privacy lists "Search the community library (this session)" with **Revoke**. See
[Claude connector](ai/claude-connector.md#community-library).

## Report a kit

Every listing has **Report** (in the app and on the web; it needs a sign-in, and counts once per person per kit). Pick a
reason: **Spam**, **Not safe for work**, **Stolen work**, **Illegal content**, **Harmful code** or **Other**, and add a
note if you like. **Harmful code** goes to the top of the moderators' queue.

<!-- 2.5.x: the hold, below, matters once anyone can publish; it is live in 2.5.0 too. -->
A kit reported by three different people (counting only accounts older than three days) is put **on hold**: its
listing stays visible with an "under review" line, and nobody can add or download it until a moderator has looked.

When a kit is removed or a version is withdrawn, downloads stop from the next request. A removed kit's files can
never be published again.

<!-- 2.5.x: open-time deny-list check (clib-mod core half). Drop this paragraph if it did not ship in 2.5.0. -->
If a scene you open holds parts of a kit that was removed for harmful code, the app says "This kit was removed from
the community library" and pauses that code until you choose **Keep running**. On play pages and in games exported
after the removal the code does not start.

## Limits

- A kit's code is sandboxed, not reviewed.
- Kits cannot contain modules written by other people yet.
- A published version cannot be changed or deleted on its own; the listing can be.
- Sorting is Recent and Featured.
