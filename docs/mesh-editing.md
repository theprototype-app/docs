# Mesh Editing

Reshape any mesh by hand: drag its vertices, slide its edges, extrude and bevel its faces, fill holes, give a surface thickness, cut it with a knife, mirror one half onto the other, or combine two meshes with a [Boolean](#boolean). Every edit replicates to your peers and every step is undoable.

## Entering and leaving

Select a mesh, then either press <kbd>Tab</kbd> or right-click it ▸ **Edit mesh**. The **Edit Mesh** toolbox opens: a floating tool palette you can drag anywhere and resize by its right edge.

| Action | How |
|---|---|
| **Enter** | <kbd>Tab</kbd>, or right-click ▸ *Edit mesh* |
| **Done** | <kbd>Esc</kbd> or the ✓ button. It keeps your work |
| **Cancel** | the ✕ button. It reverts **everything** since the session opened (it asks first) |
| **Undo / redo one step** | <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Y</kbd>, or the ↶ ↷ buttons in the toolbox header |

!!! note "Cancel is not a bigger undo"
    ↶ steps back one operation. ✕ throws the **whole session** away and puts the mesh back as you found it. That is why it is marked as the destructive one and asks before it acts.

While you edit, the object is locked for your peers, and the usual selection outline steps out of the way so it can't hide your work.

### The toolbox

| Part | What it holds |
|---|---|
| **Tabs** | Vertices / Edges / Faces. They stay pinned while the rest of the panel scrolls |
| **Header** | Undo, redo, the key cheat sheet (**?**), Done and Cancel |
| **Tools & operations** | The grid for the current mode, with the selected tool's parameters right below it |
| **Sections** | Gizmo & pivot, Cleanup, Symmetry, Display (and Collider while you edit a [custom collider](colliders.md#custom-compound-colliders). They are collapsible and available from *every* element mode |

Drag the header to move it, drag its right edge to change the width (the tool grid reflows), and double-click the grip to reset it. On a phone it becomes a **bottom sheet** you can drag taller or shorter instead of a floating window.

!!! note "One undo step for the whole session"
    Individual operations undo one at a time while you work. When you press **Done**, the whole session collapses into a *single* undo entry, so <kbd>Ctrl</kbd>+<kbd>Z</kbd> afterwards puts the mesh back the way it was before you started, not one extrude at a time.

## The three element modes

A mesh can be edited by **vertex**, **edge** or **face**. Switch with the **tabs** at the top of the toolbox, or press <kbd>Tab</kbd> to cycle forwards and <kbd>Shift</kbd>+<kbd>Tab</kbd> backwards.

Each mode remembers its own selection, so you can hop between them without losing your pick.

!!! note "<kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> stay Move / Rotate / Scale"
    Those keys mean the same thing inside a mesh session as everywhere else in the app. They switch the **gizmo**, which is what you reach for mid-edit. The element modes live on <kbd>Tab</kbd>.

### Selecting

- **Click** an element to select it; **Shift+click** adds it to the selection.
- **Ctrl+click** a second element adds the **shortest path** to it from the last one you picked: a row of faces, an
  edge chain or a run of vertices, in all three element modes. The element you clicked becomes the new end, so you can
  keep going. With nothing picked yet, Ctrl+click starts a selection like a plain click. See [Path select](#path-select).
- **Shift+drag** or **Ctrl+drag** draws a **box**: every vertex, edge or face inside it joins the selection. Works in all three element modes, and a box always takes whole faces (never half a quad). An empty box changes nothing, so a stray drag cannot wipe your work.
- Selection **commands** appear as words in the *Select* row. They change what is picked, never the geometry:

| Command | Modes | What it picks |
|---|---|---|
| **Loop** (<kbd>L</kbd>) | all | Faces: the quad ring through this face. Press again for the perpendicular one. Edges: the edge chain, end to end. |
| **Ring** | edges | The parallel rungs a face loop crosses, the other half of the standard pair. |
| **Grow** / **Shrink** (<kbd>Ctrl</kbd>+<kbd>+</kbd> / <kbd>-</kbd>) | faces | Add the neighbouring ring / drop the border ring. |
| **All** (<kbd>Ctrl</kbd>+<kbd>A</kbd>) | all | Every element of the mesh. |
| **Invert** (<kbd>Ctrl</kbd>+<kbd>I</kbd>) | all | Swap picked and unpicked. |
| **Linked** | faces | The whole connected island this face belongs to. |
| **None** | vertices | Deselect everything. |

### Path select

**Ctrl+click** picks the shortest way across the mesh from your last pick to the element you click. On a touch screen,
or whenever you prefer, switch on **Path** in the toolbox (under the tool options): every click then adds the path from
the last pick. In VR the edit menu has the same **Path** row.

- The path is the **shortest by length**. Tick **steps** beside the Path button to count the faces, edges or
  vertices crossed instead, which follows the mesh's grid rather than the straight distance.
- A face path picks whole faces, so a quad comes with both of its triangles.
- It is a selection step like any other: <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes it back, and it never changes the geometry
  or sends anything to your peers.

Selections are **undoable** too: <kbd>Ctrl</kbd>+<kbd>Z</kbd> steps back through your picks without touching the geometry, and a selection step can never push a real edit off the undo stack.

Undoing an **operation** puts back the selection you had just before it, so <kbd>Ctrl</kbd>+<kbd>Z</kbd> after an extrude or a bevel leaves you where you were, ready to try again; redo brings back the operation and its own pick.

### Pick granularity (faces)

In face mode, a **granularity** switch decides how much one click picks up:

| Setting | Picks |
|---|---|
| **Quad** (default) | The quad under the cursor: the two triangles that form it (a 3-sided face picks alone). |
| **Face** | The whole coplanar face. |
| **Tri** | The single triangle under the cursor. |
| **Shell** | The connected island under the cursor. On a one-piece mesh that is the whole object. |
| **Object** | Every triangle, including islands not connected to each other. |

!!! tip
    **Quad** is what you want almost always. A model is made of triangles underneath, but you think in quads, and so do the loop tools.

### Parts

The faces tab has a **Parts** list: picks you save on the mesh under a name, so you can come back to them. Pick some faces, type a name in **Name the pick…** and press **Save** (or <kbd>Enter</kbd>).

Each part in the list has:

- **Select**: makes the part's faces your pick again.
- **+** adds the faces you have picked to the part; **-** takes them out of it.
- The name: type a new one and press <kbd>Enter</kbd> to rename it.
- **✕** forgets the part. The faces stay where they are.

A part is not a material: a face can be in several parts. Each change is one undo step, and your peers see it.

Parts follow your edits. Faces made by an extrude, inset, bevel, loop cut or subdivide join the part they grew from, and a delete leaves the rest of the part. A part is lost only after an edit that cannot carry parts (a [Boolean](#boolean) or a simplify), or an edit from a peer on an older version. The list then says which parts were lost; pick the faces and save them again.

## Apply, then adjust

Most operations run the moment you press them and then let you **tune the result**: the options pane becomes an *Adjusting* panel, and changing a value re-runs the operation from the original shape rather than piling a second one on top. Nudge the width until it looks right, then carry on, or press **✕** to take the whole thing back.

- If an operation's **preconditions are met** (Bridge with two matching pieces selected, Bevel with a bordered selection), pressing it applies immediately.
- If they are not, nothing happens to your mesh and the toolbox says **why**, with an **Apply** button once you have fixed it.
- It is **one undo step** either way, however long you spend adjusting.

## Tools and operations

The face tab splits its grid in two. **Tools** are armed: they change what a viewport click does, and stay armed until you pick another. **Operations** act on the selection you already have, once.

Icons are for tools; commands that act immediately read as words. Whichever tool you select, its parameters appear right underneath it.

| Tool | Key | What it does |
|---|---|---|
| **Extrude** | <kbd>E</kbd> | Pull the face out along its normal, stitching the walls behind it. |
| **Inset** | <kbd>I</kbd> | Shrink a copy inside a stitched ring. The cap ends up selected, ready for the next step. |
| **Move** | <kbd>G</kbd> | Seat the transform gizmo on the selection (the default). |
| **Subdivide** | <kbd>S</kbd> | Split the selection into a finer grid, 2×2 per quad. Tick **smooth** to round it off as well. See [Smooth subdivide](#smooth-subdivide). |
| **Bridge** | <kbd>B</kbd> | Build a tunnel between two selected pieces. |
| **Loop cut** | <kbd>C</kbd> | Insert edge loops across the ring your selection lies on (the **cuts** field sets how many). The loop closes all the way around the ring; when it cannot, a message says why. |
| **Knife** | <kbd>K</kbd> | Cut across the mesh on screen, in a straight line or a polyline. See [below](#knife). |
| **Bisect** | | Cut the selection, or the whole mesh, with a flat plane you place and adjust. See [below](#bisect). |
| **Flip normals** | <kbd>F</kbd> | Reverse the winding, for a face that renders inside-out. |
| **Duplicate** | | Copy the selected faces in place. They start exactly on top of the originals. Drag them off with the gizmo. |
| **Solidify** | | Give the selected surface thickness. See [below](#solidify). |
| **Shear** | | Lean the selection. See [below](#shear). |
| **Separate** | | Move the selected faces into a **new object** of their own, in the same place, with its own copy of the material. One <kbd>Ctrl</kbd>+<kbd>Z</kbd> puts them back. |
| **Delete** | <kbd>X</kbd> | Remove the selection. |

!!! note "Move is the default, deliberately"
    With auto-apply on, a plain click commits whatever is armed, so the armed tool starts as **Move**. Clicking a face to look at it should never extrude it.

### Tool parameters

| Tool | Parameters |
|---|---|
| **Extrude** | *distance*, and **individual**: extrude each face along its own normal instead of the selection's average |
| **Inset** | *amount*, plus a *depth* that raises or lowers the cap as it goes in |
| **Bevel** | *width* (in world units), *segments*, *profile*, and the direction, in or out |
| **Loop cut** | *cuts*, *position* along the ring, and which of the two directions to run: **Along** or **Across**. Drag the value to preview where the cut lands; it cuts when you let go. Typing a value cuts straight away. |
| **Bridge** | *cuts* across the tunnel, *twist* to rotate one end against the other, and **invert faces** if the walls end up the wrong way round |
| **Subdivide** | *levels*: each one splits every quad 2×2 again; **smooth** (Catmull-Clark, levels 1-3) |
| **Bisect** | **clear** none / inner / outer, and **fill** |
| **Solidify** | *thickness*, in world units |
| **Shear** | **move** X / Y / Z, **along** X / Y / Z, and the *amount* |

### Knife

Pick **Knife**, click one end of the cut and then the other. A dashed band follows your cursor between the two clicks so you can see where the blade will land; every face the line crosses is split. <kbd>Esc</kbd> drops a cut in progress without leaving the session.

The cut is a line *on screen*, so it slices straight through the model from your point of view (every layer under the line, front and back), and the result is always watertight. Orbit first to line up the angle you want.

#### Polyline cuts

Since 1.28 the knife cuts along a **polyline**, not only a straight line:

- Click where the cut starts.
- **Shift+click** places each corner (so does <kbd>Ctrl</kbd>+click, or a tap with the touch
  [Multi-select](controls.md#selecting-without-a-keyboard) button on). Corners you place on the mesh become real
  vertices, and the cut runs along mesh edges between them.
- A plain click on the last point ends the cut. <kbd>Enter</kbd> ends it at the last corner you placed.
- <kbd>Backspace</kbd> takes the last corner back; <kbd>Esc</kbd> drops the whole cut.
- While a cut is pending, the toolbox's **Knife options** show how many points you have placed, with **Back** and
  **Cut** buttons, the way to finish a cut on a touch screen.

![A polyline knife cut across a cube: a first click and two Shift+click corners placed, the dashed last leg following the cursor, and the toolbox's Knife options showing 3 points with Back and Cut. 1: the pending cut. 2: Knife options.](img/mesh-editing/knife-polyline.webp){ .shot .fade-b width="688" height="700" loading=lazy }
/// caption
A polyline knife cut across a cube.
///

<div class="shot-key" markdown>
1. The **corners so far**: each Shift+click places one; the last leg follows the pointer.
2. **Knife options**: the points placed, **Back** takes the last one back, **Cut** ends the cut.
</div>

A point within a few pixels of a corner of the face under it snaps onto that corner, and one within a pixel or two of an
edge snaps onto the edge, so a cut does not leave needle-thin triangles. The whole polyline is **one undo step**, and
your peers see the cut as it is committed.

*Since 1.94* **Knife options ▸ only picked faces** cuts only the faces you have picked; the rest of the mesh is left
whole. An agent asks for the same with `edit_mesh` knife `only_selected`.

!!! note "Changed in 1.28"
    A two-click cut that ends **inside** the mesh now ends exactly where you clicked. Before, it ran on to the far corner
    of that triangle.

### Bisect

**Bisect** cuts the mesh with a flat plane, the way you would slice an apple, and can throw one half away.

1. Pick the faces to cut, or pick nothing to cut the whole mesh.
2. Arm **Bisect** in the toolbox.
3. Click two points on screen to draw the cut line. The plane runs through that line, straight away from you, and
   shows in the viewport with the gizmo on it.
4. Move or turn the plane with the gizmo until it sits where you want it. Nothing is cut yet.
5. Press **Apply** in **Bisect options**, or <kbd>Enter</kbd>. **Cancel** or <kbd>Esc</kbd> drops the plane.

Every face the plane crosses is split along it. In **Bisect options**:

| Option | What it does |
|---|---|
| **clear: none** | Keep both sides (the default). The mesh just gains the cut. |
| **clear: inner** | Remove what is behind the plane, away from its tick. |
| **clear: outer** | Remove the side the plane's tick points at. |
| **fill** | With a side cleared, close each cut opening with a face, so a closed model stays closed. |

The cut is **one undo step**, and your peers see it when you apply it. The plane is only a helper: placing, moving
and cancelling it sends nothing and is not saved in the scene.

### Smooth subdivide

Tick **smooth** under Subdivide (or press <kbd>Shift</kbd>+<kbd>S</kbd>) and Subdivide rounds the shape off as it splits
it, the Catmull-Clark way: a box turns into a pebble, a blocky arm into a smooth one. **levels** (1 to 3) sets how many
times it runs; each level has four times the faces of the last, so start at 1.

- With faces picked, only those smooth. The border of your pick stays put, so the faces around it do not move.
- With **nothing picked**, the whole mesh smooths.
- An open edge (the rim of a cup, a plane's border) keeps its line instead of shrinking inwards, and texture
  coordinates follow, so a texture does not slide.
- Like the other operations you can tune it after pressing: change **levels** or untick **smooth** and it re-runs from
  the original shape, as one undo step.

AI agents smooth with the same code: an agent's `create_shape` with subdivide, and its `edit_mesh` smooth subdivide.
Agents can bisect too (`edit_mesh` bisect, with a point and a direction).

### Subdivision level (a live smooth surface)

Smooth subdivide above changes the mesh for good. **Subdivision** is the other way to get a smooth shape: it is a
setting on the object, so the mesh you edit stays the simple **cage** and the app draws the smooth surface over it.

Select the object and open **Subdivision** in the Inspector.

- **Levels**: Off, 1, 2 or 3. Each level is one more round of smoothing, and each has four times the faces of the last.
- **Smooth UVs**: ticked, texture coordinates round off with the surface; unticked, they follow the cage in straight lines.
- **Cage only while editing**: while you are in Edit Mesh, draw the cage instead of the smooth surface. This is a
  preference of this device and is not saved with the scene.
- **Apply** turns the smooth surface into real geometry, as one undo step. Until then the cage is what is stored.

![The Inspector's Subdivision section on a box. 1: the level pills, Off and the levels, with one chosen. 2: Apply, which makes the smoothed surface real geometry.](img/mesh-editing/subdivision-pills.webp){ .shot width="345" height="281" loading=lazy }
/// caption
Subdivision is a property of the object; the level pills smooth it live, and Apply makes it real.
///

<div class="shot-key" markdown>
1. The **level pills**: **Off**, or how many times the surface is smoothed.
2. **Apply** turns the smoothed surface into real geometry.
</div>

A weak device may draw a lower level than the one you set, and a warning line under the pills says so and why. The
level you set is kept, and a stronger device draws all of it. If frames get slow, the preview lowers itself and the
auto-quality notice tells you.

### Edge marks: crease, sharp and seam

On the **Edges** tab, the **Marks** row puts a note on the selected edges. Three kinds, each with its own colour in the
viewport:

| Mark | What it does | Buttons |
|---|---|---|
| **Crease** | Holds the edge when the surface is subdivided. 0 is smooth, 1 is a sharp corner. | **crease** (uses the amount slider next to it), **uncrease** |
| **Sharp** | Splits the shading along the edge, so a hard edge stays hard at any subdivision level. | **sharp**, **unsharp** |
| **Seam** | Where an unwrap cuts the UVs. | **seam**, **unseam** |

To find marks again, **creased**, **sharp** and **seam** under *Select* pick every edge that carries that mark.

Three shortcuts fill marks in for you:

- **sharp by angle** marks sharp where two faces meet at more than 30 degrees. It works on the selected edges, or on
  the whole mesh when none are picked.
- **seams from UVs** marks a seam wherever two UV islands meet.
- **crease sharp** gives every sharp edge a full crease.

A crease shows when Subdivision is on.

![The Edit Mesh toolbox on its Edges tab, showing the Marks row. 1: the crease amount. 2: the mark commands for crease, sharp and seam, and the ones that derive marks, sharp by angle, seams from UVs and crease sharp.](img/mesh-editing/edge-marks-row.webp){ .shot .fade-b width="322" height="520" loading=lazy }
/// caption
The Marks row on the Edges tab.
///

<div class="shot-key" markdown>
1. The **crease** amount: 0 is smooth, 1 a sharp corner.
2. **sharp by angle** marks edges where faces meet at more than 30 degrees; **seams from UVs** and **crease sharp** derive marks the same way.
</div>

### Unwrap from seams

In the [UV editor](uv-editor.md), the **Unwrap** menu has **From seams**. It cuts the mesh at the edges you marked as
seams and flattens each piece (an island) on its own, so the texture lands where you planned it.

![The UV editor with the Unwrap menu open. 1: the Unwrap menu. 2: From seams, which cuts at the edges marked as seams in Edit Mesh.](img/mesh-editing/uv-from-seams.webp){ .shot width="380" height="270" loading=lazy }
/// caption
Unwrap, From seams.
///

<div class="shot-key" markdown>
1. The **Unwrap** menu.
2. **From seams** cuts at the edges marked as seams in Edit Mesh.
</div>

- With faces picked in Edit Mesh, only those unwrap, and the result is packed into the texture area they had before.
- A bar shows "Unwrapping island 3 of 12" with a **Cancel** button. The work runs in the background, so you can keep
  looking around.
- An island that cannot flatten (a closed piece with no cut, a tube, or one that is too big) keeps its old
  coordinates, and a message says which and why. Add a seam to open it and run the unwrap again.

AI agents reach all of this through `edit_mesh`: the `subdivision` operation sets the level, `crease` and `mark` put
marks on edges, `derive_marks` fills them in, and a `select` with `marked` ("crease", "sharp" or "seam") picks the
marked edges.

### Solidify

**Solidify** gives the selected surface thickness: a copy behind it plus a rim joining the two. A positive **thickness**
goes *into* the surface, a negative one grows outward. It works on an **open** surface or on a whole piece: a closed box
becomes hollow. A patch of a closed mesh is refused: select the whole piece (**Shell**) or delete a face first.

![A box with its top face deleted, made hollow with Solidify at thickness 0.1: the walls now have a visible thickness, and the toolbox shows Solidify options with the thickness. 1: the wall thickness. 2: thickness.](img/mesh-editing/solidify.webp){ .shot .fade-b width="688" height="640" loading=lazy }
/// caption
A box made hollow with Solidify.
///

<div class="shot-key" markdown>
1. **Thick walls**: a copy behind the surface plus a rim joining the two.
2. **thickness**, in world units; negative grows outward.
</div>

Solidify uses averaged vertex normals, so sharp corners get slightly thinner walls.

### Shear

Shear leans the selection. Pick the axis the points **move** along (X, Y or Z) and the axis they are measured **along**, then set the **amount**: each point moves by the amount times its distance along the second axis. An amount of 1 is a 45 degree lean; a negative amount leans the other way.

The axes are the gizmo's, and the lean turns about the gizmo's point. With the gizmo on **World** they are the world's axes; on **Local** they are the picked element's own frame.

Shear works on faces, edges and vertices. Each press is one undo step, and your peers see it.

### Bridge

Select **two** separate pieces and press Bridge. Their boundaries have to have the **same number of edges**. The toolbox prints both counts next to the selection so you can check. Bridging two faces of one solid punches a hole through it; bridging two separate shells builds a tube between them, and the walls are wound correctly either way.

## Edge tools

![The Edit Mesh toolbox on its Edges tab with Slide armed: the edge tools grid, and under it the Edge slide options with the factor. 1: Slide. 2: factor.](img/mesh-editing/edge-tools-slide.webp){ .shot .fade-b width="322" height="440" loading=lazy }
/// caption
The Edges tab with Slide armed and its factor option.
///

<div class="shot-key" markdown>
1. **Slide** moves the selected edges along the faces either side.
2. **factor**, **−1 to +1**: 0 is where the edges are, ±1 all the way onto the neighbouring line.
</div>

| Tool | Key | What it does |
|---|---|---|
| **Move** | | Seat the gizmo on the selected edges (X runs along the edge, Z out of the surface). The welded neighbours stretch with it. |
| **Loop** | <kbd>L</kbd> | Select the whole edge loop through this edge. |
| **Slide** | | Move the selected edges along the faces on either side, keeping the shape. See [below](#slide-edges). |
| **Fill** | <kbd>F</kbd> | Close the hole the selected border edges go around with one new face. See [below](#fill-a-hole). |
| **Bevel** | | Replace the edge with a chamfer strip (width, segments and profile below). A run of connected edges, such as the top of a box or the rim of a cylinder, is bevelled as one piece, with mitered corners where the edges meet. |
| **Extrude** | | Pull a **border** edge out into a new strip of faces. A chain of edges extrudes as one piece; interior edges have nothing to extrude into, so they are refused. |
| **Subdivide** | | Split every face along the selected edge at its midpoint. Both sides split at the same point, so no crack appears. |
| **Shear** | | Lean the selected edges in the gizmo's frame. See [Shear](#shear). |
| **Dissolve** | | Remove the edge and merge the whole faces either side of it into one. Two selected edges on one face make one face. When it cannot dissolve an edge, a message says why. |
| **Delete** | | Remove the whole faces that use the selected edges. |

### Slide edges

Pick a whole line first (**Select ▸ Loop**), then press **Slide**. The options pane shows **factor**: 0 is where the
edges are now, +1 and −1 are all the way onto the neighbouring line on either side. Scrub it and watch the edges move;
**✕ Revert** undoes. A vertex with no single edge to run along (a box corner) stays put. The toast says how many.

### Fill a hole

Select a **border** edge and press **Fill** (<kbd>F</kbd>): the hole it goes around is closed with one new face. One edge
of the rim is enough to fill the whole hole. The cap is wound to match the faces around it. A flat, convex hole becomes a
clean polygon; any other outline is fanned from its centre. Fill closes one rim at a time.

### Mitered corners

Since 1.24 an end where **four or more** faces meet is bevelled with a **mitered corner** (a small cap joining the
chamfer to every face there) instead of being refused. (Before, each end needed exactly three faces.)

![An octahedron with one edge bevelled in 4 segments: a rounded strip along the edge, closed at each end by a mitered corner where four faces meet. 1: a mitered corner.](img/mesh-editing/mitered-bevel.webp){ .shot .vignette width="760" height="520" loading=lazy }
/// caption
An octahedron edge bevelled in 4 segments.
///

<div class="shot-key" markdown>
1. Where **four or more faces** meet, the bevel ends in a **mitered corner**.
</div>

## Vertex tools

| Tool | Key | What it does |
|---|---|---|
| **Weld** | <kbd>W</kbd> | Merge the selected vertices into one, at their centroid. |
| **Create face** | | Build a face from 3 or 4 selected vertices. |
| **Connect** | <kbd>J</kbd> | Select two corners of the same face (<kbd>Ctrl</kbd>+click adds the second): the face is cut in two along the line between them. The two must not already share an edge. |
| **Dissolve** | | Remove each selected vertex and merge the faces around it into one. A vertex in the middle of an edge just leaves that edge. Unlike Delete, the surface stays closed. |
| **Bevel** | | Cut the corner off every selected vertex and cap it. Works on any number of vertices. Since 1.24 it has **segments** (1 – 8): more segments round the corner off, and **profile** sets how far it bulges (0 is a flat, subdivided cap). |
| **Smooth** | | Relax the selected vertices toward their neighbours: *factor* sets how far each pass moves them, *iterations* how many passes. |
| **Slide** | | Constrain the drag to one of this vertex's own edges. Adjusts a profile without pulling the vertex off the surface. A marker shows where it will land, and the clamp toggle decides whether it may run past the edge's end. |
| **Shear** | | Lean the selected vertices in the gizmo's frame. See [Shear](#shear). |
| **Delete** | | Remove every face touching the selected vertices. |
| **Deselect** | | Clear the selection. |

![The Edit Mesh toolbox on its Vertices tab with Bevel armed: the vertex tools grid, and under it the Bevel options width, segments, Out / In and profile. 1: Bevel. 2: segments. 3: profile.](img/mesh-editing/vertex-tools-bevel.webp){ .shot .fade-b width="322" height="440" loading=lazy }
/// caption
The Vertices tab with Bevel armed.
///

<div class="shot-key" markdown>
1. **Bevel** cuts the corner off every selected vertex and caps it.
2. **segments** (1 – 8): more make the corner **rounder**.
3. **profile**: how far the cap bulges; 0 is flat.
</div>

Vertices are drawn as dots sized in **screen** space, so they stay clickable whether you're zoomed into a cube or out of a whole terrain. The **dot size** slider multiplies that size, and turning the adaptive toggle off gives you a fixed world size instead.

## Bevel options

Bevel works in all three modes and shares one set of options:

| Option | What it does |
|---|---|
| **Width** | How far the chamfer reaches, in **world units**. The same 0.1 means the same size on a small prop and a large wall. Clamped per edge, so two bevels can never cross. |
| **Segments** | More segments = a rounder edge. |
| **Profile** | 0 is a flat chamfer, positive domes the cap out, negative dishes it in. |
| **Direction** | Whether the chamfer eats **in** to the shape or grows **out** of it. |

Tool values (the slide factor, the solidify thickness, the bevel segments) are remembered for the session, like the
other tool options.

## Boolean

Combine two meshes into one. Select exactly **two** meshes (<kbd>Ctrl</kbd>+click), then right-click the **first** one ▸
**Boolean**:

| Operation | Result |
|---|---|
| **Union** | merge them into one solid |
| **Subtract** | cut the second out of the first |
| **Intersect** | keep only the overlap |
| **Subtract, keep the cutter** | as Subtract, but the second object stays |

The first object takes the result and the second is removed (except in the *keep the cutter* variant). One
<kbd>Ctrl</kbd>+<kbd>Z</kbd> restores both. Like every mesh edit, it is one undo step and reaches everyone in the session.

![A box with a cylinder subtracted from it: a round hole straight through the middle of the block, the cylinder itself gone. 1: the hole.](img/mesh-editing/boolean-subtract.webp){ .shot .vignette width="1100" height="600" loading=lazy }
/// caption
A cylinder subtracted from a box.
///

<div class="shot-key" markdown>
1. **Subtract**: the second object is **cut out** of the first, and removed.
</div>

!!! note "Limits"
    - The result uses the **first** object's first material.
    - The inputs should be closed meshes: a mesh with holes gives a result with holes (the toast counts them).
    - Very large results are refused by the usual [size limit](#how-big-a-model-can-you-edit).

*New in 2.5.0:* **booleans cut in the background**, so the page no longer freezes. A cut that takes longer than a moment
shows what it is doing (*Subtract is working: cutting (3 of 4)*) with a **Cancel** button, and you can keep looking
around while it runs. If one of the two shapes is moved or edited before the cut lands, nothing is replaced and a toast
says to run it again.

With the official [Mesh booleans module](modules.md#mesh-booleans-manifold) loaded, the result is always a closed mesh.
The first time you run a boolean the app asks *Load the Mesh booleans module?* (**Load** or **Not now**). Without it the
built-in boolean works as before.

## Proportional editing

Switch **Proportional** on and moving one element drags its neighbourhood along, fading off with distance: smooth bulges and dips instead of a single crease. It works in **all three modes**: vertices, edges and faces.

A **ring** on the model shows how far the influence reaches. Roll the **wheel while dragging** to resize it and watch the shape respond; the ring always faces you, so it stays readable from any angle.

It works for **rotate and scale** as well as move. The falloff blends the turn and the scale
toward doing nothing as it fades out, so a rotation twists the surrounding surface instead of
leaving it behind: a vertex halfway through the falloff turns halfway, which is what makes a
straight edge through the radius come out as a spiral.

**Your peers see the whole neighbourhood**, not just the vertices you had selected. A
proportional drag lands on every other screen in **one step, when you let go**: the bulge and
the crease arrive together, as a single geometry change that undoes as one. During the drag,
peers see what they always saw: the live preview if the mesh is under the streaming limit,
and otherwise the result at the end. (The commit obeys the same [size limits](#how-big-a-model-can-you-edit) as any
other topology change; past them the drag stands.)

## Pivot and gizmo

The *Gizmo & pivot* section decides what the gizmo turns around:

- With **several elements selected**, transforms happen about the **centre of the selection**. Rotate a whole patch and it turns as one piece.
- **Place the pivot** yourself by dragging the gizmo: the mesh stays put and only the pivot moves, so the next rotation or scale happens exactly where you want it.
- The gizmo's **orientation** (local or world) and whether it is shown at all are session-wide, and apply to every element mode.

The Pivot row's commands are **Set here** (the centre of the current selection), **Pick…**
(click a point on the mesh; a nearby vertex wins, <kbd>Esc</kbd> cancels), **Move** (drag the
gizmo, the mesh stays put) and **Clear** (back to the selection's own centre). The line under
them always says which one is in force.

!!! note "Slide stands down while a pivot is placed"
    **Slide** measures along the vertex's own edges *from the gizmo*, and a placed pivot has
    moved the gizmo off the vertex, so with one in place slide would do nothing. It now says
    so instead of going quiet: *Vertex slide is off while a custom pivot is placed — the slide
    measures from the gizmo, and the pivot moved it off the vertex. Reset the pivot to slide.*
    Press **Clear** in the Pivot row and slide comes back.

## Clean-up

The *Cleanup* and *Symmetry* sections act on the whole object, not on your selection (Cleanup's commands are icon buttons. Hover one for its name):

| Command | What it does |
|---|---|
| **Recalculate normals** | Rewind every face to point outward, the cure for patches that render dark or inside-out. |
| **Merge by distance** | Collapse vertices closer than the given distance into one and drop the faces that go degenerate. Each vertex joins the first one within the distance, wherever it sits, so two close points are never left apart. |
| **Smooth / Flat** | Switch the mesh between smooth and faceted shading. |
| **Triangulate** | Break every face down into plain triangles. |
| **Tris to quads** | Pair triangles back up into quads. The loop tools work in quads, so this is how you make an imported triangle soup workable again. |
| **Symmetrize** | Keep one half and replace the other with its mirror image, across an object-local **X / Y / Z** axis through the object's origin. Pick which half to keep. |

!!! tip "Model half of it"
    Symmetrize is a one-shot: shape the left side however you like, then mirror it. Faces that straddle the plane are cut cleanly on it, so the two halves join watertight.

### Live symmetry

Since 1.28 the **Symmetry** section has a **live symmetry** switch. While it is on, every edit you make is mirrored
across the chosen axis (the same **X / Y / Z** buttons as Symmetrize) from the side you edited:

- Extrude a face on the left and the right gets the same extrusion.
- In **Vertices** mode, dragging a vertex moves its mirror twin with it, live. A vertex on the mirror plane slides along
  the plane and never leaves it, so the seam stays closed.
- The side your edit changed wins; **keep + / −** only decides when the edit sits on the plane itself.
- The edit and its mirror are **one undo step**.

![Live symmetry on across X: a box in a face session with its left face selected and the gizmo on it, and the toolbox's Symmetry section with the X / Y / Z mirror, keep, Symmetrize and the live symmetry switch. 1: the picked face. 2: live symmetry.](img/mesh-editing/live-symmetry.webp){ .shot .fade-b width="688" height="700" loading=lazy }
/// caption
Live symmetry on across X.
///

<div class="shot-key" markdown>
1. **Mirrored edits**: an edit to this face shows on the other side as you make it.
2. The **live symmetry** switch; X / Y / Z pick the axis.
</div>

Turning it on does not change the mesh. If the mesh is not symmetric yet, press **Symmetrize** first. A vertex with no
twin moves alone.

- Only your own edits are mirrored, and only while the switch is on. Undo, redo, **Cancel** and edits that arrive from
  peers are applied exactly as they were made.
- The switch is yours alone and is not saved: it is off again the next time you open the app. Peers get the mirrored
  geometry like any other edit.

!!! note "Limits"
    - Face and edge gizmo drags are mirrored when you let go, not continuously while you drag.
    - There is no live symmetry switch in VR yet. Edits you make in the headset are mirrored if the switch was turned on
      at the desktop.

## Display

| Toggle | What it does |
|---|---|
| **Wireframe** | Show the edit wireframe overlay (on by default). It draws the **quad** structure. |
| **Show triangulation** | Draw the raw triangles instead. The diagonals inside a quad are an artifact of triangulation, not edges of your model. |
| **Selection outline** | Bring the object outline back while editing (off by default). |
| **Shortcuts** | Turn the single-key shortcuts off, if they get in the way. |
| **?** | Open the key cheat sheet as its own little window you can park beside the viewport. |

The overlay **colours** (wireframe, selection outline and the edit overlay) are yours to set in *Settings ▸ Scene ▸ Wireframe & outline* (**Wireframe color**, **Selection outline color**, **Edit Mesh wireframe** (*Auto* by default) and **Reset line colors**); the edit overlay defaults to picking a colour that contrasts with the material you are editing. Since 1.26 it
re-tints the moment the object's colour changes, so faces and vertices never disappear into a new material colour.

## Snapping while you edit

Element [snapping](snapping.md) applies to the mesh gizmo too. Switch on the **Vertex** target and a dragged vertex bites onto another one, which is how you close a seam by hand without nudging.

## Your mesh remembers its faces

Older versions worked out what a "face" was every time you clicked, by looking for triangles lying flat against each other. That guess falls apart as soon as you edit: rotate an extruded band a few degrees and its wall quads twist just enough to look like real creases, at which point the loop tools quietly stop working.

The face structure is **stored with the mesh** now. Operations describe the faces they create, so quads survive being rotated, subdivided and bridged, the loop tools keep working after any edit, and a face can have more than four corners: dissolving an edge leaves one real n-gon rather than a fan of triangles.

!!! note
    One exception: an **autosave** snapshot is stored as GLTF, which cannot carry the face structure, so a restored autosave falls back to deriving it. Saved `.tpscene` files and sessions keep it.

## Converting to a mesh

Right-click a group or a multi-selection ▸ **Convert to mesh** merges it into a single editable mesh, materials and all, as one undo step. Use it when you've assembled a shape from primitives and want to treat it as one piece.

The materials survive as **slots** on the merged mesh. See [UV & Textures](uv-editor.md) for assigning faces between them.

## Sculpting

For organic shaping there's a brush instead: right-click a mesh ▸ **Sculpt mesh** (or **Sculpt terrain** on terrain): raise, lower, smooth and flatten with a round brush. See [Terrain & Sculpting](terrain.md).

## Keyboard reference

The same list lives behind the **?** button in the toolbox.

| Keys | Action |
|---|---|
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Next / previous element mode (Vertices → Edges → Faces) |
| <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> | Gizmo: Move / Rotate / Scale |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select all |
| <kbd>Ctrl</kbd>+<kbd>I</kbd> | Invert the selection |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Y</kbd> | Undo / redo one step inside the session |
| <kbd>Tab</kbd> (outside a session) | Enter Edit Mesh on the selected object |
| <kbd>Esc</kbd> | Done: leave the session |
| <kbd>E</kbd> / <kbd>I</kbd> / <kbd>G</kbd> | Faces: arm Extrude / Inset / Move |
| <kbd>S</kbd> / <kbd>C</kbd> | Faces: Subdivide / Loop cut |
| <kbd>Shift</kbd>+<kbd>S</kbd> | Faces: smooth Subdivide (nothing picked = the whole mesh) |
| <kbd>Ctrl</kbd>+click | Add the shortest path from the last pick (all modes) |
| <kbd>B</kbd> / <kbd>F</kbd> / <kbd>X</kbd> | Faces: Bridge / Flip normals / Delete |
| <kbd>F</kbd> | Edges: Fill the hole |
| <kbd>K</kbd> | Faces: Knife |
| <kbd>Shift</kbd>+click / <kbd>Enter</kbd> / <kbd>Backspace</kbd> | Knife: place a corner / end the cut at the last corner / take the last corner back |
| <kbd>L</kbd> | Loop select (faces: again = perpendicular) |
| <kbd>Ctrl</kbd>+<kbd>+</kbd> / <kbd>-</kbd> | Faces: grow / shrink the selection |
| <kbd>W</kbd> | Vertices: weld the selected vertices |
| <kbd>J</kbd> | Vertices: connect two corners of a face |

*Since 1.79* the *Mesh edit* group also has **Move now**, **Rotate now** and **Resize now** (no key by default): the
picked vertices, edges or faces follow the pointer at once, as in the
[3D view](controls.md#move-now-rotate-now-resize-now). The axis locks use the object's own axes (Local) or the world's
(Global), the gesture is one undo step, and <kbd>Esc</kbd> leaves the geometry and the undo history as they were with
the session still open. The Blender style [keymap](controls.md#keymap-presets) puts them on <kbd>G</kbd> /
<kbd>R</kbd> / <kbd>S</kbd>: then <kbd>G</kbd> no longer arms Move (the toolbox button stays) and Subdivide moves to
<kbd>Shift</kbd>+<kbd>S</kbd>, so smooth Subdivide has no key there (tick **smooth**, or give it a key in Settings).

These keys can be rebound in the *Mesh edit* group of **Settings ▸ Shortcuts**. Some rows serve two modes, so rebinding
one moves both: **L** is Loop in every mode, and **F** is Flip normals in Faces *and* Fill in Edges. **J** (Connect) has
its own row. **Bisect** and the **Path** toggle have rows too, with no key until you give them one.

## In VR

Mesh editing works in VR too: the radial menu's **Selected ▸ Edit mesh** covers face select, extrude, inset, move and stretch, with the amount adjusted live by moving your controller. Its **Path** row makes each trigger pick add the shortest path from your last pick. See the [VR Guide](vr.md).

## Collaboration

- Editing an object **locks it**. Your peers can see it but not edit it at the same time.
- Live gestures stream a preview to peers several times a second; the final shape is committed when you let go.
- **Separate** keeps the new object's face grouping (quads and n-gons) for everyone in the session, but a peer who joins
  *later* re-derives it, the same rule as for every edited mesh.
- *Since 1.95* two people editing one mesh at the same moment end up with the same mesh: the edit of the person holding the
  edit lock is kept, and the other person is told. An undo of a mesh that a peer has touched since is refused, with a
  message saying why, rather than undoing their work.
- A topology change travels as a full geometry snapshot. That has a ceiling, but a generous one: roughly half a million vertices, which is about thirty times what earlier versions allowed.

### How big a model can you edit?

Three separate limits, and they are different questions:

| Limit | What it governs |
|---|---|
| **Commit** (~500k vertices) | The finished edit that replicates and lands in undo. |
| **Live preview** (~15k vertices) | What streams to peers *during* a gesture. Above it your edit still works and still replicates. Peers just see the result when you let go instead of watching it move. |
| **Edit Mesh entry** (5000 triangles; 2500 before 2.5.0) | How dense a mesh may be before the session refuses to open, so the interaction stays responsive. Raise it in **Settings ▸ VR** if your machine can take it. |

All three come from measurement rather than caution: the numbers are what the wire, the frame budget and memory actually stood up to.

Big meshes stay quick: since 1.78 the operators run on a mesh core built for it, and dragging faces, edges or vertices
updates a dense mesh in place, so a 67,000-triangle model follows the pointer. The very first operation after you enter
Edit Mesh may ask you to try again in a moment while the mesh tools finish loading in the background.
