# The transform gizmo

Move, rotate and scale handles, snapping, pivots and gizmo styles.

## Transform gizmo

| Key | Mode |
|---|---|
| <kbd>1</kbd> | Move (translate) |
| <kbd>2</kbd> | Rotate |
| <kbd>3</kbd> | Scale |

![The same crate three times: with the Move gizmo (three arrows), the Rotate gizmo (three rings) and the Scale gizmo (three handles with cubes on their ends).](../img/controls/gizmo-modes.webp){ .shot width="1584" height="440" loading=lazy }
/// caption
<kbd>1</kbd> Move, <kbd>2</kbd> Rotate, <kbd>3</kbd> Scale in the **Separate** gizmo style. The same buttons are on the bottom bar.
///

### Gizmo styles

The handles come in four styles. **Settings ▸ Controls ▸ Gizmo ▸ Gizmo style** (*since 1.90*; the
Gizmo card was in Settings ▸ Scene before):

| Style | What you get |
|---|---|
| **All in one** (the default) | arrows, plane squares, rings and resize cubes together, plus a centre knob (<kbd>Shift</kbd> + the knob moves freely) |
| **Puck** | the touch puck, made for a thumb: slide the ground disc to move, the lift arrow raises, the ring turns and the knob resizes evenly; tap the disc for the per-axis handles |
| **Separate** | the classic gizmo: one tool's handles at a time (the picture above) |
| **Box** | a box at the object's size: a face arrow pushes or pulls one side (the opposite side stays), a corner resizes evenly about the opposite corner, the arc turns it, and the size (*W × H × D m*) shows while you drag |

*Since 1.90* **All in one** is the default on every device. A phone or tablet that had the touch puck by default now
shows the All in one gizmo; the puck is still there, in **Gizmo style**. A style you picked yourself is kept. Pick
**Separate** for the gizmo of earlier versions. **Handle size** (Small / Medium / Large) makes every handle smaller or bigger, and **Show** switches off the handle kinds
you do not want in the style you use. These are settings of **this device**: nobody else sees your style, and a drag
does exactly what it did before (one undo step, the same live update for everyone in the session). The gizmo is not
shown in VR.

**Press a tool again to step its handles.** Pressing <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> (or the Move, Rotate
or Scale button) on the tool that is already active steps it: **that tool's handles → all in one → hidden** → that
tool's handles again. The button shows small corner ticks while it is on all in one and is dimmed while hidden; picking
another tool always lands on that tool's own handles. In the All in one, Puck and Box styles the buttons filter
the handles by tool, and these styles start on all in one.

**On a phone or tablet** (*since 1.90*) All in one starts with the current tool's handles only, each one big enough
for a finger. Tap the round knob in the middle to switch between Move, Rotate and Scale. Press the tool button again
to see every handle at once. With a mouse nothing changes.

**Axis chips on the puck** (*since 1.90*). Next to the orientation chip the puck has chips for **X**, **Y**, **Z**
and the **XY**, **YZ**, **XZ** planes. Pick one and the puck moves, turns and resizes only along it; an axis shows as
a line through the object. Pick it again to drag freely. *Since 1.91* dragging from the Move, Rotate or Resize
button keeps to the picked axis too.

*Since 1.92* the puck shows one compact pill with the orientation and the axis lock. Tap it for the full row of axis
chips. **Settings ▸ Controls ▸ Gizmo ▸ Show axis and orientation chips** sets this for each gizmo style: **Off**,
**Compact** or **Always open**. The Puck starts on Compact; the styles with axis handles start Off, because their
handles are the locks.

**An axis lock rules the puck** (*since 1.92*). The lift arrow and the ring follow the picked axis, and handles the
lock rules out are dimmed and do nothing. While you drag, a readout says what really happens: above the bottom bar on
a touch screen, under the gizmo with a mouse.

### The gizmo menu

*New in 1.92.* Hold the gizmo's centre for half a second without moving to open the gizmo menu: **Show chips**,
**Orientation**, **Lock**, **Gizmo style**, **Handle size**, **Snap**, **Reset rotation**, **Reset scale** and
**Gizmo settings…**. A hold on a handle further out stays a drag of that handle. The orientation pill's menu also ends
with **Gizmo menu…**.

