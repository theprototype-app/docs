# Selecting objects

How picking, box select, groups and the selection set work.

## Selection

- **Click** an object to select it. The transform gizmo attaches.
- **Double-click** it to open its properties (right-click ▸ *Properties* and the object list do the same). Once open, Properties follows every selection, without pulling its tab over another one you picked, and keeps the last object when you deselect.
- **New objects do not open the properties.** Adding a primitive, placing a pack item or prefab, or pasting selects the new object but leaves the properties panel closed; if the panel is already open, it switches to the new object.
- **Click empty space** to deselect.
- **Shift+click** adds or removes objects from a multi-selection (the last-picked object is the primary).
- **Shift+drag** on empty space draws a box-select marquee.
- **Alt+click** cycles through everything under the cursor, front to back; see [Inside and behind water](selection.md#inside-and-behind-water).
- **Ctrl+A** selects everything in the scene. Inside a mesh editing session it keeps its other meaning (select every face, edge or vertex), so the two never collide.
- **Ctrl+D** duplicates the selection; see [Duplicating](selection.md#duplicating) for what a copy brings with it.
- Selecting an object **locks it for other peers**; a locked object shows who holds it, and its right-click menu offers **Request control** to ask for a handover (see [Locks and drafts](../locks-and-drafts.md)).

### Edit and Interact

The editor has two click modes. Switch with the **Interact mode** cell on the bottom bar (it sits
between the transform tools and Play. The default order is Move, Rotate, Scale, Pivot, Interact, Play,
Object list, Node editor, Explorer, Animation), or press **I**:

- **Edit** (the default): every click selects, so every object, module pieces included, can
  be picked and moved.
- **Interact**: clicks and drags work the way they do in play, without starting the game:
  piano keys play, buttons press, On Click nodes fire, and a press on a crate
  [carries it](../physics.md#carrying-things-in-interact) while a simulation runs. Nothing gets selected.

**Interact keeps your selection for later.** Turning Interact on clears the selection: no outline, no gizmo, you are
playing, not editing. Turning it off brings back what was selected, minus anything deleted meanwhile. If you
picked something else while in Interact (from the Objects list, say), that newer choice is kept instead. On a phone the
[selection toolbar](../interface/on-a-phone.md#the-selection-toolbar) stays up while Interact is on, so you can turn it off again.

**Play** is the third mode, entered with the play button as before.

In **Edit inside a running game**, every object can be moved: a body you drop stays where you put
it (it is parked out of the simulation) until you leave Edit.

**FPS and draw calls**: *Settings ▸ Interface ▸ Viewport* shows a small counter in any mode:
frames per second, frame time, draw calls and triangles. Draw calls turn amber above 120 and red
above 150, the budget of a Quest headset; in VR the same counter is a strip in front of you.

### Clicking through glass

A see-through wall no longer steals the click from what is behind it: shells that are nearly
transparent, or marked **Click-through in the viewport** (Properties ▸ Object), are skipped. To
reach something that is still covered, **click the same spot again** (a moment after the first
click, so it is not a double-click). Each repeat selects the next object down under the cursor,
and wraps round.

### Inside and behind water

A click selects what is **inside or behind** a water volume: the fish in the Aquarium, the duck in the Fluid
tank toy, the stones on the seabed. With nothing behind it (the open ocean, the very edge of a surface) the click takes
the water itself.

- **<kbd>Alt</kbd>+click cycles** through everything under the cursor, front to back: the first <kbd>Alt</kbd>+click
  takes the frontmost (often the water), the next one on the same spot the object behind it, and so on, wrapping round.
  A small chip by the cursor says **"2 of 4 · Fish orange"**; screen readers hear *"Selected 2 of 4: Fish orange"*.
- **Hold <kbd>Alt</kbd>** to preview: a box marks what an <kbd>Alt</kbd>+click would select, with the same chip. Let go
  of <kbd>Alt</kbd> and the preview disappears.
- The object list always reaches every object, whatever is in front of it.

![Alt+click on a crate with a ball and a post inside it: the second click picked the ball, and the chip beside the cursor reads 2 of 3 · Ball. 1: the chip, which says which of the three you have.](../img/controls/alt-click-cycle.webp){ .shot .fade-l .fade-r .fade-t .fade-b width="560" height="420" loading=lazy }
/// caption
Alt+click steps through what is under the cursor; the chip says which one you have.
///

<div class="shot-key" markdown>
1. The chip says **which one** you have: 2 of 3, and its name.
</div>

**Configure Scene ▸ Advanced ▸ Selection passes through** chooses what clicks go through:

| Option | Default | What it does |
|---|---|---|
| **Water** | on | water volumes and particle-fluid tanks let clicks through |
| **Transparent surfaces** | off | any see-through material (glass, a 0.5-opacity panel) lets clicks through |
| **Triggers** | off | trigger volumes (physics sensors, the *Water/trigger* collision group) let clicks through |

It is saved with the scene and shared with everyone in it. Surfaces below 25 % opacity and objects marked
**Click-through in the viewport** always let clicks through, as before.

**In games**, clicking, carrying and the VR laser skip water and trigger volumes: the laser ends on the fish, not on the
water in front of it, and a press reaches what it ends on. A lone trigger with nothing behind it can still be clicked. A
game that wants its rays to stop at water or triggers sets `play.rayHits: {water: true, triggers: true}` in its scene's
play block.

!!! note "Ping moved"
    Since 1.25 <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+click pings a spot for everyone (it used to be <kbd>Alt</kbd>+click).
    **Ping here** in the right-click menus is unchanged.

The <kbd>Alt</kbd> preview and the chip are desktop-only; in VR the laser itself shows the target. The cycle order is by
distance along the ray, and objects nested inside a group are picked as the group.

### Module content in the object list

Things a module builds outside the scene (the Untangle board, a piano, a generated dungeon) are
listed in the object list's **Module content** section. Click a row to frame it; its menu hides
it on your screen or opens the module's toolbox. The rows are read-only, and the module rebuilds
that content itself.

### The object list from the keyboard

The object list takes the keyboard as soon as you bring it forward (opened, its toolbar button, <kbd>O</kbd>, or a press on its header), so the arrow keys work straight away (it never takes the keys from a text field you are typing in). The [Explorer](../explorer.md) does the same. Clicking anywhere in the list gives it focus too, and the tree walks from the keyboard:

| Keys | Does |
|---|---|
| <kbd>↑</kbd> / <kbd>↓</kbd> | Move through the visible rows, selecting as you go |
| <kbd>Shift</kbd>+<kbd>↑</kbd> / <kbd>↓</kbd> | Extend the selection |
| <kbd>→</kbd> | Expand a group, or step into its first child if it is already open |
| <kbd>←</kbd> | Collapse a group, or jump to the parent if it is already closed |
| <kbd>Home</kbd> / <kbd>End</kbd> | First / last row |
| <kbd>Enter</kbd> | Open the object's Properties |
| <kbd>F2</kbd> | Rename inline (<kbd>Enter</kbd> commits, <kbd>Esc</kbd> cancels) |
| type a name | Jump to the first object starting with those letters; one letter pressed again cycles |
| <kbd>Delete</kbd> / <kbd>Backspace</kbd> | Delete the selection |
| <kbd>F</kbd> | Frame the selection in the 3D view |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> / <kbd>Ctrl</kbd>+<kbd>A</kbd> | Duplicate the selection / select all |
| <kbd>Esc</kbd> | Hand the keyboard back to the viewport |

The list never flies the camera: <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> and <kbd>Q</kbd>/<kbd>E</kbd> do
nothing while it has the keys.

<kbd>↓</kbd> in the list's **Search objects…** box drops you into the results. Type-ahead matches what you typed first, so a Cyrillic name is reachable by its own letters, and falls back to the physical key so a Latin name is still reachable on a non-Latin layout.

### Dragging a selection in the object list

Drag any **selected** row in the object list and the whole selection comes along:

- drop it on a **group** and they move into it;
- drop it on **any other object** and they become its children;
- drop it on the list's empty area or its header and they go back to the top level.

World positions are kept and a drop is one undo step. An object cannot be dropped into its own child. Local-only objects
(ones not shared with the session) dropped onto a shared parent become shared, as before.

Local objects also stay out of files: a downloaded scene, a whole-scene export, a published or submitted scene and a
game export leave them out and say how many ("1 local object was not included"). Share them first to include them.

### What double-click does

Opening properties is the default, but it is a setting: **Settings ▸ Scene ▸ Selection ▸ Double-click action** offers *Open properties*, *Edit mesh*, *Focus and isolate* and *Select same type*.

**Isolate** hides everything else rather than fading it, because fading would mean writing to materials that other people are sharing.

### Very small objects

An object scaled (or animated) down to almost nothing has no surface left to click. It gets a small dot drawn at its origin so there is something to aim at, and a click near that dot selects it.

!!! note
    At *exactly* zero scale the viewport click does not reach it yet; select it from the object list instead. That one is a known gap.

### Selecting without a keyboard

On a phone or tablet there is no <kbd>Shift</kbd> to hold and no right-click, so the same
two gestures are available as a **mode**. *Settings ▸ Interface ▸ Touch tools* puts round
**Undo**, **Redo** and **Multi-select** buttons beside the logo. They are on by default on phones
and narrow windows, off by default with a mouse. With a mouse, [Edit positions](toolbar-and-shortcuts.md#edit-positions) arranges that row too,
and its menu's **Show cluster** turns it on.

With **Multi-select** on:

- a **tap adds** to the selection instead of replacing it, and
- a **drag on empty space** draws the box-select marquee.

It works the same inside a mesh editing session, on vertices, edges and faces. Everything
else already has a touch path: long-press the viewport for the right-click menu, and the
**+** button opens the same create menu. On a phone the same toggle is **Select multiple** on the
[selection toolbar](../interface/on-a-phone.md#the-selection-toolbar).

### Tapping to select on a touch screen

- Tap an object to select it; **tap it again to deselect it**.
- With **Select multiple** on, each tap toggles that object in or out of the selection.
- A double-tap still does your [double-click action](selection.md#what-double-click-does) (by default: open its properties).
- To reach an object hidden behind another, use the Objects list. (A mouse can still click the same spot again, or
  <kbd>Alt</kbd>+click, to select what is behind.)

### Duplicating

**Ctrl+D** (or right-click ▸ *Duplicate*) makes a working copy of what is selected. Right after you create something,
that is the new object. With nothing selected, Ctrl+D says so and creates nothing. A copy is a copy of
everything that belongs to the object, not just its shape:

| Comes along | |
|---|---|
| geometry, transform, children | always |
| material and its texture slots | its own detached copy, unless you ask them to be [shared](selection.md#sharing-one-material) |
| physics, origin, camera settings | always |
| **animation clips** | yes, the copy plays its own |
| **object flow graph** | yes, with fresh node ids |
| **shader graph** | yes, otherwise the copy would render frozen |

An embedded **Object Flow** node inside a copied graph keeps pointing at the object it
referenced. Re-aiming it at the copy is a decision only you can make, so it is left alone.

Each of the last three can be switched off in *Settings ▸ Scene ▸ Duplicate* if you would
rather a copy came out bare. An object that inherits the **scene default** shader keeps
inheriting it. It does not get a private snapshot.

### Sharing one material

*Settings ▸ Scene ▸ Duplicate ▸ **Share materials*** changes what a copy gets. Off (the
default), a duplicate gets its own copy of the material, so editing one leaves the other
alone. On, the copy and the original are **one material**: an edit to either changes both,
for everyone in the session. Geometry is always copied either way.

It is your setting, not the scene's: two people in one session can reasonably disagree
about how *they* duplicate. What it produces (the link itself) is scene data, and
replicates like anything else.

An object whose material is shared says so in its **Material** section: *This material is
shared with N other objects. Editing it here changes them too, for everyone.* **Unlink**
beside it gives that one object its own copy back and leaves the rest sharing.

The link survives everything a copy normally survives: saving and reloading the scene,
undo, a peer duplicating the object again, and a late joiner arriving afterwards. The one
thing that cannot share is an object with **more than one material slot**, so it is left
copying, rather than half-linked.

### Editing a multi-selection

Select several objects (<kbd>Shift</kbd>+click, box select, <kbd>Ctrl</kbd>+<kbd>A</kbd>) and open **Properties**: the
panel says **Editing N objects**, and every row applies to all of them.

![Properties with three objects selected: the Editing 3 objects notice, the Transform section with Move origin and the Pivot row, then the Arrange section with its align and distribute buttons.](../img/controls/multi-edit.webp){ .shot .fade-l .fade-b width="688" height="700" loading=lazy }
/// caption
Properties with three objects selected: every value below applies to all of them.
///

- **Shared values show; differing values show a dash.** A slider, number or list whose objects disagree reads **—**, a
  checkbox shows the in-between state, and a material or emission colour says *(mixed)* under the picker.
- **Setting a dashed row sets every object** to the new value. Type into a dashed Roughness, tick an in-between
  **Cast shadow**, pick any entry in a dashed list.
- **One edit is one undo step** for the whole selection, and <kbd>Ctrl</kbd>+<kbd>Z</kbd> puts each object back to
  *its own* previous value. **Visible**, **Cast / Receive shadow**, **Render order**, **Frustum culled** and
  every **Light** row (colour, intensity, distance, decay, angle, penumbra, shadow bias / softness / map size) undo too.
- **Several lights** selected together are edited together; a row only some light types have (a spot light's
  **Angle**) reaches the lights that have it.
- Your peers see the change **in one step**: the whole selection's edit travels as one message.

Name, uuid, LOD, Water and particle emitters stay single-object, and **Geometry** reaches only the objects of one shape
type (the panel says which). Click the one object for those. Transform rows on a multi-selection move, turn and scale
the **set** about its [pivot](transform-gizmo.md#the-pivot-of-a-multi-selection) rather than each object's own numbers: typing a value
moves the set as a whole instead of collapsing it onto one plane.

### Rounded boxes

A **Box** has two more Geometry rows: **Corner radius** rounds every edge and corner (0 = square,
the default; it stops at half the shortest side), and **Corner segs** (1 – 6, shown once the radius is above 0) sets
how smooth the rounding is. While a box is rounded, the Width / Height / Depth segment rows are hidden: the rounding
builds its own grid.

- The file keeps the box as its size plus these two numbers, not as every vertex. A rounded crate is a few hundred
  bytes instead of about 270 KB, and you can still change its size or radius later.
- **Convert to a rounded Box**: select a mesh that is *exactly* a rounded box made elsewhere (a baked one, as older
  templates and some imports carry) and its Geometry section offers the button. It looks the same afterwards, saves
  small and gets its Geometry rows back. Nothing is converted unless you press it, and one
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> puts the mesh back.
- Agents: `set_geometry` with `{radius, radiusSegments}` on a Box; `list_scene` shows both under `geometry`.
- An app older than 1.74 (a peer, or the file opened there) shows a rounded box as a square box of the same size.
