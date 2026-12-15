---
description: How to move from ThePrototype 1.x to 2.0. What breaks, the old and new AI tool names, the agent package flags, module changes, and what to do about each.
---

# Upgrade to 2.0

2.0 breaks a few things once, on purpose, so that there is one way to do each thing afterwards. Nothing old is kept
as a second name. This page lists every break and what to do about it. For the short tour, see
[What is new in 2.0](whats-new-2-0.md).

## Who needs to do something

| You | What to do |
|---|---|
| Build in the app, alone or with others | Reload once. Everyone in a session must be on 2.0. |
| Talk to a connected AI (claude.ai, voice) | Nothing. The AI reads the new tool list by itself. |
| Keep prompts, notes or skills that name a tool | Change the names in the table [below](#ai-tool-names). |
| Run `@theprototype/agent` | Update the package and check your start line: see [The agent package](#the-agent-package). |
| Wrote a module | Add `sdk: 2` and the `provides` list: see [Modules](#modules). |
| Wrote Script nodes that use `Math.random` or `Date` | Use `random()` and `time`: see [Scene code](#scene-code). |

## Sessions: everyone on 2.0

A 1.x tab and a 2.0 tab cannot share a session. The older tab reads "This session uses a newer version. Reload to
update." and the People list shows who needs to reload. Nothing is exchanged until both are on 2.0. An installed app
or a tab that has been open for days may need one reload.

## Your scenes

You do not convert anything yourself. A scene from 1.x opens in 2.0 and is brought up to date as it opens. The next
save keeps the new form.

- **Math, Compare, Gate, Select, Map Range and Random** become the library nodes of the same name (`std/math`,
  `std/compare`, `std/gate`, `std/select`, `std/maprange`, `std/random`). Place, name, settings and wires stay. The
  values are the same, with two edge cases: a number output is never -0, not-a-number or infinite (it reads 0), and a
  not-a-number value wired into a Gate or into an extra Math input counts as empty.
- **Custom nodes** become code nodes that each hold their own code and controls. There is no shared list of custom node
  definitions any more.
- **The change is one way.** A converted node has no "Convert back".
- **Going back to 1.x is not supported.** An older app opens a 2.0 scene and keeps the library nodes and their wires,
  but it cannot run them, and a scene saved again by the older app loses its copy of the library code.

### Scene code

Code in a scene (Script and code nodes, behaviours, HUD code) gives the same result on every device. It can no longer
call `Math.random`, `Date` or `performance`. A call stops that node with a message that names what to use:

| 1.x | 2.0 |
|---|---|
| `Math.random()` | `random()`: a number from 0 to 1 |
| a value that should stay the same for one thing | `random("name")` |
| `Date.now()`, `performance.now()` | `time`: the shared clock |

## AI tool names

A tool that was renamed answers only to its new name. No old name is kept as an alias. A connected AI reads the list
at the start of every chat, so it needs nothing from you. Change the names where **you** wrote them down: saved
prompts, notes, skills, scripts, tests.

### Renamed

<!-- catalog:renamed -->
| 1.x name | 2.0 name |
|---|---|
| `assistant_task` | `show` |
| `chat_say` | `show` |
| `close_panel` | `panels` |
| `create_pivot` | `set_pivot` |
| `create_shape.import` | `assets.import` |
| `edit_shape.pivot_group` | `edit_shape.pivot` |
| `import_file` | `import_asset` |
| `import_model` | `import_asset` |
| `import_shape` | `import_asset` |
| `list_panels` | `panels` |
| `open_panel` | `panels` |
| `point_at` | `show` |
| `run.assistant` | `show.assistant` |
| `run.debug` | `inspect.debug` |
| `run.inspect` | `inspect.inspect` |
| `run.logs` | `inspect.logs` |
| `run.play` | `play.play` |
| `run.point` | `show.point` |
| `run.press` | `play.press` |
| `run.record` | `inspect.record` |
| `run.say` | `show.say` |
| `run.stats` | `inspect.stats` |
| `run.tree` | `inspect.tree` |
| `run.validate` | `inspect.validate` |
| `save_scene` | `scene` |
| `set_look.unwrap` | `edit_shape.unwrap` |
| `set_look.uv` | `edit_shape.uv` |
| `set_look.uv_islands` | `edit_shape.uv_islands` |
| `set_look.uv_transform` | `edit_shape.uv_transform` |
| `take_photo` | `screenshot` |
| `undo_last` | `history` |
| `update_panel` | `panels` |
| `where_are_users` | `status` |
<!-- /catalog -->

A name with a dot is a family and its action: `run.play` is `run {action: "play"}`.

### Calls that changed shape

The old form of each call is refused. None is kept as an alias.

| 1.x call | 2.0 call |
|---|---|
| `save_scene {name, folder}` | `scene {action: "save", name, folder}` |
| `where_are_users {pings}` | `status {users: true, pings}` |
| `undo_last {}`, `{count}`, `{preview: true}` | `history {action: "undo"}`, with `count` or `preview: true` |
| `undo_last {redo: true}` | `history {action: "redo"}` |
| `undo_last {history: true}`, `{checkpoints: true}` | `history {action: "list"}`, `{action: "list", checkpoints: true}` |
| `undo_last {checkpoint: "name"}`, `{restore: "name"}` | `history {action: "checkpoint", name}`, `{action: "restore", name}` |
| `undo_last {press: "undo"}`, `{press: "redo"}` | `history {action: "undo", person: true}`, `{action: "redo", person: true}` |
| `undo_last {plan}` | `history {action: "plan", plan}` |
| `create_pivot {objects, at}` | `set_pivot {group: true, objects, at}` |
| `create_shape {action: "shapes", shapes}` | `create_shape {shapes}`: a list, with no action |
| `set_look` with `unwrap`, `uv`, `uv_islands`, `uv_transform` | the same four actions on `edit_shape` |
| `take_photo {…}`, `run {action: "photo"}` | `screenshot {mode: "photo", …}` |
| `run {action: "ui"}` | `show {action: "panels"}`: the answer has a `screen` part |
| `chat_say {text}` | `show {action: "say", say: {text}}` |
| `point_at {id}` | `show {action: "point", point: {id}}` |
| `assistant_task {task}` | `show {action: "assistant", assistant: {task}}` |
| `open_panel`, `update_panel`, `close_panel`, `list_panels` | `panels {action: "open"}`, `"update"`, `"close"`, `"list"` |

### `run` is now `inspect` and `play`

Looking and checking (`inspect`, `validate`, `logs`, `stats`, `debug`, `record`, `tree`) are actions of `inspect`.
Acting as a player (`play`, `press`) are actions of `play`. The fields of each action are unchanged.

### `show` takes one object per action

The fields of an action sit in an object named after it:

```json
{ "action": "camera", "camera": { "frame": ["<uuid>"] } }
```

`steps` takes the list itself and `pace` the word. `confirmId` and `wait` stay beside `action`. A field written beside
the action is refused, and the answer says where it goes.

### One import

`import_asset` (through the connector: `assets {action: "import"}`) replaces the three old import tools and the
`import` action of `create_shape`. What the file is is read from its bytes.

- `rotation` is in **radians** for every kind. The old model and file imports took degrees.
- The parent is `parentUuid`. `scale` is a number or `[x, y, z]`.
- A model answers `created`, `parts` and `file`.
- Through the claude.ai connector the import takes model files, as before. Pictures go through
  `assets {action: "image"}`, sounds and skies through `assets {action: "upload"}`.
- A file that is not a model (an image, JSON, a clip, a font) is taken only from a local agent.

### Photos

`screenshot {mode: "photo"}` takes the path-traced photo (`samples`, `seconds`, `denoise`, `save`). With
`video: {sequence}` it films a sequence into the Library. A look-only connection cannot use the photo mode. A photo, a
saved photo and a film need edit rights, and the person is asked before an AI app films in their tab.

### Permission questions

"This time" on the questions "press your Undo and Redo", "start and stop Play" and "press game buttons" now covers that
one call. The next call asks again. An app that started Play can still stop it without a second question.

### Flow nodes

- Ask `describe_node_types {search}` first. For "math", "compare", "gate", "select", "map range" or "random" it answers
  with the library node (`std/math` and so on), and no longer with the old type beside it.
- `create_flow_nodes` places a library node by its id as the type: `{type: "std/math", data: {params: {op: "mul"},
  values: {b: 2}}}`.
- `update_flow_nodes {convert}` is gone. Nodes are converted when the scene opens.
- New library nodes for games: Timer, Pickup and Tally.

## The agent package

Update to the 2.0 package: `npx -y @theprototype/agent@latest mcp`.

| 1.x start line | 2.0 |
|---|---|
| no `--tools` flag | Lists the **short family list** now, the one the Claude connector shows. Every tool still runs, by its family or by its own name. |
| `--tools full` | Unchanged: every tool on its own, with its whole text. |
| `--tools compact` | Still works. It is the same as leaving the flag out. |
| `--tools basic` | **Removed.** The start stops with one line that names the two lists. Use the default list. |
| `--engine wire` | **Removed.** Drop the flag. Every call goes through the real app in a headless browser. |
| `--compat` | **Removed.** It was for apps older than 1.48. Drop the flag. |
| `--peer-server`, `--turn-url`, `--no-turn`, `--id` | **Removed** with the wire engine. |

The optional native dependency and the `peerjs` and `ws` packages are gone from the package, so installing it is
smaller. The [Console Agent](ai/console-agent.md), the light peer without a browser, is gone with the wire engine.

If a model of yours was tuned on the 16-tool list, give it the default list. A failed call to a tool the list does not
show answers with that tool's fields, and `what_can_you_do` has each tool's full text.

## Preference names an AI uses

Five of the device settings a connected AI may change have new names. Your own choices are kept. Only the name an AI
(or your prompt) uses changes.

| 1.x name | 2.0 name | What it is |
|---|---|---|
| `quality` | `quality_preset` | The graphics quality preset |
| `swap_sticks` | `gamepad_swap_sticks` | Swap the left and right gamepad sticks |
| `invert_look_y` | `gamepad_invert_look_y` | Invert the vertical look axis on a gamepad |
| `stick_deadzone` | `gamepad_deadzone` | How far a stick must move before it counts |
| `look_sensitivity` | `gamepad_look_sensitivity` | How fast the gamepad turns the view |

The gizmo style no longer accepts `auto` from an AI. The four styles are `all_in_one`, `touch_puck`, `separate` and
`box`.

## Modules

A module made for 1.x is not loaded in 2.0. You get the notice "needs updating for this version". The scene still
opens, and that module's nodes show as unknown nodes until an updated module is installed.

To update a module:

1. Say `sdk: 2` on the default export.
2. List the flow nodes in a manifest on the default export, `provides: { nodes: [...] }`, in the same node shape the
   built-in nodes use (`inputs`, `outputs`, `params`, `controls`, and `eval` or `run`). The app reads the manifest
   before `register(api)` runs.
3. Remove the four old calls: `registerNodeGroup`, `registerEffect`, `registerValueNode` and `registerNodeDefs`.
4. Check for the sixteen api members that are removed (none was used by a published module).

The steps in full are on the [Module SDK](module-sdk.md) page. The eight built-in modules are already updated.

## Skills and saved prompts

The public agent skills are updated for 2.0 on the day of the release. If you copied a skill earlier, take the new
copy. In your own prompts, the names in [AI tool names](#ai-tool-names) are the ones to change. The quickest check: ask
your AI "what can you do?" and compare the names it lists with the ones in your notes.

## If something does not work

- **"This session uses a newer version"**: reload the tab.
- **A tool call is refused or the tool is not found**: look the name up in [AI tool names](#ai-tool-names) and change
  the saved prompt or script.
- **A module shows "needs updating for this version"**: install the updated module, or update your own.
- **A Script node shows a message about `Math.random` or `Date`**: use `random()` or `time`.