### Gizmo orientation

*New in 1.90.* The orientation decides which axes the handles follow:

| Orientation | The handles follow |
|---|---|
| **World** | the world axes |
| **Local** | the object's own axes |
| **Face** | a face you click, on this object or another one |
| **Custom** | a frame you turn yourself |

Pick it in the Inspector, under **Gizmo orientation**, or on the chip beside the gizmo. *Since 1.92* **World** and
**Local** are also in the menu of the Move, Rotate and Resize buttons. It is yours for the session:
it is not saved and nobody else gets it. Typed values keep their meaning.

Resize along a direction that is not the object's own is not offered. You get the even resize, and the line *Scale
along this direction needs Deform or Edit Mesh*.

**Press a tool button and drag** to transform at once: press on Move, Rotate or Scale, drag away from the button, and
the selection moves, turns or resizes as you drag; let go to keep it. It works on the bottom bar and on the phone's
[selection strip](../interface/on-a-phone.md#the-selection-toolbar).

### Move now, Rotate now, Resize now

, for keyboard users: the selection follows the pointer **at once**, with no handle to grab.

- <kbd>X</kbd> / <kbd>Y</kbd> / <kbd>Z</kbd> lock an axis; press two of them to lock a plane; with no lock it moves in
  the plane of the view.
- **Type a number** for an exact amount.
- Hold <kbd>Shift</kbd> for fine steps, or <kbd>Ctrl</kbd> to snap.
- <kbd>Enter</kbd> or a left click **keeps** it; <kbd>Esc</kbd> or a right click **cancels** it.

The whole gesture is **one undo step**, and everyone in the session sees it move live. A line at the top of the view
says what is running. The same three work in the [UV editor](../uv-editor.md#keys) (<kbd>X</kbd> / <kbd>Y</kbd> lock U /
V there) and in [Edit Mesh](../mesh-editing.md) on the picked vertices, edges or faces.

They have **no key by default**: give them one in **Settings ▸ Shortcuts** (*Move now*, *Rotate now*, *Resize now*),
or pick the Blender style [keymap](toolbar-and-shortcuts.md#keymap-presets), which puts them on <kbd>G</kbd> / <kbd>R</kbd> /
<kbd>Alt</kbd>+<kbd>S</kbd>. The axis locks are <kbd>X</kbd> / <kbd>Y</kbd> / <kbd>Z</kbd> in every keymap and act only
while one of these runs, so <kbd>Z</kbd> still cycles the view mode the rest of the time.

Snapping is configured from the right-click menu under **Snapping**. Options include grid steps and snap-to-surface, plus snapping onto real geometry: vertices, edges, faces and other objects, optionally turning the object onto the surface it lands on. See [Snapping](../snapping.md).

### Hiding the gizmo, and getting the selection back

Pressing the key of the mode that is **already active** steps it to all in one, and pressing it once more hides the gizmo and the selection (see [Gizmo styles](transform-gizmo.md#gizmo-styles)), so you can look at the object with nothing in the way. Pressing **any** mode key brings the same selection back in that mode. A multi-selection comes back whole, with the origin you placed by hand, and inside [Edit Mesh](../mesh-editing.md) the face, edge or vertex you had picked comes back too. The gizmo button under **Gizmo & pivot** in the Edit Mesh toolbox does the same thing as the key, and <kbd>G</kbd> counts as a mode key, so it recalls as well.

An object that was deleted, or that a peer locked in the meantime, is left out and a toast says how many were skipped.

!!! note "Inside mesh edit"
    <kbd>1</kbd>/<kbd>2</kbd>/<kbd>3</kbd> keep meaning Move / Rotate / Scale inside an [Edit Mesh](../mesh-editing.md) session. They are what you reach for mid-edit. The element modes (vertices, edges, faces) are on <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd>.

### Each object's origin

Every object carries its own **origin**, the point it rotates, scales and hinges around. The properties panel's Transform section has one-click presets: **Bottom**, **Centre**, **Median**, **World 0**, and **Children** for a group, or you can place it by hand:

- **Move origin** switches the gizmo to the pivot: drag it (or type coordinates) and the mesh stays put. Grid and surface snapping still apply. Press **Done** when it's where you want it.
- **Pick from mesh…** opens [Edit Mesh](../mesh-editing.md) so you can put the origin on real geometry: click a vertex (or Ctrl+click both ends of an edge to hinge on it), then press **Set origin here**.
- **Bottom** puts the pivot on the footprint, so the object sits on the ground.
- Flow **Spin** and **Orbit**, and physics joints, all turn about the origin you set. That is how you hinge a door.

The origin travels with the object: it replicates, saves, undoes, and is baked in on GLTF export.

**Typing a rotation honours it.** Once an object has an origin, a rotation or scale typed into the Transform rows turns it about that origin (the same thing a gizmo drag does) instead of about its own local zero. That matters most for a **group**: a group made by dragging objects together, or with `/group`, sits at world zero, so its origin is one right-click away: **Origin ▸ Centre of children**, **World zero** or **Reset origin** on the group's right-click menu. Lights have an origin too: give a sun one and Rotate swings it around that point (see [Lights](../camera.md#lights)).

### The pivot of a multi-selection

With several objects selected, what the set rotates and scales about is a choice: one setting, in three places:

- the **Pivot** button on the [toolbar](toolbar-and-shortcuts.md#the-toolbar), next to Scale: its icon and tooltip name the current mode, and a
  click steps to the next one;
- the **Pivot** dropdown in the properties panel's Transform section, or right-click ▸ **Pivot point**;
- in VR, **Settings ▸ Editing ▸ Pivot point** (see [Grabbing a selection](../vr.md#grabbing-a-selection)).

![Three objects selected together in Rotate mode. 1: one gizmo turns the whole set about the median point of the selection. 2: the Pivot button on the bottom bar, which steps through the pivot modes.](../img/controls/multi-pivot.webp){ .shot .fade-l .fade-r .fade-t width="680" height="643" loading=lazy }
/// caption
Rotate turns the whole selection about one pivot; the Pivot button picks which.
///

<div class="shot-key" markdown>
1. One gizmo for the whole selection, at its **median point** (the default mode).
2. The **Pivot** button: each click steps to the next pivot mode.
</div>

| Mode | Turns about |
|---|---|
| **Median point** | the centre of the selection (the default) |
| **Active object** | the origin of the object you picked last (in VR, the one you grip) |
| **Individual origins** | each object's own origin, so a row of doors all swing on their own hinges |
| **Parent origin** | the origin of the parent they all share. Offered only when they share one |

The gizmo drag, the typed rows and a VR grip all obey it. Moving is never per-object: a translation moves the set as
one. An origin you placed by hand with **Move origin** overrides the mode until you select again.

### Numeric fields

Every number in the app is the same control: **drag** it to scrub, or **type** into it for live updates. <kbd>↑</kbd>/<kbd>↓</kbd> step by one unit. Hold <kbd>Ctrl</kbd> for ×10, <kbd>Shift</kbd> for ×100, and <kbd>Esc</kbd> reverts what you typed.

That includes the numbers inside **node editor cards**, **shader nodes** and the
**animation window**. Dragging one of those scrubs the value without dragging the card.
Scrubbing an animation key or a shader parameter is **one undo step**, not one per pixel.

That holds for **every slider and number field inside a node**, every node type, and the knobs in a
behaviour's [Open view](../behaviours.md#the-live-node-view): a drag changes the value, never the node and never the whole
graph, and the behaviour view no longer flickers the cursor.

![A behaviour's Open view in the node editor, for a small waves_spawner behaviour: its params waves, size, interval and speed as knobs with sliders on the left, wired into its handlers. 1: a param's knob, which drags its value.](../img/controls/behaviour-view-knobs.webp){ .shot .fade-r width="688" height="524" loading=lazy }
/// caption
In a behaviour's Open view, a param's knob drags its value, not the graph.
///

<div class="shot-key" markdown>
1. A **param knob**: **drag it** to change the value (it writes the source), never the graph.
</div>

Fields that hold a distance or an angle also accept a typed **unit** (`12cm`, `4in`,
`90deg`); see [Units](../units.md).

#### Maths in number fields

<!-- mac-number-maths -->
Number fields do maths: type `2*(3+1)`, `10-2.5` or `(1+2)/4` in any number box (the Inspector, Configure
Scene, tool windows, node cards) and press <kbd>Enter</kbd>. `+=2`, `-=1`, `*=1.5` and `/=2` change the value that is
there, and with several objects selected they change each object's own value. A comma works as the decimal point.
Maths that does not add up keeps the old value and says "Not a number". A plain number still applies as you type; a
sum waits for <kbd>Enter</kbd> (or for you to leave the field). On a phone or tablet the number keypad has no operator
keys; use a hardware keyboard for maths.

#### Number fields and undo

Every number field you can drag (the Inspector's **Position** / **Rotation** / **Scale** and its other
values, shader-node vectors, and the [Animation window](../animation.md)'s length, speed, fps, step and key fields) works
the same way with undo:

- **One drag is one undo step.** However far you scrub, one <kbd>Ctrl</kbd>+<kbd>Z</kbd> puts the value back where the
  drag started. (Before, a shader vector took two, and the Animation window's length, fps and step took one per pixel
  moved.)
- **One typed edit is one undo step.** Click a field, type a value (it applies as you type) and press <kbd>Enter</kbd>:
  that is one step, even if you paused between keys.
- **<kbd>Esc</kbd> cancels typing.** It puts back the value the field had before you started, as it already did for
  arrow-key steps, and leaves nothing on the undo stack.
- **Undo shows at once.** After <kbd>Ctrl</kbd>+<kbd>Z</kbd> the Position / Rotation / Scale rows show the restored
  numbers straight away. Before, they kept the old number until you clicked something, and dragging from it made the
  object jump.
- The Animation window's playback **Speed** is undoable now too.
- **Selecting a shader node is not an edit.** Clicking a node in the [Shader editor](../shader-graph.md) selects it on your
  screen only: it adds no undo step and is not sent to the other people in the session.

### Copy, paste and reset values

Every value in the **Properties** panel and in **Configure Scene** can be copied, pasted and reset: one
number, a whole vector (Position / Rotation / Scale), a colour, a choice, an on/off switch, or a whole section (all of
Transform, all of Material…). What you copy is plain text, so you can paste it into a notepad or a code editor, edit it
there, and paste it back.

**Where:**

- **Right-click a value** (desktop) or **press and hold it** (phone or tablet): **Copy**, **Paste**, **Reset to
  default**.
- **Right-click a vector's name** (*Position*): **Copy vector**, **Paste vector**, **Reset**, and **Paste X / Y / Z
  only**. Right-click one of its X / Y / Z boxes for that single number.
- **Right-click a section header** (*TRANSFORM*): **Copy section**, **Copy as JSON** (indented, for a code editor),
  **Paste section**, **Reset section**. With several objects selected: **Paste to all selected (N)**.
- **Keyboard** (as in Blender): point at a field or a section header and press <kbd>Ctrl</kbd>+<kbd>C</kbd> /
  <kbd>Ctrl</kbd>+<kbd>V</kbd> (<kbd>⌘</kbd><kbd>C</kbd> / <kbd>⌘</kbd><kbd>V</kbd> on a Mac). While you are typing in a
  box, <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> copy text as usual.

![Properties of a Box with Position right-clicked: Copy vector (Ctrl+C), Paste vector (Ctrl+V), Reset, and under One axis Paste X only, Paste Y only, Paste Z only](../img/controls/copy-paste-vector-menu.webp){ .shot .fade-l .fade-b width="688" height="560" loading=lazy }
/// caption
A vector row's right-click menu: copy, paste, reset, or paste one axis.
///

![The TRANSFORM section header right-clicked: Copy section, Copy as JSON, Paste section and Reset section](../img/controls/copy-paste-section-menu.webp){ .shot .fade-l .fade-b width="688" height="560" loading=lazy }
/// caption
A section header's right-click menu.
///

**What the clipboard holds:**

| Copied | Text |
|---|---|
| one value | `1.25` |
| a vector | `position: 1.25, 0, -3` |
| a colour | `#ff8800` |
| a choice | `Median point` (the label you see) |
| a section | `{"transform":{"position":[1.25,0,-3],"rotation":[0,90,0],"scale":[1,1,1]}}` |

Numbers are in the units the panel shows ([Settings ▸ Units](../units.md)) (metres, centimetres…) and rotations in
degrees.

**What you can paste:** a number; `1, 2, 3`; `1 2 3`; `Vector3(1, 2, 3)`; `new THREE.Vector3(1, 2, 3)`; `[1, 2, 3]`;
`(1, 2, 3)`; `position: 1, 2, 3`; `{"x": 1, "y": 2, "z": 3}`; `{ x: 1, y: 2, z: 3 }`; the JSON blocks above; several
`name: value` lines (a section); a unit suffix (`12cm, 0, 4in`, `90deg`); colours as `#f80`, `#ff8800`, `0xff8800`,
`rgb(255, 128, 0)` or `[1, 0.5, 0]`; `true` / `off`.

- A vector pastes into any vector: copy a Position and paste it as a Scale.
- A section paste applies only the keys that section has.
- If the clipboard holds the wrong kind of thing, the paste is refused with a short reason (*Expected x, y, z — the
  clipboard holds one number*) and nothing changes.
- **Every paste is one undo step**: one value, a vector, a section or a paste to all selected; one
  <kbd>Ctrl</kbd>+<kbd>Z</kbd> puts it back.

*Reset to default* is greyed out where a row has no known default. The first **Paste** from a menu may ask the browser
for clipboard permission; <kbd>Ctrl</kbd>+<kbd>V</kbd> over a field never asks. Text boxes (names, banner text) keep the
browser's own text menu.

### Pick a colour from the screen

Beside a colour field, a dropper button (*Pick a colour from the screen*) takes a colour from anywhere on
the screen: the 3D view, a reference image, another panel. With a colour field focused, <kbd>I</kbd> does the same, and
<kbd>Esc</kbd> cancels. It works in Chrome and Edge on a computer; where the browser cannot do it, there is no button.

### Text selection

Dragging across a menu, a toolbar or a panel does not paint a text selection, and a drag that starts in the 3D view or
the node editor never selects text. Text fields, code, chat, logs and help text stay selectable as usual.
**Settings ▸ Interface ▸ Allow text selection everywhere** turns selection back on in all the interface (this device
only).

### The menu on a phone

The logo menu fits a short screen (a landscape phone, or a docked Connect bar) and scrolls with a finger, with no
visible scrollbar. On a folding phone it stays right through folding and unfolding with the page open.

### Phones and tablets (1.63)

- **Android Back closes what is on top**: a menu, a dialog, a window, the bottom panel or the Connect drawer closes with
  the Back button or gesture, one at a time, before Back leaves the app. Play and shared play links keep their own Back.
- **The keyboard does not cover the dialog**: a dialog with a text field moves up above the on-screen keyboard, and on a
  touch screen it does not open the keyboard by itself.
- **Long menus scroll**: the profile menu and other long menus stay on screen and scroll with a finger.
- **Tablets**: with the Properties column pinned full height, the toolbar centres in the space beside it.
- The *lowered the scene look* card waits at the bottom on a touch screen and hides while [Film](../film.md) is open.

### Floating windows

The toolboxes, the Explorer, the flow and animation windows and the panels all behave the same way: drag the header (or any empty part of the window) to move, drag the bottom-right corner to resize. A window can never be sized past the edge of the screen (the resize corner always stays reachable) and **double-clicking** the corner resets it to its default size while leaving it where you parked it. Size and position are remembered per window. Chat and the AI assistant (one Chat window) resize the same way and keep their size, the text viewer and the 3D preview keep theirs, the corner is easier to grab with a finger, and a window that opens while a sidebar is open appears beside it rather than under it.

A window also **keeps its header**: it cannot be dragged so far down that the header hides under the Controls pill, the bottom band on a touch or narrow screen, the dock, or a browser overlay. There is always something left to grab. A tall toolbox parked near the bottom scrolls its body instead of losing its head.

A **right-click while you drag a window** (by its title bar, a resize corner or a tab) no longer pops up the browser's
menu; a normal right-click elsewhere behaves as before. Tabs that sit in a window's title bar, like the undocked
[Code](../code-workspace.md) window's, can be clicked, while the title bar around them still drags the window.

**Move a window by any empty part of it**: press and drag anywhere on a floating window that is not a
control (the filter row's padding, the empty space under a list, the space around a table) and the window moves,
with a mouse or a finger. A plain click or tap still does what it always did: buttons press, filters toggle, rows
select. Lists that scroll, text fields, sliders, graphs and 3D views keep their own drag. A window that is a tab of a
group moves by its tab strip, as before.

**Dock it by dragging.** Drag a floating window (by its header or its body) onto the dock's tab strip to make it a dock
tab at that spot, onto the bottom edge to add it at the end, or to the left or right edge (or over an open sidebar) to
make it a sidebar tab. A highlight shows where it will land before you let go. This works on a touch screen too. On an
unfolded phone or a tablet the same targets are there.

#### Moving a floating window

A floating window dragged by its header over a sidebar, the dock's tab strip, the bottom edge or another window's header
**docks there by default**: the target lights up and says what will happen (*Add as tab*, *Move to dock*, a marker
between dock tabs, a highlighted header). Under the target a second line reads **Hold Ctrl to place without docking**
(<kbd>Cmd</kbd> on a Mac).

**Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd>) while you drag** to place the window *floating* exactly where you drop it, even
on top of a sidebar or the dock: every dock target stands down, and a small label beside the pointer reads *Placing
without docking — release Ctrl to dock*. You can press or release the key at any moment during the drag; the target
follows the key at once. It works for a single window, a window group dragged by its tab strip, and a tab torn out of
a group.

![The floating Objects window dragged over the right sidebar: it turns see-through, the sidebar column is outlined and the target reads Add as tab, with Hold Ctrl to place without docking underneath. 1: Add as tab.](../img/controls/window-over-sidebar-hint.webp){ .shot .fade-l .fade-b width="620" height="584" loading=lazy }
/// caption
A floating window dragged over a sidebar: drop to add it as a tab, or hold Ctrl.
///

<div class="shot-key" markdown>
1. Drop here to **add as tab** in the sidebar; hold Ctrl to place the window without docking.
</div>

![The same drag with Ctrl held: the outline and the target are gone, the Objects window lies over the sidebar as it will be dropped, and a label beside the pointer reads Placing without docking — release Ctrl to dock.](../img/controls/window-place-without-docking.webp){ .shot .fade-l .fade-b width="620" height="584" loading=lazy }
/// caption
The same drag with Ctrl held: the window will land over the sidebar, not in it.
///

On a touch screen there is no key to hold: drop the window anywhere it is not over a target, or press and hold a docked
window's tab and pick **Undock into a floating window** to take it out as a floating one.

#### The window menu

Right-click a floating window's header (or press and hold it on a touch screen) for:

| Entry | What it does |
|---|---|
| **Dock to bottom** | the window becomes a tab of the bottom dock |
| **Move to left sidebar** / **Move to right sidebar** | the window becomes a tab of that [sidebar](../interface/windows-and-tabs.md#sidebars) |
| **Float (undock)** | on a tab of a window group: takes that window out of the group |
| **Group with…** | lists the other open windows that can share tabs (the toolbox cannot; Statistics can) |
| **Bring to front** | puts it above the other floating windows |
| **Size ▸ Small / Half / Full** |: a third of the free area, half of it, or all of it (the space between the sidebars and the dock) |
| **Reset size** | back to its default size, where it is |
| **Close** | closes it |

The same menu opens on a tab of a [floating window with tabs](../interface/windows-and-tabs.md#floating-windows-with-tabs). The header itself
is unchanged.

**Double-click the header** (or double-tap it on a touch screen) to step through **Half**, **Full** and **Small**. The
Objects list and the Flow, Explorer, Profiler, Timeline, Animation, UV, Shader, HUD and Code editors size themselves:
their **Size** row is greyed for now.

![The floating Objects window's header right-clicked: Dock to bottom, Move to left sidebar, Move to right sidebar, Float (undock) greyed because it already floats, Group with… greyed with no other window open, Bring to front, Reset size, Size greyed because the Objects list sizes itself, and Close.](../img/controls/window-menu.webp){ .shot .fade-b width="688" height="620" loading=lazy }
/// caption
A floating window's header menu.
///

For the bottom dock's own buttons (**Undock**, **Split**, closing a view from its tab, **Dock all tabs** on a floating
window) and for docking a window into an exact slot by dropping it on the dock's tab bar, see
[Windows and tabs](../interface/windows-and-tabs.md#windows-and-tabs).

### Docking to a screen edge

Drag a window's header to the **left or right edge** of the screen and a blue strip appears:
let go and it docks on that side, out of the way of the viewport. Drag its header back into the
middle and it floats again, where it was before.

Each side has **one sidebar**, and every window docked there is a **tab** of it, next
to Configure Scene / Properties and the Objects list. Drop a window on a side that already has a
sidebar (*Add as tab* lights up) and it joins as a tab; a second window on an edge no longer
splits the column. A layout saved with two windows stacked on one edge comes back as two tabs.
**every** window that docks at the bottom can be a sidebar tab, with no second header,
and every drop is highlighted first (*Float here*, *Move to dock*, *Add as tab*). Switching tabs,
the tab menu, dragging a tab, the width and **Full height** are described in
[Sidebars](../interface/windows-and-tabs.md#sidebars).

Docking needs the wider layout: a computer, a tablet or an unfolded phone, where since 1.35 a
finger drags a window onto the same targets. On a folded phone the panels are tabs of the
[bottom dock](../interface/on-a-phone.md#the-dock-on-a-phone) instead.

### Workspace layouts

Save the windows you have open (which panels, docked or floating, their sizes, the sidebars and the bottom dock, tab
groups) and **the toolbar** under a name, and switch between arrangements in one click.

- **Where:** **Menu ▸ Layouts**, or **Settings ▸ Interface ▸ Windows & chrome ▸ Workspace layouts**.
- **Save:** arrange the windows, type a name, press **Save**. Saving under a name you already have (in any case)
  updates that layout.
- **Use:** click a saved layout to apply it. Rename or delete it from the same list.

**Menu ▸ Layouts** opens the list as a regular dialog; <kbd>Esc</kbd>, its **✕** or a click outside closes it. On a folded
phone it is the **Layouts** tab of the bottom dock instead (also on the dock's **+**); see
[The dock on a phone](../interface/on-a-phone.md#the-dock-on-a-phone).

Layouts are kept on this device. A reload still starts with a clean slate: a layout is applied only when you pick one.

**A layout keeps the toolbar too**: which buttons are on it and where it sits, the corner buttons, the
top-right group, the touch tools, and the lift and *Always on top* switches. It also keeps where every
[button cluster](toolbar-and-shortcuts.md#edit-positions) sits and whether it is rotated, the Connect bar's *Pinned* / *Float* choice, and the
dock's [splits](../interface/windows-and-tabs.md#splitting-the-dock). The desktop and the phone are kept
**separately in the same layout**: saving on a computer (or an unfolded phone) stores the desktop toolbar, saving on a
folded phone stores the [phone bar](../interface/on-a-phone.md#the-phone-bar-and-more), and saving the same name on the other one adds
its part without touching the first. Applying a layout brings back both. The list marks each layout with a monitor
and/or a phone icon for the parts it holds. Layouts saved before 1.33 restore the windows only and leave the toolbar as
it is.
