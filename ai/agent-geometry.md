# Shapes and modelling with an agent

An agent joined to your session ([Build with an AI agent](https://docs.theprototype.app/ai/build-with-an-agent.md)) can do more than place
boxes and spheres. Nine tools let it change an object's shape in place, turn a profile into a vase, sweep a
rail along a path, cut a sign out of an outline, build a mesh from raw data, copy or mirror an object, bring in a
glTF / GLB / OBJ file, write [3D text](https://docs.theprototype.app/3d-text.md) and model a mesh the way
[Edit Mesh](https://docs.theprototype.app/mesh-editing.md) does. Since 1.75, `simplify_mesh` also makes a heavy model lighter
([below](#simplify_mesh-fewer-triangles)). The in-app [Assistant](https://docs.theprototype.app/ai/assistant.md) has the same tools.

Every call works like the agent's other tools:

- You see the change at once, and so does everyone in the session.
- **One call is one undo step.** Ctrl+Z takes it back, or press Undo on the call's line in the agent's
  activity log.
- Viewers cannot use them. A view-only agent gets a refusal and nothing changes.
- A tool that creates something returns the new object's **uuid**.

## Building a model part by part

*New in 1.59.* An agent can build a model the way you would: a group for the whole thing, and parts made inside it.

- **Inside a group, everything is the group's own space.** With `parentUuid`, a part's `position`, `rotation` and
  `scale` **and its own points** (a lathe profile, an outline, a tube's path, a mesh's vertices) are measured in the
  group, the numbers `list_scene` shows for its children. No `position` puts the part at the group's origin. So a part
  lands where it was asked even in a group that was moved or turned, and it turns with the group afterwards. (Before
  1.59, a part made in a moved or turned group ended up in the wrong place.)
- **Up to 50 shapes in one step** with `create_shapes` ([below](#create_shapes-many-shapes-in-one-step)): one call, one
  undo step.
- **Colour as you make it:** `create_mesh` takes a colour per vertex or a material per face, and a flat low-poly look
  ([below](#create_mesh-a-mesh-from-raw-data)).
- **Shadows:** every shape tool takes `castShadow` and `receiveShadow` (both on by default).
- **A group that is not there is an error** (*since 1.61*): a `parentUuid` that names nothing makes nothing, and the
  error says so. Before, the part was made at the middle of the scene with a warning. Any object can hold parts, a
  restored group included; a light or a camera cannot.
- **Tiny parts** (*since 1.61*): every primitive goes down to 1 mm (`0.001`).
- **Copies and mirror images** with `duplicate` ([below](#duplicate-copies-and-mirror-images)), and **model files**
  with `import_asset` ([below](#import_asset-a-gltf-glb-or-obj-file)).

## Reference

### set_geometry: reshape in place

Changes the shape of objects that already exist. They keep their uuid, position, material and flows, so
nothing that points at them breaks. The agent does not delete the object and make it again.

| field | what it does |
|---|---|
| `updates` | up to 100 objects, `[{uuid, …}]`, one undo step for all of them |
| `params` | the shape's own settings, the same ones the Inspector's **Geometry** rows show and `list_scene` reports: `width`/`height`/`depth` for a box, `radiusTop`/`radiusBottom`/`height`/`radialSegments` for a cylinder, `segments`/`phiLength` for a lathe, `depth`/`bevel` for an extrusion. Sizes are capped at 1 km and segment counts to the Inspector's range. |
| `type` | changes the primitive type in place, for example a box into a `Cylinder`. `params` apply on top of the new type's defaults. |
| `path`, `radius`, `radii`, `closed`, `radialSegments` | tubes from `create_tube`: a new path, one radius or one per point, a loop |
| `force` | needed for an object whose vertices were edited by hand (Edit Mesh, sculpting or `edit_mesh`). Rebuilding from params replaces those edits, so without `force: true` the tool refuses and says why. |

### create_lathe: turn a profile

Spins a 2D profile around the Y axis, the way a lathe or a potter's wheel does: vases, bowls, bottles,
columns, lamp shades.

| field | what it does |
|---|---|
| `profile` | `[[radius, height], …]` from bottom to top, 2 to 200 points, in metres. Start and end at radius 0 to close the bottom and the top. |
| `segments` | steps around the axis, 3 to 128 (default 12; 32 or more looks round) |
| `phiStart`, `phiLength` | a partial turn, in radians (default a full turn) |
| `on` | *since 1.92*: a side view on a reference image (see [On a reference image](#on-a-reference-image)) |
| `name`, `position`, `rotation`, `scale`, `color`, `physics` | as in `create_objects` (physics defaults to static) |
| `parentUuid` | a group to make it in: the position, rotation, scale and the profile are then in the group's own space |
| `castShadow`, `receiveShadow` | shadows, on by default |

The profile stays editable: the Inspector shows it as a lathe, and `set_geometry` changes `segments` or
`phiLength` later.

### create_tube: sweep along a path

A smooth tube through a list of points: rails, pipes, cables, handrails, tentacles. It is a
[spline tube](https://docs.theprototype.app/splines.md), so you can also edit its points in the app afterwards.

| field | what it does |
|---|---|
| `path` | `[[x, y, z], …]`, 2 to 200 points, in **scene** space (or in the group's own space with `parentUuid`). The object is placed at the path's centre. |
| `radius` | one radius for every point (default 0.05 m) |
| `radii` | one radius per point, for a tube that tapers |
| `closed` | joins the ends into a loop (3 or more points) |
| `radialSegments` | 3 to 32 (default 8) |
| `name`, `color`, `physics` | as in `create_objects` |
| `parentUuid` | a group to make it in: the path is then in the group's own space |
| `castShadow`, `receiveShadow` | shadows, on by default |

### extrude_shape: a solid from an outline

A flat outline pushed out into a solid: signs, letters, logos, floor plans, gears, cookies.

| field | what it does |
|---|---|
| `points` | the outline, `[[x, y], …]` with x to the right and y up, 3 to 500 points |
| `holes` | up to 20 outlines cut through it: a window, the inside of an O |
| `depth` | thickness along +Z, in metres (default 0.2). The solid is centred on it, so it stands upright facing +Z. To lay it flat, rotate it by `[-1.5708, 0, 0]`. |
| `bevel` | `true`, or `{thickness, size, segments}`, to round the edges |
| `curveSegments` | 1 to 32 |
| `on` | *since 1.92*: draw it on a reference image, in the picture's pixels (see [On a reference image](#on-a-reference-image)) |
| `name`, `position`, `rotation`, `scale`, `color`, `physics` | as in `create_objects` |
| `parentUuid` | a group to make it in: the position, rotation, scale and the outline are then in the group's own space |
| `castShadow`, `receiveShadow` | shadows, on by default |

### create_mesh: a mesh from raw data

For shapes that none of the other tools make.

| field | what it does |
|---|---|
| `vertices` | `[[x, y, z], …]`, up to 20,000 |
| `faces` | `[[i, j, k]` or `[i, j, k, l]`, …], up to 20,000. These are indices into `vertices`, counter-clockwise as seen from outside. A face can have up to 32 corners and is fanned from its first one, so keep faces convex. An index that does not exist is refused with the face's number. |
| `uvs` | optional, one `[u, v]` per vertex |
| `smooth` | smooth shading (the normals are always computed) |
| `flatShading` | `true` for hard facets: one flat normal per triangle, the low-poly look |
| `materials` | up to 16 material slots, each `{color, roughness, metalness, opacity, emissive, emissiveIntensity, name}` |
| `faceMaterials` | the slot of each face (0 = the first), one per face in the order of `faces`: parts in different colours |
| `colors` | one colour per vertex, in the order of `vertices`: `[r, g, b]` (0 to 1) or `"#rrggbb"`. A painted gradient. Since 1.61 the numbers are **sRGB**, like a colour picker and material colours, and with `colors` and no `color` the material is **white**, so the vertex colours show as given (before, a random pastel tinted them). |
| `colorSpace` | `"srgb"` (default) or `"linear"`, for `[r, g, b]` numbers that are already linear. Hex is always sRGB. |
| `name`, `position`, `rotation`, `scale`, `color`, `physics` | as in `create_objects` |
| `parentUuid` | a group to make it in: the position, rotation, scale and the vertices are then in the group's own space |
| `castShadow`, `receiveShadow` | shadows, on by default |
| `subdivide` | `1` or `2` smooths the mesh (Catmull-Clark subdivision, since 1.60): corners round off, so a box of six quads becomes a rounded pebble and a few quads become a soft, organic shape. Each level makes about four times the faces, and the result must still fit the limits. Smooth shading comes with it unless `smooth: false`. |

The reply says how many triangles were made. A quad face stays one face in Edit Mesh, so the mesh is ready
for `edit_mesh`. **Material slots last** through later `edit_mesh` calls; **vertex colours last** only while an edit
keeps the number of vertices (an extrude, for example, drops them).

### update_mesh: new data for a mesh (since 1.60)

Changes a mesh `create_mesh` made, keeping its uuid, its place and its materials. The whole call is one undo step.

| field | what it does |
|---|---|
| `uuid` | the mesh |
| `mode` | `replace`: every vertex and face again, with the same fields and limits as `create_mesh` (`uvs`, `colors`, `faceMaterials`, `subdivide`) · `patch`: new positions for some vertices, keeping the faces |
| `offset` | `patch`: the first vertex index to replace; `vertices[0]` lands there |
| `vertices` | the new positions |
| `uvs`, `colors` | `patch`: new values from `offset` on, as for vertices |
| `smooth`, `subdivide` | as in `create_mesh` (a patch keeps the mesh's subdivision) |

A patch needs the vertex list the mesh was made from. That list is kept in the tab that made the mesh, so after a
reload, or for a mesh made somewhere else, use `replace`. Primitives change with `set_geometry`, and any mesh can be
modelled with `edit_mesh`.

### create_shapes: many shapes in one step

Up to **50** shapes of any of the four kinds in one call and **one undo step**: the parts of a chair, a row of
columns, a whole little building.

| field | what it does |
|---|---|
| `shapes` | `[{action, …}, …]`, 1 to 50 entries. `action` is `lathe`, `tube`, `extrude` or `mesh`, and the entry carries that tool's fields under the same name: `{"action": "mesh", "mesh": {…create_mesh's fields…}}`. `parentUuid` works in each entry. |

Every entry is checked **before anything is made**: if one is wrong, nothing is made and the error names it
(`shapes[3]: …`). The uuids come back **in the order given**.

A list that does not fit (`colors`, `vertices`, `uvs`) is refused with **how many entries arrived** and **the index
of the first bad one**, for example `colors[5] (the first bad one of 8 entries): … got [2,0,0]`.

### duplicate: copies and mirror images

*New in 1.61.* Copies an object with everything in it (children, materials, behaviour, physics), the way
Duplicate in the object menu does, so nothing is sent again. One undo step.

| field | what it does |
|---|---|
| `uuid` | the object to copy |
| `count` | 1 to 50 copies (default 1) |
| `offset` | `[x, y, z]` metres between copies, in the parent's space (default: a row to the side) |
| `mirror` | `"x"`, `"y"` or `"z"`: the copy is the mirror image across that plane through the **parent's centre**. In a group, that is the group's centre line, so a left ear becomes the right one; at the top of the scene it is the world's. The triangles are turned round so the copy still faces outward. A box, or a round shape with an even number of segments, is its own mirror image and keeps its editable size. |
| `parentUuid` | a group (or any object) for the copies; they keep their place in the world |
| `name` | the copies' name, numbered when there are several |

For tens or hundreds of copies spread over the ground, use `scatter` with `source` ([Worlds](https://docs.theprototype.app/ai/agent-world.md#scatter-a-forest-rocks-flowers)).

### simplify_mesh: fewer triangles

*New in 1.75.* Lowers a mesh or imported model's triangle count, the way **Mesh ▸ Simplify…** does
([Simplify and export](https://docs.theprototype.app/simplify-and-export.md#simplify-a-mesh)). UVs, normals, colours, skin weights and material
slots are kept. One undo step. Over the connector it is `edit_shape {action: "simplify"}`.

| field | what it does |
|---|---|
| `uuid` | the object to simplify |
| `percent` | how much to **keep**, 1 to 100 |
| `triangles` | a target triangle count (instead of `percent`) |
| `bake` | `true` bakes a primitive (box, sphere …) to a plain mesh first; without it a primitive is refused |

Scatter, VRM avatars and meshes with morph targets are refused, as are objects someone else is editing, a running
simulation and an open mesh edit. The refusal says why.

### import_asset: a glTF, GLB or OBJ file

*Changed in 2.0: there is one import now, see [Upgrade to 2.0](https://docs.theprototype.app/upgrade-to-2-0.md#ai-tool-names). Through the connector it is
`assets {action: "import"}`.* Brings in a model made elsewhere: **glTF 2.0** (a `.glb`, or a `.gltf` with everything embedded) or a
**Wavefront `.obj`**. One undo step; everyone sees it.

| field | what it does |
|---|---|
| `data` | the file as base64 |
| `chunk` | `{id, index, total}` for a big file sent in parts, each a multiple of 4 base64 characters. The model is placed when the last part arrives. |
| `url` | an **https** address instead (25 MB at most). Local and private addresses are refused, and the server must allow cross-origin reads. |
| `name`, `position`, `rotation`, `scale`, `parentUuid` | as in `create_objects`: `rotation` in radians, `scale` a number or `[x, y, z]` |
| `folder` | the Explorer folder (default `Imported models`) |
| `castShadow`, `receiveShadow` | for every mesh in it |

The file goes **into your library first** (shared with the session), so the scene never needs the address again. Its
**named parts** (glTF nodes, OBJ `o` / `g` groups) become named children, and the reply lists them with their uuids
(`created`, `parts` and `file`),
so `animate_parts` or `update_objects` can move a lid or a wheel.

The app reads what the file **is** from its bytes, not its name. A model is data: nothing in it runs. A file that points
at other files (an external buffer or texture), or at anything but an embedded PNG / JPEG / WebP image, is refused. An
`.obj`'s `.mtl` material library is not inside it, so its parts get plain materials; colour them with `set_material`.

### create_text: 3D text (since 1.61)

A sign, a title or a label. Over the connector this is `create_shape {action: "text"}`. The record travels and is saved, and every screen builds the letters from it. See [3D Text](https://docs.theprototype.app/3d-text.md).

| field | what it does |
|---|---|
| `text` | the words; `\n` starts a new line |
| `font` | a bundled font (`sans`, `serif`, `mono`, `rounded`, `display`, or its name), any Google Fonts family name (fetched once and kept in the Library), or `{asset: "<hash>"}` for a Library font |
| `size` | letter height in metres |
| `solid`, `depth`, `bevel` | solid letters; giving `depth` or `bevel` also makes them solid. `bevel` is a width in metres, `false` for none, or `{size, thickness, segments}` |
| `align`, `maxWidth`, `anchor`, `lineHeight`, `letterSpacing` | the layout of the block |
| `color`, `sideColor`, `emissive`, `metalness`, `roughness`, `quality`, `outline` | the look |
| `position`, `rotation`, `name` | where it goes |

To change a text, call `set_geometry` (`edit_shape {action: "params"}`) with the same fields under `params`. `list_fonts` (`assets {action: "fonts"}`) lists the fonts you can use. Solid text holds up to 300 characters, or 80 on a phone or headset. A text is made one per call; `create_shapes` does not take text.

### edit_mesh: model a mesh

Runs [Edit Mesh](https://docs.theprototype.app/mesh-editing.md) operations on a selection of a mesh's faces, edges or vertices.

| field | what it does |
|---|---|
| `object` | the mesh's uuid |
| `select` | which part, in the object's **own** (local) space (see [Selecting](#selecting)) |
| `ops` | up to 20 operations, run in order. Each one can have its own `select`. |
| `summary` | `true`, with no `ops`: what the mesh is made of, as facts (see [Answers](#answers)) |
| `from`, `limit` | page through a preview's rows |
| `name`, `how`, `rename`, `forget`, `parts` | [named parts](#named-parts) |
| `session` | work in your own Edit Mesh, so you watch it (see [Working in your Edit Mesh](#working-in-your-edit-mesh)) |
| `play` | play the operations over time (see [Watch it play](#watch-it-play)) |

#### Selecting

`select.mode` is `faces` (the default), `edges` or `vertices`. Edges are the real edges of the mesh: a quad's
diagonal is not one. A mode that does not exist is an error (*since 1.92*), and nothing changes.

The filters come first and combine: `indices` (numbers from a preview), `normal` (`top`, `bottom`, `front`, `back`,
`right`, `left`, or `[x, y, z]`, within `angle` degrees, default 30), `box` (`{min, max}`), `slot` (the faces of one
material slot), `part` (a [named part](#named-parts)) and `all: true`. `normal: "top"` with a `box` means the
up-facing faces inside the box. In edges mode, `normal` picks the edges of the faces facing that way.

Then the select words, applied in this order: the filters, `linked`, `loop` / `ring`, `border`, `grow`, `shrink`,
`invert`.

| word | what it picks |
|---|---|
| `linked` | everything connected to the pick |
| `loop` | the loop through the pick: `true`, the number of the face or edge it runs through, or in faces mode the axis it goes around (`"x"`, `"y"`, `"z"`) |
| `ring` | edges: the parallel rungs |
| `border` | `true` = the rim of the pick, or a direction word: the rim of the faces facing that way |
| `grow`, `shrink` | a number of steps outward or inward |
| `invert` | everything that is not picked |
| `island` | a UV island, as `uv_islands` numbers them |
| `world` | `{box: {min, max}}`, a box in **world** metres |
| `like` | elements like element number n |
| `newLoop` | a loop that the last `loop_cut` of this call made (0 first) |
| `part` | the faces of a named part |

#### Operations

Face operations: `extrude {distance}`, `inset {distance, or amount 0-1}`, `move {distance}` along the normal,
`bevel {width, segments, profile}`, `subdivide`, `subdivide_smooth {levels}`, `bisect`, `loop_cut`, `bridge`,
`solidify`, `shear`, `delete`, `flip`.

Edge operations (`select.mode: "edges"`):

| op | what it does |
|---|---|
| `bevel {width, segments, profile}` | a real edge bevel: the edge becomes a strip and the mesh keeps its size. Edges that share vertices are bevelled as one run with mitered corners: the top of a box is `select {mode: "edges", normal: "top"}`, a cylinder's top rim is `select {mode: "edges", border: "top"}`. |
| `dissolve` | remove an edge between two flat faces and merge them |
| `slide {factor -1..1}` | move a loop along the edges either side |
| `extrude {distance}` | a border edge grows a strip |
| `subdivide` | a vertex at the middle of each edge |
| `fill` | close the hole the picked border edges ring |
| `delete` | remove the faces along the edges |

Vertex operations: `weld` (merge into their centre), `move {offset: [x, y, z]}`, `shear`,
`smooth {factor, iterations}`, `dissolve`, `bevel {width}`, `delete`, `connect` (2 vertices),
`create_face` (3 or 4 vertices).

Whole-mesh operations, with no `select` needed: `symmetrize`, `merge`, `recalc_normals`, `triangulate`, `quads`
and `shading {smooth}` (`true` rounds it, `false` gives flat facets).

**In every mode:**

- `transform` moves the picked elements' vertices: `scale` (a number or `[x, y, z]`), then `rotate`
  (`{axis, angle}` in degrees), then the shifts: `offset [x, y, z]` or `along: "normals"` with a `distance`. The
  `pivot` is `"center"` (of the picked vertices, the default), `"origin"` or `[x, y, z]`. "Pull the ring out" is a
  scale of `[1, 1.5, 1.5]` on a loop around x.
- Add `falloff` to make it a soft move: the vertices around the pick go part of the way. It is a radius in metres, or
  `{radius, curve, connected}`, where `curve` is `smooth`, `linear`, `sharp`, `root`, `sphere` or `constant`, and
  `connected: true` measures along the edges.
- `loop_cut {cuts, amount}` cuts loops `around: "x" | "y" | "z"` (loops that go around that axis of the object),
  `through: n` (loops that cross edge number n and its ring), or with neither, the way Edit Mesh's own Loop cut does.
  The new band stays selected.
- `shear {axis, along, amount, pivot}` leans the pick: `axis` moves by `amount` times the distance along `along`,
  in the frame `orientation` names. It works on faces and vertices, like the toolbox's [Shear](https://docs.theprototype.app/mesh-editing.md#shear).

An operation without its own `select` goes on with what the step before it left selected, as in Edit Mesh:
after `extrude`, `inset`, `move`, `flip` or `transform` that is the same faces, after a loop cut the new band, and
after an edge extrude, slide or subdivide the new edges. Otherwise the `select` is read again on the mesh as it is
at that step, and so is any `select` you give the operation itself. Indices always refer to the mesh as it is at
that step.

After an edit the object counts as hand-edited, so `set_geometry` needs `force: true` for it (see above).
**One call is one undo step, all or nothing:** if one operation fails, the ones before it are taken back, the mesh is
as it was, and the reply says which step stopped and why.

#### Answers

- **Preview first.** With `ops: []` the tool changes nothing. It answers the selected faces or vertices as a
  `count`, a `summary` (faces by direction, the box) and `items`: 20 rows of index, normal and centre. `limit` (up to
  100) and `from` page through the rows. The old `faces` / `vertices` arrays are gone (*since 1.92*). A preview leaves
  no line in the activity log.
- **`summary: true`** answers what the mesh is made of, as facts with no lists: counts, quads, triangles and n-gons,
  size, area, faces by direction, closed edge loops and face rings, open borders, loose vertices, sharp edges,
  pieces, symmetry, parts by name and shading. Read it before and after a cut, in place of a full preview or a
  picture.
- **`changed`.** Every edit answers what it changed: the faces, vertices and triangles and the world bounds, before
  and after. Read that to check the result, and take a picture only when the look matters.

#### Working in your Edit Mesh

*New in 1.92*, in your own tab (the [Claude connector](https://docs.theprototype.app/ai/claude-connector.md)). With `session`, the AI works in **your**
Edit Mesh so you can watch:

- `"open"` opens Edit Mesh on the object in the select's mode. You see the mode tab change, the pick of each step lit
  as your own pick is lit, and then the change. What it made stays selected, and Edit Mesh stays open. `ops: []` just
  opens it and shows the pick.
- `"keep"` does the same. With no `select`, the operations start from what **you** have picked.
- `"close"` does the same and then presses **Done**. The whole session is one undo step. `close` alone just presses
  Done.

`select {picked: true}` starts from your pick, and the other select words work on it, for example
`{picked: true, grow: 1}`. The answer carries `session` with the object, the mode, the pick and the counts.

It is refused, with nothing changed, while you play, wear a headset, drag something, select with a box, or have Edit
Mesh open on another object. Without `session` (and for an agent on its own page) the edit is made without opening
Edit Mesh.

#### Watch it play

*New in 1.92.* `play: true` (or `{seconds, speed, step}`) plays the operations in your view over time, one step per
operation. `seconds` defaults to 2 and `speed` to 1; `step: true` waits for each **Step**. A bar shows while it plays,
with **Pause**, **Slower**, **Faster**, **Step** and **Skip**. The AI steers it the same way with `play: "pause"`,
`"resume"`, `"slower"`, `"faster"`, `"step"`, `"skip"`, `"replay"` or `"stop"` (with no `ops`).

The mesh is the end shape at once: the play is only what you see, and it is one undo step. Your peers get the end
shape. Up to 4 plays run at once, on meshes of up to 200,000 vertices.

#### Named parts

*New in 1.92.* A part is a selection saved on the mesh under a name, the same [Parts](https://docs.theprototype.app/mesh-editing.md#parts) you
see in the toolbox. It is not a material: a face can be in several parts. The vertices and edges of a part are those
of its faces.

| call | what it does |
|---|---|
| `{name, select}` | save the faces the select picks under that name; `how` is `"replace"` (the default), `"add"` or `"remove"` |
| `{name, rename}` | rename a part |
| `{forget: name}` | forget a part (the faces stay) |
| `{parts: "suggest"}` | the app's own guess at the parts: the separate pieces, or else the regions the creases bound, left and right by the mirror. Nothing is saved. |
| `select {part: name}` | the faces of a part, in any select (`edit_mesh`, or `set_material` faces) |

Faces an operation makes from a part's faces join it (inset, extrude, subdivide, bevel, loop cut), deleted ones leave
it, and an undo brings it back. An edit that cannot carry parts (a simplify, or an edit from an older app) leaves
`partsLost`, and the preview says so. The preview with no select lists the parts with their faces, triangles, area
and bounds. A named material slot is a part too (`select {slot}`).

> "Call the front face the nose." Then: "Make the nose longer."

```json
edit_mesh {"object": "…", "name": "nose", "select": {"normal": "front"}}
edit_mesh {"object": "…", "select": {"part": "nose"}, "ops": [{"op": "extrude", "distance": 0.3}]}
```

The second call extrudes the nose, and the new faces join the part, so "the nose" is still the whole nose next time.

### create_vector: a flat shape

`create_vector` adds a flat vector shape standing in the scene: a rect, ellipse, star or
polygon, a `path` of your own (with `holes` cut out of a closed one), or an SVG. See
[On a reference image](#on-a-reference-image) for drawing one on a picture.

### On a reference image

*New in 1.92.* `create_lathe`, `extrude_shape` and `create_vector` can draw on a
[reference image](https://docs.theprototype.app/reference-images.md#the-ai-and-your-references). Pass `on`, as `screenshot {reference}` answered
it:

- `create_vector {on: {reference, size}}` and `extrude_shape {on: {reference, size}}`: the points and the holes are
  the picture's **pixels** (x to the right, y down). The flat shape, or the slab, lies on the picture in its frame and
  at its scale, holes included. No `position` or `rotation`.
- `create_lathe {on: {reference, axis, size}}`: the reference is a **side view**. The profile is picture pixels along
  one side of the outline, and `axis` is the x pixel it turns about. The lathe stands on the picture at its real size.
- `snap: true` (or a radius in picture pixels, default 10) on any of the three moves each point onto the nearest
  strong edge of the picture.
- `create_vector {kind: "trace", trace: {at}}` traces the shape around a pixel, as the
  [Trace](https://docs.theprototype.app/reference-images.md#trace) button does: `select` is `colour` (the default) or `figure`, and `minWidth`
  leaves out thinner lines that touch it, such as door swings.

## Cookbook

### A vase on a lathe

> "Put a terracotta vase on the table."

The agent reads the table's position with `list_scene`, then makes the vase in one call:

```json
create_lathe {
  "name": "Vase",
  "profile": [[0, 0], [0.12, 0.01], [0.16, 0.12], [0.07, 0.3], [0.09, 0.36], [0, 0.36]],
  "segments": 48,
  "position": [0, 0.75, 0],
  "color": "#c06030"
}
```

Each profile point is a radius at a height. This one goes from a closed base out to the belly, in to the
neck, out to a lip, and back to the axis. For a wider belly later, the agent sends a new profile: the
Inspector shows it as a lathe, so you can change `segments` there too.

### A rail along a path

> "Add a handrail up the stairs."

The agent reads the steps, then sweeps one tube through points about 0.9 m above the nosing of each step:

```json
create_tube {
  "name": "Handrail",
  "path": [[1.1, 0.9, 0], [1.1, 1.2, 0.6], [1.1, 1.5, 1.2], [1.1, 1.8, 1.8]],
  "radius": 0.025,
  "color": "#8a6a48"
}
```

`radii` with one value per point makes a tapering cable or tentacle. A later
`set_geometry {"updates": [{"uuid": "…", "path": [...]}]}` moves the rail without making a new object.

### An extruded sign

> "Make a sign with a window in it over the door."

```json
extrude_shape {
  "name": "Sign",
  "points": [[-1, -0.4], [1, -0.4], [1, 0.4], [-1, 0.4]],
  "holes": [[[-0.8, -0.2], [-0.5, -0.2], [-0.5, 0.2], [-0.8, 0.2]]],
  "depth": 0.08,
  "bevel": {"thickness": 0.01, "size": 0.01, "segments": 2},
  "position": [0, 2.6, 0.1]
}
```

The sign stands upright facing +Z. Rotate it by `[-1.5708, 0, 0]` to lay it flat, for example for a floor
plan.

### A tower from a box (edit_mesh)

> "Turn that box into a tower with a smaller top."

```json
edit_mesh {"object": "…", "select": {"normal": "up"}, "ops": []}
edit_mesh {
  "object": "…",
  "select": {"normal": "up"},
  "ops": [
    {"op": "extrude", "distance": 1},
    {"op": "inset", "amount": 0.3},
    {"op": "extrude", "distance": 0.5}
  ]
}
```

The first call is the preview: one face, pointing up. The second call raises the top, insets it and raises
only the inner part again, all in one undo step. Each step carries on with the previous step's selection,
so the last extrude leaves the ring around the inner face where it is. To raise the ring as well, give that
step its own `"select": {"normal": "up"}`.

### A lamp, part by part, inside a group

> "Build a little lamp on the table."

The agent makes an empty group on the table with `create_objects`, then the parts inside it in one step. Every number
is in the group's own space, so the lamp is right however the group is placed or turned:

```json
create_shapes {
  "shapes": [
    {"action": "lathe", "lathe": {"name": "Base", "parentUuid": "…", "profile": [[0, 0], [0.12, 0], [0.1, 0.03], [0, 0.03]], "segments": 32}},
    {"action": "tube", "tube": {"name": "Stem", "parentUuid": "…", "path": [[0, 0.03, 0], [0, 0.3, 0], [0.08, 0.42, 0]], "radius": 0.01}},
    {"action": "lathe", "lathe": {"name": "Shade", "parentUuid": "…", "position": [0.08, 0.38, 0], "profile": [[0.03, 0.08], [0.1, 0], [0.11, 0]], "segments": 32, "castShadow": false}}
  ]
}
```

One undo step takes the whole lamp back. To swing the shade, `set_pivot {group: true}` with the stem and the shade at a
point `local` to the group (see [Undo, pivots and images](https://docs.theprototype.app/ai/agent-assist.md#several-parts-on-one-joint-set_pivot-with-group-true)).
