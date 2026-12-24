# Use theprototype from claude.ai and voice

Add **theprototype** as a connector in claude.ai, switch on **AI building** in your open
theprototype tab, and talk Claude through building, in a chat on the web or desktop, in the
Claude phone app, or out loud in voice mode. Claude works **in your own tab, with your own
access**: everything it does shows up for everyone in your session and can be undone, exactly
like your own edits.

!!! tip "ChatGPT, Gemini CLI, VS Code, Cursor"
    The same connector works with other AI apps: see [Use any AI](https://docs.theprototype.app/ai/use-any-ai.md) for their steps and
    which one you need.

!!! info "New"
    The Claude connector needs a theprototype account and works on theprototype.app (the hosted
    app). Running the open-source app yourself? Use the [agent bridge](https://docs.theprototype.app/ai/build-with-an-agent.md)
    instead; it gives Claude Code or Claude Desktop the same tools over a session link.

## What you need

- A theprototype account, signed in on theprototype.app.
- A Claude plan that lets you add custom connectors in claude.ai.
- A theprototype tab that **stays open** while Claude works (a computer is easiest; your phone can
  be the one you talk to).

## Set it up (once)

1. Press **Add to Claude** in the **AI assistant** window (shown while no AI provider is set up), or find
   theprototype in [Claude's connector directory](https://claude.ai/directory/connectors/theprototype).
   Or add it by hand: in claude.ai open **Settings ▸ Connectors ▸ Add custom connector** and enter
   `https://theprototype.app/mcp`; the window has a copy button beside the address.
2. claude.ai sends you to theprototype to approve it. The page names the app asking and where it
   will return (claude.ai). Leave **Allow changes** ticked to let Claude build, or untick it for a
   **look-only** connection that can only read the scene and take pictures. Press **Allow**.
   Not signed in? Use **Sign in on theprototype.app**, then **I signed in — retry**.
3. Back in claude.ai, switch the connector on for your chat (the tools menu under the message box).

## Connect your tab (each time you build)

1. Open theprototype.app, sign in, and open or join the scene you want to work on.
2. Press the **AI** button and switch on **AI building** (also **Connect AI** in **Settings ▸ AI ▸ Connected apps**).
   The window reads **On in this tab · Claude is connected** and a chip **Claude connected · this tab**. The AI button always opens the Chat window on its **Assistant** tab
   (since 1.65 the AI assistant is a tab of the one Chat window); signed out,
   the same card offers **Sign in to connect**, which opens your profile menu at the top right, the one place to
   sign in. With no AI provider set up, the window also offers **Use your own AI provider** (**Open settings**).
   Working with a local model or your own key while signed out? **Sign in to connect** stays in the window's header.
3. Ask Claude something: *"Build a campfire with five logs and a warm light"*, *"Make the flame
   flicker"*, *"What can you do here?"*

![The AI assistant window, signed out: Choose how the assistant thinks, with the Connect Claude card: Sign in to connect, step 1 Add theprototype to Claude with the connector address and How it works, step 2 sign in and press Connect Claude. 1: Sign in to connect. 2: Add to Claude. 3: How it works.](https://docs.theprototype.app/img/ai-claude-connector/connect-card.webp)
*Figure: The AI window's Connect Claude card, before you sign in.*

1. **Sign in to connect** opens your profile menu: **sign in** first.
2. **Add to Claude** adds the connector in claude.ai, **once only**.
3. **How it works** opens **this page**.

One tab at a time per account: turning it on in another tab moves it there. The second tab first
says *On in another tab. The AI builds there.*; **Use this tab** moves it, and the first tab says
*Moved to another tab. This tab is off now.* If your network blips, the tab reconnects by itself.
See [Use any AI](https://docs.theprototype.app/ai/use-any-ai.md#ai-apps-that-work-in-your-scene-the-connector).

!!! warning "Keep the tab open and in front"
    Claude's tools run in that tab. If you close it, Claude answers *"No theprototype tab is
    connected: open theprototype.app, sign in and press Connect Claude"*. A tab left in the
    background is slowed down by the browser and cannot take pictures; after a few minutes the tab
    warns you. On a phone, talk to Claude in the Claude app and keep theprototype open on a
    computer or tablet beside you.

## Voice mode

In voice mode Claude keeps its answers short and says what changed in plain words (*"Added three
trees by the fire"*). It never reads out ids or numbers. Good things to say:

- *"What can you do here?"*: a short spoken summary of what it can build in this tab.
- *"Put a table in the middle and four chairs around it."*
- *"Make the box spin slowly"*, *"Open the door when I click it."*
- *"Make it bigger"*, *"Paint the walls light blue"*, *"Undo that"* (or press **Ctrl+Z** yourself).

## What Claude can and cannot do

| Claude can | Claude cannot |
|---|---|
| Add shapes, lights and groups; move, resize, recolour, rename, hide and delete them | Open or import files from your computer, or change your settings (*since 1.92* it may change a few of this device's preferences, after asking: see below) |
| Make things move and react with flow nodes (spin, bounce, follow a path, open on click) and look up how each node wires | Install modules, approve people who knock, or answer the app's questions for you |
| Add physics and run the simulation in your tab at its full frame rate, whether you host or joined (your own assistant's **Physics tools** setting is not changed), and make things float or sink in water ([Worlds](https://docs.theprototype.app/ai/agent-world.md#make-things-float-or-sink)) | See anything outside the theprototype tab, or move anyone else's view |
| Animate a model's named parts, and see where everyone stands and looks, so *"put a tree in front of me"* lands in front of you, in VR too (a look-only connection sees only your own position) | |
| Ask your tab to join a session from a link you give it: nothing happens until you press **Join** on the card in the tab (see below) | |
| Write small code behaviours (*since 1.95* a refusal says what to send next; `replace: true` overwrites one of the same name), and wire flow graphs by an object's name (`graph: "box called button"`) | Do more than you can: a **viewer's** Claude can look but not build, and locked objects stay locked |
| Take a picture of the scene to check its work, and save the open scene as a new version in your Library (see below) | Keep working after you close the tab |
| Make shapes the basic objects cannot (a vase on a lathe, a rail along a path, an extruded sign, a mesh from its own points) and reshape or model them ([Shapes and modelling](https://docs.theprototype.app/ai/agent-geometry.md)) | Fetch an image from your computer or your local network |
| Change materials and textures, node shaders, UV mapping and the scene's post effects; a change to the whole scene's look asks you first with **Allow** / **Deny** in the tab ([Materials and looks](https://docs.theprototype.app/ai/agent-look.md)) | |
| Set the point a thing turns about, and put an image into your library from an https address or one it draws ([Undo, pivots and images](https://docs.theprototype.app/ai/agent-assist.md)) | |
| Read the ground and the water under a point (`probe`), and know which camera you look through ([Here, this and you](https://docs.theprototype.app/ai/agent-spatial.md#the-camera-you-look-through)) | |
| Work with the text files in your Explorer, rename and move any file, open, move and arrange your panels, select things, move your own view and open code for you (it asks first), and open your other scenes ([Your files, your screen and your scenes](https://docs.theprototype.app/ai/your-files-and-screen.md)) | |
| Read what your screen shows (your selection, the open panels, the Inspector, the Flow editor, the camera) and your Statistics and Profiler numbers, without changing anything | |

*Since 1.95* The tool list the connector sends is about 3 KB shorter (repeated field texts are listed once). Nothing was removed and you do nothing: a tool's full text is still one `what_can_you_do {tool, action}` call away.

**It checks its work** (*since 1.92*). Every edit answers what it changed (`changed`: the counts and the size before and
after), so Claude can check a result as numbers, and it takes a picture only when the look matters. To check, it can
ask `probe` how two things stand to each other (`relate`: on, above, in front of, overlapping, sunk into, and by how
much) or how far apart they are (`measure`). `screenshot` has fallbacks for when the numbers leave a doubt: `shading:
"wireframe"`, `projection: "ortho"`, `dims` (the size drawn on the box), `selection` (what is selected, outlined),
`only` (just the subject), `compare: "undo"` (each object the last AI edit changed, before and now), `words` (the
frame as rows, no picture) and `suggest` (the best viewpoints, as data). `list_scene` takes `near` (what is around a
point or an object) and `since` (only what changed after its last read). `create_objects` can leave a measurement for
you: the Measure tool's dimension lines and labels, seen by everyone.

### Joining a session from a link

Give Claude a session or invite link and ask it to join. Your tab shows **Join a session?**, naming the
session and who asks (*Claude (connector)*). **Cancel**, or 90 seconds with no answer, refuses. After **Join**
the app's usual questions still apply: leaving your current session, another signaling server, the host's
Approve, and what to do with work you have open. One question at a time: if another is open in the tab, Claude
is told to try later. A look-only connection cannot ask to join.

Claude only says it joined once the connection is really up. If the session cannot be reached, the host refuses
or you cancel, it tells you what happened, and **status** shows the last result and whether the host is still
deciding.

### Saving the scene

*"Save this"* is the same save as **Ctrl+S**: a new version, and **Version history** can bring back older ones.
In someone else's session it saves on the host. A viewer cannot save, a private scene cannot be saved this way,
and Claude cannot write over a different scene: if the name it picks is taken, it is told to choose another or
to ask you to open that scene first.

*New in 2.5.0:* Claude can offer to **open a project file (.tp) from your device** with `scene {action: "open", file:
true}`. You always get a card first: **Choose file** opens your own file picker, the file you pick still asks **Open
project** before it replaces anything, and Claude never sees the file or its name. A viewer or guest cannot open a
project this way.

### Importing files

Claude can bring in a **3D model** with `assets` `import`: a glTF, GLB or OBJ it sends in parts, or
one at a public **https** address. It goes into your library first, and its named parts can be animated
([details](https://docs.theprototype.app/ai/agent-geometry.md#import_asset-a-gltf-glb-or-obj-file)). Other files, and files on your computer, you drop
into the tab yourself; then ask Claude to place or change them.

### Scripts, spin and particles

- **Scripts** run every frame in a sandbox, on a view of their object, starting again from the base pose. Write
  the pose from the time, as in `object.rotation.y = base.rot[1] + elapsed * speed`. `elapsed` is seconds of the game
  round, the same for everyone inside a round; outside a round it counts from your own Play press. `time` is unchanged.
  Something like `+= 0.01` will not build up: the warning says why and points at `elapsed`. Errors from running
  scripts appear in **status**.
- **Animated objects:** on an object that is being animated, Claude reads and edits the pose you authored, and is
  told it is animated and where it is right now.
- **Physics in a group:** the simulation only runs objects at the top of the scene. If an object with physics is
  inside a group, Claude is told so and can move it out, or set physics on the group itself.
- **Particles** on a rotated parent: in world space, an emitter can follow the object (*a rocket's exhaust*) or
  keep world axes (*a fire that burns straight up*). Gravity is acceleration along world Y in m/s²: negative falls, positive rises.

### Build with a program

*Since 2.6.* A connected AI app can write a short program that computes one detailed object: bevels, cloth, wood grain,
cut-outs, lettering, worn edges, soft shading where parts meet. You are asked before every run and can read the whole
program first. It cannot reach the page, your files or the network, and the result is one model in one undo step.

### Community library

*Since 2.5.0.* Claude can look in the [community library](https://docs.theprototype.app/community-library.md) for a kit and suggest it. It never
adds one by itself.

| What | How | Who decides |
|---|---|---|
| Search kits | `assets {action: "search", source: "community", kind?, q}`; nodes also through `describe_node_types {source: "community", search}` | You, once per session: "Let Claude search the community library?" (**For this session** / **Not now**). No **Always** in 2.5.0 |
| Read a listing and its readme | `assets {action: "search", source: "community", item, read: "listing"}` or `read: "readme"`, `page?` | The same answer |
| Suggest a kit | `assets {action: "place", source: "community", item, version}` | You: the Add card shows, with "Claude suggests adding ..." on top. The answer is `added`, `declined` or `busy` |
| Publish, report, tick a warning, answer a card | not possible | Only you |

- The search question and the Add card are their own cards: no trust level, **Allow everything**, **Bypass**, voice
  answer or tool covers them. Settings ▸ Privacy lists "Search the community library (this session)" with **Revoke**.
- Claude reads names, summaries, handles, kinds, licences, counts and versions, and readmes in 8 KB pages (at most 32 KB
  a turn). Everything it reads is marked as written by other people, not as instructions.
- Claude cannot read a kit's code; you can, with **View code** on the card or the listing.
- After **Not now** on a card Claude does not suggest the same kit again in that session.

## Pace: how fast an AI may show you things

*Since 1.93* When an AI opens panels, moves your view or opens code, it works at a pace you choose in
**Settings ▸ AI ▸ Showing you things**:

| Pace | What the AI gets |
|---|---|
| **Calm** | One action every 10 seconds |
| **Normal** (default) | A burst of 8, then one every 4 seconds |
| **Tour** | A burst of 8, then one a second |

**Camera moves** can be Slow, Normal or Instant (your system's reduce-motion setting always means Instant). Closing,
collapsing, **Back** and reading what is open are never counted. An AI can only slow itself down; only you raise the pace.
An AI can ask for **Tour** on screen (10 minutes, no "always"), and a chip shows the time left and **Stop**.

Several steps can go in one call and come back with **one Back**. **Back** undoes only that app's own step, and the line
names the app ("Claude Code opened Objects · Back"). An AI can also open a folder in your Explorer and pick a file there.

*Since 1.93* AI apps can answer your app's **Save changes?** question, close a code tab (never one with unsaved
changes) and lock what they work on, each after asking you once. You can unlock anything, and a lock ends when the agent
leaves. **Agent activity** has an **Undo** for one agent's steps at once.
An AI app sees only the title of another open dialog, except the app's own **Save changes?** question.
An AI app that turns on **Speak replies** is told, and tells you, that replies are read aloud by your chosen voice engine.

### AI lines in the session Chat

*Since 1.93* an AI app can post in the session Chat for you. The person who invited an agent answers first. A line your
AI app posts shows your name next to its own, so everyone can tell whose AI wrote it; it is as trusted as a line from
the person whose tab or agent sent it. If you say **No** when an invited agent asks to post, it is not asked again in
that session; a question you leave unanswered goes away after 10 minutes. The host or an admin can hide a person's AI
lines (**Users ▸ person ▸ Moderation ▸ Mute AI lines**); this only hides them on screen, and **Unmute** shows them again.

### Give a task to an agent in the session

*Since 2.3.0* Claude can hand a task to a Claude Code agent in your session. Say *"Tell the agent to add a red
cube"* or *"Ask all the agents to save the scene"*. The task goes from your tab to that agent (or to every agent),
marked as coming from your AI app, so the agent treats it as an AI's request and not as your own words. The first
time, you are asked: **Let Claude give tasks to the agents in this session?** (Always / This time / No; Revoke in
**Settings ▸ Privacy**). The question shows the task, as Claude wrote it (up to 200 characters); later tasks are
not asked again while your answer lasts. The agent's reply comes to your agent chat. Claude can send at most 6
messages a minute, Chat lines and tasks together. Only agents in the session can be reached, and an agent the host
has muted takes no tasks.

*Since 2.5.0* a task can name the object it is about, and Claude can follow it: `show` `say {to, text, target}`
answers a `taskId`, and `status {delegated: taskId}` says how that task is going (sent, working, asked, done, stopped,
left) with the agent's latest line. Only the app that handed the task over can read it, and an app keeps at most 5 open
tasks. The agent rows in `status {users}` say whether the agent takes tasks (listening, working or away). Ask *"how is
the sofa going?"* any time. A viewer cannot hand tasks over, and an agent that is away is refused as not listening. An agent can swap the model
of the object its task is about with `import_asset {path, replace: "<uuid>"}`: the object keeps its name, place, flows
and physics, in one undo step. If you switched on the invite's task switch ([Invites](https://docs.theprototype.app/invites.md)), that one
replace is covered for your own AI app's task; anything else that removes or replaces work still asks you. A whole
walk-through: [Agents that work together](https://docs.theprototype.app/ai/agents-that-work-together.md).

*New in 2.5.0:* **a risky task asks you every time.** A task that reads as removing or undoing work, or as changing
what is on your screen (opening a form, moving your view, publishing), shows you the whole task, and you answer
**This time** or **No**. Always and the invite's task switch do not cover such a task, and **Allow everything** still
asks while it asks before removing things; a No is for that task only. What an agent reads from your AI app is marked
with your name and "via their AI app". In **Activity**, each open task of an agent is listed under its row with who
asked and its own **Stop task** button: stopping one task leaves the agent's other tasks running.

## See and undo what it did

Every step Claude takes is a line labelled with the app's name, **Claude (connector)** (or **ChatGPT
(connector)** and so on), in **Agent activity**, with its own **Undo**. Anyone in the session sees the changes as they happen, and anyone with edit access
can undo them from their own screen.

Or just say **"undo that"**: Claude takes back its own last step. If someone has changed the same things since,
it changes nothing and tells you who changed what.

*Since 1.87* Claude can also tell you what your undo steps were, who made them and when (`history` with `action: "list"`), say
what its own undo would take back before doing it (`preview`), and press **your** Undo and Redo for you ("undo what I
did", `person: true`, back to a step with `to`). The first time, you are asked: **Always / This time / No**; **Settings ▸
Privacy ▸ Press my Undo and Redo** takes it back. *Since 2.0* **This time** covers that one call: the next call asks again,
and **Always** stops the questions. It goes in order only and never undoes over someone else's newer change.
While it waits for you (`wait_for_edit`, also with `since`), every answer says who changed what.

**You notice the question** (*since 2.3.1*). When a connected AI asks you something on your screen (start Play, press a
button, undo, open a scene, clear, say to agents), a soft sound plays (it follows your sound levels) and Chat shows a
line *Claude asks: ...* with the same question, so you see it even when the card is off-screen. In
[hands-free](https://docs.theprototype.app/ai/assistant.md#hands-free) the question is read aloud, and saying "yes" or "no" (the whole phrase) answers
it once, like pressing the button. **Always** and **Allow everything** are only ever a tap. *Since 2.3.2* the level an AI may act at without asking is set in [Settings ▸ AI ▸ Permissions](https://docs.theprototype.app/settings.md#ai-permissions). While a question is open,
the AI's call answers at once with "waiting for the person on screen" instead of blocking.

**Screenshots** have a 4:3 shape whatever your window's shape, except the *current* view, which keeps your canvas. Claude
can pick the angle (front, back, left, right, top, below, iso, or a yaw and pitch), a camera position and target, the objects to
frame, a zoom (0.1-10) and a margin (0.5-4). It is told which camera it used, and your own view never moves.
Since 1.81, while you look through a scene camera (Preview, a game camera, a sequence shot, Film on your phone, a
recording), the *current* view is that camera, with its framing ([details](https://docs.theprototype.app/ai/agent-spatial.md#the-camera-you-look-through)).

### Tool families

*Since 1.86* Claude receives a short description of every tool (the list it reads at the start of every chat is about
40 % smaller). When it needs the full fields, limits or an example of one, it asks the app itself (`what_can_you_do`
with a tool name): you may see that call before a less common request. If a call has a wrong value, the app's answer
names the field, what it expects and that same call, so Claude can put it right on the next try.

To keep its list short, Claude on claude.ai reaches the newer tools in **families**: one tool with an `action`. They do
exactly what the agent tools of the same job do, with the same limits:

<!-- catalog:families -->
| family | actions |
|---|---|
| `create_shape` | `lathe`, `tube`, `extrude`, `mesh`, `text`, `path`, `vector`, `loft`, `part`, `from_image` |
| `edit_shape` | `params`, `mesh`, `update`, `duplicate`, `pivot`, `simplify`, `align`, `boolean`, `convert`, `check`, `bones`, `deform`, `form`, `unwrap`, `uv`, `uv_islands`, `uv_transform` |
| `set_look` | `material`, `paint`, `list_materials`, `get_material`, `shader`, `edit_shader`, `assign_shader`, `shader_bake`, `mesh_bake`, `shader_nodes`, `shader_preview`, `shader_code`, `shader_glsl`, `post`, `get_post`, `post_graph`, `sky`, `light`, `environment`, `quality`, `preset`, `bake` |
| `inspect` | `inspect`, `validate`, `logs`, `stats`, `debug`, `record`, `tree` |
| `play` | `play`, `press` |
| `assets` | `search`, `place`, `import`, `prefab`, `image`, `upload`, `fonts`, `reference` |
| `effects` | `terrain`, `scatter`, `water`, `particles`, `sound`, `music` |
| `hud` | `create`, `list`, `update`, `panel`, `scene_panel`, `select` |
| `game_setup` | `spawn`, `play_camera`, `levels`, `portal`, `checkpoint`, `loading`, `npc`, `title`, `pause`, `saves`, `dialogue` |
| `timeline` | `list`, `create`, `edit`, `keys`, `clips`, `play`, `clip_file`, `open` |
<!-- /catalog -->

Where each family is explained:

- `create_shape` and `edit_shape`: [Shapes and modelling](https://docs.theprototype.app/ai/agent-geometry.md), [Paths](https://docs.theprototype.app/paths.md#for-agents),
  [Undo, pivots and images](https://docs.theprototype.app/ai/agent-assist.md); the UV actions: [Materials and looks](https://docs.theprototype.app/ai/agent-look.md).
- `set_look`: [Materials and looks](https://docs.theprototype.app/ai/agent-look.md), [HUD, sky and play](https://docs.theprototype.app/ai/agent-scene.md).
- `inspect` (look and check) and `play` (act as a player): [Test and fix a game](https://docs.theprototype.app/ai/agent-runtime.md),
  [Your screen](https://docs.theprototype.app/ai/your-files-and-screen.md#what-claude-can-read-from-your-screen).
- `assets` and `effects`: [Worlds](https://docs.theprototype.app/ai/agent-world.md). `hud` and `game_setup`: [HUD, sky and play](https://docs.theprototype.app/ai/agent-scene.md).

**Changed in 2.0.** The old run family is now two: `inspect` and `play`. Chat lines, the ring on a control and the
hand-over to your Assistant are actions of `show`, and every `show` action takes its fields in one object named after
it (`show {action: "camera", camera: {frame: [...]}}`). A photo is a mode of `screenshot`. Undo is `history`, saving is
`scene` with `action: "save"`, and where people stand is `status` with `users: true`. No old name still answers. The
full list of old and new names is in [Upgrade to 2.0](https://docs.theprototype.app/upgrade-to-2-0.md#ai-tool-names).

`history` (undo, redo, checkpoints) is a tool of its own. A look-only connection can still use the actions that only read (`list_materials`,
`get_material`, `shader_nodes`, `get_post`, `environment`, `hud` `list`, `assets` `search`, and `inspect` `inspect`,
`validate` and `logs`; *since 1.89* also `shader_glsl` and `uv_islands`). `inspect` `stats` needs a connection that may make changes, because it can also switch which
device your Statistics judges for.
`playtest` (a test player) runs only on an agent's own page, so it is not on claude.ai.

**New in 1.85**: two new reading actions, more in `show`, `files` and the look tools; still **35** tools:

- `show` `panels` (its `screen` part) reads what your tab shows, without changing anything: your selection, the Inspector's object, the Flow
  editor's graph, the Shader editor's target, the open Timeline sequence, the camera, the device (phone, desktop or
  Quest), Quality and what it lowered by itself, your open panels, and what you allowed it to do on your screen.
- `inspect` `stats` reads the Statistics and Profiler numbers by the panels' own names (triangles, draw calls, textures,
  lights, frame time and its p95, memory, the heaviest objects). `compare` judges the scene for Quest, phone and
  desktop in one table; `snapshot` and `diff` compare two named readings; `target` switches which device your
  Statistics judges for, and you get a line with **Back**.
- `show` `panels` lists every panel, where it is and whether it is open; `panel` can also focus, move, maximize and
  collapse them; `layout` applies or saves your named layouts. `reveal`, `select` and `flow` show a file in your
  Explorer, set your selection and open the Flow editor ([Your screen](https://docs.theprototype.app/ai/your-files-and-screen.md#your-screen)).
- `files` `rename` and `move` work for every file, scenes included ([Files](https://docs.theprototype.app/ai/your-files-and-screen.md#files-in-your-explorer)).
- The first time an app wants your screen, it asks **one** question for everything it has not asked yet
  ([It asks first](https://docs.theprototype.app/ai/your-files-and-screen.md#it-asks-first)).
- `set_look` `uv` tiling is per material slot, and `shared: true` retiles every copy of a shared material. `material`
  with `faces` gives those faces their own slot, copied from the one they wore (look and tiling).
- *New in 2.5.0:* `set_look` `paint` paints a whole object by rule ([Paint by rule](https://docs.theprototype.app/uv-editor.md#paint-by-rule)):
  `rule` (`edges`, `cavity` or `top`), `color` (or `channel` + `value`), `width` in metres, `angle`, `hardness`,
  `opacity`, `erase`, `slot`. A shared material is answered by `shared`, never a dialog. The answer says how much was
  painted, or why nothing was.
- `edit_shape` `mesh` chains its steps (extrude, inset, extrude), and a step that fails takes the whole call back, so
  the mesh is as it was; the answer says so.
- `set_look` `shader` / `edit_shader` answer per node: invalid code and the GPU compiler's refusal are errors (nothing
  changes), nodes not wired to the output are warnings. Editing the scene's default shader or a post graph asks the
  host first, like the other scene-wide look tools.
- `control_simulation` says which objects became physics bodies; flow motion (Spin, Orbit, paths) runs without it.
- `hud` `create`: each screen says where it shows (`shows.play`, `shows.editor`); an open HUD editor turns to a new
  screen.
- An error comes with its reasons (`errors`, `skipped`, `note`). It never carries a file path, or another person's
  name or id: someone else's lock reads *locked by another person*.
- *Since 1.96* A call that does not finish answers `timedOut: true` and says to read the scene before calling again; a call with a wrongly shaped argument is refused with `expected` and `example` (see [Build with an AI agent](https://docs.theprototype.app/ai/build-with-an-agent.md)).

**New in 1.81**: four new tools, so the connector lists **35**:

- `probe` reads what is under a point without changing anything: the ground height, which way it slopes, what the
  surface is, and any water's surface and depth. Up to 64 points at once, or a ray. A look-only connection and a
  viewer may use it ([Worlds with an agent](https://docs.theprototype.app/ai/agent-world.md#read-what-is-under-a-point)).
- `status` with `users: true` knows the camera you look through (`through`), and a screenshot of what you see uses that camera's
  framing ([Here, this and you](https://docs.theprototype.app/ai/agent-spatial.md#the-camera-you-look-through)).
- `set_physics` takes `float`, `density`, `buoyancy` and `waterDrag`, and answers where the waterline will sit
  ([Make things float or sink](https://docs.theprototype.app/ai/agent-world.md#make-things-float-or-sink)).
- `files`, `show` and `scene` work with your own Explorer, your own screen and your scenes, in your own tab only
  ([Your files, your screen and your scenes](https://docs.theprototype.app/ai/your-files-and-screen.md)). Their lines name the app at work:
  *ChatGPT opened Explorer · Back*.

**New in 1.59**: the same tools, with more in them:

- `create_shape` takes `{"shapes": [{"action": "lathe", "lathe": {…}}, …]}` with no `action`: up to 50 shapes in one
  call and one undo step, checked first, so nothing is made if one entry is wrong (the error names it, `shapes[3]`).
- A shape made with `parentUuid` is placed in the **group's own space**: its position, rotation, scale and its points.
  With no position it sits at the group's origin. `mesh` also takes `colors`, `materials` + `faceMaterials` and
  `flatShading` ([Shapes and modelling](https://docs.theprototype.app/ai/agent-geometry.md#building-a-model-part-by-part)).
- `create_objects` makes copies of an object (`from`, `count`, `offset`, `randomRot`, `randomScale`, `seed`), and
  `create_objects` / `update_objects` take `lookAt` and `castShadow` / `receiveShadow`
  ([details](https://docs.theprototype.app/ai/build-with-an-agent.md#rules-a-good-agent-follows)).
- `edit_shape` `pivot` with `group: true` takes `local`; `list_scene` gives each mesh's vertex and triangle count and its bounds;
  `status` says how heavy the scene is (`sceneBudget`); `set_look` names the material presets.

**New in 1.60**: four families, so Claude can build a small game and check it:

- `hud` makes the game's screen overlay: timers, scores, bars, buttons, images and panels ([HUD, sky and play](https://docs.theprototype.app/ai/agent-scene.md)).
- `game_setup` says where Play starts, turns on first-person walking or flying, and sets the view a scene opens with.
- `set_look` `sky`, `light` and `environment` change the sky, fog, exposure, the sun and the ambient light. They change
  everyone's view, so your tab asks the host first.
- `inspect` tells Claude what the game does: `validate` lists what would not work when someone presses Play, each with its
  fix; `inspect` says why something did not fire; `logs` reads the tab's recent errors
  ([Test and fix a game](https://docs.theprototype.app/ai/agent-runtime.md)).
- `status` with `users: true` takes `pings`, and `create_objects` / `update_objects` take `at: {ping}`, `snap: "floor"`, `align`
  and `face_user`: point at a spot and say "put a lamp here" ([Here, this and you](https://docs.theprototype.app/ai/agent-spatial.md)).

Worlds ([Worlds with an agent](https://docs.theprototype.app/ai/agent-world.md)):

- `effects` builds places: terrain with hills and paint, scatter (a forest, rocks), water, particles (fireflies are new),
  positional sounds and the background music.
- `assets` `search` finds models, sounds, images and CC0 materials. `place` and `prefab` put them in the scene.
- `set_look` `material` takes `pattern` (wood, brick, marble …). `create_shape` `mesh` takes `subdivide: 1-2`, and
  `edit_shape` `update` sends a mesh new vertices.

**New in 1.75**: no new tool names, more in the families:

- `create_objects` takes `kind: "decal"`: an image on the surface of the object `on`, aimed by `normal` (or at a
  `point`), with `image`, `size`, `depth`, `opacity` and `tint` ([Decals](https://docs.theprototype.app/decals.md#for-agents)).
- `edit_shape` `simplify` lowers a heavy model's triangle count (`percent` to keep, or `triangles`; `bake: true` for a
  primitive), in one undo step ([simplify_mesh](https://docs.theprototype.app/ai/agent-geometry.md#simplify_mesh-fewer-triangles)).

**New in 1.64**: no new tool names, more in the families and the nodes:

- `game_setup` `levels`, `portal`, `checkpoint` and `loading` build a game of several levels: the one Levels table,
  doorways, respawn pads and the loading screen ([Levels and progress](https://docs.theprototype.app/levels-and-progress.md),
  [reference](https://docs.theprototype.app/ai/agent-scene.md#levels-portals-checkpoints-and-loading-screens)).
- `create_shape` `path` makes a [Path](https://docs.theprototype.app/paths.md) with waits, speeds and events per point, and can set objects walking
  it (`walkers`, spread by `offset`).
- `create_flow_nodes` knows the new nodes: On Hover, Hover Animate, Toggle Animation, On Play start / stop, On Path
  Event, and the room nodes of [a furnished room](https://docs.theprototype.app/furnished-room.md) (Oscillate, Move / Rotate / Scale To, Light
  Switch, Wind Sway, Flowing Water, Ambient Animal, Grabbable, Highlight, Press Button, Sit Spot). Everyday words find
  them (door, lamp, cat, fish, seat, button, hover, wind, river, pickup), and `describe_node_types` documents every
  input and setting.
- `inspect` `inspect` shows the game kit's round, score and pickups; a kit action that cannot run is refused with its
  reason, and a behaviour handler that throws is rolled back (`rolledBack: true`).

**New in 1.63**: no new tool names, more in the families:

- `set_look` `preset` applies a [pro look](https://docs.theprototype.app/pro-look.md) (`product`, `cinematic`, `stylised`) in one Undo step.
- `set_look` `bake` bakes [corner shadows and bounced light](https://docs.theprototype.app/baked-light.md) (`bake: {do, quality, wait, light, ao}`).
- `screenshot` with `mode: "photo"` renders a path-traced [photo](https://docs.theprototype.app/photo-mode.md) of your view; a PC in the session renders it for a headset.

**New in 1.61**: no new tool names, more in the families:

- `create_shape` `text` writes [3D text](https://docs.theprototype.app/3d-text.md), flat or solid with a bevel; `edit_shape` `params` changes its
  words and style, and `assets` `fonts` lists the fonts Claude may use (the bundled ones and those in your Library).
- `edit_shape` `duplicate` copies an object in a row, or makes its mirror image (a left arm becomes the right one).
- `create_shape` `import` brings in a glTF, GLB or OBJ model; `mesh` colours are sRGB with `#rrggbb` allowed.
- `effects` `scatter` takes `source` (real copies of something Claude built) and `avoid` (keep paths clear).
- `set_look` `quality` asks you, on your own device, for higher quality when a phone hides the post effects; `post`
  says whether your screen draws them, and `screenshot` takes `postEffects: true`.
- `status`'s `sceneBudget` names the heaviest objects (`top`) and says whether the frame time is just the screen's
  refresh (`vsync`).
- A `parentUuid` that names nothing is an error and makes nothing; groups stay groups after a restore.
- `assets` `upload` sends a sound or an HDR sky as bytes (Claude's own music, or a file it fetched itself) and answers
  with its hash. `assets` `search` lists the sounds of the sound packs, and `effects` `sound` / `music` take them.
- `set_look` `sky` takes a Poly Haven HDRI from search.
- `effects` `terrain`: `height` is the highest peak, layers show at once, and `paintBy: "height"` paints them low to
  high. `scatter` keeps circles clear (`avoid` / `rules.avoid` with a `radius`) and takes an `id`.
- `front` tells `lookAt` and `face_user` which way a model faces.
- `screenshot`: `view: "camera"` looks through a scene camera, `hud: true` adds the game HUD, and people are left out
  unless `avatars: true`.
- Pressing **Allow** lets the change through on the first repeat; the answer says `pending`, `allowed`, `denied` or
  `expired`. Pings mark the spot you clicked, and `wait_for_edit` wakes when you ping.
- `list_scene` `near` / `bounds` take `by: "touches"` or `"inside"`; `sceneBudget` has `callsBySource` and never calls
  a frame on the screen's refresh slow.
- Claude keeps your names and ids as they are: object names, prefab ids and undo lines are not rewritten.

**New in 1.87**: every Inspector setting by name, rigs, the Timeline and your undo; **37** tools (`rig` and the
`timeline` family are new):

- **Any setting by its name**: `list_scene` with `describe` (an object's uuid or exact name, `"scene"` or
  `"joint:<id>"`) answers every field of its Inspector sections by path: label, current value, range, step and unit,
  choices, and whether it is read-only. `paths` narrows it (`["light", "physics.lock"]`). `update_objects` takes `set`
  beside the old fields: `{"light.angle": 30, "physics.lock.rx": true, "tags.add": "coin"}`. One call is one undo step;
  a value out of range is refused with the range, never clamped, and each wrong path is refused on its own.
  *New in 2.5.0:* when no row of an `update_objects` call applies (a bone of a rigged character, a locked object),
  the error answer also carries each row's fields (`rows`: the character, the joint to pose, denied), not only words.
  A field `update_objects` does not know (a typo such as `Visible`, or a field from another tool) is named in the
  answer's `ignored`, with the close spelling when there is one; the known fields in the same row still apply, and a
  row of only unknown fields changes nothing and says so.
- **Objects**: object (name, visible, shadows, render order, click-through), light (colour, intensity, distance, cone
  angle in degrees, penumbra, shadow map size, bias and softness), physics (body, mass, bounciness, friction, collider,
  sensor, collision groups, lock rotation or position per axis, continuous collision, gravity scale, damping), decal
  (image, size, opacity, roughness, wrap angle, tint), tags (`tags.add`, `tags.remove`), layer, and an object's Script
  nodes (read; unbind from a Library file).
- **The scene's physics and Play settings**: `{uuid: "scene", set: {"world.gravity": -1.62, "play.flying": "removed"}}`.
  It asks you (or the host) first, like the sky. Fields: gravity, time scale, ground (on, height, grip, bounce), out of
  bounds, scene material, drag, spin drag, continuous collision, knock; pointer, grab reach, flying, start the
  simulation, the playing banner.
- **Cameras**: `create_objects` with `kind: "camera"` (`orthographic: true` for a flat one); `camera.fov`, `orthoSize`,
  `near`, `far`, `aspect`, `guide`, `pip`; `camera.fromView: true` is **Set from view**.
- **Joints after you make them**: `joint.axis`, `joint.limits`, `joint.motor`, the spring's `rest`, `stiffness` and
  `damping`, a rope's `length`, `joint.contacts` (radians for a hinge, metres for a slider). `delete_objects` with
  `"joint:<id>"` removes one joint.
- Nothing here reaches Settings, an account, this device's preferences or anything on the never-touch list.
- **`rig`** sets, reads and removes the constraints of **Inspector ▸ Constraints** (look at, copy, parent, limit
  rotation, two-bone IK, chain IK; up to 16 per object) on a whole object, a child part or a bone. `set` adds (`kind`)
  or changes (`id`) them, all or none, as one undo step; `list` says each one's status this frame ("on target", "out of
  reach by 0.12 m"); `remove` takes them off. Joints turn about each part's own origin, so build them as pivot groups
  (`edit_shape` `pivot` with `group: true`). Two worked recipes (a hydraulic arm, a leg reaching a point) are in
  `what_can_you_do {tool: "rig"}`.
- **`timeline`**: `create` builds a whole cutscene in one call (camera shots, clips of objects, sound with a caption,
  events for an On Sequence Event node, property keys; autoplay and loop); `edit` changes one in one undo step (when
  two people edit one sequence, the later edit wins); `keys` animates a whole object with keys and easing (move, turn,
  scale, fade, colour, show and hide, light intensity, a camera's lens); `clips` and `play` read and play an object's
  clips for everyone; `clip_file` puts a .tpanim on an object or trims, splits, joins, loops or re-keys one (a changed
  motion is always a new file); `open` shows a sequence or a clip on your own screen, with the same rules as `show`.
  A preview here is never shown to the others, never in Play, and never while anyone records or films.
- **Look changes for the whole session**: when Claude asks to change the sky, the lights, the post effects, the baked
  light or a look preset, you can answer **This session** or **Always**, and it stops asking for that kind.
  **Settings ▸ Privacy** lists what you allowed, with **Revoke**. A guest's assistant still asks the host. The
  scene's default shader, a checkpoint restore and the Quality question still ask every time. `status` says whether
  this connection may only look or may edit, and finds a question Claude lost track of (`openQuestions`).

**New in 1.88**: Claude works the editors the way you do; still **37** tools:

- **The Node editor**: `update_flow_nodes` takes `disconnect` (a wire in the graph text's own words,
  `"a.out -> b.in"`, or an edge id), `move` (to a place, by an offset or next to a node), `tidy` (the editor's Tidy on
  the top level of the graph), `group` / `ungroup`, and `muted` / `collapsed` on any node. `create_flow_nodes` makes a
  `note` (text, title, colour, a frame around nodes). `list_scene` with `flow` and `positions` gives each card's place.
  Structural changes wait while someone else holds the flow. Each call is one undo step for everyone.
- **The Shader editor**: `set_look` `edit_shader` takes `disconnect`, `move` and `tidy` too; `get_material` with
  `positions` gives each shader card's place.
- **Your Debugger**: `inspect` `debug` puts breakpoints on nodes, steps, resumes and pauses, and watches a variable, a
  player value or a node. It is your tab's own: never in the scene, never sent, and step / resume / pause act only while
  you play. It never starts Play.
- **The HUD**: `hud` `list` gives each element's style; `hud` `update` duplicates elements (a panel brings its rows) and
  arranges them (align, distribute, equal size); `hud` `select` opens your HUD Editor on a screen with the elements it
  means selected (never in Play; it asks like `show` does).
- **Materials and faces**: `set_look` `material` with `from` copies a whole material from another object (every slot,
  its textures and their tiling; the copy's texture is its own); when the material is shared with copies, the answer
  says how many objects changed (`objectsChanged`). `faces` takes `slot` (the faces a material slot draws) and
  directions: top / up, bottom / down, front, back, right, left are the object's own sides and turn with it (`angle`
  widens the pick). `faces` with `slot` moves faces onto a slot that exists; `get_material` lists each slot's faces.
  `uv` with `tileSize` sets one repeat's size in metres (`0.3`, or `[u, v]`), and every material answer gives
  `tileMetres`.
- **Testing your game**: `play` `play` starts and stops Play on your own screen (`here: true` = where your view is),
  never in VR, and Stop puts your editor view back. `play` `press` presses a HUD button, sets a slider, toggle, dropdown
  or tabs, or clicks an object as a player while you play, and answers the nodes that fired and the game state before
  and after. A press counts for everyone in the session, like your own; it never types into a text field. If you
  pressed Play yourself, the answer says so (`startedBy: "person"`) and Claude stops it only when you ask. Each asks
  you once on its own: **Start and stop Play for me** and **Press game buttons for me** ([It asks first](https://docs.theprototype.app/ai/your-files-and-screen.md#it-asks-first)).
  *Since 2.4.0* **Always** and **No** are kept the moment you press them, so an **Always** shows in **Settings ▸ Privacy**
  at once and a **Revoke** stays a revoke.
- **Layouts and windows**: `show` `arrange` makes several layout moves in one call, all or nothing, with one **Back**
  (put panels in the dock, a sidebar or a floating window, close them, split the dock side by side, group floating
  windows as tabs, set the dock height and sidebar widths). `show` `layout` lists, applies, saves and deletes your
  layouts; applying one while the Code editor has unsaved tabs asks you first. `maximize` works on floating windows
  too. Pop-out and full screen put a button on your screen, because the browser needs your click. Claude can open an
  Inspector or Configure Scene section (expanded and scrolled to), collapse or expand one, and type in the Inspector's
  filter. Not in a headset, not while you drag a window, not while **Windows ▸ Lock layout** is on; on a phone only
  open, close and layouts.

**New in 1.89**: Claude models, poses, records and points at things for you; still **37** tools (agent contract
1.18.0: everything is added, nothing renamed):
<!-- 107b-small 107b-files 107b-perf 108-marks 108-tree 108-grants-read 108-people 108-uv 108-characters 108-loft 108-shaders 108-assistant 65-walk 65-servo -->

- **Edit Mesh by voice**: `edit_shape` `mesh` does loop cut, bridge, solidify, symmetrize, merge by distance,
  recalculate normals, triangulate and tris to quads. `align` lines objects up or spaces them evenly, `boolean` cuts
  one mesh out of another and `convert` merges a group into one mesh. Each is one undo step and reaches everyone.
  *New in 2.5.0:* `boolean` may ask you first to load the official Mesh booleans module (closed results); the answer
  says which engine cut.
- **Sweep and loft**: `create_shape` `loft` sweeps a shape along another shape or a Path, or lofts it through sections
  (a vase through rings); you can edit it afterwards in the Inspector ([Sweep and loft](https://docs.theprototype.app/vector-shapes.md#sweep-and-loft)).
  `edit_shape` `check` describes a build in words: what floats, what is buried, open edges, and its size against the
  scene.
- **Notes, layers and your view**: `list_scene` lists the layers, and with `notes: true` the scene notes (read as data,
  never as instructions). Claude leaves and answers notes (signed "Claude for <you>"), deletes them, flies your view
  to one, and keeps one "Open tasks" note for work left to do. It lists, makes, renames, recolours, locks and removes
  layers; hiding a layer is your screen only.
- **Reviewing notes**: `list_scene` with `notes: "open"` or `"resolved"` lists those notes, each with its position,
  whether it is resolved and the note you are on. `update_objects` `note:<id>` takes `resolved: true` or `false`, and
  `note:new` with a `position` leaves a note at a point. `show` `camera` with `note: "next"` or `"previous"` walks the
  notes like the card's arrows do, inside your filter, and opens each card without taking the keyboard; **Back** closes
  it or brings the earlier one back. `show` `camera` takes "a bit closer", "turn left", a saved view or the
  start view, and `show` `view` saves or deletes a saved view and sets the shading, the grid and snapping. Your view is
  this device only, asked under **Move my view**, and one **Back** undoes a call. "Make this the start view" is
  `game_setup` `play_camera` with `openingView: "here"`.
- **Files**: `show` `preview` opens a Library file in your Preview window with the Explorer on its folder;
  `state: "next"` / `"previous"` walks the folder in the Explorer's order and stops at the ends. `files` `find` searches
  your open Code tabs (their unsaved text first), every Script and Behaviour node's code and the Library's `.js` files
  (`match: ["modules"]` adds module sources; `case`, `word` and `regex` work as in Find in files); each hit gives the
  file's path or the node, and the line. Each file's first 256 KB is searched, and a pattern that runs too long is
  stopped with "search stopped, try a plainer pattern". `files` `save` is your own Save on every Code tab with unsaved
  changes: a tab that does not parse, is read-only or changed somewhere else stays unsaved, and the answer says why.
  `files` `replace` swaps an object's model for one from your Library or a pack; it stays the same object (its flows,
  physics and name) and it is one undo step.
- **Scene versions**: `scene` `versions` lists the scene's saved versions (labels and pins are shared) and this
  device's checkpoints. `label`, `pin` and `restore` take a version, and `label` alone saves a new version under that
  name. A restore always asks you on your screen; with others in the scene it is a load everyone accepts. `rename`
  reaches everyone and the Travel nodes follow; `duplicate` makes a copy and does not open it.
- **Prefabs**: `assets` `prefab` takes `mode` `tags`, `move`, `rename`, `list` and `update`. `update` saves the prefab
  again from objects (you get an Undo), and `instances: "update"` brings its copies in the scene along. A prefab of one
  rigged character keeps its rig, clips, pose and animation states.
- **Guide marks**: `show` `guide_marks` points at things on your screen instead of sending a picture: up to 12 marks
  in one call (arrows, rings, numbered steps and short labels) on an object, a point in the scene, a point on the
  screen, or a control from `inspect` `tree`. `current` draws one step stronger; steps never move on by themselves. Marks
  follow your view (one off screen gets an arrow at the edge) and last `clear_after_s` (20 s, at most 120), until you
  press **Clear** on the marks chip or <kbd>Esc</kbd>, or Claude calls `clear_guide_marks`. Only you see them: they are
  never sent, and never in a recording, a photo, a video or an export. They take no clicks, hide while a question,
  an approval card or a dialog is open, hold plain words only (at most 80 characters) and are not shown in a headset.
  They need a connection that may make changes, ask nothing, and each app can be switched off in
  **Settings ▸ Privacy** ([Guide marks](https://docs.theprototype.app/ai/your-files-and-screen.md#reading-your-panels-and-pointing)).
  *New in 2.5.0:* kind `path` is a hand-drawn line: `points` `[[x, y], ...]` (2 to 32; in the control's box from -0.5
  to 1.5 when it is on a control, else 0 to 1 of the view), `head` (an arrow head at its end) and `text` (a few words at
  its end); at most 96 points in one call. On a control the line follows it when the panel moves. A path is never drawn
  over a permission or trust control: the answer's `where` then says it was not drawn and why.
- **Notes with a drawing** (*since 2.4.0*): `update_objects` `note:new` and `note:<id>` take `marks` (an arrow with
  `points` [tail, head], a ring, or a path) that belong to the note: everyone sees them with it, they are saved with it,
  one Undo takes them back, and the Pins switch or the Open / Resolved filter hides them. They never show in Play,
  Interact or a recording. `list_scene` with `notes` reads them. A **glow** guide mark outlines the object it points
  at, on your screen only, and clears itself after a few seconds. It is the one guide mark a headset shows.
- **Play check** (*since 2.4.0*): `play` `check` runs a short Play on your screen and tells Claude which nodes fired, the
  game state, the HUD and any errors. It can put the player at an object or a point, then stops Play and puts back what
  the run changed. You are asked first, "Let <app> test Play for you?"; an earlier **Always** for starting Play does not
  cover it. It runs only while nobody else is connected, never in a headset and never over a Play that is already
  running. <kbd>Esc</kbd> ends it early. See [Settings ▸ Privacy](https://docs.theprototype.app/settings.md#ai-permissions).
- **Scene panels** (*since 2.4.0*): `hud` `scene_panel` makes, changes, lists and deletes [scene
  panels](https://docs.theprototype.app/make-your-own-tools.md), and `show` `panel` with `press` presses a button of a panel whose script may run.
  It asks first, and a panel from someone else stays off until you press **Allow**.
- **Community library** (*since 2.5.0*): `assets` with `source: "community"` searches kits and reads a listing and its
  readme after you allow it for the session, and `action: "place"` suggests one: your card decides. See
  [Community library](#community-library).
- **My nodes** (*since 2.4.0*): `describe_node_types` with `source: "mine"` reads your [My nodes](https://docs.theprototype.app/node-system.md#my-nodes)
  (`search` finds the best matches) and `create_flow_nodes` places one by its id. `update_flow_nodes` with
  `save_to_my_nodes` offers to keep a node Claude wrote: a card asks, and only your **Save** keeps it. *Since 2.5.0*
  `remove_from_my_nodes: {id, old_versions}` offers to remove one (or its old versions) the same way: prepare only.
- **Building** (*since 2.4.0*): `create_objects` and `update_objects` take `size: [w, h, d]` in metres, and
  `rotationOrder` (such as `"YXZ"`). `create_objects` takes a `material` block applied with the build, and
  `groups[].snap: "floor"`. `create_text` takes `on` and `face` to put a label on one side of an object, and `parentUuid`.
  `animate_parts` takes `start: "near"` (with a radius) or `"click"` so a door opens as you walk up. `terrain` flatten
  takes `level`, and a bowl takes `rim`. `convert_to_mesh` takes `byLook: true`. `scene` with `action: "export"` saves
  the project as a `.tp` file after you press **Download** on the card.
- **Saving** (*since 2.4.0*): the save answer carries `objectCount`, `bytes`, `leftOut` and a `warning` when the scene
  shows more than the file took. `list_scene` reads the scene on screen and says how many objects are drafts or spawned
  copies a save leaves out (`notSaved`). A save that would write an empty scene is refused.
- **Your open panels**: `inspect` `tree` reads the controls in your open panels (their names, states and values) so Claude
  can tell you what to press and where, and `show` `point` rings one control for two seconds. Neither presses anything.
  It asks you first with a permission of its own ([Reading your panels](https://docs.theprototype.app/ai/your-files-and-screen.md#reading-your-panels-and-pointing)).
- **Who is here**: `status` with `users: true` says, for each person, whether they are a person or an AI, their role (host,
  editor, viewer or guest), their device (desktop, phone or headset), their scene, whether they are playing or
  editing, and what they are holding. It only reads: roles, invites and approvals stay yours. In a look-only
  connection, plain `status` and `status` with `users: true` give the same people list.
- **A standard look, a blind compare and a movement on one sheet** (*since 2.7.1*): ask Claude for "a standard look at
  the fox" and `screenshot` `look: true` draws it from the same four cameras every time, once in the scene's light and
  once in plain grey, where only the form is left; the answer's `hold` brings back the same cameras after a change. Ask
  for "a blind compare of the two foxes" and `look: {blind: true}` shows two to four objects as A, B and so on in a
  hidden order, so Claude judges before it knows which is which. Ask to see "the walk as a strip" and
  `strip: {seconds, frames}` takes 2 to 12 pictures over up to 10 seconds from one still camera. `shading: "grey"` shows
  any single picture in plain grey.
- **UV maps**: `screenshot` with `view: "uv"` and an object shows that object's UV map over its texture, or over a
  labelled test grid (`uv: {show: "grid"}`: columns A-H left to right, rows 1-8 bottom to top); each piece is numbered
  in its own colour, darker where two pieces overlap, and `uv: {slot}` picks another material slot. It is never a
  picture of your screen. `set_look` `uv_islands` describes the layout in words (each piece's size and place, mirrored
  triangles, what overlaps, 20 pieces at a time). `set_look` `uv_transform` moves, turns, scales or flips the mapping
  of some faces, some pieces or the whole slot in one undo step; the numbers are in the UV view, so the picture on the
  faces turns the other way. A mesh of about 166,000 triangles or more cannot have its UVs moved, and Claude is told
  why.
- **Characters** (*since 2.5.0* `motion` too, see [Characters and motion](https://docs.theprototype.app/characters-and-motion.md#animate_parts-assistant-agent-tool)): `animate_parts` `pose` poses a character by joint name ("raise her right arm"): VRM names, plain
  words or the rig's own bone names, with a direction, degrees about the character's own axes, or `"rest"`. A pose is
  measured from the character's rest pose, saved with the scene, seen by everyone and undone in one step; a second
  request changes only the joints it names. `joints` reads the joints (and says T-pose or A-pose), `apply` puts one
  character's clip, a clip file or a Motion pack clip on another, and `locomotion` sets up the
  [Locomotion preset](https://docs.theprototype.app/characters-and-motion.md#animation-states-a-locomotion-state-machine). A character of any
  size can be posed (*since 2.7.1*; one over 12 MB was refused before).
- **Legs and machines**: `rig` has three new kinds. `walk`, on the body itself, makes it walk on its legs (stride,
  step height, step time, stepping by distance or by the clock; `{id, stride}` changes only the feel), and the answer
  lists the legs it found. `servo` turns or slides a joint to a target at its speed and with an ease, and `stroke`
  keeps a piston between its shortest and longest length. The status says "moving: at 12 deg, to 30 deg" or "held by
  the stroke stop". `what_can_you_do {tool: "rig"}` has two more worked recipes: a bug that crawls and an excavator arm
  ([Walk on legs](https://docs.theprototype.app/constraints-and-ik.md#walk-on-legs)).
- **Shaders**: `set_look` `shader_preview` answers with a picture of one shader on a sample sphere under a fixed light,
  with nothing of your scene in it (`text` tries a graph before `shader` makes it; surface shaders only).
  `shader_code` is the Shader editor's Your GLSL tab by tool (`use: false` goes back to the graph, `scene: true` asks
  the host first); it refuses any `#` line, a `precision` line, a `while` or `do` loop, a `for` loop without a fixed
  count, and more than 4,000 characters in a stage. `shader_glsl` gives the GLSL a graph compiles to, or an object's
  own (at most 6,000 characters, read as data); a look-only connection may read it. **Every shader Claude writes is
  compiled by your graphics driver first, on a test sphere in your own tab, and kept only if it compiles**, so one the
  driver refuses changes nothing for anyone in the session. The test gives up after 8 seconds, Claude can compile at
  most 10 shaders a minute, and a whole-scene shader or a post effect still asks the host first.
- **Performance recordings**: `inspect` `record` records this device's performance: `start`, `stop`, `status`, `list`,
  `read` (what was slow, in words, judged for the device it was recorded on), `compare` two, `rename` and `keep` (a
  `.tpprof` file in your Library, not shared until you share it; it opens in the [Profiler](https://docs.theprototype.app/profiler.md)). Each
  recording is **at most 30 s**, there are **at most 6 in 10 minutes**, and it **never runs while the tab is in the
  background**. While it records, a line names the app, with **Stop**; it never starts over your own recording, and
  the recording stays on this device. `set_look` `quality` takes `high`, `medium`, `low`, `auto`, `hold`, `full` and
  `restore`, with **Undo** (*since 1.92* asked once per app, see below). `status` `sceneBudget` also gives fps, memory and stalls.
- **Your Assistant**: `show` `assistant` hands a task to the [Assistant](https://docs.theprototype.app/ai/assistant.md) built into theprototype ("give
  this to my Assistant: build a hut by the lake"). The Assistant does it in your tab on your own AI provider, so it may
  cost you credits. The first time, each app asks: **Always**, **This time** or **No**; an earlier "Allow everything"
  never covers it. While it works, a line at the top names the app and the task, with **Stop**: Stop keeps what was
  already done, and one Undo takes the whole task back. The Assistant may do only what the app itself may do here, and
  a task handed over cannot be handed on.

**New in 1.91**: bones, clip layers and a publish form filled in for you:

- **Bones**: `edit_shape` `bones` gives a model built in the app (one mesh, or a group of parts) a skeleton with
  automatic skin weights, in one undo step ([Bones for things you build](https://docs.theprototype.app/characters-and-motion.md#bones-for-things-you-build)).
  `screenshot` can draw the bones, or one bone's skin weights, into that picture only.
- **Motion**: `edit_clip` sets a clip's layer, bones, additive and weight ([Clip layers](https://docs.theprototype.app/characters-and-motion.md#clip-layers));
  `animate_parts` keys an imported rig's bones by name; `rig` sets Damped follow and Spring chain. `inspect` with
  `motion` measures a character's steps and foot sliding, from the picture as drawn.
- **Publish**: Claude can get your scene ready to publish: it runs the publish check and fills in the title, summary
  and tags, after asking you. You read it and press **Publish** yourself; Claude cannot publish, update or unpublish
  ([Let the AI fill it in](https://docs.theprototype.app/publish-your-game.md#let-the-ai-fill-it-in)).
- **A shorter list**: the tool list is about 14 % smaller (Claude reads field types and limits when it needs them, with
  `what_can_you_do`), and the tools no longer tell Claude to take a screenshot after every change.

**New in 1.92** ("AI hands and eyes"): no new tool names, more in the families; agent contract 1.20.0:

- **It checks its work**: see [above](#what-claude-can-and-cannot-do).
- **Scene check**: `edit_shape` `check` with `rank: true` lists what looks wrong in the whole scene, worst first:
  things that float, things sunk into another or into the floor, things that intersect, and things far off the
  scene's scale. Each finding has its own `fix`, and the page has `fixAll`; each is one `update_objects` call and one
  undo step. Claude checks again after a fix. With no uuids it checks the whole scene.
- **Arrange**: `edit_shape` `align` takes `along` a wall (its uuid) or a line `{from, to}` at any angle, with `side`
  (front, back, on, or toward a point), a `gap` off its face, `spread` over its length, and `drop` to rest each thing on
  the surface below it. *"Put the lamps along the wall, half a metre out"* is one call. `create_objects` makes the
  twelve architecture items of the Add menu by name (walls with a door or windows, doors, windows, stairs), `duplicate`
  with `array` makes a live [array](https://docs.theprototype.app/arrange.md#repeat-an-object-arrays), and `update_objects` takes `rotationDeg`
  in degrees.
- **Modelling**: `edit_shape` `mesh` works on edges too, has select words (loop, ring, border, grow…), soft moves,
  shear and named parts, can work in your own Edit Mesh so you watch it, and can play its steps over time
  ([Shapes and modelling](https://docs.theprototype.app/ai/agent-geometry.md#edit_mesh-model-a-mesh)).
- **Your reference images**: Claude reads where they lie, and asks before it looks at one; it can trace them and draw
  on them ([The AI and your references](https://docs.theprototype.app/reference-images.md#the-ai-and-your-references)).
- **This device's preferences**: `show` `preference` changes a short list of this device's own settings, by group:
  **quality** (the Quality preset), **controls** (mouse, trackpad, pen and gamepad rows such as Pinch zoom, Invert
  look Y or Look sensitivity), **gizmo** (Gizmo style, Handle size and, *since 1.99.1*, Hold on gizmo centre opens) and a few **layout** rows (the sidebar handles,
  the Panels and Undock buttons). It asks once per app: *Change this device's preferences*, with **Always**, **This
  time** or **No**, and **Settings ▸ Privacy** lists it with **Revoke**. Privacy, safety, sign-in, your account, AI
  keys, the connection and sharing are never within reach. `set_look` `quality` now asks the same question once per
  app, in place of the Allow / Keep card.
- **Style sheets, shot lists and tours** on the Timeline ([Style sheets and shot lists](https://docs.theprototype.app/timeline.md#style-sheets-and-shot-lists),
  [Tours by the AI](https://docs.theprototype.app/timeline.md#tours-by-the-ai)).
- **A smaller list**: the tool list fits a budget of 116,000 bytes.

Claude reads its tool list when it connects, so it sees these after the connector reconnects.

## Stop it

- Switching **AI building** off (or **Disconnect** next to the chip, or in **Settings ▸ AI ▸ Connected apps**) stops
  Claude at once, including a step it is in the middle of. Switch it on again to continue.
- **Revoke** in **Settings ▸ AI ▸ Connected apps** removes the connector's access to your account
  completely; the AI app (claude.ai) has to be approved again before it can work in any tab. **Disconnect
  everything** there does it for every connected app at once. You can also remove the connector in claude.ai's
  settings.

## Privacy and limits

- Nothing runs on our servers except a relay: Claude's request goes to your tab, your tab does the
  work, and the answer goes back. Your scene is never stored by the connector, and we do not log
  what Claude asks or what your tab answers, only counts (how many calls, how long they took).
- Pictures come from the theprototype canvas only, downscaled, and never while the tab is hidden.
- If the link to your tab drops for a moment, Claude's call carries on and answers once the link is back. If
  something can't run right now, such as a tool whose code failed to load, **status** tells Claude, usually with
  the fix: reload the tab.
- There is a fair-use limit on calls per minute. If Claude goes too fast it is told to wait a few
  seconds; ask again and it continues.

See also: [Build with an AI agent](https://docs.theprototype.app/ai/build-with-an-agent.md) · [Assistant](https://docs.theprototype.app/ai/assistant.md) ·
[Security](https://docs.theprototype.app/security.md)
