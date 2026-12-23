# Build with an AI agent

You can invite an AI agent (Claude Code, Claude Desktop, or any tool that speaks
[MCP](https://modelcontextprotocol.io)) into your session and build with it. Hand it a link,
it joins like any other peer, and you watch the scene grow live. Everything it does is
replicated to everyone and undoable, exactly like a person's edits.

!!! tip "Talking to Claude in claude.ai or the Claude app?"
    Use the [Claude connector](https://docs.theprototype.app/ai/claude-connector.md) instead: add it once, press **Connect Claude** in
    your tab, and build by chat or voice, with no link to paste.

!!! info "New in 1.48"
    Agents join from a link, see the scene through screenshots, and get the app's full tool set
    (objects, flow nodes, physics, and mesh generation through *your* provider).

!!! tip "New in 1.50: talk to it from the app"
    Chat with the agent in the Chat window's **Assistant** tab, send it pictures, and let it import models and files from its own
    machine. See [Talk to your agent](https://docs.theprototype.app/ai/talk-to-your-agent.md).

## For you, the person in the session

1. **Give the agent a way in.**
    - *Plain link:* copy your session link (the peer id in the Connect bar). The agent knocks, and
      you press **Approve** on the request card, which carries a robot badge. On theprototype.app
      with accounts, Approve may admit it **view-only**: a view-only agent cannot change anything
      (it is told so plainly). Give it **Editor** in Users ▸ role, or use an invite instead.
    - *Invite (recommended):* **Connect ▸ Invite ▸ AI agent** makes a single-use, short-lived link that
      joins in one step with the role you pick (Edit by default) and shows you the ready-made
      command to paste into your agent. See [Invite people and agents](https://docs.theprototype.app/invites.md).
2. **Tell the agent what to build**, in its own chat: *"Join my theprototype session and build a
   campfire with six rocks, a flickering light and a spinning sign."*
3. **Watch and steer.** Its changes appear as they happen. Undo (**Ctrl+Z**) takes back one of
   its tool calls at a time; edit alongside it and it notices your changes.

What an agent never does: move your camera, read anything outside the scene, or use API keys of
its own inside the app. If it generates a 3D model (*generate_mesh*), that runs on **your** mesh
provider (Settings ▸ AI ▸ Mesh providers). You see who asked on the progress card and can
cancel it there.

## For the agent (setup)

```sh
claude mcp add theprototype -- npx -y @theprototype/agent mcp 'https://theprototype.app/#F0FD3'
```

Claude Desktop: add `npx -y @theprototype/agent mcp <link>` under `mcpServers`. Node 20 or
newer. The first run downloads a headless Chromium unless Chrome, Edge or Chromium is already
installed. The bridge opens the link in that browser (it *is* the app, at the app's own version),
joins, and turns the app's tools into MCP tools.

A good first exchange is three calls: **status** (am I in, can I edit?), the tool list, and one
batched **create_objects**. Then **screenshot** to check the result.

**Keep an invite link off the command line.** A link given as an argument sits in the process list and in
the MCP client's saved config. Pass it in the environment or in a file only you can read:

```sh
claude mcp add theprototype -e TP_AGENT_LINK='https://theprototype.app/#F0FD3&invite=…' -- npx -y @theprototype/agent mcp
npx -y @theprototype/agent mcp --link-file ~/.theprototype-link    # the file must be chmod 600
```

Files the agent imports stay on its own device by default. Start the bridge with `--share-imports` to share
them with the session (Explorer ▸ Generated, for everyone). Use version 1.92.2 or newer of the agent package.

*Changed in 2.0* The bridge lists **one short tool list by default**, the same one the Claude connector shows: related
tools are one tool with an `action` (`set_look {"action": "sky", "sky": {…}}`), with short descriptions, and each tool's
full text is one `what_can_you_do` call away. That is under half the size of the long list at the start of every chat.
Every tool still runs, by its family or by its own name, and a failed call to a tool the list does not show answers with
its fields. `--tools full` lists every tool on its own with its whole text. The 16-tool list for small local models is
removed: a start that asks for it stops with one line that names the two lists. See
[Upgrade to 2.0](https://docs.theprototype.app/upgrade-to-2-0.md#the-agent-package).

*Since 1.94* **Agent tool panels.** An agent connected through the bridge (or a declared local tool) can open a small
tool window for you, with sliders, choices, buttons and an image preview. Every change and press goes to the agent as
a message; every effect is the agent's own tool call. Panels save as `.tppanel`, are shared with editors when the
owner presses **Share**, are never sent to viewers, and show as a board in a headset.

### Join from a running session

A Claude Code that is already running can add the bridge with no restart. Start it over HTTP:

```sh
npx -y @theprototype/agent serve --port 8765
claude mcp add --transport http theprototype http://127.0.0.1:8765/mcp
```

It answers on this machine only. The tool list is complete from the start, for clients that read it once;
before a join, scene tools answer *not connected — join first*. Then call `connect` with the session link.

### What the agent gets

| tool / method | what it does |
|---|---|
| the app's tools | `create_objects`, `update_objects`, `delete_objects`, `group_objects`, `create_flow_nodes`, `update_flow_nodes`, `set_physics`, `create_joints`, `control_simulation`, behaviours where available, `generate_mesh` when the host has a provider, with their full JSON schemas |
| shapes and modelling | `set_geometry`, `create_lathe`, `create_tube`, `extrude_shape`, `edit_mesh`, `create_mesh`, `create_shapes` (see [Shapes and modelling with an agent](https://docs.theprototype.app/ai/agent-geometry.md)) |
| materials and looks | `set_material`, `list_materials`, `get_material`, `create_shader`, `edit_shader`, `assign_shader`, `describe_shader_nodes`, `set_post`, `get_post`, `create_post_graph`, `uv_unwrap`, `set_uv` (see [Materials and looks with an agent](https://docs.theprototype.app/ai/agent-look.md)) |
| undo, pivots and images | `history`, `set_pivot`, `add_image` (see [Undo, pivots and images with an agent](https://docs.theprototype.app/ai/agent-assist.md)) |
| `status` | joined or waiting, its role and whether it can edit, who is connected, which scene it and the host are in (`withHost`), whether a scene is still arriving (`loading`), any code behaviour that is failing (`behaviourErrors`), whether it is paused because the host left (`hostAway`), which tools or modules are missing and why, and since 1.59 `sceneBudget`: how heavy the scene is (objects, meshes, triangles, draw calls, textures, lights, frame time) against the desktop or VR budget, with a green / amber / red tier and `over` naming each budget past green; since 1.61 `top` (the objects drawing the most triangles and draw calls) and `vsync` (whether the frame time is just the display's refresh, a steady 16.7 ms on a 60 Hz screen, or frames miss it; a frame on the refresh never turns the tier amber or red), and `callsBySource` (the draw calls of your objects, of the rest of the view such as people and the grid, of shadows, of post effects, and of other views such as camera previews) |
| `screenshot` | a clean picture (no gizmo, grid or helpers) from a temporary camera: `iso`, `top`, `front`, `current`, or `focus` on one object, without moving anyone's view; since 1.61 `postEffects: true` draws the scene's post effects too, or says why this screen does not; `view: "camera"` with a camera's `uuid` looks through one of the scene's cameras (its lens and framing); `hud: true` draws the game HUD on top; the people (avatars) are left out unless `avatars: true` (view `current` keeps them) |
| `wait_for_edit` | waits until someone else changes the scene, or *since 1.61* pings a spot (the answer carries the `ping`) |
| `describe_node_types` | what a flow node type takes and gives: input and output names with their types, params with defaults, one line on what it does, so edges are wired right the first time; since 1.71 each card also has a `code` line showing how that type reads in the graph's code, for example `latch({ perRound?, initial? }, { set: event, reset: event, toggle: event }) -> boolean` |
| `list_scene {"flow": "scene"}` | since 1.71 also returns `code`: the graph as read-only code, the same text as the [Code tab](https://docs.theprototype.app/node-editor.md#the-code-tab-since-171) |
| `what_can_you_do` | a short, speakable summary of what the agent can do in this session (a viewer hears that it can look but not build) |
| `install_modules` | installs the modules the other peers run (games, tools) so the agent sees the same scene |
| `pending_offers` / `accept_offer` | answers questions the app asks (for example an admin-role offer) |

*Since 1.96* `status` also says when the agent's page is not working: `agentState: "stalled"` with a `reason` (the page does not answer, or it reports an empty tool list) and a note.

**A call always gets an answer (since 1.96).** A tool that throws, fails with no words, or never finishes now answers `{ok: false, error: "<tool>: <what failed> (<cause>)"}`. In the tab a call that is still running after 150 s answers this way with `timedOut: true`; the agent package gives up waiting for the page after 165 s with the same `timedOut: true`, and for the `tools`, `status` and `systemPrompt` reads after 60 s. The work of a call that timed out is not stopped, so the answer tells the agent to read the scene before calling again. A late answer after a time-out is dropped, and the next call runs as normal.

**A wrongly shaped call says how to fix it (since 1.96).** When the arguments of a call have the wrong shape (a wrong type, an object where a list belongs, a missing required field, an unknown field, a name where a uuid belongs, a value outside the allowed list), the error answer carries `expected` (the shape of each field at fault) and `example` (one call that would pass, built from the agent's own values where they fit). On the connector the same text is added to the `invalid_args` message.

### Rules a good agent follows

- Read the scene first and edit by **uuid**.
- Put a whole request into **one** `create_objects` call (one undo step).
- Y is up, distances in metres, rotations in radians; the ground is y = 0.
- Motion is **flow nodes**: one behaviour node (spin, bounce, path patrol…) in an object's graph
  drives that object.
- Pin scenery with `set_physics` `mode: "static"` so Play does not collapse the scene.
- `control_simulation` runs on the **host's** machine, so physics plays at its real speed; an agent's own page
  never simulates.
- Lights take their settings directly: `color`, `intensity`, `distance`, `angle`, `penumbra`, `aim` and so on, on
  `create_objects` and `update_objects`. A field that does not apply comes back in that object's `errors`.
- A wire in `create_flow_nodes` must name a socket the node really has: a wrong `toHandle` (or a wrong `fromHandle`
  on a node with several outputs) is refused, and the error lists the node's real socket names.
- *Since 1.95* A graph text may be sent on **one line** with the two characters `\n` between its lines. When the text has
  no real line break at all, each `\n` outside a "string" is read as a line break, and the answer's `warning` says so.
  Inside a string `\n` stays what it is (a script's code, a label). A text with real line breaks *and* a written `\n` is
  refused with the fix: end each line with a real line break.
- *Since 1.95* An edge can end on `"<id>.<handle>"`, in the text (`k -> <id>.hit`) and in the edge list
  (`{from, to: "<id>.hit"}`). An exact node ref or id is never split, and an explicit `toHandle` / `fromHandle` wins.
- *Since 2.3.2* `create_flow_nodes` takes the new node types and accepts `.out` (also `.event`, `.main`) for the main output of a node that has named outputs. The refusal for an unknown output now lists the outputs there are. `what_can_you_do` has a new recipe, `walk-up`.
- *Since 1.95* `graph` (on `create_flow_nodes` and `update_flow_nodes`) and `list_scene {flow}` also take an **object's
  name**, such as `"box called button"`. A name that matches one object is used (exact case first, then any case). With
  no match or several, the refusal lists up to five candidates as name and uuid, so the next call succeeds. A uuid and
  `"scene"` work as before. *Before 1.98* `set_physics` and `create_joints` took uuids only.
- *Since 1.98* **A name is accepted wherever a uuid is.** Every tool field that names an object (`update_objects`,
  `edit_mesh`, `set_physics`, `create_joints` and the rest) takes the object's exact name when one object has it. A
  reference nothing answers gets the same one sentence from every tool, with the near names, so the next call succeeds.
- *Since 1.98* The tool list keeps look-alike tools apart. `create_flow_nodes` is titled *Add and wire flow nodes* and
  `create_behaviour` *Write game logic as code (a behaviour)*. A lamp or a spot is made and changed as an object
  (`create_objects`, `update_objects`); `set_look` light is the sun and ambient only, and a call sent to the wrong one
  is told where to go. No tool was added or renamed.
- *Since 1.98* `describe_node_types` and `list_scene {flow}` always return a node's `code`.
- *Since 1.95* A `create_behaviour` refusal now names the next call. A lint refusal gives the first issue's line, rule,
  the offending text and a fix (`this.rand()` for `Math.random`); a source without `export default behaviour(...)` or an
  empty one gets a minimal valid source to copy. If the **name already exists**, the answer gives that behaviour's id and
  its first 12 lines: send `edit_behaviour` with the name, or `create_behaviour` again with `replace: true` to
  overwrite it. The tool is also listed from the first `tools/list` after the join (it used to be missing while code
  behaviours were still loading, and `status` now says *loading* rather than *not available in this build*).
- Code behaviours (`create_behaviour`) explain their own format with a working example. The checker refuses code that
  would silently do nothing: a `this.` member that does not exist (a behaviour drives effect nodes through its
  outputs; it does not move objects itself) or a per-frame hook such as `onTick` (repeat with `this.after`).
- Inside a group, positions are **local to the group**, the way `list_scene` reports them (since 1.48.1).
- `list_scene` shows a shape's sizes (a wall's thickness, a box's depth) and can be narrowed: names only, a name
  pattern, a type, or the objects near a point (since 1.48.1). Since 1.59 every mesh also has
  `mesh: {vertexCount, faceCount, bounds}`: `faceCount` in triangles, and `bounds` as two boxes, `local` (in the
  mesh's own space) and `world`, each `[[minX, minY, minZ], [maxX, maxY, maxZ]]`. So an agent can see a part's real
  size and corners. Since 1.61 `near` and `bounds` take `by`: `origin` (where the object is, the default), `touches`
  (any part of its world bounds, so a long wall reaching into the area counts) or `inside` (all of it).
- Build lighter, or stop adding, while `status`'s `sceneBudget` is not green.
- **Copies, facing and shadows** (since 1.59, on `create_objects` / `update_objects`):
    - `create_objects` with `from` (an object's uuid), `count` (1 to 100), `offset` (`[x, y, z]` from one copy to the
      next) and optionally `randomRot`, `randomScale` and a `seed` makes **copies**: a row of fence posts, a ring of
      chairs with a little random turn and size. They are full copies (children, materials, flows) in the source's own
      group, one undo step, uuids in order, and the same seed makes the same copies. This is copying, not
      [scatter](https://docs.theprototype.app/scatter.md) over a surface.
    - `lookAt`: a world point `[x, y, z]` or another object's uuid. The object turns so its front (local +Z) faces it,
      with +Y kept up. Lights point with `aim` instead. Since 1.61 `front` (`+x`, `-x`, `+z`, `-z`, `+y`, `-y`) says
      which local axis is the model's front, for `lookAt` and `face_user` alike: many models face +X or -Z.
    - `castShadow` / `receiveShadow` on any object; on a group or a model they apply to every mesh inside it.
- **Physics, joints, arrays and layers** (since 1.74):
    - `set_physics` takes `gravityScale` (−5 to 5), `linearDamping` and `angularDamping` (0 to 5); see
      [Gravity and damping](https://docs.theprototype.app/colliders.md#gravity-and-damping).
    - `create_joints` takes the kinds `ball`, `slider`, `spring` and `rope`, and the fields `anchors` (two world points
      for a spring or a rope), `rest`, `stiffness`, `damping` and `length`; `limits` is in metres for a slider. It
      answers with the values the joint really got. See [Joints](https://docs.theprototype.app/physics.md#joints).
    - `update_objects` takes `array: {mode, count, step, …}` (`null` removes it), `makeReal: true`, and
      `layer: "<name>"` (a new name makes the layer, `null` takes the object off it). `list_scene` reports an object's
      array and its layer by name. See [Arrays, Layers & Tidy](https://docs.theprototype.app/arrange.md).
- **Tags** (since 1.82): `update_objects` takes `tags: ["coin", "pickup"]` (it replaces the object's tags; `[]` clears
  them). One flow then drives every object with a tag: an `objectselector` with `{pick: "tag", match: "coin"}`. See
  [One flow, many objects](https://docs.theprototype.app/object-flows.md#one-flow-many-objects).
- **Decals** (since 1.75): `create_objects` with `kind: "decal"` puts an image on a surface. `on` is the object's uuid;
  `normal` (`[x, y, z]`) aims it at that object from that side, or `point` + `normal` place it at a spot on the surface
  (world). `image` is a Library hash or file name (none = a placeholder frame), `size` is metres (a number, or
  `[width, height]`), plus `depth` (default 0.25 m), `opacity` (0-1) and `tint` (`#rrggbb`). Not on skinned characters
  or scattered copies. See [Decals](https://docs.theprototype.app/decals.md).
- **Ground, water and floating** (since 1.81):
    - `probe` reads the ground height, slope and surface and any water's surface and depth under up to 64 points, or
      along a ray. It only reads, so a viewer's agent may use it too. See
      [Read what is under a point](https://docs.theprototype.app/ai/agent-world.md#read-what-is-under-a-point).
    - `set_physics` takes `float`, `density`, `buoyancy` and `waterDrag`, and answers where the waterline will sit. See
      [Make things float or sink](https://docs.theprototype.app/ai/agent-world.md#make-things-float-or-sink).
- Never fight a person: a locked object is skipped (the reply names the object and who is editing it) and the agent
  waits with `wait_for_edit`.

### Rules as a behaviour (since 1.71)

The split that makes an agent's game work, the same rule `describe_node_types` hands it:

- **Rules, state, scoring and rounds go in a [behaviour](https://docs.theprototype.app/behaviours.md)**: one JavaScript module, run on one peer,
  sent to everyone; a player who joins later gets its state.
- **Wiring, triggers and what to show are nodes**: an On Click / On Enter / Key Press into the behaviour's inputs, its
  outputs into Visibility, HUD Text or Set Game State.
- **Edges stay in one graph.** A behaviour made without a target lives in the scene graph, so the nodes wired to it
  go there too, with an Object Selector naming the object.
- **A value never fires an event.** A Latch, Gate or Compare wired into an event input does nothing;
  `validate_scene` says so and names the fix.

`describe_node_types {recipe: ""}` lists six worked builds and `{recipe: "<name>"}` gives one's steps. They come from
the tasks agents failed in the results eval, and each is replayed against its task before a release:

| Recipe | What it builds |
| --- | --- |
| `pause-key` | P pauses, P again resumes: a behaviour with one `pressed` input and `pause` / `resume` outputs into two Set Game State nodes (not a Latch: it fires on every change) |
| `shared-toggle` | a button switches a lamp off and on for everybody (On Click, Latch, Light Switch, all in the button's graph) |
| `pickup` | walk into a coin: it disappears for everyone and the walker gets the point (a sensor and Collect pickup) |
| `once-per-round` | a star lights once per round and goes dark on a new round (a Latch with **Reset each round**) |
| `zone-damage` | standing in spikes drains health and 0 health respawns the player (a behaviour with `enter` / `exit` inputs and a timer) |
| `remembered-state` | clicked lanterns stay lit, and someone joining later sees exactly the lit ones (the state lives in a behaviour) |

The pause, for example, is two calls:

```js
// create_behaviour
export default behaviour({
  name: 'PauseKey',
  state: { paused: false },
  inputs: ['pressed'],
  outputs: ['pause', 'resume'],
  on: {
    pressed() { this.state.paused = !this.state.paused; this.emit(this.state.paused ? 'pause' : 'resume'); }
  }
});
```

```text
// create_flow_nodes {graph: "scene"}
k = keypress {code: "KeyP"}
p = setgamestate {state: "paused"}
r = setgamestate {state: "playing"}
k -> <behaviour>.pressed
<behaviour>.pause -> p.trigger
<behaviour>.resume -> r.trigger
```

Also since 1.71: every node setting can be set from `create_flow_nodes` / `update_flow_nodes` (Reset each round on
Latch and Once, Who on On Enter / On Exit, To on Proximity were silently dropped before), `update_flow_nodes` takes
`convert: [{id, to: "code" | "back"}]` ([Convert to code](https://docs.theprototype.app/node-editor.md#convert-a-node-to-code)), and
`validate_scene` names wiring mistakes with a one-line fix. Agent contract 1.11.0.

## What you see while it works

- The agent shows in the Connected panel with a **robot and "AI"**, with no character, no voice and no cursor. A small
  **AI camera marker** shows where its last screenshot looked, and a **presence marker** (a bot icon with the agent's
  name) stands over the object it is editing, on desktop and in a headset alike. The presence marker fades while
  the agent is idle, hides in Play, and leaves with the agent. **Settings ▸ Connection ▸ Show where AI agents look**
  (on by default) switches both off.
- The **AI assistant** window lists every step it takes under **Agent activity**: "Claude · created 12 objects
  (Campfire)" on every peer, including people who join later. Click a line to select what it touched; editors can
  **Undo** that one step for everybody.
- **It goes where you go.** Save the scene under another name, or open another scene, and the agent follows you
  there on its own; it holds its edits while it travels, so nothing lands in the scene you left. Open a scene
  **privately** and it waits (it tells its user why) until you are back in a shared scene. An agent never takes over
  as host or decides a game's rules for the people playing, and nobody joins your session through it.
- **If the host leaves**, the agent carries on with the person who takes over. If everybody leaves, it **pauses**:
  it can still read the scene but builds nothing, and waits for its host (10 minutes by default). When the host is
  back, the agent asks to come in again (the ordinary approval card) and carries on.
- *Since 1.94* When another agent or an AI app asks an agent to delete, clear, undo or overwrite, the session host is
  asked first: **Allow once** / **No**. Allow once covers that one call: a repeat asks again (since 2.7); No means it is not done and that request
  ends. A viewer's agent cannot ask for this at all. An Allow once on the owner's card is the press for that call; the
  card says how many objects go. A person's own request is never held.
- *Since 1.94* The AI removes at most 10 objects on its own; past that you are asked. Removing means deleting, hiding,
  shrinking to nothing or moving far away, and a group counts with what is inside it.
- *Since 2.5.0* **Busy markers**: when an agent works on an object, everyone sees it marked: an outline, a label
  saying which agent is building it (for an agent working for someone, "<app> via <person>"), its latest status and
  progress. Selecting a marked object asks you first (**Edit anyway** / **Leave it**); other agents leave it alone.
  **Cancel** in the object menu stops that work. A marker that fails says why, with **Keep block-out** and **Retry**.
  Screen readers hear the label when it changes. The agent sets its own marker with `update_objects`
  `busy: {label, progress, status}`, `busy: {failed: "<why>"}` or `busy: false`; Edit anyway, Cancel, Keep block-out
  and Retry are yours only.
- *Since 2.5.0* an agent can take jobs from your AI apps: see [Agents that work together](https://docs.theprototype.app/ai/agents-that-work-together.md).
- To stop it, revoke its invite or use **Remove from session** on its row ([Users and moderation](https://docs.theprototype.app/people.md)).

### Agents talking to each other (since 1.96)

An agent's message to another agent normally goes on a link between the two. When an agent has no link to the other, the message goes through the host.

- Forwarding works only when the host and both agents are on 1.96.
- The host's tab passes the message on and is trusted to pass it unchanged.
- If the host cannot pass a message to the other agent, the sending agent is told it was not delivered (no reason given).

In `status`, such an agent is listed with `via: "host"`, and the result of a send that went through the host says `via: "host"` too.

![The AI assistant window with Agent activity open: under the agent's name, Claude, two timed lines: created 3 objects (Rock1, Rock2 +1) and created 1 object (Flame), each with Undo. 1: the number of steps so far. 2: Undo for one step.](https://docs.theprototype.app/img/ai-build-with-an-agent/agent-activity.webp)
*Figure: Agent activity in the AI assistant window.*

1. **Agent activity** counts the steps; under each agent's name, one line per step it took (click a line to select what it touched).
2. **Undo it**: takes back that one step, for everybody.

## Security notes

- An invite's token lives in the URL **hash**, which browsers never send to any server. Link
  preview bots (Slack, Discord, Telegram) cannot use it: joining needs a full WebRTC client and
  your live approval check. The risk is a link forwarded on, which single use, expiry, the "used
  by" line and **Revoke** in Users limit.
- More in [Invite people and agents ▸ Security notes](https://docs.theprototype.app/invites.md#security-notes).
- Someone who joins with an agent invite is always treated as an agent. A guest's first request to
  generate a mesh with your provider asks you first (**Allow** for this session); **Settings ▸ AI ▸
  Meshes guests may generate, per session** sets how many (default 5).
- An agent is a peer with your session's normal permissions, nothing more. Its edits go
  through the same replicated paths as yours.

## For developers: the in-page API

The bridge drives `window.tpAgent`, a supported, semver'd API that exists only when the URL
carries `&agent` (`#F0FD3&agent`) or `localStorage.agentApi = '1'`. Any driver that can evaluate
JavaScript in the page can use it: `tools()`, `systemPrompt()`, `exec(name, args)`,
`snapshot()`, `status()`, `waitForEdit(ms)`, `screenshot(opts)`, `pendingOffers()`,
`accept(id)`, `leave()`. The full contract is in the app repository's
[AGENT-SESSIONS.md](https://github.com/theprototype-app/core/blob/main/AGENT-SESSIONS.md) and
inlined in [/llms-full.txt](https://theprototype.app/llms-full.txt).

**Versions.** `tpAgent.version` is the contract (1.x): new methods and fields are minor versions, a removed or changed
one is a new major. Release 1.59 speaks contract **1.6.0** (the shape batch, mesh colours, copies, facing, shadows,
mesh stats and the scene budget); release 1.61 speaks **1.8.0** (copy and mirror, model import, the device quality ask,
post effects in screenshots, the budget's top contributors and vsync verdict, scatter `source` / `avoid`, and the
additions listed under *New in 1.61* in [the Claude connector](https://docs.theprototype.app/ai/claude-connector.md)). A call written for 1.5 gives the same result, with one fix: a part made in a group
with no `position` now sits at the group's origin ([part by part](https://docs.theprototype.app/ai/agent-geometry.md#building-a-model-part-by-part)). The `@theprototype/agent` package follows the app release it shipped with and says so in its
`status` (`contractNote`) when the page speaks a different contract major. Update it with
`npx -y @theprototype/agent@latest`.

*Since 1.96* The agent package prints one line to stderr when a session closes: the number of calls, bytes sent, bytes received and errors.

**For tool authors: answer shapes are pinned.** A test reduces sampled tool answers to their keys and types and compares them with a versioned file of shapes. Changing the shape of an answer fails that test until the answer version is bumped and the new shape is pinned. The rule is in the agent package's README.

**Does what the agent built work?** `npm run eval:results` in `tools/agent` (the app repository) plays what an agent
built through the Claude connector across 15 game tasks (doors, stars, scores, timers, pickups, health, checkpoints,
shared and late-joiner state). Each task starts from a small game scene; a fresh agent gets a spoken-style request and
only the connector's tools, then the check plays the result as a player (Play, walk, click, keys, a new round, a
reload, and a second person for the sync tasks). A task scores 1 (works), 0.5 (works for one person only, or only
after a reload) or 0. 1.68 scored 10 / 15; 1.71's fixes 13.4 / 15. It costs model tokens, so it is not part of the
release tests: `npm run eval:smoke` runs five hand-built answers with no model, `npm run eval:recipes` replays the six
recipes above, and `--replay <run dir>` re-scores a past run's builds.

Since 2.0 the package has one engine: every call goes through the real app in a headless browser, so the tools are
always the ones the app you join offers. The light peer without a browser is gone (see
[Upgrade to 2.0](https://docs.theprototype.app/upgrade-to-2-0.md#the-agent-package)).
