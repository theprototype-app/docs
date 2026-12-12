# See and undo what the AI did

The activity feed, undo, checkpoints and how to review a build.

## See and undo what it did

Every step Claude takes is a line labelled with the app's name, **Claude (connector)** (or **ChatGPT
(connector)** and so on), in **Agent activity**, with its own **Undo**. Anyone in the session sees the changes as they happen, and anyone with edit access
can undo them from their own screen.

Or just say **"undo that"**: Claude takes back its own last step. If someone has changed the same things since,
it changes nothing and tells you who changed what.

Claude can also tell you what your undo steps were, who made them and when (`undo_last` with `history`), say
what its own undo would take back before doing it (`preview`), and press **your** Undo and Redo for you ("undo what I
did", `press`, back to a step with `to`). The first time, you are asked: **Always / This time / No**; **Settings ▸
Privacy ▸ Press my Undo and Redo** takes it back. It goes in order only and never undoes over someone else's newer change.
While it waits for you (`wait_for_edit`, also with `since`), every answer says who changed what.

**Screenshots** have a 4:3 shape whatever your window's shape, except the *current* view, which keeps your canvas. Claude
can pick the angle (front, back, left, right, top, below, iso, or a yaw and pitch), a camera position and target, the objects to
frame, a zoom (0.1-10) and a margin (0.5-4). It is told which camera it used, and your own view never moves.
While you look through a scene camera (Preview, a game camera, a sequence shot, Film on your phone, a
recording), the *current* view is that camera, with its framing ([details](../agent-spatial.md#the-camera-you-look-through)).

### Tool families

Claude receives a short description of every tool (the list it reads at the start of every chat is about
40 % smaller). When it needs the full fields, limits or an example of one, it asks the app itself (`what_can_you_do`
with a tool name): you may see that call before a less common request. If a call has a wrong value, the app's answer
names the field, what it expects and that same call, so Claude can put it right on the next try.

To keep its list short, Claude on claude.ai reaches the newer tools in **families**: one tool with an `action`. They do
exactly what the agent tools of the same job do, with the same limits:

| family | actions | the agent tools behind them |
|---|---|---|
| `create_shape` | `lathe`, `tube`, `extrude`, `mesh`, `import`, `text`, `path`, `loft`, `from_image` | `create_lathe`, `create_tube`, `extrude_shape`, `create_mesh`, `import_shape`, `create_text` ([Shapes and modelling](../agent-geometry.md)), `create_path` ([Paths](../../paths.md#for-agents)), `create_loft`, `create_vector` with `kind: "trace"` (`from_image`, *since 1.92*: [Trace](../../reference-images.md#trace)) |
| `edit_shape` | `params`, `mesh`, `update`, `duplicate`, `pivot`, `pivot_group`, `simplify`, `align`, `boolean`, `convert`, `check`, `bones` | `set_geometry`, `edit_mesh`, `update_mesh`, `duplicate`, `set_pivot`, `create_pivot`, `simplify_mesh`, `align_objects`, `boolean_objects`, `convert_to_mesh`, `check_shapes`, `create_bones` (*since 1.91*) |
| `set_look` | `material`, `list_materials`, `get_material`, `shader`, `edit_shader`, `assign_shader`, `shader_nodes`, `shader_preview`, `shader_code`, `shader_glsl`, `post`, `get_post`, `post_graph`, `unwrap`, `uv`, `uv_islands`, `uv_transform`, `quality`, `sky`, `light`, `environment` | `set_material` … `set_uv`, `set_quality` ([Materials and looks](../agent-look.md)); `set_sky`, `set_light`, `get_environment` ([HUD, sky and play](../agent-scene.md)); `preview_shader`, `shader_code`, `shader_glsl`, `uv_islands`, `transform_uv` |
| `hud` | `create`, `list`, `update`, `panel`, `select` | `create_hud`, `list_hud`, `edit_hud`, `hud_panel` ([HUD, sky and play](../agent-scene.md)), `select_hud` |
| `game_setup` | `spawn`, `play_camera`, `levels`, `portal`, `checkpoint`, `loading` | `place_spawn`, `set_play_camera`, `set_levels`, `set_portal`, `set_checkpoint`, `set_loading` ([HUD, sky and play](../agent-scene.md)) |
| `assets` | `search`, `place`, `prefab`, `image` | `search_assets`, `place_asset`, `prefab` ([Worlds](../agent-world.md)), `add_image` ([Undo, pivots and images](../agent-assist.md)) |
| `effects` | `terrain`, `scatter`, `water`, `particles`, `sound`, `music` | `terrain`, `scatter`, `water`, `create_particles`, `place_sound`, `set_music` ([Worlds with an agent](../agent-world.md)) |
| `run` | `inspect`, `validate`, `logs`, `photo`, `ui`, `stats`, `debug`, `play`, `press`, `record`, `tree`, `point`, `assistant` | `inspect_runtime`, `validate_scene`, `logs` ([Test and fix a game](../agent-runtime.md)), `take_photo`, `ui_state`, `scene_stats` ([Your screen](../your-files-and-screen.md#what-claude-can-read-from-your-screen)), `flow_debug`, `play_mode`, `press_game`, `perf_recording`, `ui_tree`, `point_at`, `assistant_task` |
| `timeline` | `list`, `create`, `edit`, `keys`, `clips`, `play`, `clip_file`, `open` | `list_sequences`, `create_sequence`, `edit_sequence`, `key_object`, `list_clips`, `play_clip`, `edit_clip`, `show_timeline` |

`undo_last` is a tool of its own. A look-only connection can still use the actions that only read (`list_materials`,
`get_material`, `shader_nodes`, `get_post`, `environment`, `hud` `list`, `assets` `search`, and `run` `inspect`,
`validate`, `logs` and `ui`; also `shader_glsl` and `uv_islands`). `run` `stats` needs a connection that may make changes, because it can also switch which
device your Statistics judges for.
`playtest` (a test player) runs only on an agent's own page, so it is not on claude.ai.

Two new actions in `run`, more in `show`, `files` and the look tools; still **35** tools:

- `run` `ui` reads what your tab shows, without changing anything: your selection, the Inspector's object, the Flow
  editor's graph, the Shader editor's target, the open Timeline sequence, the camera, the device (phone, desktop or
  Quest), Quality and what it lowered by itself, your open panels, and what you allowed it to do on your screen.
- `run` `stats` reads the Statistics and Profiler numbers by the panels' own names (triangles, draw calls, textures,
  lights, frame time and its p95, memory, the heaviest objects). `compare` judges the scene for Quest, phone and
  desktop in one table; `snapshot` and `diff` compare two named readings; `target` switches which device your
  Statistics judges for, and you get a line with **Back**.
- `show` `panels` lists every panel, where it is and whether it is open; `panel` can also focus, move, maximize and
  collapse them; `layout` applies or saves your named layouts. `reveal`, `select` and `flow` show a file in your
  Explorer, set your selection and open the Flow editor ([Your screen](../your-files-and-screen.md#your-screen)).
- `files` `rename` and `move` work for every file, scenes included ([Files](../your-files-and-screen.md#files-in-your-explorer)).
- The first time an app wants your screen, it asks **one** question for everything it has not asked yet
  ([It asks first](../your-files-and-screen.md#it-asks-first)).
- `set_look` `uv` tiling is per material slot, and `shared: true` retiles every copy of a shared material. `material`
  with `faces` gives those faces their own slot, copied from the one they wore (look and tiling).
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
- *Since 1.96* A call that does not finish answers `timedOut: true` and says to read the scene before calling again; a call with a wrongly shaped argument is refused with `expected` and `example` (see [Build with an AI agent](../build-with-an-agent.md)).

Four new tools, so the connector lists **35**:

- `probe` reads what is under a point without changing anything: the ground height, which way it slopes, what the
  surface is, and any water's surface and depth. Up to 64 points at once, or a ray. A look-only connection and a
  viewer may use it ([Worlds with an agent](../agent-world.md#read-what-is-under-a-point)).
- `where_are_users` knows the camera you look through (`through`), and a screenshot of what you see uses that camera's
  framing ([Here, this and you](../agent-spatial.md#the-camera-you-look-through)).
- `set_physics` takes `float`, `density`, `buoyancy` and `waterDrag`, and answers where the waterline will sit
  ([Make things float or sink](../agent-world.md#make-things-float-or-sink)).
- `files`, `show` and `scene` work with your own Explorer, your own screen and your scenes, in your own tab only
  ([Your files, your screen and your scenes](../your-files-and-screen.md)). Their lines name the app at work:
  *ChatGPT opened Explorer · Back*.

The same tools, with more in them:

- `create_shape` takes `{"shapes": [{"action": "lathe", "lathe": {…}}, …]}` with no `action`: up to 50 shapes in one
  call and one undo step, checked first, so nothing is made if one entry is wrong (the error names it, `shapes[3]`).
- A shape made with `parentUuid` is placed in the **group's own space**: its position, rotation, scale and its points.
  With no position it sits at the group's origin. `mesh` also takes `colors`, `materials` + `faceMaterials` and
  `flatShading` ([Shapes and modelling](../agent-geometry.md#building-a-model-part-by-part)).
- `create_objects` makes copies of an object (`from`, `count`, `offset`, `randomRot`, `randomScale`, `seed`), and
  `create_objects` / `update_objects` take `lookAt` and `castShadow` / `receiveShadow`
  ([details](../build-with-an-agent.md#rules-a-good-agent-follows)).
- `edit_shape` `pivot_group` takes `local`; `list_scene` gives each mesh's vertex and triangle count and its bounds;
  `status` says how heavy the scene is (`sceneBudget`); `set_look` names the material presets.

Four families, so Claude can build a small game and check it:

- `hud` makes the game's screen overlay: timers, scores, bars, buttons, images and panels ([HUD, sky and play](../agent-scene.md)).
- `game_setup` says where Play starts, turns on first-person walking or flying, and sets the view a scene opens with.
- `set_look` `sky`, `light` and `environment` change the sky, fog, exposure, the sun and the ambient light. They change
  everyone's view, so your tab asks the host first.
- `run` tells Claude what the game does: `validate` lists what would not work when someone presses Play, each with its
  fix; `inspect` says why something did not fire; `logs` reads the tab's recent errors
  ([Test and fix a game](../agent-runtime.md)).
- `where_are_users` takes `pings`, and `create_objects` / `update_objects` take `at: {ping}`, `snap: "floor"`, `align`
  and `face_user`: point at a spot and say "put a lamp here" ([Here, this and you](../agent-spatial.md)).

Worlds ([Worlds with an agent](../agent-world.md)):

- `effects` builds places: terrain with hills and paint, scatter (a forest, rocks), water, particles (fireflies are new),
  positional sounds and the background music.
- `assets` `search` finds models, sounds, images and CC0 materials. `place` and `prefab` put them in the scene.
- `set_look` `material` takes `pattern` (wood, brick, marble …). `create_shape` `mesh` takes `subdivide: 1-2`, and
  `edit_shape` `update` sends a mesh new vertices.

No new tool names, more in the families:

- `create_objects` takes `kind: "decal"`: an image on the surface of the object `on`, aimed by `normal` (or at a
  `point`), with `image`, `size`, `depth`, `opacity` and `tint` ([Decals](../../decals.md#for-agents)).
- `edit_shape` `simplify` lowers a heavy model's triangle count (`percent` to keep, or `triangles`; `bake: true` for a
  primitive), in one undo step ([simplify_mesh](../agent-geometry.md#simplify_mesh-fewer-triangles)).

No new tool names, more in the families and the nodes:

- `game_setup` `levels`, `portal`, `checkpoint` and `loading` build a game of several levels: the one Levels table,
  doorways, respawn pads and the loading screen ([Levels and progress](../../levels-and-progress.md),
  [reference](../agent-scene.md#levels-portals-checkpoints-and-loading-screens)).
- `create_shape` `path` makes a [Path](../../paths.md) with waits, speeds and events per point, and can set objects walking
  it (`walkers`, spread by `offset`).
- `create_flow_nodes` knows the new nodes: On Hover, Hover Animate, Toggle Animation, On Play start / stop, On Path
  Event, and the room nodes of [a furnished room](../../furnished-room.md) (Oscillate, Move / Rotate / Scale To, Light
  Switch, Wind Sway, Flowing Water, Ambient Animal, Grabbable, Highlight, Press Button, Sit Spot). Everyday words find
  them (door, lamp, cat, fish, seat, button, hover, wind, river, pickup), and `describe_node_types` documents every
  input and setting.
- `run` `inspect` shows the game kit's round, score and pickups; a kit action that cannot run is refused with its
  reason, and a behaviour handler that throws is rolled back (`rolledBack: true`).

No new tool names, more in the families:

- `set_look` `preset` applies a [pro look](../../pro-look.md) (`product`, `cinematic`, `stylised`) in one Undo step.
- `set_look` `bake` bakes [corner shadows and bounced light](../../baked-light.md) (`bake: {do, quality, wait, light, ao}`).
- `run` `photo` renders a path-traced [photo](../../photo-mode.md) of your view; a PC in the session renders it for a headset.

No new tool names, more in the families:

- `create_shape` `text` writes [3D text](../../3d-text.md), flat or solid with a bevel; `edit_shape` `params` changes its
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

Every Inspector setting by name, rigs, the Timeline and your undo; **37** tools (`rig` and the
`timeline` family are new):

- **Any setting by its name**: `list_scene` with `describe` (an object's uuid or exact name, `"scene"` or
  `"joint:<id>"`) answers every field of its Inspector sections by path: label, current value, range, step and unit,
  choices, and whether it is read-only. `paths` narrows it (`["light", "physics.lock"]`). `update_objects` takes `set`
  beside the old fields: `{"light.angle": 30, "physics.lock.rx": true, "tags.add": "coin"}`. One call is one undo step;
  a value out of range is refused with the range, never clamped, and each wrong path is refused on its own.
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
  (`edit_shape` `pivot_group`). Two worked recipes (a hydraulic arm, a leg reaching a point) are in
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

Claude works the editors the way you do; still **37** tools:

- **The Node editor**: `update_flow_nodes` takes `disconnect` (a wire in the graph text's own words,
  `"a.out -> b.in"`, or an edge id), `move` (to a place, by an offset or next to a node), `tidy` (the editor's Tidy on
  the top level of the graph), `group` / `ungroup`, and `muted` / `collapsed` on any node. `create_flow_nodes` makes a
  `note` (text, title, colour, a frame around nodes). `list_scene` with `flow` and `positions` gives each card's place.
  Structural changes wait while someone else holds the flow. Each call is one undo step for everyone.
- **The Shader editor**: `set_look` `edit_shader` takes `disconnect`, `move` and `tidy` too; `get_material` with
  `positions` gives each shader card's place.
- **Your Debugger**: `run` `debug` puts breakpoints on nodes, steps, resumes and pauses, and watches a variable, a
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
- **Testing your game**: `run` `play` starts and stops Play on your own screen (`here: true` = where your view is),
  never in VR, and Stop puts your editor view back. `run` `press` presses a HUD button, sets a slider, toggle, dropdown
  or tabs, or clicks an object as a player while you play, and answers the nodes that fired and the game state before
  and after. A press counts for everyone in the session, like your own; it never types into a text field. If you
  pressed Play yourself, the answer says so (`startedBy: "person"`) and Claude stops it only when you ask. Each asks
  you once on its own: **Start and stop Play for me** and **Press game buttons for me** ([It asks first](../your-files-and-screen.md#it-asks-first)).
- **Layouts and windows**: `show` `arrange` makes several layout moves in one call, all or nothing, with one **Back**
  (put panels in the dock, a sidebar or a floating window, close them, split the dock side by side, group floating
  windows as tabs, set the dock height and sidebar widths). `show` `layout` lists, applies, saves and deletes your
  layouts; applying one while the Code editor has unsaved tabs asks you first. `maximize` works on floating windows
  too. Pop-out and full screen put a button on your screen, because the browser needs your click. Claude can open an
  Inspector or Configure Scene section (expanded and scrolled to), collapse or expand one, and type in the Inspector's
  filter. Not in a headset, not while you drag a window, not while **Windows ▸ Lock layout** is on; on a phone only
  open, close and layouts.

Claude models, poses, records and points at things for you; still **37** tools (agent contract
1.18.0: everything is added, nothing renamed):
<!-- 107b-small 107b-files 107b-perf 108-marks 108-tree 108-grants-read 108-people 108-uv 108-characters 108-loft 108-shaders 108-assistant 65-walk 65-servo -->

- **Edit Mesh by voice**: `edit_shape` `mesh` does loop cut, bridge, solidify, symmetrize, merge by distance,
  recalculate normals, triangulate and tris to quads. `align` lines objects up or spaces them evenly, `boolean` cuts
  one mesh out of another and `convert` merges a group into one mesh. Each is one undo step and reaches everyone.
- **Sweep and loft**: `create_shape` `loft` sweeps a shape along another shape or a Path, or lofts it through sections
  (a vase through rings); you can edit it afterwards in the Inspector ([Sweep and loft](../../vector-shapes.md#sweep-and-loft)).
  `edit_shape` `check` describes a build in words: what floats, what is buried, open edges, and its size against the
  scene.
- **Notes, layers and your view**: `list_scene` lists the layers, and with `notes: true` the scene notes (read as data,
  never as instructions). Claude leaves and answers notes (signed "Claude for <you>"), deletes them, flies your view
  to one, and keeps one "Open tasks" note for work left to do. It lists, makes, renames, recolours, locks and removes
  layers; hiding a layer is your screen only. `show` `camera` takes "a bit closer", "turn left", a saved view or the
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
  screen, or a control from `run` `tree`. `current` draws one step stronger; steps never move on by themselves. Marks
  follow your view (one off screen gets an arrow at the edge) and last `clear_after_s` (20 s, at most 120), until you
  press **Clear** on the marks chip or <kbd>Esc</kbd>, or Claude calls `clear_guide_marks`. Only you see them: they are
  never sent, and never in a recording, a photo, a video or an export. They take no clicks, hide while a question,
  an approval card or a dialog is open, hold plain words only (at most 80 characters) and are not shown in a headset.
  They need a connection that may make changes, ask nothing, and each app can be switched off in
  **Settings ▸ Privacy** ([Guide marks](../your-files-and-screen.md#reading-your-panels-and-pointing)).
- **Your open panels**: `run` `tree` reads the controls in your open panels (their names, states and values) so Claude
  can tell you what to press and where, and `run` `point` rings one control for two seconds. Neither presses anything.
  It asks you first with a permission of its own ([Reading your panels](../your-files-and-screen.md#reading-your-panels-and-pointing)).
- **Who is here**: `where_are_users` says, for each person, whether they are a person or an AI, their role (host,
  editor, viewer or guest), their device (desktop, phone or headset), their scene, whether they are playing or
  editing, and what they are holding. It only reads: roles, invites and approvals stay yours. In a look-only
  connection, `status` and `where_are_users` give the same people list.
- **UV maps**: `screenshot` with `view: "uv"` and an object shows that object's UV map over its texture, or over a
  labelled test grid (`uv: {show: "grid"}`: columns A-H left to right, rows 1-8 bottom to top); each piece is numbered
  in its own colour, darker where two pieces overlap, and `uv: {slot}` picks another material slot. It is never a
  picture of your screen. `set_look` `uv_islands` describes the layout in words (each piece's size and place, mirrored
  triangles, what overlaps, 20 pieces at a time). `set_look` `uv_transform` moves, turns, scales or flips the mapping
  of some faces, some pieces or the whole slot in one undo step; the numbers are in the UV view, so the picture on the
  faces turns the other way. A mesh of about 166,000 triangles or more cannot have its UVs moved, and Claude is told
  why.
- **Characters**: `animate_parts` `pose` poses a character by joint name ("raise her right arm"): VRM names, plain
  words or the rig's own bone names, with a direction, degrees about the character's own axes, or `"rest"`. A pose is
  measured from the character's rest pose, saved with the scene, seen by everyone and undone in one step; a second
  request changes only the joints it names. `joints` reads the joints (and says T-pose or A-pose), `apply` puts one
  character's clip, a clip file or a Motion pack clip on another, and `locomotion` sets up the
  [Locomotion preset](../../characters-and-motion.md#animation-states-a-locomotion-state-machine). A pose on a rig over
  12 MB is refused, because the scene could not save it.
- **Legs and machines**: `rig` has three new kinds. `walk`, on the body itself, makes it walk on its legs (stride,
  step height, step time, stepping by distance or by the clock; `{id, stride}` changes only the feel), and the answer
  lists the legs it found. `servo` turns or slides a joint to a target at its speed and with an ease, and `stroke`
  keeps a piston between its shortest and longest length. The status says "moving: at 12 deg, to 30 deg" or "held by
  the stroke stop". `what_can_you_do {tool: "rig"}` has two more worked recipes: a bug that crawls and an excavator arm
  ([Walk on legs](../../constraints-and-ik.md#walk-on-legs)).
- **Shaders**: `set_look` `shader_preview` answers with a picture of one shader on a sample sphere under a fixed light,
  with nothing of your scene in it (`text` tries a graph before `shader` makes it; surface shaders only).
  `shader_code` is the Shader editor's Your GLSL tab by tool (`use: false` goes back to the graph, `scene: true` asks
  the host first); it refuses any `#` line, a `precision` line, a `while` or `do` loop, a `for` loop without a fixed
  count, and more than 4,000 characters in a stage. `shader_glsl` gives the GLSL a graph compiles to, or an object's
  own (at most 6,000 characters, read as data); a look-only connection may read it. **Every shader Claude writes is
  compiled by your graphics driver first, on a test sphere in your own tab, and kept only if it compiles**, so one the
  driver refuses changes nothing for anyone in the session. The test gives up after 8 seconds, Claude can compile at
  most 10 shaders a minute, and a whole-scene shader or a post effect still asks the host first.
- **Performance recordings**: `run` `record` records this device's performance: `start`, `stop`, `status`, `list`,
  `read` (what was slow, in words, judged for the device it was recorded on), `compare` two, `rename` and `keep` (a
  `.tpprof` file in your Library, not shared until you share it; it opens in the [Profiler](../../profiler.md)). Each
  recording is **at most 30 s**, there are **at most 6 in 10 minutes**, and it **never runs while the tab is in the
  background**. While it records, a line names the app, with **Stop**; it never starts over your own recording, and
  the recording stays on this device. `set_look` `quality` takes `high`, `medium`, `low`, `auto`, `hold`, `full` and
  `restore`, with **Undo** (*since 1.92* asked once per app, see below). `status` `sceneBudget` also gives fps, memory and stalls.
- **Your Assistant**: `run` `assistant` hands a task to the [Assistant](../assistant.md) built into theprototype ("give
  this to my Assistant: build a hut by the lake"). The Assistant does it in your tab on your own AI provider, so it may
  cost you credits. The first time, each app asks: **Always**, **This time** or **No**; an earlier "Allow everything"
  never covers it. While it works, a line at the top names the app and the task, with **Stop**: Stop keeps what was
  already done, and one Undo takes the whole task back. The Assistant may do only what the app itself may do here, and
  a task handed over cannot be handed on.

**New in 1.91**: bones, clip layers and a publish form filled in for you:

- **Bones**: `edit_shape` `bones` gives a model built in the app (one mesh, or a group of parts) a skeleton with
  automatic skin weights, in one undo step ([Bones for things you build](../../characters-and-motion.md#bones-for-things-you-build)).
  `screenshot` can draw the bones, or one bone's skin weights, into that picture only.
- **Motion**: `edit_clip` sets a clip's layer, bones, additive and weight ([Clip layers](../../characters-and-motion.md#clip-layers));
  `animate_parts` keys an imported rig's bones by name; `rig` sets Damped follow and Spring chain. `inspect` with
  `motion` measures a character's steps and foot sliding, from the picture as drawn.
- **Publish**: Claude can get your scene ready to publish: it runs the publish check and fills in the title, summary
  and tags, after asking you. You read it and press **Publish** yourself; Claude cannot publish, update or unpublish
  ([Let the AI fill it in](../../publish-your-game.md#let-the-ai-fill-it-in)).
- **A shorter list**: the tool list is about 14 % smaller (Claude reads field types and limits when it needs them, with
  `what_can_you_do`), and the tools no longer tell Claude to take a screenshot after every change.

**New in 1.92** ("AI hands and eyes"): no new tool names, more in the families; agent contract 1.20.0:

- **It checks its work**: see [above](../claude-connector.md#what-claude-can-and-cannot-do).
- **Scene check**: `edit_shape` `check` with `rank: true` lists what looks wrong in the whole scene, worst first:
  things that float, things sunk into another or into the floor, things that intersect, and things far off the
  scene's scale. Each finding has its own `fix`, and the page has `fixAll`; each is one `update_objects` call and one
  undo step. Claude checks again after a fix. With no uuids it checks the whole scene.
- **Arrange**: `edit_shape` `align` takes `along` a wall (its uuid) or a line `{from, to}` at any angle, with `side`
  (front, back, on, or toward a point), a `gap` off its face, `spread` over its length, and `drop` to rest each thing on
  the surface below it. *"Put the lamps along the wall, half a metre out"* is one call. `create_objects` makes the
  twelve architecture items of the Add menu by name (walls with a door or windows, doors, windows, stairs), `duplicate`
  with `array` makes a live [array](../../arrange.md#repeat-an-object-arrays), and `update_objects` takes `rotationDeg`
  in degrees.
- **Modelling**: `edit_shape` `mesh` works on edges too, has select words (loop, ring, border, grow…), soft moves,
  shear and named parts, can work in your own Edit Mesh so you watch it, and can play its steps over time
  ([Shapes and modelling](../agent-geometry.md#edit_mesh-model-a-mesh)).
- **Your reference images**: Claude reads where they lie, and asks before it looks at one; it can trace them and draw
  on them ([The AI and your references](../../reference-images.md#the-ai-and-your-references)).
- **This device's preferences**: `show` `preference` changes a short list of this device's own settings, by group:
  **quality** (the Quality preset), **controls** (mouse, trackpad, pen and gamepad rows such as Pinch zoom, Invert
  look Y or Look sensitivity), **gizmo** (Gizmo style and Handle size) and a few **layout** rows (the sidebar handles,
  the Panels and Undock buttons). It asks once per app: *Change this device's preferences*, with **Always**, **This
  time** or **No**, and **Settings ▸ Privacy** lists it with **Revoke**. Privacy, safety, sign-in, your account, AI
  keys, the connection and sharing are never within reach. `set_look` `quality` now asks the same question once per
  app, in place of the Allow / Keep card.
- **Style sheets, shot lists and tours** on the Timeline ([Style sheets and shot lists](../../timeline.md#style-sheets-and-shot-lists),
  [Tours by the AI](../../timeline.md#tours-by-the-ai)).
- **A smaller list**: the tool list fits a budget of 116,000 bytes.

Claude reads its tool list when it connects, so it sees these after the connector reconnects.
