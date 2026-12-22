# Script

Write a small piece of code: the escape hatch when no built-in node fits. A Script node works
two ways:

- **As an effect** (the default): code that runs every frame on the connected object.
- **With typed sockets** (since 1.20): a small function with named, typed inputs and outputs,
  a value other nodes can read, like a Math or Compare node you wrote yourself.

**Output:** effect (wire into an [Object Selector](https://docs.theprototype.app/nodes/objectselector.md)), or the outputs you
declare.

## Inputs

| Handle | Type | Meaning |
|---|---|---|
| a, b, c | number | optional wired values, readable in code as `data.a`, `data.b`, `data.c` |

A node with [typed sockets](#typed-sockets) has the inputs you declare instead.

## Parameters

| Parameter | Where |
|---|---|
| code | **Edit code** on the card (or a double-click) opens it in the [code workspace](https://docs.theprototype.app/code-workspace.md) |
| inputs / outputs | **Typed sockets…** above the code in the workspace |
| input values | the **ⓘ Params** tab of the node editor's side panel: the value each typed input uses while nothing is wired into it |

Your code receives:

- `object`: the connected THREE object,
- `base`: its logical resting transform `{pos, rot, scale, visible}` (restored before every frame; apply offsets *from* it),
- `data`: this node's data, including wired a/b/c,
- `time`: synced seconds.

Errors show on the card.

## Edit code opens the code workspace

Since 1.23 **Edit code** (or a double-click on the node) opens the script as a tab in the
[code workspace](https://docs.theprototype.app/code-workspace.md), the same place behaviours, script files and module code open. Type,
then press <kbd>Ctrl</kbd>+<kbd>S</kbd> (or **Save**): code that does not parse is **not applied**, the
banner names the line, and the node keeps running its last good version. Tick **Live** on the tab to apply
your edits as you type instead, the way the old Script panel did.

From the same tab, **Save as file** keeps the code as a `.js` file in your Explorer that several nodes can
run, and **Use file…** runs one you already have. A Script node that a module ships bound to its own file
opens read-only, with **Make editable copy**. See [Main graph & node properties](https://docs.theprototype.app/main-graph.md#make-editable-copy).

## Practical example

1. Add a **Script** node and an **Object Selector** targeting your cube; wire Script → Object Selector.
2. Click **Edit code** and enter:
   ```js
   object.position.y = base.pos[1] + Math.sin(time * 2) * 0.5;
   ```
3. The cube bobs, identically on every peer, because the code is a pure function of `base` and `time`.

!!! warning
    Keep scripts deterministic: no `Math.random()`, no accumulating (`rotation.y += …`). Compute everything from `base`, `data` and `time`, or peers will drift apart.

## Runaway and slow scripts

A script cannot freeze the app:

- **A loop that never ends** is stopped after a million iterations in one run, and the card shows a *Script loop limit*
  error.
- **Code that uses too much memory** is stopped with a notice on its node; edit it to run it again. Code you made here may use 256 MB, code that came from elsewhere 32 MB per kit.
- **A script that is slow every frame** (more than about 8 ms, for half a second in a row) is paused, with a
  *paused: too slow* badge on the card, so the rest of the scene keeps its frame rate. Editing its code starts it again.

If a scene's scripts hang so badly that the editor never gets a frame, open it in [safe mode](https://docs.theprototype.app/node-system.md#safe-mode).

## Where your code runs

*Since 1.43.1.* Scripts run in a **sandbox** (a separate JavaScript engine, not the app page) so a scene you open
from someone else cannot read your keys or your sign-in, or send anything off your device
([Security](https://docs.theprototype.app/security.md)). What that means for your code:

- `object` is a **view** of the object: `uuid`, `name`, `position`, `rotation`, `scale`, `quaternion`, `visible`,
  `userData` and the `material`'s values (`color`, `opacity`, `emissive` …), with the usual helpers (`set`, `copy`,
  `add`, `multiplyScalar`, `setHSL`, `lerp` …). What you change on it is applied to the real object after the call.
  It has no `parent`, `children` or `geometry`. Reach other objects through inputs or `api.object()`.
- There is no `document`, `window`, network, storage or timers, and one call may run for at most a quarter of a
  second.
- Changing transforms is cheap; touching `material` every frame costs more, so set colours when they change.
- A scene with scripts loads the engine while it opens, so scripts start as the scene appears.

## Typed sockets

Press **Typed sockets…** above the code in the code workspace to declare your own sockets. **+ input** and
**+ output** add one; give each a name and a type.

| | Types |
|---|---|
| Inputs | number, boolean, vector3, color, object, event |
| Outputs | number, boolean, vector3, color, object, any, event |

- Read an input as **`inputs.<name>`**. Every input arrives in one shape for its type: a number,
  `true`/`false`, `[x, y, z]`, a colour string; an **object** input is `{uuid, name, position}`.
  An unwired input reads as its type's zero (`null` for an object).
- Fill the outputs by **returning** them: `return { allow: …, gap: … }`. A node with outputs is
  a **value node**. Other nodes read its sockets, and the card shows each output's live value.
  It is a pure function of its inputs and `time`, so it gets no `object` to move.
- A node with inputs but no outputs is still an effect: it drives its object as before, with
  `inputs` beside `data`.
- An **any** output passes what you return through unchanged: text for a HUD Text's `format`
  socket, for example.
- The helpers `dist(a, b)`, `lerp` and `clamp` are there for you, and so is the [`api` object](#the-api-object).
- An unwired input uses the value set for it in the **ⓘ Params** tab.
- Renaming or removing a socket removes the wires that went into it. **Back to a, b, c** returns
  the node to the plain effect.

```js
// inputs: hand (vector3), piece (object), reach (number). Outputs: allow (boolean), gap (number)
if (!inputs.piece) return { allow: false, gap: 0 };
const gap = dist(inputs.hand, inputs.piece.position);
return { allow: gap <= inputs.reach, gap };
```

### Firing an event

*Since 1.74.* Give an output the type **event** and wire it into anything that takes a trigger: a
[Counter](https://docs.theprototype.app/nodes/counter.md), a Latch, Set Game State, a HUD screen. The event **fires each time the value your code
returns for it turns true**:

```js
// fires once each time the ball comes within reach, not every frame it stays there
return { near: inputs.gap < inputs.reach };
```

- Return `true` (or a non-zero number) to fire, `false` to wait; leaving the output out of the return means *not now*.
- Every peer runs the same code, so each fires the event for itself and nothing is sent; a Counter counts it once.
- When a scene opens, or you join one, an output that is **already** true does not fire. Only a change does.
- Peers on an app older than 1.74 read the output as a number, so a Counter wired to it does not count there.

### Sockets follow the code

Start reading `inputs.speed`, or return `{ hit: … }`, and when you save the code the node grows that
socket (as a number; change its type in the socket list). Sockets are never removed for you, because a
wire may hang on one. Remove them yourself in the socket list. This works for scripts with typed sockets;
a plain a/b/c script keeps its three inputs.

## The api object

A script with typed sockets also gets `api`:

| Call | Returns | Where |
|---|---|---|
| `api.object(uuidOrName)` | `{uuid, name, position}` or `null` | any script |
| `api.raycast(from, dir, max?)` | the first object hit, `{uuid, name, point, distance}`, or `null` (`max` defaults to 100 m) | any script |
| `api.keys()` | the keys held **on this device**, e.g. `['KeyW', 'Space']` | scripts **without outputs** (effects) |
| `api.spawn('/create sphere')` | `true` when the object is created | scripts **without outputs** (effects) |
| `api.self()` | this node's id, `{ id }` (1.71, `api.version` 2) | any script |
| `api.stamp(input)` | when the newest pulse arrived on one of this node's inputs, in synced seconds; `null` = never (1.71, `api.version` 2) | any script |

- `api.version` says what the api offers: **2** (since 1.71) adds `api.self()` and `api.stamp()`. Both read state
  every player shares, so a value script that uses them stays the same everywhere. Check before using them:
  `if ((api.version ?? 1) >= 2) …`. A node made with [Convert to code](https://docs.theprototype.app/node-editor.md#convert-a-node-to-code)
  uses them.
- `api.keys()` is local input: each player holds different keys, so it is only for things that one
  player drives (a paddle whose position then reaches everyone). A value script that calls it is refused.
- `api.spawn()` takes a `/create …` command. Every player runs every effect script, so only the room's
  host creates the object, once, for everyone. It is limited to 4 a second and 50 per script (editing
  the code resets the count).

```js
// inputs: from (vector3). Outputs: hit (boolean), gap (number)
const ray = api.raycast(inputs.from, [0, -1, 0], 20);
return { hit: !!ray, gap: ray ? ray.distance : 20 };
```

### Bones

*Since 1.91* (`api.version` 3). An effect script on an object with bones (an imported rigged model, or one that
[got bones](https://docs.theprototype.app/characters-and-motion.md#bones-for-things-you-build) in the app) can pose them every frame:

| Call | Returns | Where |
|---|---|---|
| `api.bone(name)` | one bone: `position`, `quaternion`, `rotation`, `rest`, `reset()`, `rotateX/Y/Z(angle)`, `worldPosition()` | effects on an object with bones |
| `api.bones()` | the bone names | effects on an object with bones |
| `api.ik({chain: [upper, lower, end], target: [x, y, z], pole})` | bends the chain so its end reaches a point in the world (a foot on a step); three bones bend toward the pole, longer chains curl | effects on an object with bones |
| `api.ground(point)` or `api.ground([p1, p2, …])` | the surface straight below each point: `height`, `point`, `normal` | effects on an object with bones |
| `api.motion()` | how the object moves: `velocity`, `speed`, `heading`, `turnRate`, `distance` | effects on an object with bones |

- Bones start every frame from their own pose, like the object does. When the script stops, the skeleton goes back
  to its rest pose.
- Every screen runs the script itself, so nothing extra is sent.
- Each frame the model's clip plays first, then your script (and any flow effect on a bone), then walking legs and
  constraints. A bone you turn on top of a playing clip stays turned; before 1.91 it could be lost, or flicker to its
  rest pose for a frame.
- Check before using them: `if ((api.version ?? 1) >= 3) …`. People on 1.90 or older see a script error on such a node
  until they update.

```js
// a tail that sways
api.bone('Tail')?.rotateY(Math.sin(time * 3) * 0.4);
```

A script written for a newer version of the app shows *This script needs a newer version of the app. Update to run
it.* instead of an error, and stops until it is changed.

### The lint

A script with typed sockets runs on every peer and must give every peer the same answer, so code
that cannot is **refused** with its line, before it runs:

| Not allowed | Instead |
|---|---|
| `Math.random`, `crypto` randomness | wire a [Random](https://docs.theprototype.app/nodes/random.md) node into an input |
| `Date.now`, `new Date()`, `performance.now` | read `time` (the synced clock) |
| the page: `document`, `window`, `navigator`, `globalThis`, `fetch`, `eval`, `new Function`, `import()`… | reach the scene through your inputs |
| storage: `localStorage`, `sessionStorage`, `indexedDB` | this device's state is not the game's |
| timers: `setTimeout`, `setInterval`, `requestAnimationFrame`, `queueMicrotask` | compute from `time` |
| a loop with no way out (`while (true)` with no `break`, `return` or `throw`) | give it an exit |

A plain a/b/c script is not held to the lint (it keeps running as it always did) but the code
workspace shows the same findings as advice.
