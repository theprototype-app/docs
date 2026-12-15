---
description: What is new in ThePrototype 2.0, in plain words. One short tool list for AI, a node library, rebuilt starter templates, and one clean break with 1.x.
---

# What is new in 2.0

2.0 is a cleanup release. The app does the same things as before, with one way to do each of them: one tool list for
a connected AI, one form for value and logic nodes, one way two tabs talk to each other. Some old names and old paths
are gone for good. This page says what changed for you. If you run an agent, a script or a module of your own, read
[Upgrade to 2.0](upgrade-to-2-0.md) next.

## In one minute

- **Everyone in a session needs 2.0.** A tab still on 1.x and a tab on 2.0 cannot share a session. The older tab is told
  to reload.
- **Your scenes open as before.** Old scenes are brought up to date when they open. You do not convert anything
  yourself.
- **Math, Compare, Gate, Select, Map Range and Random are library nodes now.** They look and work the same, and a scene
  carries its own copy of their code.
- **A connected AI gets one short tool list**, and some tool names changed. No old name still works.
- **The starter templates are rebuilt**, most of them as small games made of library nodes.
- **The editor starts faster**: about 90 KB less to download before you can work.

## Working together

Sessions use a new way of talking between tabs (protocol 2). It is the one break of this kind in 2.0.

- A 1.x tab cannot join a 2.0 session, and a 2.0 tab cannot join a 1.x one. The older side reads "This session uses a
  newer version. Reload to update." and the People list shows who needs to reload. Nothing is exchanged until both are
  on 2.0.
- A new object, group or light reaches the others as the thing itself (its name, settings, material and place), so
  everyone holds exactly what was made.
- A tab that joins a room, or comes back to one, asks for the current scene in one request where it used to send
  fourteen. You will not notice a difference, and later releases can build on it without another break.

## The node library

The Node editor now has a **library**: nodes that are short, readable code, kept in the scene that uses them.

- **Six familiar nodes moved into it**: Math, Compare, Gate, Select, Map Range and Random. Opening a scene turns the old
  ones into the library nodes of the same name. Each node keeps its place, its name, its settings and every wire, and
  gives the same values as before. The change is one way: there is no "Convert back".
- **Three new game nodes**: **Timer** (on for some seconds after a pulse), **Pickup** (taken until reset) and **Tally**
  (counts what is taken, with a score and a pulse when it has them all). The rebuilt templates use them.
- **The palette lists library nodes** beside the built-in ones, each under its family, with its version. Search takes a
  few words and puts the best matches first.
- **A scene carries a copy of the library code it uses.** It keeps working offline, for everyone in the session, and
  on a later version of the app.
- **Nothing updates on its own.** When the app has a newer version of a library node than your scene uses, the palette
  says so with an **Update** button. One Undo brings the old version back.
- **A custom node is a code node now.** It holds its own code and its controls, so a copy can be changed without
  changing the others. "Edit controls" opens the Node designer on that node.
- **Scene code gives the same result on every device.** Code in a scene can no longer call `Math.random` or `Date`.
  Use `random()` and `time`. A Script that still calls the old ones shows a message that says what to use.

Effects, triggers, physics and the other engine nodes are unchanged.

## Templates and games

- **Level blockout** is now a course you can walk: a ramp and two steps up to a platform, three markers to find and a
  goal at the top.
- **AI starter** is new: the one place to start building with a connected AI. A green plot with a workbench corner, a
  fire pit, a finish arch and four gems to find. It replaces "Agent workshop" and "Game plot".
- **Doors, a bell and a guard** is now a small game: ring the bell, find three keys before the time runs out, and the
  vault opens.
- **Starter game** is rebuilt with kit pieces as a game of two levels: a village, a portal past the gate, and a hill
  where you gather three logs and light the beacon. It keeps the title screen, the pause menu and the save slots, and
  adds checkpoints and a loading screen.
- **Starter Dash** counts its coins with library nodes. It looks and plays the same and still exports to run with no
  internet.
- **Stars Room** is rebuilt from library nodes. A star now lights in free play too, and the stars stay lit on the Round
  over screen.
- **The Alchemist's Escape** is furnished: a fireplace, bookcases, a cauldron, a telescope and more fill its three
  rooms. The puzzle is the same.
- **Two templates are gone**: "Physics playground" and "Lighthouse island". Scenes you made from them are your own
  scenes and still open.
- **The eleven games** (Towers, Football, Jam Room, Dungeon Realms, Untangle, Waves, Marble Maze, Mini Golf, Sky Run,
  Target Toss, Race) were each opened in 2.0, saved again and played through a recorded session. They play as before.

<!-- CONFIRM-AT-RELEASE: the two dropped templates (TEMP-11) and the merged Two levels / Guard patrol cards (TEMP-13) had no merged PR when this draft was written. -->

## The connected AI

- **One short tool list.** Claude on claude.ai, an agent you run yourself and the Assistant in the app now meet the same
  short list: related tools are one tool with an action. It is under half the size of the old long list, so a chat
  starts faster and costs less.
- **Some tool names changed, and no old name still works.** If you only talk to the AI, you will not notice. If you
  keep prompts, notes or skills that name a tool, see [Upgrade to 2.0](upgrade-to-2-0.md#ai-tool-names).
- **It looks in the library first.** Asked for a number worked out of other values, the AI places a library node. It
  writes a node of its own only when nothing fits.
- **It can start you from a template.** Ask "what templates are there?" or "start me from the level blockout". The
  template is filed in your Library as a new scene of your own. The scene you were in is not overwritten.
- **It can open eleven more windows.** Notes, Layouts, Film mode, Photo and Layers open freely, under the same one-time
  question as other panels. Checkpoints, Templates, Modules, Sessions, Storage and Publish / Export are **prepare
  only**: the AI opens the window and says what it checked, and every button inside is yours to press.
- **A window the AI opens never takes the keyboard.** The cursor stays where you were typing, so a Space or Enter cannot
  press a button in it.
- **"This time" means one call** for three questions: "press your Undo and Redo", "start and stop Play" and "press game
  buttons". The next call asks again. Choose **Always** to stop being asked.
- **A photo or a film follows your role.** A viewer still gets the plain picture. A photo, a saved photo and a film need
  edit rights, and you are asked before an AI app films a sequence in your tab.
- **A list written as text is read as meant.** Some models send a list as the text that spells it. Every tool now reads
  it as the list, and says so in its answer.

## A faster start

- Nine panels that most sessions never open now load the first time you open them.
- The seven built-in game modules load together with the scene that uses them.
- The What's new window carries only the newest releases and links to the full history.

## Scenes and files

- A scene keeps its graph in one place in the file. Files from older versions still open.
- Crash recovery keeps the same data as a saved scene. A sound you trimmed is still trimmed after a reload and Restore.
- Every node type has its own version. A scene made before a node changed is brought up to date once, as it opens.
- An app older than 2.0 can open a 2.0 scene and keeps its library nodes and wires, but it cannot run them. Open 2.0
  scenes in 2.0.

## If you build with agents, scripts or modules

Tool names, the agent package's flags and the module SDK each changed once, in this release, with no old names kept.
[Upgrade to 2.0](upgrade-to-2-0.md) lists every change and what to do about it.

The full list of changes, release by release, is in [What's new](whats-new.md).
