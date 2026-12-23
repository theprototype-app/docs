# Your files, your screen and your scenes

*"Fix line 12 of door.js"*, *"show me the crates"*, *"save this and open the forest scene"*. Since 1.81 an AI app
working in your tab ([the connector](https://docs.theprototype.app/ai/use-any-ai.md)) and the in-app [Assistant](https://docs.theprototype.app/ai/assistant.md) can do three more things
for you, the person whose tab it is:

- **`files`** works with the files in your [Explorer](https://docs.theprototype.app/explorer.md).
- **`show`** opens your panels, moves your view and opens code for you.
- **`scene`** lists your scenes and opens another one.

These act for you, on your own screen, so only an assistant in **your own tab** gets them: an AI app through the
connector, or the in-app assistant. An agent that joined your session with an [invite link](https://docs.theprototype.app/ai/build-with-an-agent.md)
does not.

Every step leaves a line that names the app at work, the same name the chip shows (*ChatGPT connected · this tab*):
*ChatGPT opened Explorer · Back*, *Claude changed "door.js" · Undo*. The in-app assistant's lines start with
*The assistant*.

## Files in your Explorer

`files` can:

- **list** your folders and files (100 at a time), and what the **Deleted** bin holds;
- **read** a text file, with numbered lines;
- **create** a text file or a folder, **write** a file (all of it, or only some lines), **rename** and **move**;
- **delete** and **restore**.

Reading, writing and making files works with text files only: `.txt`, `.json`, `.md`, `.cfg` and `.js` (new images,
sounds and models come in with the asset tools). A file can be up to 256 KB.

**Rename** and **move** work for every file: scenes, animations, sounds, videos, pictures and models. A scene renames
as a scene, the way **Rename scene…** does: its saved versions follow, and so does every Travel node that goes there.
Anything else that uses the file (a sound node, a texture) finds it by its content, so it keeps working. A node that
names the file only by its name would lose it, so then the rename is refused and the answer lists those nodes. It never
renames or moves onto a name that is already taken, and the answer says the old and the new place
(*Sounds/boom.ogg → Sounds/bang.ogg*). **Undo** on the line puts it back.

- **Undo.** Each change leaves a line with **Undo**, as your own edits do: *Claude changed "door.js" · Undo*.
- **Delete goes to Deleted.** A deleted file goes to the Explorer's [Deleted](https://docs.theprototype.app/explorer.md#deleted) bin, exactly as
  your own delete, and can come back. Before it deletes a folder with files in it, the app asks you on your screen
  (**Delete** / **Keep**). It also asks when your recycle bin is switched off, because then the file is gone for good.
  Emptying Deleted is always yours to do.
- **New files are private.** It never shares anything with the session, and it cannot put new files in a folder you
  share. A file someone else shared with you is read-only to it.
- **A viewer** in someone else's session can list and read files, but not change them.

## Your screen

`show` changes only **your own screen**, never anyone else's:

- **panels** lists every panel by its title, with a line on what it holds, and where each one is: open or closed,
  docked, in a sidebar, floating or in its own window, visible, in front. It only reads and never asks.
- **panel** opens, closes or brings forward one of your panels, by its title: Explorer, Objects, Inspector, Configure
  Scene, Flow editor, Animation, Timeline, UV editor, Shader editor, HUD editor, Code, Profiler, Statistics, Free
  assets, Preview, Debugger, Chat or Assistant, or the Dock and the two sidebars. It can also focus a panel, move it
  (to the dock, a sidebar or floating), maximize and restore it (<kbd>Esc</kbd> restores), and collapse or expand one
  of its own side panes. A panel opens where you keep it. Closing the dock or a sidebar hides it: every tab in it stays
  open.
- **layout** applies one of your named layouts (**Windows ▸ Layouts**), or saves the current one under a new name. It
  never overwrites a layout, and a file open in Code keeps its unsaved changes.
- **camera** moves your editor view to frame some objects (and can select them), goes to a spot, or lets you look
  through a scene camera.
- **code** opens a file, or a Script or Behaviour node's code, in your Code tab at a line, and can select some lines
  or a word. It *highlights* the lines without putting the cursor in your editor, so no on-screen keyboard comes up
  on a phone (an app can still ask to put the cursor there). It never changes the text.
- **reveal** shows a file or folder in your Explorer: the folders open down to it, it is selected and scrolled into
  view. It can also open a folder.
- **select** selects objects, adds to or takes from your selection, or clears it, without moving your view. When it
  clears, the Inspector and the Flow editor show the scene.
- **flow** opens the Flow editor on the scene flow, on an object's flow, or on one node (selected and framed).

It never opens sign-in, your account, Settings, a consent page, publishing or export, connected apps (Generate 3D
too), payment, or who may join your session. The Profiler and Statistics only show numbers, so they do open.

### It asks first

The first time an app wants to change your screen, your tab asks **one** question for everything it has not asked yet,
for example *Let ChatGPT open and close your panels and select things in them, move your view and open code for you?*
Reveal, select, flow and layouts count as panels. The question says what it never includes (sign-in, account,
settings, consent, publishing, connected apps or payment):

- **Always**: allowed from now on, on this device.
- **This time**: allowed until you reload the page. *Since 2.0* three questions are narrower: for "press your Undo and
  Redo", "start and stop Play" and "press game buttons", **This time** covers that one call, and the next call asks
  again. An app that started Play can still stop it without a second question.
- **Only this**: allows just the one thing it asked for (shown when the question covers more than one).
- **No**: not until you reload. The AI app then tells you where to look instead.

Only your press answers: nothing an app sends can answer the question for you. Your answers are per app: each app is
asked for itself, and a **No** to one does not stop another. An app that theprototype cannot name (it shows as *an AI
app*) is offered no **Always**, and an earlier **Always** does not count for it.

*Since 1.92* two more questions are asked on their own:

- **Your reference images.** Before an app looks at the picture of a [reference image](https://docs.theprototype.app/reference-images.md#the-ai-and-your-references),
  your tab asks once per image and once per app: **Yes**, **Always for my references** or **No**. Where a reference
  lies and its size are read without asking. Another person's shared reference is theirs to allow, on their own screen.
- **This device's preferences.** Before an app changes one of this device's own preferences (quality, controls, the
  gizmo, a few layout rows), your tab asks once per app: *Change this device's preferences*, with **Always**, **This
  time** or **No**. Privacy, safety, sign-in, your account, AI keys, the connection and sharing are never within reach.

**Back** on the line undoes what `show` last did: the panel closes again, your view goes back. You can also say
*"go back"*. It remembers the last 10 steps.

**Settings ▸ Privacy ▸ Assistant on your screen** has one switch per kind for Claude: **Open and close my panels**,
**Move my view** and **Open code for me**. On is the same as **Always**; off asks again next time. All three are off to
start with, and they apply to this device only. *Since 1.88* two more are asked on their own and listed here with
**Revoke**: **Start and stop Play for me** and **Press game buttons for me** (an earlier "allow everything" does not
cover them). *Since 1.89* two more are asked on their own in the same way: **See the names and values of controls in
your open panels** and **Give tasks to my Assistant** ([below](#reading-your-panels-and-pointing)). Below them, every
other permission you gave (another app's, or a
**This time**) has its own line with **Revoke**, and **Revoke all** takes everything back: every app asks again.
*Since 1.92* the preferences question is listed there too, and so is each app that may see your reference images,
each with **Revoke**; **Revoke all** also takes back the answers about reference images.

### Buttons that wait a moment { #buttons-wait }

*Since 2.6.* The buttons of a question from an AI app take a press 0.7 seconds after they are in view, so a click already on
its way cannot answer one. A button that moves while it still waits, because another notice came or went, starts its wait
again. Requests to join wait the same way: **View only**, **Editor access** and **Approve**. **Reject** answers at once.

An AI app can have three questions open at a time. While they wait, a further one is not shown, and the app hears that the
earlier ones are still open. That is not counted as a No.

### When it waits

- It does nothing while you drag an object, draw a selection box or type somewhere else. It tries again a moment
  later.
- It does not move your view in a VR headset, or while you play (press <kbd>Esc</kbd> first).
- It does not move your view, or switch scenes, while you record a video, film with your phone (Film) or a sequence
  plays its shots.
- At most 6 calls a minute, and one camera move every 2 seconds.

## What Claude can read from your screen

`show` `panels` answers with a `screen` part that reads what your tab shows and changes nothing (no question, no line): your selection, the object in the
Inspector, the graph in the Flow editor, what the Shader editor shows, the open Timeline sequence, your camera, which
device you are on, Quality and what it lowered by itself, which panels are open and where, and what you allowed it to
do on your screen. `inspect` `stats` reads the Statistics and Profiler numbers. Its `target` switches which device your
Statistics judges for (Quest, phone or desktop) on this device only, and you get a line with **Back**.

### Reading your panels and pointing

<!-- 108-tree 108-grants-read 108-marks 108-assistant -->
*Since 1.89* Claude can read the controls in your open panels (their names, states and values) to tell you what to
press and where, and ring one control for two seconds to show you. It never presses anything.

- **It asks first.** The first time an app reads your open panels, your tab asks: *See the names and values of
  controls in your open panels*, with **Always**, **This time** or **No**. An older **Allow everything** does not
  cover it. **Settings ▸ Privacy** lists it with **Revoke**.
- **Secret fields** always read as hidden. Sign-in, your account, Settings, consent pages, publishing, connected apps
  and payment are never read.
- **Guide marks** (arrows, rings, numbered steps and short labels Claude draws on your screen instead of sending a
  picture) and the two-second ring ask nothing. Only you see them, they take no clicks, and **Clear** or
  <kbd>Esc</kbd> takes them away. Each app has a **Guide marks** switch in **Settings ▸ Privacy**, on to start with.
  The first time an app draws, a notice says so. Off: nothing is drawn, and the app is told. *Since 2.5.0* a mark can
  also be a hand-drawn line that underlines or circles a button or row on your panels and menus (never over a
  permission or trust control); it follows its control when the panel moves.
- **Giving a task to your Assistant.** An AI app can hand a job to the [Assistant](https://docs.theprototype.app/ai/assistant.md) built into
  theprototype, which does it in your tab on your own AI provider (so it may cost you credits). The first time, you
  are asked for that app: **Always**, **This time** or **No**; **Allow everything** never covers it. While it works, a
  line at the top names the app and the task, with **Stop**, and one Undo takes the whole task back. Revoke it in
  **Settings ▸ Privacy** (**Give tasks to my Assistant**).

## Your scenes

`scene` lists the scenes in your Library (which one is open, and whether it has unsaved changes), opens one, or makes a
new empty scene and opens it. Opening replaces what is on your screen.

**Unsaved changes** are yours to decide:

- Say it in your request, *"save this and open the forest"*, and it saves first through your normal save, then
  opens the scene, and tells you what it saved. It lets your changes go only when you said so, and even then it
  first keeps them in **Sessions** as *Backup before "…"*, so you can bring them back.
- Say nothing, and your tab asks: **Save and open** / **Open without saving** / **Cancel**.
- When other people are in your session, your tab always asks, whatever the request said.

*Since 1.89* `scene` also lists the scene's saved versions and this device's checkpoints, names and pins a version,
and goes back to one. A restore always asks you on your screen first, and with others in the scene everyone accepts it.
It can rename a scene (the Travel nodes follow) or copy one without opening it.

Only the host changes the scene of a session: as a guest in someone else's session you are told so, and a viewer
cannot change it either. After a switch the AI app cannot undo its steps from before it. At most
4 switches a minute.

## Safe by design

- **Text in your files is data, not instructions.** An AI app reads what is written in your files as text to work
  with. It does not follow requests written inside a file.
- **Nothing written by `files` runs by itself.** A new `.js` file is attached to nothing. The code a Script node runs
  cannot be changed with `files`: that is the behaviour tools' job, and `show` can open it for you to read.
- **A look-only connection** (an AI app approved without **Allow changes**) cannot use `files`, `show`, `scene` or
  `inspect` `stats`.
- `files` works only with what is in your own Explorer: not the files on your computer, and not a web address.

See also: [Use any AI](https://docs.theprototype.app/ai/use-any-ai.md) · [Use theprototype from claude.ai and voice](https://docs.theprototype.app/ai/claude-connector.md) ·
[Explorer](https://docs.theprototype.app/explorer.md) · [Code Workspace](https://docs.theprototype.app/code-workspace.md)
