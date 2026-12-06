# Welcome

ThePrototype is a collaborative 3D prototyping app that runs in your browser — sessions are peer-to-peer, and you need no account.

You build scenes from primitives, imported models and packs, wire behavior with a visual node graph, and everything you do is instantly visible to everyone connected to you.

## How it works

**Sessions are peer-to-peer.** Your edits, objects, node graphs, voice and chat go straight from your browser to the
people you are connected to (WebRTC). Servers do the jobs a browser cannot do alone; on theprototype.app they are ours:

- **Signaling** introduces you to each other, and a **TURN relay** carries a session's encrypted traffic when two
  networks cannot reach each other directly ([Connection](https://docs.theprototype.app/connection.md)).
- **Accounts and cloud saves** — optional. Without signing in your scenes stay in your browser; signed in, you can
  keep [cloud saves](https://docs.theprototype.app/community.md#cloud-saves-and-kept-rooms).
- **Assets** — packs, skies and models download from our storage and the jsDelivr CDN (and are
  [kept on your device](https://docs.theprototype.app/settings.md#downloads-kept-on-this-device) afterwards).
- **Community pages** — published scenes, play links, embeds and the gallery.
- **Anonymous error reports** (on by default, one switch turns them off — [Privacy](https://docs.theprototype.app/privacy.md)) and **anonymous
  aggregate counters**, such as page views, with no cookies and nothing that identifies you.

The app is open source: a build pointed at your own signaling server, or fully [self-hosted](https://docs.theprototype.app/security.md#self-hosting),
involves none of our servers.

## Quick start

1. **Open the app** in a desktop browser (VR headset browsers work too).
2. **Create something** — right-click the empty viewport and pick **Add ▸ Mesh ▸ Cube**. (If you prefer <kbd>Shift</kbd>+<kbd>A</kbd> for the Add menu, switch on **Shift+A quick add** in **Settings ▸ Controls ▸ Keyboard & mouse**.)
3. **Move it** — click the cube to select it, then use the gizmo (<kbd>1</kbd> move, <kbd>2</kbd> rotate, <kbd>3</kbd> scale).
4. **Invite a friend** — open the Connect panel, copy your peer ID and send it to them. They press **Join…**, paste it and press **Connect**; you approve the request, and from then on you are editing the same scene together. (**Invite** makes a link that skips the approval: see [Invite people and agents](https://docs.theprototype.app/invites.md).)

![The menu a right-click on the empty 3D view opens, with Add ▸ Mesh unfolded and Cube in its list. 1: Add. 2: Cube, the first thing to make.](https://docs.theprototype.app/img/index/quick-start-add.webp)
*Figure: Quick start, step 2 — right-click the empty view, then Add ▸ Mesh ▸ Cube.*

1. **Add** — the first item of the menu.
2. Mesh ▸ **Cube**: make **a cube** to start with.

!!! tip
    Everything replicates automatically: objects, transforms, materials, the node graph, chat, pings and voice. There is no "sync" button — if you can see it, your peers can too.

**Install it as an app.** theprototype.app is a web app you can install: your browser's *Install app* (or *Add to Home
screen* on a phone) puts it on your desktop or home screen, and it opens in its own window without the browser's bars —
on a phone that gives the scene the whole height of the screen.

**Open source.** The app itself is open source under the MIT licence:
[github.com/theprototype-app/core](https://github.com/theprototype-app/core) (also **Settings ▸ About ▸ Source Code**),
with a contributing guide and an `llms.txt` for coding agents.

## What's new

**1.92.2 — Security update.** The agent package `@theprototype/agent` is stricter about the files, sites and
links it uses: update it to 1.92.2 ([setup](https://docs.theprototype.app/ai/build-with-an-agent.md#for-the-agent-setup)). Files an agent imports
stay on its own device unless it is started with `--share-imports`. Invite links are checked more strictly, a guest's
first mesh generation with the host's provider asks the host first (**Settings ▸ AI ▸ Meshes guests may generate,
per session**, default 5), and mesh edits from peers are checked before they apply.

**1.92.1 — Agent fixes and the Connect row.** The refresh rate reads the same everywhere, auto quality comes back on
an emptied scene, a blocked close names the unsaved files, an AI's questions stay listed until they are answered, Join
on the Connect row is always reachable on phones, the agent pills are compact, and letting someone in from a failed
invite's Review gives them the invite's role.

**1.92 — AI hands and eyes.** The connected AI can [model a mesh in words](https://docs.theprototype.app/ai/agent-geometry.md#edit_mesh-model-a-mesh)
(edges, select words, soft moves, shear), work in [your own Edit Mesh](https://docs.theprototype.app/ai/agent-geometry.md#working-in-your-edit-mesh)
while you watch, and play an edit slowly with Pause, Slower, Faster, Step and Skip. Edit Mesh has
[Parts](https://docs.theprototype.app/mesh-editing.md#parts), named picks saved on the mesh, and [Shear](https://docs.theprototype.app/mesh-editing.md#shear). The puck gizmo shows
one compact pill, an axis lock rules its handles, and holding the gizmo's centre opens the
[gizmo menu](https://docs.theprototype.app/controls.md#the-gizmo-menu). [Trace](https://docs.theprototype.app/reference-images.md#trace) turns a shape on a reference image into
a flat shape, and the AI can [see and draw on your references](https://docs.theprototype.app/reference-images.md#the-ai-and-your-references) after
asking. The AI checks its work in numbers, [checks a whole scene](https://docs.theprototype.app/ai/claude-connector.md#tool-families)
for things that float, sink or intersect, lines things up along a wall, writes
[style sheets and shot lists](https://docs.theprototype.app/timeline.md#style-sheets-and-shot-lists), builds [tours](https://docs.theprototype.app/timeline.md#tours-by-the-ai),
and can change this device's preferences after asking once. Fixes: an edge bevel bevels a whole run of edges, Loop cut
closes around the ring, Delete and Dissolve on edges work on whole faces, and **A new version is ready – Reload** now
stays until you press Reload or close it.

**1.91 — Bones and fixes.** A model you built in the app can
[get bones](https://docs.theprototype.app/characters-and-motion.md#bones-for-things-you-build) from the connected AI, then bend with clips,
constraints and [Script nodes that move bones](https://docs.theprototype.app/nodes/script.md#bones). Clips play in
[layers](https://docs.theprototype.app/characters-and-motion.md#clip-layers): over the current clip, on chosen bones, additive, at a weight. Two new
constraints, [Damped follow and Spring chain](https://docs.theprototype.app/constraints-and-ik.md#add-a-constraint), make ears trail and tails swing.
The Explorer takes [SVG drawings](https://docs.theprototype.app/explorer.md#svg-drawings), and [reference images](https://docs.theprototype.app/reference-images.md#change-it) get
a gizmo, Lay flat, Calibrate scale, flip, crop and grayscale. In a shared game
[another player takes over](https://docs.theprototype.app/physics.md#how-it-stays-in-sync) when the player running the physics leaves. Accepting a
session load [keeps a backup](https://docs.theprototype.app/saving.md#accepting-a-load-keeps-a-backup) first, questions someone is waiting on
[stay on screen](https://docs.theprototype.app/interface.md#dialogs), and the connected AI can
[fill in the publish form](https://docs.theprototype.app/publish-your-game.md#let-the-ai-fill-it-in) for you to check and publish. Fixes: undo
brings back every value of a material you switched and the selection of a deleted object, Mac shortcut labels read as
macOS writes them, and a browser that is too old gets one plain sentence.

**1.90 — Play your way.** Play can start where you are, where you look, or at the scene's start point:
[Play starts from](https://docs.theprototype.app/play-here.md#play-starts-from) is a choice kept on this device. Published games, play links, guests
and VR always start at the scene's start point. People you let in as viewers can now
[play your game with you](https://docs.theprototype.app/connection.md#the-request-and-how-it-ends), and in a scene that is not a game the host can
answer a join request without leaving Play. The gizmo is [All in one](https://docs.theprototype.app/controls.md#gizmo-styles) on every device, with
the puck in Settings ▸ Controls ▸ Gizmo style; on phones and tablets it starts with the current tool's handles, each
one big enough for a finger. New: a [gizmo orientation](https://docs.theprototype.app/controls.md#gizmo-orientation) (World, Local, Face, Custom)
and axis chips on the puck.

**1.89 — Walls for every player.** In a shared game, every player now collides with the level's walls, gates and
steps on their own device, not only the player whose device runs the physics, and a player who started inside a floor
stands on it at once ([how it stays in sync](https://docs.theprototype.app/physics.md#how-it-stays-in-sync)). Notices a player must read (a guest
leaving, a failed save, a paused game) now show in Play too. Bodies with legs [walk on them](https://docs.theprototype.app/constraints-and-ik.md#walk-on-legs),
joints get servos and stroke stops, and a clip file opens as keys you can edit
([Edit as keys](https://docs.theprototype.app/characters-and-motion.md#edit-as-keys)). New [Sweep and loft](https://docs.theprototype.app/vector-shapes.md#sweep-and-loft) shapes, number
fields that [do maths](https://docs.theprototype.app/controls.md#maths-in-number-fields), Configure Scene and the Inspector by
[keyboard alone](https://docs.theprototype.app/accessibility.md#keyboard-navigation), and shadows that cost nothing while nothing moves. An AI app
([the connector](https://docs.theprototype.app/ai/claude-connector.md)) can point at things on your screen, read your open panels (it asks first),
pose characters by joint name, fix how a texture sits, preview shaders before using them (each one is test-compiled
first), find in your files, go back to a scene version, record this device's performance and hand a task to your own
Assistant ([what is new](https://docs.theprototype.app/ai/claude-connector.md#tool-families)).

**1.88 — Claude works the editors like you do.** An AI app ([the connector](https://docs.theprototype.app/ai/claude-connector.md)) can unplug,
move, tidy and group nodes in the Node and Shader editors, use your own Debugger, line up and duplicate HUD elements,
copy a whole material and size textures in metres, start Play on your screen and press your game's buttons to test
it, and arrange your whole layout in one step. Every exported game now carries the engine's MIT licence
([what is new](https://docs.theprototype.app/ai/claude-connector.md#tool-families)).

**1.87 — Claude changes anything by name.** An AI app ([the connector](https://docs.theprototype.app/ai/claude-connector.md)) can read and change
every Inspector setting of an object, the scene's physics and Play settings, cameras and joints by name, rig motion
with constraints, make cutscenes and animate objects on the Timeline, and tell you what your undo steps were and press
your own Undo after asking ([what is new](https://docs.theprototype.app/ai/claude-connector.md#tool-families)).

**1.86 — A lighter start.** The editor appears sooner: the Animation, UV, Shader, HUD and Timeline editors load in the
background once it is up ([Faster start](https://docs.theprototype.app/performance.md#faster-start)), and the tool list an AI app reads at the start
of every chat is about 40 % smaller ([the connector](https://docs.theprototype.app/ai/claude-connector.md#tool-families)).

**1.85 — AI apps that know your screen.** An AI app working in your tab ([the connector](https://docs.theprototype.app/ai/claude-connector.md)) can now:

- **[Read your screen](https://docs.theprototype.app/ai/your-files-and-screen.md#what-claude-can-read-from-your-screen)**: your selection, the open
  panels, the Inspector, the Flow editor, the camera, and your Statistics and Profiler numbers, without changing anything.
- **[Arrange your panels](https://docs.theprototype.app/ai/your-files-and-screen.md#your-screen)**: open, move, maximize and collapse them, apply a
  named layout, show a file in the Explorer, select objects and open the Flow editor.
- **[Ask you once](https://docs.theprototype.app/ai/your-files-and-screen.md#it-asks-first)**: one question for everything it has not asked yet, kept
  per app, with **Revoke** in Settings ▸ Privacy.
- **[Rename and move any file](https://docs.theprototype.app/ai/your-files-and-screen.md#files-in-your-explorer)**, scenes included.
- Tiling per material slot, modelling steps that chain, and clearer answers from shaders and the simulation.

**1.84 — Vector shapes and 2D scenes.** A new page, [Vector shapes and SVG](https://docs.theprototype.app/vector-shapes.md), covers all of it.

- **[Draw vector shapes](https://docs.theprototype.app/vector-shapes.md#drawing-shapes)**: rectangles, ellipses, stars, polygons and pen paths with
  fills, gradients and strokes. [Combine](https://docs.theprototype.app/vector-shapes.md#combining-shapes) them, [edit their points](https://docs.theprototype.app/vector-shapes.md#editing-points)
  with snapping and smart guides, and set their [layer order](https://docs.theprototype.app/vector-shapes.md#layer-order).
- **[Extrude with one drag](https://docs.theprototype.app/vector-shapes.md#extrude)**: drag the arrow on a shape or a text to make it a 3D solid.
- **[SVG in and out](https://docs.theprototype.app/vector-shapes.md#svg-files)**: drop an .svg on the viewport, or export shapes as SVG.
- **[2D scenes](https://docs.theprototype.app/2d-scenes.md)**: a template with a flat 2D view and its own toolbar, sprites and flipbooks, 2D layers
  with parallax and a Camera Follow 2D node.
- **The pen by finger and in VR**: [on a phone](https://docs.theprototype.app/vector-shapes.md#on-a-phone-or-tablet) tap and drag;
  [in VR](https://docs.theprototype.app/vector-shapes.md#in-vr) draw on a sheet in front of you.

**1.83 — Publish your game.** A new page, [Publish your game](https://docs.theprototype.app/publish-your-game.md), walks through it step by step.

- **[Before you publish](https://docs.theprototype.app/publish-your-game.md#before-you-publish)**: the Publish tab lists what a visitor would trip
  over (too big, huge textures, no spawn point, keys phones cannot press, modules visitors cannot get), each with a fix.
  It never stops you.
- **[Exported games play offline](https://docs.theprototype.app/publish-your-game.md#the-offline-zip)**: the zip boots the slim player and carries
  every pack piece, module and sky it needs. Its checks run before the download, and the result lists what weighs what.
- **[CrazyGames](https://docs.theprototype.app/publish-your-game.md#crazygames-step-by-step)** joins itch.io as an export preset, with their size
  limits checked first. An exported game keeps its name and export id, so an upload replaces the old build.
- **[Unpublish](https://docs.theprototype.app/publish-your-game.md#take-a-game-down)**: take a published game down and put it back on the same link.
  Remixes keep their credit.

**1.82 — curves, sound and many objects.**

- **Curves on the Timeline**: a property track opens as a [curve](https://docs.theprototype.app/timeline.md#curves) under the track. Drag keys and
  handles, type exact values, copy and paste keys, and pick a key mode or an ease (overshoot, anticipate, bounce and
  more). **+ Track ▸ Animate a property** keys any property of the selected object.
- **Sound in videos and moments**: [video exports](https://docs.theprototype.app/recording.md#sound) and [moments](https://docs.theprototype.app/share-a-moment.md) carry the
  scene's own sound (music, sound effects, instruments), never voices or a microphone. [Trim, fade and
  normalise a sound](https://docs.theprototype.app/audio.md#trim-fade-and-normalise) in its player window without changing the file.
- **One flow, many objects**: [tag objects](https://docs.theprototype.app/object-flows.md#one-flow-many-objects) and point one Object Selector at
  every object with a tag, in a group or matching a name. A new **Fired Object** node says which one was clicked, and
  **Give this flow to the selection** copies a flow onto other objects.
- **Look**: [water in the Cinematic view](https://docs.theprototype.app/cinematic-view.md#water), and a
  [Contact shadows](https://docs.theprototype.app/camera.md#contact-shadows-this-device) switch for this device in the Preview menu.
- **Faster start**: the editor loads about 265 KB less before it starts and the play page about 140 KB less: a few
  tools now load the first time you use them ([details](https://docs.theprototype.app/performance.md#faster-start)).

**1.81 — AI apps in your scene, and your room in VR.**

- **Use theprototype from ChatGPT and other AI apps**: the same connector works in Claude, ChatGPT, Gemini CLI, VS Code
  and Cursor. [Settings ▸ AI](https://docs.theprototype.app/tools-and-connections.md) now has two cards, one for AI apps that work in your scene and
  one for the app's own assistant with your key, and [Use any AI](https://docs.theprototype.app/ai/use-any-ai.md) says which one you need. The chip
  and every line name the app at work: *ChatGPT connected · this tab*.
- **Ground, water and cameras**: an AI app can [read what is under a point](https://docs.theprototype.app/ai/agent-world.md#read-what-is-under-a-point)
  (ground height, slope, water depth), [make things float or sink](https://docs.theprototype.app/ai/agent-world.md#make-things-float-or-sink)
  and say where the waterline will sit, and it knows [the camera you look through](https://docs.theprototype.app/ai/agent-spatial.md#the-camera-you-look-through).
  **Inspector ▸ Physics ▸ [Floats](https://docs.theprototype.app/physics.md#things-float)** reads in metres and has a new **Water drag** slider.
- **Your files, your screen, your scenes**: in your own tab, an AI app or the in-app assistant can work with the text
  files in your Explorer, open a panel, move your view or open code at a line (it asks first, and **Back** undoes it),
  and open your other scenes, asking what to do with unsaved changes ([details](https://docs.theprototype.app/ai/your-files-and-screen.md)).
- **[Scan my room](https://docs.theprototype.app/scan-my-room.md)** on Quest: your headset's room setup becomes named, see-through boxes at real size
  under **My room**. Scan again and each wall keeps its name and your edits. No camera image is used or stored.

**1.80 — bisect, smooth subdivide and path select.** [Edit Mesh](https://docs.theprototype.app/mesh-editing.md) gains three tools:
[Bisect](https://docs.theprototype.app/mesh-editing.md#bisect) cuts a mesh with a flat plane you draw with two clicks and can clear one side and fill
the opening; [Smooth subdivide](https://docs.theprototype.app/mesh-editing.md#smooth-subdivide) (tick **smooth**, or Shift+S) rounds a shape off as
it splits; and [Path select](https://docs.theprototype.app/mesh-editing.md#path-select) (Ctrl+click) picks the shortest path from your last pick.
Dragging the loop cut's Position or Cuts now previews the cut and cuts when you let go, and moving faces on a big
mesh finishes about three times faster. AI agents can bisect and smooth-subdivide through `edit_mesh`.

**1.79 — hands-on editing: keymaps, new gizmos, touch feedback, material slots and scene shadows.**

- **Keyboard and gizmo**: [keymap presets](https://docs.theprototype.app/controls.md#keymap-presets) (ThePrototype, Blender style, Unity / Maya
  style); [Move now, Rotate now, Resize now](https://docs.theprototype.app/controls.md#move-now-rotate-now-resize-now) with axis locks and typed
  numbers, in the 3D view, the UV editor and Edit Mesh; Fly with WASD and Fly direction; and
  [new gizmo styles](https://docs.theprototype.app/controls.md#gizmo-styles) — with a mouse you now get **All in one**, on a touch screen the
  **Touch puck** (Settings ▸ Controls ▸ Gizmo picks **Separate** for the classic one). Press a tool again to step its
  handles; press a tool button and drag to transform at once.
- **Painting and the UV editor**: [pen pressure](https://docs.theprototype.app/uv-editor.md#pen-pressure) tints with Opacity and gains Size +
  opacity, brushes gain [Spacing and Smoothing](https://docs.theprototype.app/uv-editor.md#spacing-and-smoothing), and
  [fingers](https://docs.theprototype.app/uv-editor.md#touch) pinch, pan and never leave a stray dot. In the UV editor
  **Shift-drag box-selects** now (it used to pan) and Space-drag pans with any tool.
- **Touch feedback and vibration**: phones give a light [touch of feedback](https://docs.theprototype.app/touch-controls.md#touch-feedback) on
  sliders, switches and snaps (it replaces Haptic tick), and games [vibrate gamepads and Android
  phones](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#vibration) with the new [Vibrate](https://docs.theprototype.app/nodes/vibrate.md) node.
- **Around the 3D view**: one [Preview pill](https://docs.theprototype.app/cinematic-view.md#the-preview-pill) replaces the Cinematic switch and
  the budget chip, with new [Draw as](https://docs.theprototype.app/camera.md#draw-as-modes-for-checking-a-model) modes for checking a model and
  Judge for several devices at once; the [controls line up](https://docs.theprototype.app/interface.md#the-hud-grid) on one grid.
- **Materials and textures**: [material slots you can manage](https://docs.theprototype.app/materials.md#material-slots), Switch material… with
  linked materials, a [node shader per slot](https://docs.theprototype.app/shader-graph.md#one-slot-or-all-slots),
  [textures from the Explorer](https://docs.theprototype.app/materials.md#textures-from-the-explorer) and [noise](https://docs.theprototype.app/image-editor.md#noise) in the
  Image editor.
- **Shadows**: [shadow quality per scene](https://docs.theprototype.app/camera.md#shadow-quality) (Off, Basic, Soft, Far), and the Cinematic view's
  [Reflections and Global light](https://docs.theprototype.app/cinematic-view.md#reflections-and-global-light) switches.
- **Faster start**: the code-behaviour runtime loads only when a scene has a behaviour or an agent is used, about 52 KB
  less before the first frame.

**1.78 — faster mesh editing.** [Edit Mesh](https://docs.theprototype.app/mesh-editing.md) runs on a new mesh core: on a 67,000-triangle mesh,
entering Edit Mesh and undoing are about three times faster, extruding and bevelling an edge about twice as fast, the
knife about 1.7 times, and dragging faces, edges or vertices stays smooth. [Undo puts your selection back](https://docs.theprototype.app/mesh-editing.md#selecting) after an operation,
undo history on big meshes holds less memory, [sculpting](https://docs.theprototype.app/terrain.md) is quicker on big meshes and terrain, and
[merge by distance](https://docs.theprototype.app/mesh-editing.md#clean-up) no longer leaves close pairs apart. Nothing new to learn: the tools,
buttons and shortcuts are the same.

**1.77 — games feel complete: title screens, pause menus, save slots, gamepads and characters who talk.**

- **Start, pause and save**: a game can open on its own [title screen](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#title-screen);
  the [pause menu](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#pause-menu-and-player-settings) really pauses a game you play alone
  and keeps each player's settings; [three save slots](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#save-slots) with a picture each;
  [join requests](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#joining-while-you-play) answered without leaving the game.
- **Controllers and cameras**: [gamepads play every built-in action](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#controllers-and-remapping)
  and keys and buttons can be remapped; the Character Controller plays in
  [third person, as a side-scroller or top-down](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#cameras).
- **Characters who talk**: the [Dialogue node](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#characters-who-talk) shows lines with
  the speaker's name and picture, and choices; the new **Starter game** template has all of it.
- **Games behave the way you expect**: [timers, spawned copies, per-player teams and movement per second](https://docs.theprototype.app/make-it-feel-like-a-real-game.md#games-behave-the-way-you-expect),
  and NPCs that climb a ledge and jump a gap with the [Navigation](https://docs.theprototype.app/navigation.md) module 1.1.0.

**1.76 — your account and data, rooms you can trust, faster late joins.**

- **Your account and data** (theprototype.app): [Download my data](https://docs.theprototype.app/account-and-data.md#download-my-data) gives you
  every save, published scene, comment and like in one zip. [Delete your account](https://docs.theprototype.app/account-and-data.md#delete-your-account)
  in three steps, with 30 days to change your mind. [Settings ▸ Account ▸ Devices](https://docs.theprototype.app/account-and-data.md#where-you-are-signed-in)
  shows when each device first signed in and has **Sign out everywhere**, a
  [new device that signs in](https://docs.theprototype.app/account-and-data.md#new-sign-in-emails) sends you an email, and
  [Blocked people](https://docs.theprototype.app/account-and-data.md#blocked-people) keeps an account out of the sessions you host.
- **Rooms you can trust**: [Hide my IP](https://docs.theprototype.app/connection.md#hide-my-ip) connects only through a relay;
  [Limit floods from peers](https://docs.theprototype.app/connection.md#limit-floods-from-peers) ignores someone sending far too many edits or
  messages; after you block a guest, [Require approval to join](https://docs.theprototype.app/connection.md#blocking-a-guest) makes every join an
  approval card for the rest of the session. Invite links that do not work fold into
  [one row](https://docs.theprototype.app/connection.md#failed-invite-joins) and never push a real request out of view, and each device has
  [invite link limits](https://docs.theprototype.app/connection.md#invite-link-limits).
- **Faster late joins**: someone who [joins a big scene](https://docs.theprototype.app/connection.md#joining-a-big-scene) gets it much sooner, with
  hidden objects still hidden, names as written and large models with all their material slots. People who open a
  play link together [arrive apart](https://docs.theprototype.app/connection.md#who-is-here-the-peers-panel), not inside each other.

**1.75 — exports work again**: every export in 1.74 failed its own file check; Export, the .zip and the itch.io
upload work again. Also **[decals](https://docs.theprototype.app/decals.md), [paint on meshes](https://docs.theprototype.app/mesh-paint.md), [Gaussian splats](https://docs.theprototype.app/gaussian-splats.md),
[simplify and export for print or AR](https://docs.theprototype.app/simplify-and-export.md), [constraints and IK](https://docs.theprototype.app/constraints-and-ik.md).**
Right-click a surface ▸ **Add decal here** to put a sign, an arrow or a crack on it, and the
[Stamp Decal](https://docs.theprototype.app/nodes/decalstamp.md) node leaves marks where things land while you play. The Paint brush paints
roughness, metalness and glow as well as colour, straight onto the model, and in a headset. Import a scanned scene
(`.ply`, `.spz`, `.splat`) and share it like any model. **Mesh ▸ Simplify…** makes a heavy model lighter in one undo
step, and **Save as…** writes STL and 3MF for a 3D printer and USDZ for AR on an iPhone. **Inspector ▸ Constraints**
makes an object look at, copy or follow another, and bends an arm, a leg or a tail to reach a target.

**1.74 — games and play.**

- **Game values and game feel**: a [Game Value](https://docs.theprototype.app/nodes/gamevalue.md) node shows the score, a clock, stars or lives in the
  HUD with no code; HUD buttons get a sound and a value, [Show / Hide Element](https://docs.theprototype.app/nodes/hudvisible.md) and text or flag
  variables join them, and [Camera Shake, Screen Flash and Hit Pause](https://docs.theprototype.app/hud-editor.md#game-feel-shake-flash-and-hit-pause)
  make hits feel strong.
- **Physics per object and new joints**: each body can have its own [gravity scale and drag](https://docs.theprototype.app/colliders.md#gravity-and-damping),
  and [ball, slider, spring and rope joints](https://docs.theprototype.app/physics.md#joints) join weld and hinge, tuned in a Joints panel and kept
  across a reload.
- **Arrange big scenes**: live [arrays](https://docs.theprototype.app/arrange.md#repeat-an-object-arrays), [corner to corner](https://docs.theprototype.app/snapping.md#corner-to-corner-hold-b)
  snapping with <kbd>B</kbd>, [layers](https://docs.theprototype.app/arrange.md#layers), and Select similar, Rename and Randomise.
- **Play**: a [touch layout saved with the scene](https://docs.theprototype.app/touch-controls.md#a-layout-that-travels-with-your-game),
  [info points](https://docs.theprototype.app/notifications.md#info-points-for-visitors) for visitors, a screen that
  [stays awake](https://docs.theprototype.app/physics.md#the-screen-stays-awake) while you play, and a [colour dropper](https://docs.theprototype.app/controls.md#pick-a-colour-from-the-screen).
- **Paper cuts**: [rounded boxes](https://docs.theprototype.app/controls.md#rounded-boxes), repeated meshes saved once
  ([Saving](https://docs.theprototype.app/saving.md#scene-tpscene-recommended)), [fog kinds](https://docs.theprototype.app/camera.md#fog-kinds), [cube-map skies](https://docs.theprototype.app/camera.md#cube-map-skies)
  and [Script events](https://docs.theprototype.app/nodes/script.md#firing-an-event).

**1.71 — [the Code tab](https://docs.theprototype.app/node-editor.md#the-code-tab-since-171) and [convert to code](https://docs.theprototype.app/node-editor.md#convert-a-node-to-code).** The Nodes editor shows the graph as code, read-only (press a line to select its node). Right-click a Math, Compare, Gate, Select, Map
Range, Random or HUD Text node ▸ **Convert to code**: it becomes a Script node that does the same thing, every wire
kept, and **Convert back** returns it while the code is unchanged. Custom nodes keep their definitions in saved scenes,
the animation and grab trigger nodes fire again, and games built with nodes and [behaviours](https://docs.theprototype.app/behaviours.md) work more
often (a held key fires once, [Collect pickup](https://docs.theprototype.app/game-kit.md#pickups) can hide what was taken). AI agents get six
[worked builds](https://docs.theprototype.app/ai/build-with-an-agent.md#rules-as-a-behaviour-since-171). The [Cinematic view](https://docs.theprototype.app/cinematic-view.md)
shows 3D text and labels, and the editor downloads about 145 KB less before it starts.

**1.69 — the [Cinematic view](https://docs.theprototype.app/cinematic-view.md).** **Preview** at the top right of the 3D view (or
<kbd>Shift</kbd>+<kbd>Z</kbd>) draws your scene with bounced light, reflections, softer shadows and glow while you keep
editing, in three quality steps. It is on this computer only, steps down by itself when frames get slow, and is
offered on desktops with Chrome or Edge; phones, tablets and headsets download nothing for it. Shader-graph materials,
water, particles and 3D text show as plain stand-ins for now.

**1.68 — [share a moment](https://docs.theprototype.app/share-a-moment.md).** While you play, the last 10 s of the game view is kept: press
**F8**, the clapperboard in the Play bar or a controller's View button, [trim 3-10 s](https://docs.theprototype.app/share-a-moment.md#trim-and-make-the-file)
and save or share a GIF or MP4. It is off in VR and on low-memory devices, **Settings ▸ Privacy** turns it off, and
players of a [published game](https://docs.theprototype.app/share-a-moment.md#published-games) get it only when the author allows it.

**1.66 — polish on the new menus and panels.** Properties [follows your selection without taking
over](https://docs.theprototype.app/interface.md#sidebars) and keeps the last object when you deselect; its lock and pin are gone and the filter box
is [always on top](https://docs.theprototype.app/interface.md#panel-headers). Configure Scene moves to the other sidebar on its own, sidebar tabs keep
their whole names with a **…** list when they overflow, and every floating window has an icon **Dock** button and,
where it can, **Pop out**. The main menu puts **Layouts** on top of Window, lays Help out two to a row, and the version
number (with a dot when there is news) opens the release notes. **Report a bug** is [one view](https://docs.theprototype.app/profiler.md#report-a-bug)
with a picture to mark up, the last 30 s of frames and **Send** or **Save on this device**.

**1.65 — [new menus and panels](https://docs.theprototype.app/menus-and-panels.md).** Chat and the AI assistant are one window with **Session** and
**Assistant** tabs, one History for both, and chats that come back after a reload. Press anyone in People for their
[Person card](https://docs.theprototype.app/people.md#the-person-card); the Connect bar leads with **Invite** and **Join…**, and you can
[show your status](https://docs.theprototype.app/people.md#show-my-status). The file preview [pins to the dock](https://docs.theprototype.app/explorer.md#the-preview-window) and
edits images in place (**View | Edit**), the [Timeline](https://docs.theprototype.app/timeline.md#sequences-tracks-and-properties) has Sequences and
Properties panes, [Generate 3D](https://docs.theprototype.app/ai/generation.md#the-generate-window) is a dockable window with Jobs and History, and
Sign-in methods, Devices and Connected apps moved into [Settings ▸ Account](https://docs.theprototype.app/settings.md#account).

**1.64 — flow you can shape.** [Starter recipes](https://docs.theprototype.app/starter-recipes.md) turn the selected object into a door you click, a
door that opens as you walk up, a bell or a guard in one step. Trigger cards say
[why they did not fire](https://docs.theprototype.app/debugger.md#why-did-this-not-fire) — *blocked: not the player*, *won't fire: physics is not
running* — and the player now counts for [On Enter](https://docs.theprototype.app/nodes/onenter.md) and [On Exit](https://docs.theprototype.app/nodes/onexit.md). New nodes make a
room feel alive (see [a furnished room](https://docs.theprototype.app/furnished-room.md)): [On Hover](https://docs.theprototype.app/nodes/onhover.md),
[Toggle Animation](https://docs.theprototype.app/nodes/toggleanim.md), Oscillate, Move / Rotate / Scale To, light switches, wind, water, a cat,
things to pick up, a button that presses in and a seat to sit on. [Paths](https://docs.theprototype.app/paths.md) give guards and platforms a route
with waits and events; [Levels and progress](https://docs.theprototype.app/levels-and-progress.md) brings one Levels table, portals, checkpoints,
loading screens and saved progress in exported games (try **Templates ▸ Two levels and a portal**). Drag a wire into
empty space for a [search of the nodes that fit](https://docs.theprototype.app/node-system.md#drag-a-wire-into-space), and a backwards wire is flagged
with a one-press fix. Also: small controls are easier to tap on touch screens, tab rows scroll with a swipe, the profile
menu is regrouped, floating windows have [Small, Half and Full sizes](https://docs.theprototype.app/controls.md#the-window-menu), on a folded
phone Chat, the AI assistant and Free assets are [dock tabs](https://docs.theprototype.app/interface.md#the-dock-on-a-phone),
[Settings ▸ Interface ▸ Notifications](https://docs.theprototype.app/settings.md#notifications) switches pop-ups off, the fastest
device in a session runs the physics, and the interface uses icons, not emoji.

**1.63 — pro look.** Three [pro presets](https://docs.theprototype.app/pro-look.md) — **Product shot**, **Cinematic** and **Stylised** — set the sky,
light, exposure and a whole stack of effects in one press, scaled to each device. [Baked light](https://docs.theprototype.app/baked-light.md) works out
soft corner shadows and bounced light once and saves them with the scene; [Photo mode](https://docs.theprototype.app/photo-mode.md) renders a
path-traced still (a PC in the session renders it for a headset). New effects: lens flare, god rays and volumetric fog;
TRAA is the default anti-aliasing. To try it, open **Templates ▸ Product shot**. Also: windows and menus keep clear of the side columns, Android Back closes what is on top, and a
play link on a headset waits for **Enter VR**.

**1.62 — sign in from another device.** A headset or a borrowed browser shows a short code; open
**theprototype.app/link** on a phone or computer where you are signed in and approve it — no typing passwords on a
Quest. A sign-in made with a code lasts at most a day unless you trust the device, and **Account ▸ Devices** lists every
device signed in to your account with Sign out for each. See [Sign in from another device](https://docs.theprototype.app/sign-in-from-another-device.md).
Also: Bake to mesh, Undo, Redo in quick succession now bakes on your own screen too.

**1.61 — write in 3D.** [Add ▸ Text](https://docs.theprototype.app/3d-text.md) puts words in the scene: **flat** letters with an outline, or
**solid** letters with depth and a bevel, every setting live with one undo each. Six fonts are built in, and you can
upload your own or type a **Google Fonts** name — the font is stored once in your Library and travels with the scene and
the exported game. Solid text can be **baked to a mesh** you edit like any other. Claude writes too ("a solid HELLO with a
bevel"), and an agent's diorama build brought [many fixes](https://docs.theprototype.app/ai/claude-connector.md): copies and mirror images, model
import, pings that land where you point, and a card that asks before your phone turns its post effects back on. To try
it, open the **Text sign** template.

**1.60 — an agent builds the game around your scene.** Claude (or any agent) can now make
[hills, forests, water, fire and sound](https://docs.theprototype.app/ai/agent-world.md), find and place assets and save prefabs, give the game
[a HUD, a sky with fog and a place to start](https://docs.theprototype.app/ai/agent-scene.md), and then [check the game](https://docs.theprototype.app/ai/agent-runtime.md): what
would not work when someone presses Play and why a button did nothing. Point at a spot and say
["put a lamp here"](https://docs.theprototype.app/ai/agent-spatial.md): it builds at your ping, stands things on the floor or flat on a wall, and
keeps out of a headset wearer's way. A change to the whole scene's sky or light asks the host first. On claude.ai the
connector gains four tools (`hud`, `game_setup`, `effects`, `run`): it sees them after it reconnects. To try it, open
the **Game plot** template, connect Claude and ask for a forest on hills, a campfire that crackles and a race HUD.

**1.59 — looks finished everywhere.** A material takes [normal, roughness, metalness, emission and AO maps](https://docs.theprototype.app/materials.md#maps)
beside its colour image, with tiling, offset and rotation, and **Load a set of maps…** sorts a texture set into its
slots by file name. Skies are [much sharper](https://docs.theprototype.app/camera.md#how-sharp-the-sky-is) — up to 4K, 8K for Meadow, a small one
first and the sharp one swapped in — with a **Sky quality** per scene that players can change in a game's menu. A
scene's [look now shows in a headset](https://docs.theprototype.app/post-processing.md#in-a-headset): tone mapping, colour grading, LUTs and vignette,
with no extra pass. A glTF export carries [look animation](https://docs.theprototype.app/animation.md#saving-and-export) — fades, colours, lights and a
camera's new **Field of view** channel — and the scene's cameras. [Film](https://docs.theprototype.app/film.md#how-the-camera-moves) lets you choose
how the camera moves (Phone tilt, Touch, Walk, Tripod, Keyboard + mouse), sets what you see behind a walk and its scale,
pauses at a mark when tracking is lost, and lists [your shots](https://docs.theprototype.app/film.md#your-shots) to preview, trim, rename and export
one by one or joined. Agents [build models part by part](https://docs.theprototype.app/ai/agent-geometry.md#building-a-model-part-by-part): a part
made in a group stays in the group's space, up to 50 shapes in one step, coloured as they are made, plus copies, facing
and shadows. Also fixed: coming back to the browser on a phone no longer flashes
["The 3D view has stopped"](https://docs.theprototype.app/performance.md#the-3d-view-has-stopped), and a harmless browser warning no longer pops up as
"Something went wrong". To try it, pick the **Meadow** sky and set **Sky quality** to **Max**.

**1.58 — film with your phone, share it as a video.** [Film with your phone](https://docs.theprototype.app/film.md) makes your phone the viewfinder
of a camera in the scene: turn it to look around, walk or use the stick to move, zoom, tilt and pull focus, and press
**●** — the take is recorded while the Timeline plays and lands on it as keyed [Property tracks](https://docs.theprototype.app/timeline.md#tracks),
which **Smooth keys** evens out. [Export a Video or GIF](https://docs.theprototype.app/recording.md) now writes MP4, WebM, GIF, animated WebP or PNG
frames, frame by frame, with a progress bar and Cancel while you keep working; a Film take has **Export video** right
on its sheet. To try it, open **Templates ▸ Film set**, a small stage that keeps moving.

**1.57 — shared games start fast.** Play links, embeds and pasted links now open the [play view](https://docs.theprototype.app/share-a-game.md): the
game, its HUD and touch controls and none of the editor — about a third less to load, so a shared game's first picture
comes several seconds sooner on a phone. **Invite ▸ Person** has a [Play link](https://docs.theprototype.app/share-a-game.md#play-together-from-a-link)
that brings friends into your session straight into the game. On a narrow phone the game's HUD now sits below the Play
buttons ([touch controls](https://docs.theprototype.app/touch-controls.md)), the connection chip says **Connect** before you connect, and live public
rooms have their own heading in the [Connected panel](https://docs.theprototype.app/connection.md#who-is-here-the-peers-panel). To try it, open
**Templates ▸ Topple tower**, a tiny game set up for sharing.

**1.56 — agents build the whole shape and the whole look.** An agent, the in-app Assistant and Claude on claude.ai can
now [make shapes](https://docs.theprototype.app/ai/agent-geometry.md) the basic objects cannot (a vase on a lathe, a rail along a path, an extruded
sign, a mesh from its own points), reshape and model them, and [dress them](https://docs.theprototype.app/ai/agent-look.md): materials and textures —
from your library, a free CC0 material by name or an https image — node shaders, UV mapping and post effects, where a
change to the whole scene's look asks the host first. Say ["undo that"](https://docs.theprototype.app/ai/agent-assist.md#undo-that-undo_last) and
the agent takes back its own last step, or tells you who changed it since. It can also set the point a thing turns about
and put images into your library. On claude.ai the new tools come as five: `create_shape`, `edit_shape`, `set_look`,
`assets` and `undo_last` ([tool families](https://docs.theprototype.app/ai/claude-connector.md#tool-families)). To try them, open
**Templates ▸ Agent workshop**, a plain room with a table, a lamp and a door to ask things of.

**1.55 — give the AI pictures and shaders.** [Generate 3D model from a picture](https://docs.theprototype.app/ai/pictures-and-shaders.md#picture-3d-model):
a photo, an Explorer image or the viewport, with Meshy or a ComfyUI workflow; location data is removed on your device, and
you are asked before a picture goes to anyone else's server (for Meshy with the cost and Meshy's privacy link). The AI
assistant takes [pictures in its chat](https://docs.theprototype.app/ai/pictures-and-shaders.md#pictures-in-the-assistants-chat) — up to 4 a message,
and a model that cannot see them says so and names one that can. The Shader editor's **`</>`** view shows the GLSL a graph
compiles to and lets you write [your own GLSL](https://docs.theprototype.app/ai/pictures-and-shaders.md#your-own-glsl) for a material; every device
tests shader code from someone else before it runs, and on Quest custom shaders stay off until you turn them on. Shader
graphs and shader code from other people are checked before they reach your graphics card. Start from
**Templates ▸ Shader garden**.

**1.54.3 — sessions that keep up, friendlier failures, small wins.** A new object's logic reaches everyone in a session
within seconds instead of about half a minute, a button that toggles a shared variable flips it exactly once for
everybody, and cancelling a library download really stops it. A browser that can't run 3D now
[says what to try](https://docs.theprototype.app/performance.md#3d-view-does-not-start) instead of showing a blank page, and a tab left open across an
update offers **A new version is ready – Reload**. In play, [Possess](https://docs.theprototype.app/nodes/possessnode.md#driving) jumps with
<kbd>Space</kbd> or gamepad A (**Jump height** on the node), pausing the game pauses behaviour timers (`this.after`), and
[Wander](https://docs.theprototype.app/nodes/wander.md) keeps objects on the ground with its new **ground** toggle. The Explorer has
[**Add files…**](https://docs.theprototype.app/explorer.md#add-files-and-new-file) — a file picker for phones and the Quest browser — and
**New file ▸ Script / Note / JSON / Text**. The experimental [VR sleeve](https://docs.theprototype.app/vr.md#the-sleeve-palette) grows a shape from a
ghost to true size as you pull it out, latches with a click and cancels at your wrist. Also fixed: windows no longer open
under the bell and profile buttons on tablet-wide screens, the Connect Claude welcome fits a folded or unfolded phone,
shortcuts work right after adding a node, a quick tap selects on large phones and foldables, leaving VR on Quest no
longer throws an error, and Dungeon Realms players no longer start inside the entrance arch.

**1.54 — first win and community.** Your first visit asks
[one question](https://docs.theprototype.app/tours.md#your-first-visit) — Play a game, Remix a game, Start from a template or Describe it — and a
three-step [first-game quest](https://docs.theprototype.app/tours.md#the-first-game-quest) walks you through changing it, playing it and inviting a
friend; a new visitor's advanced buttons wait behind **»** / **More** until their first Play, and the editor tour is in
the logo menu as **Tour the interface**. The Templates window has a search field on every tab, and
[Templates ▸ Community](https://docs.theprototype.app/community.md#the-community-tab-in-templates) searches the whole community (titles, summaries,
tags, makers' @handles) and opens on Featured, with All and Top beside them. On the site: [search and Top this week / month](https://docs.theprototype.app/community.md#a-scenes-page),
[change your handle](https://docs.theprototype.app/community.md#changing-your-handle) once every 30 days, and a click-to-load **3D preview** on
scene pages. Signing in is one screen, GitHub or Google, with the Terms box.
Signed out, the [AI assistant](https://docs.theprototype.app/ai/claude-connector.md#connect-your-tab-each-time-you-build) sends you to your profile with **Sign in to connect**.
Scripts get `elapsed`, and Claude can take a [screenshot from any angle](https://docs.theprototype.app/ai/claude-connector.md#see-and-undo-what-it-did).

**1.53 — your tools, connected.** Replace a model from a file and keep the object: its place, flows, physics and clips. **Edit in
Blender** downloads the model, and the file you export comes back with *Update "<name>"?*, wherever you drop it; Chrome and Edge
can watch the file and reload on each save. A 100×, Z-up or unapplied export gets a one-click fix. **Settings ▸ Tools &
connections** replaces Settings ▸ AI: one page for chat and mesh providers, voice typing, agents and desktop tools, each with a
status and a Test. Skies download the first time you pick one, so the app download is about 6 MB smaller. See
[Edit in Blender](https://docs.theprototype.app/edit-in-blender.md) and [Settings ▸ AI](https://docs.theprototype.app/tools-and-connections.md).

**1.52 — sessions in your Explorer.** Joining a session shows the host's files as *"<Host>'s session"* in your Explorer,
read-only, above your Library: open them, copy them, and **Save on host** if you can edit. Nothing downloads until you
open or copy it, and hosts choose what guests see. Save project now asks about unsaved changes and opens where you left
off. On claude.ai, Claude can use physics in your tab, see where you stand, and join a session from a link once you
confirm. See [A session you joined](https://docs.theprototype.app/explorer.md#a-session-you-joined) and [Claude connector](https://docs.theprototype.app/ai/claude-connector.md).

**1.51 — characters and motion.** Any rigged model is a character, and any clip plays on any humanoid. Clips are small
`.tpanim` files of their own (VRM Animation inside), so they reach your peers once and the model never changes. Free CC0
packs bring 10 characters and 87 motions; **VRM** avatars arrive with spring bones and expressions. The one-click
**Locomotion preset** makes a character walk, run and jump under the Player controller; trim, split, join, *In place* and
*Loop it* make clips game-ready. **Skeleton…** fixes bones and weights, **Download…** gives you a GLB with every clip for
Blender, Unity, Unreal or Godot, and licences that ask for something warn you before you share
([Characters and motion](https://docs.theprototype.app/characters-and-motion.md)).

**1.50 — talk to your agent.** The AI assistant window lists the AI agents in your session next to your own assistant:
pick one and chat, and everyone sees the conversation, the replies as they stream in and every step between them. Claude
Code listens after one sentence in its terminal (*"listen to my theprototype session"*), and what you type there shows
"via terminal". **Stop** cancels what it is doing, the host can mute it, and viewers can ask but it will not change the
scene for them. Send it **pictures** — shrunk and stripped of location data on your device — and agents can bring in GLB
models (`import_model`) and images, sprite sheets and clips (`import_file`) from their own machine. Every chat is a
`.tpchat` file in Explorer ▸ Scene ▸ chats, saved with the scene and private unless you include it when publishing. In VR
the AI panel talks to the same agent ([Talk to your agent](https://docs.theprototype.app/ai/talk-to-your-agent.md); recipes:
[img2threejs](https://docs.theprototype.app/ai/img2threejs.md), [Pixling](https://docs.theprototype.app/ai/pixling.md)).

**1.48.1 — fixes for AI agents and game logic.** Reloading the page while joined takes you straight back into the
session, with no new approval. A deleted object's logic stops (undo brings it back), a game round keeps its referee
when someone joins, and a shared [Set Variable](https://docs.theprototype.app/nodes/setvariable.md) changes once per event in multiplayer. Agents
read the scene the way you see it: positions inside a group are local to the group, `list_scene` shows a shape's sizes
and can be narrowed, and a locked object says who has it. Also fixed: every light type survives an autosave restore,
Body Wave and Jiggle stack on one object, HUD Text and Bar show wired text, a behaviour's `on.load` sees the scene a
joiner lands in, deleted lights and avatar photos free their memory, and a phone in the background keeps its link for
a minute.

**1.48 — AI agents in your session.** Send Claude (or any MCP agent) your session link and build together:
`claude mcp add theprototype -- npx -y @theprototype/agent mcp '<link>'` and it joins as a peer, builds with the app's
own tools — objects, flow nodes, physics — checks its work with screenshots, and lists every step in the AI assistant
window for everyone to select or undo ([Build with an AI agent](https://docs.theprototype.app/ai/build-with-an-agent.md)). **Connect ▸ Invite ▸ AI agent**
makes [invite links](https://docs.theprototype.app/invites.md) for agents and people: View or Edit, 10 minutes to a day, one or more uses, revocable,
no approval card. Right-click anyone in the Connected panel for the new [peer menu](https://docs.theprototype.app/people.md) — profile, Go to, Hide —
and, for the host or an admin, **Remove** or **Remove and block** with **Allow back**.

**1.47 — game logic in the headset.** Radial ▸ **Tools ▸ Logic** opens the node graph as a panel in VR: move cards,
wire sockets with the laser and set values on a wrist pad, and everyone sees it live — see
[Logic in the headset](https://docs.theprototype.app/building-in-vr.md#logic-in-the-headset). An Android phone can now
[join a room the headsets calibrated](https://docs.theprototype.app/colocation.md#join-from-a-phone) with two taps on the floor and see the scene where
they do, and an unfolded phone's Play menu offers the AR table and Join the room.

**1.46 — every panel in its own window.** Pop out any panel — or a whole dock — into its own browser window and
spread the editor over two monitors: the Explorer on one screen, the Node editor and Timeline on another, the 3D view
full-size in the app. Drag tabs between windows and docks; a panel lives in one place, and your windows come back on
the next visit ([Windows on several monitors](https://docs.theprototype.app/interface.md#windows-on-several-monitors)). The Code tab now makes,
renames, moves and deletes [files and folders](https://docs.theprototype.app/code-workspace.md#files-and-folders) itself — a new script opens from a
behaviour template. Also: renaming a shared file reaches everyone, and saving a shared file no longer leaves a copy of
its old version in the Library.

**1.45 — build in the headset.** Everything you need to build a scene now works in VR — see
[Building in VR](https://docs.theprototype.app/building-in-vr.md). Both grips **shrink the world** to a 1:50 miniature to work from above (Back to 1:1
on the radial), **Tools ▸ Measure** snaps points to corners with the laser, **Selected ▸ Arrange** aligns, spaces and
drops a selection, the Sculpt ring gains terrain **Paint** and the **Scatter** brushes, and **Add ▸ Assets** opens an
Asset Browser on your wrist with the drag-to-place ghost on your laser. With hand tracking a pinch browses and places.
Also: [On Impact](https://docs.theprototype.app/nodes/onimpact.md) fires on a hit from any side (new **From** option; old scenes keep landings only),
Rotate / Motor nodes spin up from rest and an auto-starting HUD Timer counts its full time, six nodes show the sockets
they read, and the profile button opens with Enter or Space. Someone who joined your room keeps their role after a
network or signaling blip — they used to come back View-only ([connection drops](https://docs.theprototype.app/connection.md#when-the-connection-drops)).

**1.44 — quick wins.** [Play here](https://docs.theprototype.app/play-here.md) starts Play where your camera is (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd>)
and Stop puts the camera back. Drop an image on the viewport for a see-through [reference image](https://docs.theprototype.app/reference-images.md)
to trace over — hidden in Play, never exported. With the app installed, [share files into it](https://docs.theprototype.app/sharing-into-the-app.md)
from your phone or open a `.tpscene` from your desktop. Paste a scene link into Notion or WordPress and it
[plays in place](https://docs.theprototype.app/community.md#paste-a-link-get-a-game-oembed) (oEmbed). Movement stays
[smooth on a lossy connection](https://docs.theprototype.app/connection.md#smoother-movement-on-a-bad-connection), and packs and skies are
[kept on your device](https://docs.theprototype.app/settings.md#downloads-kept-on-this-device). Also: people who drop out leave the Users list on
their own, a guest who joins automatically is announced with **Remove**, rooms and people can be
[reported](https://docs.theprototype.app/community.md#reporting), and the AI assistant's objects stay put in Play unless you ask for physics.

**1.43.1 — security fix.** Code that travels in a scene — Script nodes, Behaviour files, a Character Controller's
Player code and Custom (code) HUD elements — now runs in a [sandbox](https://docs.theprototype.app/security.md#scene-code-runs-in-a-sandbox) with
no access to the page, your keys, your sign-in or the network. Built apps ship a Content-Security-Policy
([self-hosting](https://docs.theprototype.app/security.md#self-hosting)), invite links that name another signaling server ask first, and on
theprototype.app play links and embeds open from play.theprototype.app. Advisory:
[GHSA-r74q-9hg7-wrgr](https://github.com/theprototype-app/core/security/advisories/GHSA-r74q-9hg7-wrgr).

**1.43 — scatter everywhere.** [Scatter](https://docs.theprototype.app/scatter.md) works on [any object](https://docs.theprototype.app/scatter.md#add-scatter-to-an-object) now,
not just terrains — moss on a rock, barnacles on a ship — and moves with it. A set can
[fill](https://docs.theprototype.app/scatter.md#fill-and-masks) by count or density with a minimum spacing and slope, height or painted-layer masks,
[mix models](https://docs.theprototype.app/scatter.md#mix-tint-and-sink) by weight with tint and sink, and draw pack items, prefabs (their look) or
any object you pick. [Edit instances](https://docs.theprototype.app/scatter.md#edit-instances) with Rotate, Scale, Relax and a Select tool with a
gizmo, and [convert both ways](https://docs.theprototype.app/scatter.md#convert-both-ways) — a prefab comes back with its logic. Everyone gets the
same layout from a seed + your edits, while [far scatter thins](https://docs.theprototype.app/scatter.md#distant-scatter-each-device) to each
device's budget.

**1.42 — together and anywhere.** Open the same code as someone in your session and you
[type into one text together](https://docs.theprototype.app/code-workspace.md#editing-together): two people in one line both keep their typing,
everyone's cursor and selection show in their colour, an **Editing with you** strip names who is where, a late joiner
sees the unsaved text, and <kbd>Ctrl</kbd>+<kbd>S</kbd> saves as before. Explorer
[text documents](https://docs.theprototype.app/code-workspace.md#text-documents) open in the Code tab and are shared the same way. **Pop out** puts
the [code editor in its own window](https://docs.theprototype.app/code-workspace.md#pop-out-to-its-own-window) for a second monitor; **Dock back**
returns it. On an Android phone, [AR table](https://docs.theprototype.app/ar-table.md) puts your scene on a real table through the camera — tap to
place, pinch and twist, then **Play**. Also: checkpoint pictures show the scene without gizmos, and
[very large scenes](https://docs.theprototype.app/checkpoints.md#very-large-scenes) skip automatic checkpoints.

**1.41 — accessibility.** A new [Accessibility](https://docs.theprototype.app/accessibility.md) page in Settings: a **UI scale** from 90 to 150 %
(every panel and the phone layout; the 3D view keeps its full resolution), **Motion** (*Follow system* / *Reduce* /
*Full*) and **Show captions**. **High contrast** is a real theme now — text at 7:1, a thick selection outline and
bigger handles — and status colours are [colour-blind safe in every theme](https://docs.theprototype.app/accessibility.md#status-colours-you-can-tell-apart),
each with a shape. The whole editor works [from the keyboard](https://docs.theprototype.app/accessibility.md#keyboard-navigation) (a skip link,
focus rings, arrow keys in toolbars, <kbd>F6</kbd> between regions, <kbd>Esc</kbd> out of everything) and with a
[screen reader](https://docs.theprototype.app/accessibility.md#screen-readers) (toasts read aloud, selection says name and kind, the object list is
a tree). Every game gets a player **Accessibility** menu — captions, a colour-blind filter, HUD text size and
remappable controls — and VR has a Low / High comfort vignette, **Recenter** for seated play and **One-handed** mode:
see [Making your game accessible](https://docs.theprototype.app/making-your-game-accessible.md).

**1.40 — physics and water.** A fast, small body can have [continuous collision](https://docs.theprototype.app/physics.md#continuous-collision-per-object)
of its own (**Properties ▸ Physics ▸ Continuous collision**), so a bullet or a thrown ball never passes through a thin
wall. [On Impact](https://docs.theprototype.app/nodes/onimpact.md#on-the-object-that-was-hit) also fires on the static or kinematic object that was
hit — a pressure plate, a target, a moving platform — with **other** = the body that landed. A fluid tank's pour
[joins the pool](https://docs.theprototype.app/simulation.md#pouring-into-a-pool) it lands in and ripples it, and tanks can run on the graphics card:
[GPU fluid](https://docs.theprototype.app/simulation.md#gpu-fluid) (**Settings ▸ Scene ▸ Performance**) measures your device once and uses WebGPU
only where it is clearly faster. Also: a **View only** joiner sees the room's HUD, shader graphs, animation and look at
once ([Joining](https://docs.theprototype.app/connection.md#the-request-and-how-it-ends)), 3D labels and VR panel text work offline, error reports
strip server names and IP addresses ([Privacy](https://docs.theprototype.app/privacy.md#what-a-report-holds)), and the Pool party toys float like
foam.

**1.39 — logic you can see.** The [Node Graph Debugger](https://docs.theprototype.app/debugger.md) pauses your game when an event reaches a node
with a breakpoint (<kbd>F9</kbd>), steps event by event (<kbd>F10</kbd>), shows the live value on every wire and keeps a
watch list — all local to you, while the other players keep playing. The [Timeline](https://docs.theprototype.app/timeline.md) lays camera shots
(with a glide between two cameras), animation clips, sounds and events into a sequence that the
[Play Sequence](https://docs.theprototype.app/nodes/playseq.md) node or **Autoplay** starts — in exported games too — and
[On Sequence Event](https://docs.theprototype.app/nodes/onseqevent.md) wires back into your graph. [Measurements](https://docs.theprototype.app/measure-align.md#kept-measurements)
are now kept in the scene: in the object list, shared and saved, and <kbd>Tab</kbd> edits their points. Scattered rocks
and trees can be [solid](https://docs.theprototype.app/terrain.md#scatter-collider) for every player. The app sends
[anonymous error reports](https://docs.theprototype.app/privacy.md#anonymous-error-reports) — no account, no IP, no scene content; **Settings ▸
Privacy** turns them off — and [status.theprototype.app](https://docs.theprototype.app/connection.md#the-status-page) says whether the service is up.
Also: the [budget chip](https://docs.theprototype.app/controls.md#moving-the-clusters) moves and hides in Edit positions,
[large CC0 materials](https://docs.theprototype.app/materials.md#what-gets-saved-and-where) reach every peer,
[Settings ▸ About ▸ Third-party licences](https://docs.theprototype.app/settings.md#third-party-licences) lists every library the app uses, small
models [skip the optimizer](https://docs.theprototype.app/import-optimize.md#what-happens-on-import), Statistics groups with other windows and a
floating window [drops into a split dock pane](https://docs.theprototype.app/interface.md#splitting-the-dock).

**1.38 — build precisely.** [Measure](https://docs.theprototype.app/measure-align.md#measure) snaps to corners, edges and faces, chains segments
with a running total and the angle between them, and pins dimension labels only you see; [Align, Distribute and Drop to
ground](https://docs.theprototype.app/measure-align.md#align-distribute-and-drop-to-ground) line up a selection from the Properties **Arrange**
section or the object menu's **Transform ▸**, one undo each. The [Asset Browser](https://docs.theprototype.app/free-assets.md) brings free CC0 models,
skies and textures from Poly Haven and materials from ambientCG into your Library, sky and material presets — every
asset keeps its credit. And a Terrain can be [painted with four texture layers](https://docs.theprototype.app/terrain.md#painting-layers) and
[scattered](https://docs.theprototype.app/terrain.md#scatter) with trees, rocks or any Library model.

**1.37 — fast on every device.** [Big models are optimized as they come in](https://docs.theprototype.app/import-optimize.md): over 50k triangles or
with a texture over 2048 px, an import gets a level-of-detail chain and its textures are resized and GPU-compressed
(KTX2/Basis — about an eighth of the texture memory on a Quest), while the original stays in the Library and the toast
offers **Keep original only**. **Settings ▸ Import** holds the defaults, a file's Properties has its own **Import
settings** and **Reimport**, and **Configure Scene ▸ Level of detail** sets one [LOD distance](https://docs.theprototype.app/lod.md#the-scenes-lod-distance)
for the whole scene. Exports get [**Optimize for: For Quest / web**](https://docs.theprototype.app/publish-export.md#optimize-for-quest-web) — a GLTF
becomes a compact `.glb`, a Scene keeps its format with compressed textures and LOD chains. A
[budget chip](https://docs.theprototype.app/performance.md#judge-for-will-it-fit-on-a-quest) beside the toolbar says whether the scene fits a
Quest, a phone or a desktop, and **Statistics ▸ Budget** lists the heaviest objects with what optimizing them would save.
[HEIC / HEIF photos](https://docs.theprototype.app/explorer.md#heic-heif-photos) import as images and textures, and [Race](https://docs.theprototype.app/race.md#in-vr) keeps its
shadows in VR — inside the Quest budget.

**1.36 — your 1.35 review.** Right-click the [Connect bar](https://docs.theprototype.app/controls.md#the-connect-bar) — or press and hold it on a
touch screen — for **Move**, **Pin to top row** / **Float**, **Reset position** and **Reset all**, in or out of Edit
positions; a moved Connect bar stays where you put it. The buttons beside the logo, hidden by default on a computer,
come back from [Edit positions](https://docs.theprototype.app/controls.md#moving-the-clusters): their menu's **Show cluster** turns them on and their
grip moves them like every other cluster. When a sidebar is pinned, unpinned or closed, the logo, the buttons beside
it, the corner buttons, the profile and the Connect bar jump to their new place at once instead of sliding, and the
[profile menu](https://docs.theprototype.app/interface.md#the-main-hud) opens under the profile button wherever it is. Hold <kbd>Ctrl</kbd>
(<kbd>Cmd</kbd> on a Mac) while dragging a floating window to [place it without docking](https://docs.theprototype.app/controls.md#moving-a-floating-window)
— over a sidebar or the dock; docking stays the default, and on touch a docked tab's **Undock into a floating window**
takes a window out. Fixed: switching dock tabs no longer flashes a docked Statistics, Objects, Chat or AI assistant
window full screen for a frame, and the empty dock's tab strip no longer shows a sliver of a tab bar left of its **+**. Under the hood: the
open security alerts are cleared, Node is pinned, and every release ships an SBOM.

**1.35 — your 1.34 review.** A floating window now [moves by any empty part of it](https://docs.theprototype.app/controls.md#floating-windows), not
only its header, and **docks by drag** — onto the dock's tab strip, the bottom edge or either sidebar, with the mouse
and on an unfolded phone by touch; right-click (or press and hold) its header or a group tab for the
[window menu](https://docs.theprototype.app/controls.md#the-window-menu): Dock to bottom, Move to the left / right sidebar, Float, Group with…,
Bring to front, Reset size, Close. <kbd>T</kbd> opens an [empty dock](https://docs.theprototype.app/interface.md#docked-windows) that takes a drop,
and [every **+**](https://docs.theprototype.app/interface.md#the-menus) lists every window: one that is already open is ticked, says where it is and
comes to the front there — no second copy — and <kbd>Ctrl</kbd>- or <kbd>Shift</kbd>-click picks several.
[Sidebars](https://docs.theprototype.app/interface.md#sidebars) get a **+** too, stay open when you empty them, and <kbd>Ctrl</kbd>+<kbd>B</kbd> /
<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> show and hide the left and right sidebar with their tabs kept open. The
[dock splits side by side](https://docs.theprototype.app/interface.md#splitting-the-dock): **Split** puts two windows in one *A / B* tab with a
draggable divider, and splits are remembered. Every docked window — Statistics, Chat and the AI assistant too — stops
at a Full-height sidebar. [Edit positions](https://docs.theprototype.app/controls.md#moving-the-clusters) arranges every button cluster — the toolbar,
both corner stacks, the buttons beside the logo, the top-right group and the Connect bar: drag one anywhere, it snaps
and never overlaps, and **Rotate to vertical** stands the toolbar on the left edge; **Move toolbar** works by touch.
The [Connect bar](https://docs.theprototype.app/controls.md#the-connect-bar) is **Pinned** or **Float**, and a floating one with no room turns
compact. In [focus mode](https://docs.theprototype.app/interface.md#the-viewport-picture-in-picture) a **Viewport** button beside Exit focus shows or
hides the 3D preview, and the choice is remembered; [Settings](https://docs.theprototype.app/settings.md) no longer closes your sidebars or docked
windows. Fixed: a [Profiler](https://docs.theprototype.app/profiler.md) selection counts exactly the frames you picked, an invite link to a server
that cannot be reached [puts you back online](https://docs.theprototype.app/connection.md#when-things-go-wrong) on your previous server, a big scene
no longer stalls a phone while it opens, and repeated lines in [Copy diagnostics](https://docs.theprototype.app/connection.md#diagnostics-you-can-copy)
are counted (×N).

**1.34 — your 1.33 review.** Right-click any value in Properties or Configure Scene (press and hold on a touch screen)
to [copy, paste or reset it](https://docs.theprototype.app/controls.md#copy-paste-and-reset-values) — one number, a whole vector or just its X, Y or
Z, a colour, a choice, or a whole section from its header (also *Copy as JSON*); <kbd>Ctrl</kbd>+<kbd>C</kbd> /
<kbd>Ctrl</kbd>+<kbd>V</kbd> over a field skips the menu, a section pastes to every selected object, and every paste is
one undo. It is plain text, so `1, 2, 3`, `Vector3(1, 2, 3)`, `#ff8800` and JSON all paste back. Sidebar tabs get an
**×**, a [right-click menu](https://docs.theprototype.app/interface.md#sidebars) and sideways scrolling; [drag a tab](https://docs.theprototype.app/interface.md#dragging-a-tab)
into the 3D view to float it, onto the dock or onto the other side, with every drop highlighted first. [Any
window](https://docs.theprototype.app/interface.md#any-window-in-a-sidebar) — Node editor, Code, Explorer, Statistics… — can live in a sidebar, with
no second header, and the [header lock](https://docs.theprototype.app/interface.md#panel-headers) sits beside Full height. Toolbar buttons that do not
fit fold into a [**»** menu](https://docs.theprototype.app/controls.md#when-the-buttons-do-not-fit) and come back by themselves; a right-click
anywhere on the toolbar opens its menu; the [**…** button](https://docs.theprototype.app/controls.md#the-button) and the
[Connect bar](https://docs.theprototype.app/controls.md#the-connect-bar) can be hidden, and the Connect bar takes its own row only when the top is
full. The toolbar [keeps clear of full-height sidebars](https://docs.theprototype.app/controls.md#the-toolbar-and-sidebars), and with a mouse
[Edit positions](https://docs.theprototype.app/controls.md#edit-positions) arranges the row beside the logo too. [Focus mode](https://docs.theprototype.app/interface.md#focus-mode)
on a docked window now fills the whole window while the sidebars step aside, and the 3D view stays with you as a live,
resizable [picture-in-picture](https://docs.theprototype.app/interface.md#the-viewport-picture-in-picture) you can orbit, select in and transform
with <kbd>W</kbd> / <kbd>E</kbd> / <kbd>R</kbd>. The [camera preview](https://docs.theprototype.app/camera.md#camera-objects) resizes too. On a phone
[Statistics is a dock tab](https://docs.theprototype.app/interface.md#the-dock-on-a-phone), and the tip in More goes away once you have arranged the
bar (**Settings ▸ Interface ▸ Reset tips** brings it back).

**1.33 — your 1.32 review.** On a computer each side of the screen has [one sidebar](https://docs.theprototype.app/interface.md#sidebars), and
Configure Scene, Properties, Objects and any window you dock to an edge are its **tabs** — opening one brings its tab
forward instead of a second column. Drag a tab to the other side to dock it there, and the **↕** button runs a sidebar
from the top edge to the bottom. A lock in the Properties and Configure Scene headers lets the name and *Filter
properties* [scroll away](https://docs.theprototype.app/interface.md#panel-headers). On a phone you [arrange the bottom bar from More](https://docs.theprototype.app/interface.md#the-phone-bar-and-more):
press and hold any item and drag it onto the bar, along it or off it — Play too — up to seven items, with Inspect, Move,
Rotate, Scale, Statistics, Tools & View and Focus mode all placeable, and **Show** switches for the selection toolbar,
the dock's tab row and the grab handle; *Edit bar…* is gone and a 1.32 bar carries over. [Every floating
window docks](https://docs.theprototype.app/interface.md#docked-windows) by dropping it on the dock's tab row — Objects, Statistics, the Live profiler,
Chat and the AI assistant too — and floating windows can overlap the dock. [Focus mode](https://docs.theprototype.app/interface.md#focus-mode)
(<kbd>Ctrl</kbd>+<kbd>Space</kbd>) gives the screen to the 3D view or to the docked window under the pointer;
<kbd>Esc</kbd> brings everything back. [Edit positions](https://docs.theprototype.app/controls.md#edit-positions) now reaches the top-right icons
and the touch tools, with up to four buttons a corner; **Lift corner buttons above docked panels** joins the
[toolbar's menu](https://docs.theprototype.app/controls.md#the-toolbar), and [workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts) keep the toolbar —
the desktop one and the phone bar separately. Configure Scene starts with a [Quality preset](https://docs.theprototype.app/performance.md#the-quality-preset)
(Auto / High / Medium / Low, this device), the auto-quality notice is [one card](https://docs.theprototype.app/performance.md#when-quality-is-lowered-for-you)
instead of a stack, the unsaved-scene notice no longer flickers while a peer edits, and
[Save options](https://docs.theprototype.app/saving.md#save-options) open full screen on a phone.

**1.32 — your 1.31 review, fixed.** On a phone every sheet has [one grab bar](https://docs.theprototype.app/interface.md#sheets-on-a-phone): drag
it to resize the sheet, swipe it down to close it, and no sheet covers **Play**. **Customize character** and **Profile
settings** open again from the profile menu, and in the Explorer you [press and hold](https://docs.theprototype.app/explorer.md#on-a-phone) a file
or folder for its actions. [Docked windows](https://docs.theprototype.app/interface.md#docked-windows) close from their tab; **Undock** sits beside
*Minimize the dock* (**Settings ▸ Interface ▸ Windows & chrome ▸ Undock button** can take every tab out as one
window), a floating window with tabs can **Dock all tabs**, a tab dragged onto a floating window joins it, and the
phone's **+** opens a **Windows** sheet. Long names stay on one line, and **Layouts** is a regular dialog (a dock tab on a phone). Automatic
quality no longer switches water refraction and the rest off and on, and says what it lowered
[once, with **Keep full quality**](https://docs.theprototype.app/performance.md#when-quality-is-lowered-for-you). A big photo now
[becomes a texture](https://docs.theprototype.app/image-editor.md#big-photos-as-textures) instead of being refused, and the new
[Image editor](https://docs.theprototype.app/image-editor.md) crops, rotates, resizes and adjusts a picture and updates its textures for everyone.
**Templates ▸ Examples ▸ Aquarium** is a reef from the new [Aquarium Kit](https://docs.theprototype.app/packs.md#aquarium-kit-132), swimming with
four new motion nodes — [Follow Path](https://docs.theprototype.app/nodes/followpath.md), [Wander](https://docs.theprototype.app/nodes/wander.md),
[Orient to Velocity](https://docs.theprototype.app/nodes/orientvelocity.md) and [Body Wave](https://docs.theprototype.app/nodes/bodywave.md) — with a
[Fish scales](https://docs.theprototype.app/materials.md#fish-scales-and-the-look-tier) preset. LOD groups no longer stay on their first level in
scenes with water.

**…and from your review of the 1.32 preview.** Right-click (or press and hold) a toolbar button ▸
[Edit positions](https://docs.theprototype.app/controls.md#edit-positions) to drag the toolbar and corner buttons into place — **−** removes, **+**
adds, **✓** applies. On a phone the [selection toolbar](https://docs.theprototype.app/interface.md#the-selection-toolbar)'s **Inspect** opens *and
closes* the properties, a tap on a selected object deselects it, adding an object no longer opens the properties, and
[Interact](https://docs.theprototype.app/controls.md#edit-and-interact) gives your selection back when you leave it and
[carries things](https://docs.theprototype.app/physics.md#carrying-things-in-interact) from the point you grabbed. Phone sheets
[pull down to close](https://docs.theprototype.app/interface.md#sheets-on-a-phone) from their list, the main menu closes on a press outside it, and a
note steps through [all the notes](https://docs.theprototype.app/notifications.md#adding-a-note). Tabbed windows drag by touch, and on a computer you
can [drop a window onto the dock's tab bar](https://docs.theprototype.app/interface.md#docked-windows) exactly where you want it; the dock's **+**
lists every window, the [Image editor](https://docs.theprototype.app/image-editor.md#in-the-dock) included. **Customize character** opens a
[studio](https://docs.theprototype.app/avatars.md#the-studio) around your character, and **Surprise me** deals a new look on every press.
[Dialogs](https://docs.theprototype.app/interface.md#dialogs) cover the whole screen, and questions — *Delete flow*, *Restore previous session?* —
are dialogs instead of toasts. The connection pill shows a [coloured dot](https://docs.theprototype.app/connection.md#the-status-dot), and
reconnecting after a tab switch no longer toasts. The node editor has a one-line
[breadcrumb bar](https://docs.theprototype.app/node-editor.md#the-breadcrumb-bar), and the Profiler a [Details and Settings](https://docs.theprototype.app/profiler.md#details-and-settings)
sidebar and a resizable split. And from the second look at the preview:

- On a phone, **Properties, Objects, Notes, Configure Scene and Layouts** are [tabs of the bottom dock](https://docs.theprototype.app/interface.md#the-dock-on-a-phone)
  beside the Explorer, instead of drawers behind it. **Inspect** brings Properties to the front, nothing covers **Play**,
  and unfolding the phone puts each panel back in its sidebar or window — folding brings the tabs back.
- Tapping the bottom-bar button of the view on screen [minimizes the dock](https://docs.theprototype.app/interface.md#on-a-phone); the main menu closes
  as Configure Scene opens on a phone (on a computer it stays open).
- **More** can come off the phone's bottom bar, and **Play** can move along it. Play starts as plain Play on a phone;
  pick VR or AR from its press-and-hold menu and its icon follows.
- The selection toolbar follows a sheet as you resize it, without lagging behind, and the profile sheet no longer repeats
  your picture.
- The phone's Connect chip says **Connected**, **Connecting…** or **Offline** beside the [dot](https://docs.theprototype.app/connection.md#the-status-dot)
  when there is room.
- The [peers panel](https://docs.theprototype.app/connection.md#who-is-here-the-peers-panel) is wider, one row per person; on a phone it is a sheet like
  the notifications.
- The main menu's [Project section](https://docs.theprototype.app/interface.md#the-main-menus-project-actions) has a compact two-column layout —
  **New from template…**, **Load** | **Save ▾**, **Import** | **Export…** — and **▾** opens one
  [Save options](https://docs.theprototype.app/saving.md#save-options) dialog. A phone keeps the list; **Settings ▸ Interface ▸ Project actions** switches.
- [Settings rows](https://docs.theprototype.app/settings.md#reading-a-row) keep a switch, a short list, a colour or a button beside their name again, and
  stack only what cannot fit.
- [Modules](https://docs.theprototype.app/modules.md#the-modules-manager) on a phone keep their buttons to the right and expand a long description on a
  tap. In Browse, install several at once: each card says **Installing…** until it is done, and a failed one says why with
  **Retry**.

**1.31 — drag to place.** Drag any object from [Explorer ▸ Packs or ▸ Library](https://docs.theprototype.app/explorer.md#placing-objects) onto the
viewport and a ghost shows where it will land and how big it is — width × depth × height in metres beside the
pointer, the real model when it is already loaded and light enough, its box otherwise. <kbd>R</kbd> or the wheel turns
it, <kbd>Alt</kbd> drops it at the camera's focus, <kbd>Esc</kbd> or dropping back on the Explorer places nothing, and
a drop is one undo step that everyone sees. On a phone, press and hold a card to drag it. **Settings ▸ Scene ▸
Performance ▸ [Placement preview](https://docs.theprototype.app/explorer.md#the-placement-preview-setting)** picks how detailed the ghost may be. Packs
mark what is downloaded, and a pack item's Delete is now
[Delete cache](https://docs.theprototype.app/explorer.md#downloaded-pack-items-and-delete-cache) — the item stays in the pack.

**1.30 — a calm new look, on a desk and in a pocket.** Every window, menu, dialog, the main HUD and the phone layout
now share [one interface](https://docs.theprototype.app/interface.md): one window header and [one tab strip](https://docs.theprototype.app/interface.md#windows-and-tabs), one menu
style with a [shorter object menu](https://docs.theprototype.app/interface.md#menus) (rare actions one level down, nothing removed), calmer dialogs,
and one accent colour — blue for what you can act on, orange only for Play and live states. The HUD is one glass
toolbar, the [Connect bar collapses to a chip](https://docs.theprototype.app/connection.md#the-connect-panel) once you are connected, toasts stack three
at a time, and <kbd>Ctrl</kbd>+<kbd>K</kbd> opens a [command palette](https://docs.theprototype.app/interface.md#the-command-palette-ctrlk) over every
tool, window, menu and setting. While you play a small [banner](https://docs.theprototype.app/physics.md#play-mode-is-interact-mode) says how to stop
(a scene can hide it or use its own words). [Customize character](https://docs.theprototype.app/avatars.md#customize-character) is a resizable drawer
that puts your view back exactly. On a phone, a [decluttered layout](https://docs.theprototype.app/interface.md#on-a-phone) keeps the logo, a Connect
chip and a bottom bar you can rearrange — Add · Objects · Play · Explorer · More — with windows as bottom sheets that
remember their height. Light and custom [themes](https://docs.theprototype.app/appearance.md) restyle everything. Every shortcut, setting, scrub field
and panel works as before.

**1.29 — groundwork for cloud saves and kept rooms.** Under the hood, the app can now tell the
theprototype.app cloud plugin when the scene changes, fingerprint what is in it, and hand over or open a whole
project — what [cloud saves and rooms that stay open when everyone leaves](https://docs.theprototype.app/community.md) are built on. They switch on
on theprototype.app separately; the open-source app is unchanged. Plugin authors: the new calls are in the
[module SDK](https://docs.theprototype.app/module-sdk.md#for-cloud-plugin-authors-scene-changes-and-whole-projects).

**1.28 — VR + mesh: sculpt and snap the world from the headset, polyline knife, live symmetry, smart unwrap.** In a
headset, radial menu ▸ **Add ▸ Terrain** drops a terrain in front of you and you [sculpt it](https://docs.theprototype.app/vr.md#sculpting-terrain-in-vr)
with the trigger — Raise, Lower, Smooth and Flatten, the brush sized and weighted on the thumbstick. Grabbing the world
with both grips now [turns it in 15° steps and sticks at 1×, 2×, 5× and 10×](https://docs.theprototype.app/vr.md#snapping-the-world-while-you-grab-it)
(**World grab snapping**, on by default), **Scene ▸ Dollhouse** shows the scene as a model on a table so you can
[point into it and stand anywhere](https://docs.theprototype.app/vr.md#dollhouse-teleport), and **Add ▸ Architecture ▸** has the desktop's twelve
[walls, doors, windows and stairs](https://docs.theprototype.app/architecture.md#in-vr). In [Edit Mesh](https://docs.theprototype.app/mesh-editing.md) the knife cuts along a
[polyline](https://docs.theprototype.app/mesh-editing.md#polyline-cuts) — <kbd>Shift</kbd>+click for each corner, <kbd>Enter</kbd> to finish — and
[live symmetry](https://docs.theprototype.app/mesh-editing.md#live-symmetry) mirrors every edit across X, Y or Z as you make it, in one undo step. The
new [Smart unwrap (xatlas)](https://docs.theprototype.app/modules.md#smart-unwrap-xatlas) module adds **Unwrap ▸ Smart (xatlas)** to the
[UV editor](https://docs.theprototype.app/uv-editor.md#smart-unwrap-xatlas): automatic seams, packed with no overlaps.

**1.27 — world + nodes: sky images, architecture, smarter nodes, particles that trail.** A [sky
image](https://docs.theprototype.app/camera.md#sky-images-hdri) (an HDRI) can now be the scene's sky and its light: objects take its colours, shiny
ones reflect it, water mirrors its clouds and the sun sits where the photo's sun is. Pick **Clear sky**, **Meadow**,
**Sunrise**, **Starlight** or **Photo studio**, or upload your own `.hdr` / `.exr`, with Rotation, Image light, Sky blur
and Tone mapping, and a [quality setting](https://docs.theprototype.app/camera.md#sky-image-quality-this-device) for headsets. **Add ▸
[Architecture](https://docs.theprototype.app/architecture.md)** builds walls with doorways and windows, doors and casement windows that open in
Interact and Play for everyone, and straight, L, U and spiral stairs, every number editable in the Inspector.
[Math](https://docs.theprototype.app/nodes/math.md#more-than-two-inputs) and [Gate](https://docs.theprototype.app/nodes/gate.md#more-than-two-inputs) take up to eight inputs, the
[Switcher](https://docs.theprototype.app/nodes/switcher.md#switching-values) passes on the value wired into the selected item, and the new [Camera
Rig](https://docs.theprototype.app/nodes/camerarig.md) node makes a camera object follow or watch something. Particles can be [drawn as streaks,
trails or a ribbon](https://docs.theprototype.app/particles.md#how-particles-are-drawn) and [inherit the emitter's
speed](https://docs.theprototype.app/particles.md#inherit-velocity), with new **Ribbon trail** and **Magic wisps** presets. [Duplicating both
ends of a joint](https://docs.theprototype.app/physics.md#duplicating-jointed-objects) copies the joint, and [detaching one during a
run](https://docs.theprototype.app/physics.md#breaking-a-joint-during-a-simulation) breaks it with sparks. The [Drivable Car](https://docs.theprototype.app/modules.md#drivable-car)
steers with its front wheels, [Blocks](https://docs.theprototype.app/modules.md#blocks) drops a hundred blocks in one draw call, and modules get
[angle motors, joint limits and their own physics world](https://docs.theprototype.app/module-sdk.md#for-module-authors-joints-and-your-own-physics-world).
Every [number field](https://docs.theprototype.app/controls.md#number-fields-and-undo) is one undo step per drag or typed edit, <kbd>Esc</kbd> cancels
typing, and on theprototype.app [What's New](https://docs.theprototype.app/community.md#whats-new-on-theprototypeapp) opens with the cloud's own news.

**1.26 — editor productivity: edit many at once, prefabs that update, material presets, a new Settings.** With
several objects selected, the [Inspector edits them all](https://docs.theprototype.app/controls.md#editing-a-multi-selection): rows that differ show a
dash, setting one sets every object, and one <kbd>Ctrl</kbd>+<kbd>Z</kbd> puts each back to its own value — lights and
the visibility and shadow flags included. The [pivot point](https://docs.theprototype.app/controls.md#the-pivot-of-a-multi-selection) (Median, Active,
Individual, Parent) has a toolbar button, in VR a grip [carries the whole selection](https://docs.theprototype.app/vr.md#grabbing-a-selection), and
[dragging a selection](https://docs.theprototype.app/controls.md#dragging-a-selection-in-the-object-list) in the object list drops it into a group or
under a parent. Placed [prefab copies stay linked](https://docs.theprototype.app/prefabs.md#updating-every-copy): editing the prefab offers to update
every copy, each keeping its own changes, in one undo step for everyone; copies carry their flow graphs, and the
Prefabs tab gets [folders and tags](https://docs.theprototype.app/prefabs.md#folders-and-tags). [Material presets](https://docs.theprototype.app/materials.md) put Wood, Metal,
Plastic, Glass, Stone, Rubber and Neon one click away in the Inspector, and you can save, import and share your own.
[Settings](https://docs.theprototype.app/settings.md) is redesigned — a grouped menu, sub-pages with a breadcrumb, search that shows where each match
lives, a reset per category, **About ▸ Danger zone** and a [Compact density](https://docs.theprototype.app/settings.md#density). Also new:
[workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts) (**Menu ▸ Layouts**), [chat](https://docs.theprototype.app/notifications.md#chat) with @mentions,
emoji shortcodes, an unread badge and history for people who join, [threaded replies on
notes](https://docs.theprototype.app/notifications.md#adding-a-note), [Report a problem](https://docs.theprototype.app/profiler.md#report-a-problem) with a picture you can mark up,
an [Undo toast](https://docs.theprototype.app/notifications.md#undo-after-clear-delete-remove) after Clear scene, Delete, removing a module and
resetting settings, and <kbd>Z</kbd> to [cycle the render mode](https://docs.theprototype.app/camera.md#render-mode-view). [Race](https://docs.theprototype.app/race.md) plays [on a
phone](https://docs.theprototype.app/race.md#on-a-phone) with pedals and [in VR](https://docs.theprototype.app/race.md#in-vr) from the driver's seat, and modules get
[pointer, camera, play-mode and VR-seat hooks](https://docs.theprototype.app/module-sdk.md#for-module-authors-pointer-camera-play-mode-and-vr-seat).
Characters [stand on the floor](https://docs.theprototype.app/avatars.md#feet-on-the-ground) with planted feet, an idle one gets [knocked
off](https://docs.theprototype.app/avatars.md#knocked-off-idle) (stars, a woozy sway, star eyes), and [flying in Play is opt-in](https://docs.theprototype.app/physics.md#flying)
per game — a scene can also remove it.

**1.25 — your feedback, fixed: panels that keep their keys, water that behaves.** [Keys follow the panel you are
in](https://docs.theprototype.app/controls.md#keys-follow-the-panel-you-are-in): <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> no longer fly the
camera from the Explorer, the Inspector, a node's graph view, the HUD editor or any tool window, the panel with the keys
shows an outline, the object list keeps <kbd>Delete</kbd> / <kbd>F</kbd> / <kbd>Ctrl</kbd>+<kbd>D</kbd>, and sliders in
nodes never drag the graph. The [code workspace](https://docs.theprototype.app/code-workspace.md) gains sidebars — Open editors and a searchable
Project tree (<kbd>Ctrl</kbd>+<kbd>B</kbd>); Outline, Problems, Bound nodes and Find in files
(<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>) — plus a scrolling tab
strip, <kbd>Ctrl</kbd>+<kbd>P</kbd> quick open, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd> go to symbol and a guard
before closing unsaved code, and a game's [Player has code](https://docs.theprototype.app/code-workspace.md#the-players-code) you can open and save.
The [node editor](https://docs.theprototype.app/node-editor.md#where-it-opens) opens with the whole graph in view, or where you left it (saved with
the scene); [Tidy graph](https://docs.theprototype.app/node-editor.md#tidy-graph) (<kbd>L</kbd>, <kbd>Shift</kbd>+<kbd>L</kbd>) lays a graph out in one
undo step, and [every game's Main graph](https://docs.theprototype.app/games.md#tidy-main-graphs) is tidied. A click now selects [what is inside or
behind water](https://docs.theprototype.app/controls.md#inside-and-behind-water), <kbd>Alt</kbd>+click cycles everything under the cursor, and
**ping moved to <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+click**; opening a scene while another is loading [always gives you the
newest one](https://docs.theprototype.app/saving.md#opening-another-scene-and-modules). Things under water [rise or sink by their
density](https://docs.theprototype.app/physics.md#things-float), every [water setting](https://docs.theprototype.app/water.md#making-water) works on every preset, scenes can [start
their simulation on load](https://docs.theprototype.app/physics.md#start-simulation-on-load) with one Reset / Pause for everything, and water gains
visible bubble emitters, [pour emitters](https://docs.theprototype.app/water.md#pour-emitters), [spilling fluid tanks](https://docs.theprototype.app/simulation.md#spilling) and a
lighter look on phones that still bends the light. New: [Fluids](https://docs.theprototype.app/fluids.md) — **Add ▸ Water ▸ Fluid** pours real particle
water, **Flow path** makes rivers, chutes and pipes, the **Rotate / Motor** and **Float Along Flow** nodes turn wheels
and float boats, and the **Water works** example runs a closed water loop. Also fixed: an old game scene with two
modules no longer opens with its two Code link cards on top of each other, and particle fluid no longer tunnels through
thin walls under pressure.

**1.24 — characters that walk, a race, and your games' stats.** Everyone in a session is now a
[rigged character](https://docs.theprototype.app/avatars.md) — nine CC0 KayKit adventurers and skeletons that walk, run, strafe and jump with their
camera and reach for their VR controllers — and **Customize Character** (profile menu) is a side panel with a live
preview on yourself: body, head (the character's own, a stylised one or your photo), hat, outfit colour and your ping;
the classic floating head is one click away. **Templates ▸ Games** has a new game, [Race](https://docs.theprototype.app/race.md): up to four players,
three laps round a valley, with laps, speed and grip on the **Race rules** node and a road you reshape by moving its
points. [Edit Mesh](https://docs.theprototype.app/mesh-editing.md) gains slide edges, fill holes (<kbd>F</kbd>), connect (<kbd>J</kbd>) and dissolve
vertices, solidify and separate, mitered bevel corners and rounded vertex bevels, and two meshes can be combined with a
[Boolean](https://docs.theprototype.app/mesh-editing.md#boolean) union, subtract or intersect from the object menu. [Checkpoints](https://docs.theprototype.app/checkpoints.md)
(<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>) keep named and automatic versions of your scene on this device, with a
timeline that restores, compares, notes and pins them, and [Settings](https://docs.theprototype.app/controls.md#the-settings-window) is a window with a
section sidebar. **Tools ▸ [Recording…](https://docs.theprototype.app/recording.md)** films a turntable or a flythrough as a webm, and
[Publish / Export ▸ Community gallery](https://docs.theprototype.app/publish-export.md#the-community-gallery-tab) builds a gallery submission for GitHub.
Every game keeps [one permanent id](https://docs.theprototype.app/community.md#one-game-one-count), so re-exports and the play link count as one game in
**Your games & stats**; community cards, play links and the pause menu get [hearts](https://docs.theprototype.app/community.md#hearts), and the
community browser a **Mine** filter. In a headset a game's HUD [floats in front of you](https://docs.theprototype.app/vr.md#the-game-hud-in-a-headset)
as laid out on the desktop, **Tools ▸ AI** opens an [AI chat panel](https://docs.theprototype.app/vr.md#the-ai-assistant-in-vr) you can talk to, the
assistant gets [voice typing](https://docs.theprototype.app/ai/assistant.md#voice-typing), and the VR keyboard and Settings panel gain punctuation and
a Search tab. Modules can ask [`api.hud.vrHud()`](https://docs.theprototype.app/module-sdk.md#for-module-authors-124) and give their HUD elements a
`vrText`.

**1.23 — readable game logic.** Every rebuilt game's rules are now [one readable script on its Main
graph](https://docs.theprototype.app/game-rules.md) — Mini Golf, Football, Dungeon Realms, The Alchemist's Escape, Sky Run, Target Toss and Marble
Maze — wired to its buttons, HUD, sounds and the kit: tune a number in the node's properties panel, or change the code
and press <kbd>Ctrl</kbd>+<kbd>S</kbd>, and the game plays by your rules on every player's screen, saved with the scene.
The scene's graph is the [Main graph](https://docs.theprototype.app/main-graph.md), and opening an older game adds links to the code that runs it.
Every node's properties are in the node editor's side panel (Script inputs, Behaviour params, module nodes), and a
double-click opens any node's code — module code read-only, with **Make editable copy** for nodes bound to it. The
[code workspace](https://docs.theprototype.app/code-workspace.md) puts scripts, behaviours, script files, module sources and the graph as JSON in
tabs; <kbd>Ctrl</kbd>+<kbd>S</kbd> checks the code and reloads every node that runs it, on every peer, and broken code
never applies. [Script](https://docs.theprototype.app/nodes/script.md) nodes grow the sockets their code uses and get `api.object`, `raycast`, `keys`
and `spawn`; [Math](https://docs.theprototype.app/nodes/math.md) gains pow, sin, cos, abs, round, floor, clamp and negate; and HUD Button, On Game
State and HUD Timer now give a value when wired into a number input. The [node editor](https://docs.theprototype.app/node-editor.md) has its own
keys — shortcuts follow the panel you clicked, so <kbd>C</kbd> opens the chat only from the 3D view — plus groups you
open like folders, markdown notes and frames, right-click menus for the canvas, a node and a selection, mute, collapse,
align and nudge, undo for every edit, and a <kbd>?</kbd> cheat sheet. **Settings ▸ Node types** hides the node types you
never use, groups save and load as `.tpnode` files, and the Edit Mesh keys can be rebound. For modules,
[`api.kit.provide`](https://docs.theprototype.app/module-sdk.md#for-module-and-game-authors-123) lends a game's rules its engine, behaviours get
sockets, and `api.flow.seedGraph` seeds a wired example once.

**1.22 — VR + water.** Any object can be [water](https://docs.theprototype.app/water.md): **Add ▸ Water** makes a tank, a pool or an ocean with waves,
refraction, caustics, foam, underwater fog and bubbles, in nine presets from Pool to Lava and Ice, plus **Rain** and
**Snow** [particle presets](https://docs.theprototype.app/particles.md). [Things float](https://docs.theprototype.app/physics.md#things-float) — or sink, or drift with a river —
and **Add ▸ Simulation ▸ [Fluid tank](https://docs.theprototype.app/simulation.md#fluid-tank)** is a glass box of liquid you can slosh and pour. The
[Jiggle](https://docs.theprototype.app/nodes/jiggle.md) node makes anything lag, wobble and sway. Concave scenery collides as it looks with
[exact mesh colliders](https://docs.theprototype.app/colliders.md#exact-mesh-colliders), **Decompose** keeps a moving arch's openings, and
[collision groups](https://docs.theprototype.app/colliders.md#collision-groups) make ghost walls; On Impact / On Enter / On Exit get
[only with and other](https://docs.theprototype.app/colliders.md#contact-filters-only-with-and-other). In a headset the [radial menu](https://docs.theprototype.app/vr.md#the-radial-menu)
has the desktop's names and icons, [every VR setting](https://docs.theprototype.app/vr.md#vr-settings-reference) is in it, every button can be
[remapped](https://docs.theprototype.app/vr.md#remapping-your-buttons), and seated mode, height, smooth turning and the comfort vignette work everywhere,
not only in games. **Welcome to ThePrototype VR** and a six-step editor tour show newcomers around ([Tours](https://docs.theprototype.app/tours.md)),
and the Quest browser offers **Enter VR** by itself. Opening a scene puts the camera on its [start view](https://docs.theprototype.app/loading.md#start-view)
at once — with **Hold camera until loaded** if you want it kept there — and [Modern placeholders](https://docs.theprototype.app/loading.md#two-looks)
are the default. **Community** joins the profile menu under *Support the project*
([Community](https://docs.theprototype.app/community.md)), and **Templates ▸ Examples** has five new scenes: Aquarium, Pool party, Island ocean, Jelly
room and Fluid tank toy.

**1.21 — quick fixes, publish anywhere**. **Menu ▸ Publish / Export** gathers both ways out: publish to the
community with a play link and QR code that open straight into the game, or [export](https://docs.theprototype.app/publish-export.md) a zip of plain
HTML that plays on itch.io or any static host, or an iframe snippet — every one with the *Made with ThePrototype* badge.
On a phone, games get [touch action buttons](https://docs.theprototype.app/touch-controls.md) you can rearrange and re-skin. A new
[loading placeholder](https://docs.theprototype.app/loading.md) style fills up as each model downloads, can be moved while it waits, and turns red
with **Retry** and **Replace model…** when a file fails. Every [theme](https://docs.theprototype.app/appearance.md) is readable now, Settings has a real
[search](https://docs.theprototype.app/controls.md#keyboard-shortcuts) (names, groups and keywords), menus and panels no longer select text when you
drag ([setting](https://docs.theprototype.app/controls.md#text-selection)), the logo menu fits and scrolls on short and folding phone screens, the
Live profiler moved into the [Profiler tab](https://docs.theprototype.app/profiler.md#watching-a-headset-live), a phone's automatic quality follows its
own refresh rate, hand-set fog keeps its near and far, and Ctrl+D with nothing selected creates nothing.

**1.20 — five new games, measure on the device, build games from a kit.** [Five new games](https://docs.theprototype.app/games.md)
are in the Games tab with no download: The Alchemist's Escape, Marble Maze, Mini Golf, Sky Run and Target Toss. The [Profiler](https://docs.theprototype.app/profiler.md) records
frame time, draw calls and triangles — and, in detail, which objects draw most — against the
Quest budget, compares two recordings, and watches a headset live from the desktop; **Report this
moment** keeps the last 30 seconds when something stutters. Games get a [game kit](https://docs.theprototype.app/game-kit.md)
(rules, rounds, levels, score, pickups, enemies with health and movers) as **Kit:** nodes and as
code, and game logic can be written as a small [behaviour](https://docs.theprototype.app/behaviours.md) file with a live node
view. The [Script node](https://docs.theprototype.app/nodes/script.md) gains typed inputs and outputs, Flow Code shows a graph
as [compact text](https://docs.theprototype.app/node-system.md#flow-code-the-graph-as-text), and modules now
[unload completely](https://docs.theprototype.app/module-sdk.md#new-in-120).

**1.19 — doors that open, scenes that load, games that switch.** Four new [packs](https://docs.theprototype.app/packs.md#the-kits-119)
(Interiors, Town & Market, Interactive, Arcane Study) and two new example levels; doors, lids and levers work in
Interact and Play, and nothing animates by itself any more. Every pack object has [levels of detail](https://docs.theprototype.app/lod.md). Big
scenes load with a progress bar and **Cancel**, opening another scene [asks about the game's modules](https://docs.theprototype.app/saving.md#opening-another-scene-and-modules),
and **Clear scene** can clear the game setup too. A frame counter shows FPS and draw calls.

**1.18 — menus, levels and smooth frames in a headset.** Every game has the same pause menu with per-game Settings and
Levels; in VR the left **X** opens it. The controller laser is easier to see, the radial menu follows the thumbstick,
teleport keeps you inside the play area, and some games let your grips move the world. [Towers](https://docs.theprototype.app/games.md#towers) becomes
twelve levels with stars, the [Stars Room](https://docs.theprototype.app/games.md#stars-room) makes stars with a clap, and three new nodes —
[On Clap](https://docs.theprototype.app/nodes/onclap.md), [Point Grab](https://docs.theprototype.app/nodes/pointgrab.md) and [Game Setting](https://docs.theprototype.app/nodes/gamesetting.md) — build games out
of settings and gestures. A headset starts with lighter quality and [simplifies distant models](https://docs.theprototype.app/lod.md).

**1.17 — games that look finished.** [Edit and Interact](https://docs.theprototype.app/controls.md#edit-and-interact) (the **I** key), click-through
glass, a *Module content* section in the object list, and [Test play](https://docs.theprototype.app/build-a-game.md#test-play) that starts a game from
its menu. Every game got a start screen, best scores saved on the device ([Store Value](https://docs.theprototype.app/nodes/storevalue.md)), game
sounds, music, banners and controller buzz; four kit packs and three walkable levels arrived.

**1.16 — Waves, and one world to keep.** [Waves](https://docs.theprototype.app/games.md#waves) joins the Games tab, the tab shows every game again,
and two people pressing play at once no longer fight over the simulation.

**1.15 — where everyone is.** Every scene card in the Explorer shows [who is in it](https://docs.theprototype.app/explorer.md#the-project-and-the-scene-you-have-open),
with **Join ‹name›**; scenes can be renamed and their files follow; copy and paste a scene to get a new one. Dungeon
Realms and Untangle became games, `?embed=1` hides the editor for [embedding](https://docs.theprototype.app/community.md), and (1.15.1) public rooms
take a [code or a knock](https://docs.theprototype.app/connection.md#public-rooms-theprototypeapp).

**1.14 — heavy models stop being a cliff.** A model is weighed before it lands, and one that
would hurt asks first, with **Reduce** on a background worker as a third way out and
**Restore original model** to take it back. See [Importing files](https://docs.theprototype.app/explorer.md#when-a-model-is-too-heavy).
Football joins Towers and the Stars Room as a [Games-tab template](https://docs.theprototype.app/football.md).

**1.13 — knock it about.** Hit a floating object with your hand and it flies off, with an
[On Hit node](https://docs.theprototype.app/nodes/onhit.md) to react to it; the [Stars Room](https://docs.theprototype.app/build-a-game.md) and
[VR Football](https://docs.theprototype.app/football.md) are built on it. [Scene look](https://docs.theprototype.app/post-processing.md) becomes one
section with post-processing node graphs, materials can be shared between duplicates, and
proportional editing reaches your peers.

**1.12 — hold together.** A connection request now ends rather than hanging, a session has a
[size](https://docs.theprototype.app/connection.md#session-size), the signaling link stops giving up, and a scene too heavy
for your machine [reduces quality or pauses instead of freezing](https://docs.theprototype.app/performance.md) — with a
[Statistics panel](https://docs.theprototype.app/performance.md#the-meter) and a
[diagnostics bundle](https://docs.theprototype.app/connection.md#diagnostics-you-can-copy) you can copy into a bug report.

## Where to go next

**Getting started**

- [Controls](https://docs.theprototype.app/controls.md) — navigation, selection, the transform gizmo, shortcuts and right-click menus.
- [Tours](https://docs.theprototype.app/tours.md) — the editor tour and the VR welcome, and how to replay them.
- [Settings](https://docs.theprototype.app/settings.md) — the grouped menu, search, sub-pages, resetting a category or everything.
- [Connection](https://docs.theprototype.app/connection.md) — invite links, approving peers, and choosing a signaling server.

**Building**

- [Explorer](https://docs.theprototype.app/explorer.md) — your local asset library: import files, organize folders, drag assets into the scene.
- [Packs](https://docs.theprototype.app/packs.md) — ready-made model and audio collections you can browse and import.
- [Prefabs](https://docs.theprototype.app/prefabs.md) — save any object as a reusable asset, update every placed copy, sort them into folders and tags.
- [Material Presets](https://docs.theprototype.app/materials.md) — named surface looks, seven built in, saved and shared with your session.
- [Architecture](https://docs.theprototype.app/architecture.md) — walls with doorways and windows, doors that open, and stairs, all from numbers you can change.
- [Mesh Editing](https://docs.theprototype.app/mesh-editing.md) — vertices, edges and faces: extrude, bevel, polyline knife, loops, and mirroring live or in one go.
- [Snapping](https://docs.theprototype.app/snapping.md) — line things up: grid steps, surfaces, and snapping onto real geometry.
- [UV & Textures](https://docs.theprototype.app/uv-editor.md) — unwrap a model, paint on it, and give parts of it their own materials.
- [Scene Look (Post-processing)](https://docs.theprototype.app/post-processing.md) — grade the finished frame: ambient occlusion, colour, bloom, grain. Saved with the scene and shared with everyone.
- [Animation](https://docs.theprototype.app/animation.md) — keyframe clips with a timeline, curves, markers and onion skin.
- [Physics & Simulation](https://docs.theprototype.app/physics.md) — mass, joints, dropping and throwing objects.
- [Colliders](https://docs.theprototype.app/colliders.md) — collider shapes, exact meshes, decomposition, collision groups and sensors.
- [Particle Effects](https://docs.theprototype.app/particles.md) — dust, smoke, fire, sparkles, rain and snow, drawn as sprites, streaks, trails or ribbons.
- [Water](https://docs.theprototype.app/water.md) — tanks, pools, oceans and lava with waves, refraction, caustics, foam and bubbles.
- [Fluid Tank & Jiggle](https://docs.theprototype.app/simulation.md) — particle liquid you can pour, and springy secondary motion.
- [Fluids](https://docs.theprototype.app/fluids.md) — particle water poured into the scene, rivers, chutes and pipes, and wheels that turn it.
- [Terrain & Sculpting](https://docs.theprototype.app/terrain.md) — add ground and shape it with a brush, on the desktop or in a headset.
- [Saving & Sessions](https://docs.theprototype.app/saving.md) — the `.tpscene` bundle format, GLTF export, sessions and autosave.

**The scene**

- [Camera & View](https://docs.theprototype.app/camera.md) — lens presets, render modes, shadows, the grid, the environment and sky images.
- [Notifications & Notes](https://docs.theprototype.app/notifications.md) — the notification center, scene notes and pinging.
- [Music & Sound](https://docs.theprototype.app/audio.md) — shared background music, spatial sound and voice chat.

**Behavior, AI & more**

- [Node System](https://docs.theprototype.app/node-system.md) — the Flow editor that drives animation, logic and interactivity, plus a [reference page for every node](https://docs.theprototype.app/nodes/slider.md).
- [AI Assistant](https://docs.theprototype.app/ai/assistant.md) — build and edit the scene from a prompt.
- [VR Guide](https://docs.theprototype.app/vr.md) — the full room-scale control and radial-menu map.
- [Modules](https://docs.theprototype.app/modules.md) — enable playable content modules or write your own.
- [Community](https://docs.theprototype.app/community.md) — publish a scene from the app, share its link, play and remix what others made, enter a contest.
