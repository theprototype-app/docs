# The toolbar and keyboard shortcuts

The bottom toolbar, the Settings window link, every keyboard shortcut and the right-click menus.

## The toolbar

The toolbar is one glass bar where the accent marks the armed tool or an open window and **Play** is the
only orange button; on a touch screen its buttons are 44 px. See [The Interface](../interface.md#the-main-hud).

Pressing a toolbar button never takes the keyboard: the keys stay with whatever had them. This holds for the bottom
toolbar, the Connect bar, the touch tools, the draw, sculpt, spline and mesh-edit toolboxes and module toolboxes. So
"press Move, then <kbd>F</kbd>" still frames the selection from the 3D view.

The bar at the bottom of the screen is yours to arrange. **Right-click** (or long-press) any of its buttons. Since 1.34
a right-click **anywhere** on the toolbar (between two buttons, on its edge) opens the toolbar's menu (Edit
positions, Move toolbar, Always on top, Customize toolbar…), never the browser's; so do the round corner buttons. A
button's own menu has:

| Entry | What it does |
|---|---|
| **Swap with ▸** | exchange this button for one that is not on the bar |
| **Edit positions** | drag every button into place on the bar itself; see [Edit positions](toolbar-and-shortcuts.md#edit-positions) |
| **Move left / Move right** | one place along the bar, past the play button when it is next |
| **Hide button** | take it off the bar (Customize toolbar brings it back) |
| **Move toolbar** | move the whole bar: with a mouse it follows the pointer. Click to place it, the arrow keys nudge, <kbd>Esc</kbd> puts it back; on a touch screen drag the bar with your finger and lift to place it, or press **Cancel** above the bar. Disabled on a screen too narrow to move it |
| **Reset toolbar position** | back to the middle |
| **Always on top** | paint the bar over the dock and floating windows (by default they cover it) |
| **Lift toolbar above docked panels** | on by default: while the Node editor or the Explorer is docked at the bottom, the toolbar moves up above the dock |
| **Lift corner buttons above docked panels** | off by default: the round corner buttons (chat, microphone, AI assistant, add…) move up above the dock too; off, the dock covers them |
| **Collapse / Expand toolbar** | shrink the bar down to the play button, and back |
| **Customize toolbar…** | a checklist of every tool, the two corner stacks included: tick to show, untick to hide, ▲/▼ to reorder; **Edit positions…** at the top; **Reset toolbar** goes back to the default buttons and order |

The two **Lift** switches are also in a corner button's right-click menu, next to *Always on top*, and in **Settings ▸
Interface ▸ Windows & chrome**.

**Animate in editor** is an optional toolbar button. Add it from **Customize toolbar…**. Off, every
object moved by a flow (Spin, Bounce, Orbit, Path patrol, Wander…) rests at its authored pose while you edit; Play runs
everything as before. It is your own setting, on by default; the same switch is in the node editor's controls
([Animate in editor](../node-system.md#animate-in-editor)).

### One banner for click-to-place tools

Tools that take your next click in the scene (placing Path points or waypoints, measuring, drawing or
placing a spline, picking a flatten point) share **one banner** at the top of the viewport. It names the tool that owns
your next click and what is still armed underneath: only the newest tool takes clicks; the others wait underneath.
<kbd>Esc</kbd> leaves only the top tool, so a second <kbd>Esc</kbd> leaves the next one.

### The "…" button

The **…** at the right end of the bar opens *Customize toolbar…*. It is a button like any other: right-click
it for the toolbar menu, choose **Hide button** to take it off the bar, or untick **… (Customize toolbar)** in
*Customize toolbar…*. In **Edit positions** it carries a red **−**, and the bar's green **+** offers it back. It always
sits at the end of the bar. With it hidden, *Customize toolbar…* is still the last row of every toolbar button's
right-click menu.

### When the buttons do not fit

When there is not room for every button (you switched them all on, or a pinned sidebar takes part of the bottom edge),
the buttons that do not fit move into a **»** button at the end of the bar. They leave from the right end first (in the
order you arranged them), and **Play never moves**. Click **»** for the hidden buttons: they work exactly as on the bar,
and the list ends with *Customize toolbar…*. Make the sidebar narrower (or unpin it) and the buttons come back by
themselves. Nothing is switched off, and *Customize toolbar…* still lists them as on the bar. **Edit positions** always
shows every button, wrapping onto more rows when it needs to.

### The toolbar and sidebars

- **Full-height sidebars**: the toolbar never slides under one. Dragging it, or *Move toolbar*, stops at the sidebar's
  edge, and leaves room for the corner buttons beside it.
- **Edit positions** lays its bar beside any open sidebar, full height or not, moving the bar only as far as it has to;
  while it runs, the corner buttons and the buttons beside the logo sit beside any open sidebar too. Outside it, the
  buttons beside the logo follow a pinned (full-height) left sidebar, like the logo.
- **The top of the screen jumps, it does not slide**: when a sidebar is pinned, unpinned or closed, the
  logo, the buttons beside it, the corner buttons, the profile and the Connect bar move to their new place at once.
- **Lift corner buttons above docked panels**, when on, also moves the corner buttons beside a full-height sidebar on
  their side, and back down to the bottom edge when the dock is hidden.

### Edit positions

Right-click any button on the bottom toolbar (or press and hold it on a touch screen) and pick **Edit positions**.
Every place you can arrange switches to edit mode at once.

#### Moving the clusters

The screen has six **clusters** you can place anywhere: the **toolbar**, the **bottom-left** and
**bottom-right** corner buttons, the **buttons beside the logo**, the **top-right buttons** and the **Connect bar**. (The
logo and your profile picture stay where they are.) In **Edit positions** every cluster has a small **grip**:

- **Drag the grip** to move the whole cluster anywhere. It snaps to the screen's edges and centre lines, the sidebar
  edges and the other clusters. A dashed guide line shows what it snapped to. Clusters never overlap each other, the
  logo or the profile: dropped on top of something, a cluster moves to the nearest free spot.
- **Tap the grip** (or right-click / long-press any button of the cluster) for its menu: **Move**, **Rotate to
  vertical** / **Rotate to horizontal** (the toolbar stands on the left edge; corner buttons lie in a row), **Reset
  position**, **Reset all positions**, **Hide cluster** / **Show all** (the toolbar cannot be hidden; Play lives
  there). The Connect bar does not rotate; its menu has **Pin to top row** / **Float** instead.
- **The Connect bar's menu works outside Edit positions too**: right-click the Connect bar (or press and
  hold it on a touch screen) for **Move**, **Pin to top row** / **Float**, **Reset position** and **Reset all**. A moved
  Connect bar stays where you put it.
- **The buttons beside the logo** are hidden by default on a computer. In **Edit positions** their menu's **Show
  cluster** turns them on (it switches on **Settings ▸ Interface ▸ Touch tools**), and their grip moves them like every
  other cluster.
- **The Preview pill** (top right of the 3D view; it replaced the budget chip and the Cinematic switch,
  see [Cinematic view](../cinematic-view.md)) is a cluster too. Drag its grip anywhere; it snaps like the others and keeps
  its place in your layouts. A place or a hide you gave the old budget chip carries over to the pill. Right-click it (
  or press and hold it on a touch screen) for **Hide this button**, **Show buttons** and **Customize buttons**.
- **✓** applies, <kbd>Esc</kbd> cancels. A cluster keeps its *relative* place: on a smaller window, after folding or
  unfolding a phone, beside a pinned sidebar or above the dock. [Workspace layouts](transform-gizmo.md#workspace-layouts) carry the places
  and rotations.

![Edit positions: every cluster has a small grip under it (the Undo, Redo and Multi-select row beside the logo, the Connect bar, the top-right group, the bottom toolbar and both corner stacks) and every button carries a red −.](../img/controls/edit-positions-clusters.webp){ .shot width="688" height="840" loading=lazy }
/// caption
Edit positions, in a small window: every cluster has a grip, every button a red −.
///

![After Rotate to vertical on the toolbar and Rotate to horizontal on the bottom-left buttons: the toolbar stands on the left edge with Play in its middle, and the bottom-left corner buttons lie in a row.](../img/controls/clusters-rotated.webp){ .shot .fade-r .fade-t width="400" height="740" loading=lazy }
/// caption
Clusters after Rotate to vertical and Rotate to horizontal.
///

![Edit positions with a mouse: the buttons beside the logo are drawn faint (hidden by default on a computer) and their grip menu is open: Move, Rotate to vertical, Reset position, Reset all positions, Show cluster and Show all. 1: Show cluster.](../img/controls/touch-tools-show-cluster.webp){ .shot .fade-r .fade-b width="520" height="380" loading=lazy }
/// caption
A cluster's grip menu, with Show cluster and Show all.
///

<div class="shot-key" markdown>
1. **Show cluster** brings back the buttons beside the logo. Use **show it** for that.
</div>

#### Arranging the buttons

Single buttons move between the clusters as before. The places that take buttons:

- **The bottom toolbar** and **the two bottom corners**.
- **The top-right group**: Scene notes, Notifications and Connected peers, left of your profile picture. Notifications
  and Connected peers always stay in this group, because their panels open from that corner; Scene notes can go
  anywhere. Connected peers only shows while someone is connected, but in edit mode its place is always drawn so you
  can move it. Remove every button from this group and it disappears completely, with no empty box; in **Edit positions**
  it shows again, with a **+** to put buttons back.
- **The row beside the logo** (the touch tools: Undo, Redo and Multi-select), with a mouse too, not only on
  a touch screen. Reorder them, drag one onto the bottom toolbar or into a corner, remove them, or put other buttons
  beside the logo. Once you change that row it stays shown (this switches on **Settings ▸ Interface ▸ Touch tools**); an
  empty row shows nothing. Workspace layouts keep it.
- **The Connect bar** at the top carries a red **−** to hide it; see [The Connect bar](toolbar-and-shortcuts.md#the-connect-bar).
- The main menu button and your **profile** picture stay where they are.

Then:

- **Drag** any button to a new place: along the bar, into a corner, the top-right group or the row beside the logo.
  **Play** can move along the bar but always stays on it.
- The small red **−** on a button removes it.
- A stack shows **one** green **+** for its next place; it opens a list of every button from *Customize toolbar…* that is
  not placed yet (Play is never in it). Pick one to put it there.
- Each corner (and the top-right group and the row beside the logo) holds up to **four** buttons; once a stack holds
  four, its **+** is gone. By default the left corner has the AI assistant and the **+** (add) button, the right corner
  Chat and the microphone.
- With the keyboard: <kbd>Tab</kbd> to a button, then the **arrow keys** move it (<kbd>←</kbd> / <kbd>→</kbd> along the
  bar and into the corners, <kbd>↑</kbd> / <kbd>↓</kbd> inside a corner) and <kbd>Delete</kbd> removes it.
- The round green **✓** at the top right of the toolbar **applies** the new layout. <kbd>Esc</kbd>, or a click anywhere
  else, cancels it.

![Edit positions on a computer: every button on the bottom toolbar has a red −, green + slots sit at the ends of the bar, a grip sits beside it, and the green ✓ applies.](../img/controls/edit-positions.webp){ .shot .fade-l .fade-r .fade-t width="688" height="130" loading=lazy }
/// caption
Edit positions on a computer: the bottom toolbar.
///

![Edit positions reaching the top right: the scene notes, notifications and peers buttons in the top-right group each carry a red −, with a green + for the next place in the group and a grip under it.](../img/controls/edit-positions-top-right.webp){ .shot .fade-l .fade-b width="688" height="130" loading=lazy }
/// caption
Edit positions reaching the top right of the screen.
///

![The top of the screen in Edit positions with a mouse: the Connect bar has its own red − and a grip under it.](../img/controls/edit-positions-connect-bar.webp){ .shot .fade-l .fade-r .fade-b width="688" height="90" loading=lazy }
/// caption
The Connect bar in Edit positions.
///

The menus name buttons by their short name: **Pivot**, **Microphone**; the toolbar's own tooltips still tell you the
pivot mode and how to talk.

The layout is saved on this device, like *Customize toolbar…*. **Reset toolbar** (in Customize) or **Settings ▸ Reset
window positions** puts everything back. A custom button order no longer shows the wrong icons after a reload. On a
folded phone the app shows its own phone bar instead. Arrange it by dragging items between **More** and the bar; there
**More** can come off the bar and **Play** can move along it (see [The phone bar and More](../interface/on-a-phone.md#the-phone-bar-and-more)).

The **play button**'s right-click menu chooses how you play: **Play (desktop)**, **Enter VR**, **Enter AR passthrough**
(greyed out where the device cannot), and, in a scene that is a game, **Test play (start from the menu)**, which resets the
game to its menu and starts from the Start screen. See [Build a Game Loop](../build-a-game.md#test-play). On a folded phone,
press and hold Play for the phone's version of this menu: *Play as*, *Test play*, **Move left / Move right** and
**Arrange the bar…**; see [On a phone](../interface/on-a-phone.md#on-a-phone).

### The Connect bar

The Connect bar is either **pinned** or **floating**. Open its drawer (the chevron) and use the **Pinned /
Float** button (the lock in the drawer's header), or right-click the Connect bar (press and hold it on a touch screen)
since 1.36 in or out of [Edit positions](toolbar-and-shortcuts.md#moving-the-clusters), for **Move**, **Pin to top row** / **Float**,
**Reset position** and **Reset all**:

- **Pinned to the top row**: a full-width bar along the top; the corner buttons drop below it. The default on a touch
  screen (an unfolded phone). With a sidebar open below it, the bar's corner on that side is square.
- **Float**: the centred pill, the default with a mouse. When the top row is too full for it, it shrinks to its
  **compact** form (the status dot and the chevron); tap the dot for the full bar, and it grows back by itself when room
  returns.

![The floating Connect bar right-clicked outside Edit positions: its menu reads Move, Pin to top row, Reset position and Reset all positions (the last two greyed while the bar is in its default place).](../img/controls/connect-bar-menu.webp){ .shot .fade-l .fade-r .fade-b width="560" height="230" loading=lazy }
/// caption
The Connect bar's right-click menu, outside Edit positions.
///

Each kind of screen (touch or mouse) remembers its own choice, and layouts carry it. On a folded phone Connect is the
chip in the phone's top bar, unchanged.

- **Hide or show it**: in **Edit positions** the Connect bar at the top has a red **−**; press it to hide the bar. A
  **+ Connect** stays in its place until you press **✓**, and brings it back whenever you edit again. Or untick
  **Connect bar** in *Customize toolbar…* (section *Top*). On a folded phone the Connect chip stays.
- **Hidden stays hidden**: buttons you hide (for example **Notifications**) stay hidden everywhere, even after a reload and
  on the folded phone as well.

See also [The Connect panel](../connection.md#the-connect-panel).

## The Settings window

**Settings** (logo menu ▸ Settings) is a window with a grouped menu of categories on the left (on a phone, a list you
tap into), a search box in the header, and one row per setting. Changes save as you make them. It has its
own page: see [Settings](../settings.md).

## Keyboard shortcuts

<kbd>Ctrl</kbd>+<kbd>K</kbd> opens the [command palette](../interface.md#the-command-palette-ctrlk): one search over tools,
windows, menus and every setting.

Shortcuts are inert while you type in a text field and while play mode owns the keyboard. The same list is shown in **Settings ▸ Shortcuts** (<kbd>Ctrl</kbd>+<kbd>/</kbd> opens it directly), where a click on a shortcut's keys rebinds it and **Reset all** puts the defaults back.

The keys in the table are the **3D view's**: they fire while the 3D view has focus. A panel you click in gets its own keys; see [Keys follow the panel you are in](toolbar-and-shortcuts.md#keys-follow-the-panel-you-are-in).

**On a Mac** (*since 1.91*) shortcut labels read as macOS writes them: <kbd>⌘</kbd> <kbd>⇧</kbd> <kbd>⌥</kbd>
<kbd>⌃</kbd> in menus, tooltips, the shortcut sheet, **Settings ▸ Shortcuts** and the command palette, and sentences
say Cmd and Option. Windows and Linux labels are unchanged.

**Every keyboard layout works.** A letter shortcut is matched by the letter printed on the key when there is one (AZERTY, Dvorak and QWERTZ keep their own labels) and by the key's **physical position** otherwise, so <kbd>G</kbd>, <kbd>F</kbd>, <kbd>Ctrl</kbd>+<kbd>Z</kbd> and <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> work on Russian, Greek, Hebrew, Arabic and CJK layouts without switching. Where the browser can tell, **Settings ▸ Shortcuts** shows your layout's own label beside each letter (*п on your layout*); where it cannot, a note says letter shortcuts follow the QWERTY position.

!!! tip "Finding a setting"
    Settings is grouped into **General** (Interface, Controls, Input, Touch controls, Shortcuts), **Workspace** (Scene,
    Explorer, Node types, Export) and **Devices & services** (VR, AI, Connection, Privacy), with **About & what's new** at the
    bottom. If you don't know which one holds what you want, type in the search box: it matches names, descriptions and
    the words people use: **dark** finds the theme, **southpaw** finds Swap sticks. See
    [Finding your way](../settings.md#finding-your-way).

| Keys | Action |
|---|---|
| <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> | Gizmo: move / rotate / scale (again on the active mode: [all in one, then hidden](transform-gizmo.md#gizmo-styles); any mode key: bring the selection back) |
| <kbd>G</kbd> | Move (grab). Same as <kbd>1</kbd> |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Fly the camera (horizontal) |
| <kbd>Q</kbd> / <kbd>E</kbd> | Fly down / up |
| <kbd>Shift</kbd> (hold) | Fly 3× faster |
| <kbd>F</kbd> | Focus the selected object |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate the selection (whole set) |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select all objects (inside Edit Mesh: every element) |
| <kbd>Delete</kbd> / <kbd>Backspace</kbd> | Delete the selection (a group asks first) |
| <kbd>Alt</kbd>+click | Cycle the selection through everything under the cursor ([inside and behind water](selection.md#inside-and-behind-water)) |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+click | [Ping](../notifications.md#pinging) a spot for everyone |
| <kbd>Esc</kbd> | Leave isolation; leave [focus mode](../interface.md#focus-mode) while it is on |
| <kbd>Ctrl</kbd>+<kbd>Space</kbd> | [Focus mode](../interface.md#focus-mode): maximize the area under the pointer (the 3D view alone, or a docked window filling the whole window with the [viewport picture-in-picture](../interface.md#the-viewport-picture-in-picture)); again to restore |
| <kbd>Z</kbd> | Cycle the [render mode](../camera.md#render-mode-view): Shaded → Shaded + AO → Wireframe |
| <kbd>X</kbd> / <kbd>Y</kbd> / <kbd>Z</kbd> | While [Move / Rotate / Resize now](transform-gizmo.md#move-now-rotate-now-resize-now) runs: lock that axis (two keys lock a plane) |
| <kbd>Tab</kbd> | Enter [mesh edit](../mesh-editing.md) mode. Inside it <kbd>Tab</kbd> cycles Vertices / Edges / Faces; <kbd>Esc</kbd> exits |
| <kbd>I</kbd> | [Edit / Interact](selection.md#edit-and-interact) mode: in Interact, clicks play with the scene instead of selecting |
| <kbd>M</kbd> | Toggle element [snapping](../snapping.md) |
| <kbd>B</kbd> (hold) | While moving: snap the nearest corner onto a corner or edge middle; see [Corner to corner](../snapping.md#corner-to-corner-hold-b) |
| <kbd>O</kbd> | Toggle the object list |
| <kbd>N</kbd> | Toggle the node editor |
| <kbd>T</kbd> | Show / hide the tool dock (with nothing docked it opens [empty](../interface/windows-and-tabs.md#docked-windows), ready for a drop) |
| <kbd>Ctrl</kbd>+<kbd>B</kbd> | Show / hide the left [sidebar](../interface/windows-and-tabs.md#sidebars) (its tabs stay open) |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> | Show / hide the right sidebar |
| <kbd>Alt</kbd>+<kbd>E</kbd> / <kbd>F</kbd> / <kbd>A</kbd> / <kbd>U</kbd> / <kbd>S</kbd> / <kbd>H</kbd> | Explorer / flow code (in the Code workspace) / Animation / UV editor / Shader editor / HUD editor |
| <kbd>C</kbd> | Toggle chat (from the 3D view only): opens the Chat window on its **Session** tab ([Chat and the AI assistant](../menus-and-panels.md#chat-and-the-ai-assistant)) |
| <kbd>Shift</kbd>+<kbd>A</kbd> | Add an object at the cursor (enable in Settings) |
| <kbd>P</kbd> | Start / stop the physics [simulation](../physics.md) |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | Play / enter VR (right-click the play button for modes) |
| <kbd>`</kbd> | Toggle the [AI](../ai/assistant.md) quick-prompt bar |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save the scene |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | Save a [checkpoint](../checkpoints.md) |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd>+<kbd>Y</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | Redo |
| <kbd>Shift</kbd>+<kbd>1</kbd>…<kbd>5</kbd> | Recall camera bookmark 1–5 |
| <kbd>V</kbd> (hold) | Push-to-talk while the mic toggle is off |
| <kbd>Ctrl</kbd>+<kbd>/</kbd> | Show the shortcut list |
| <kbd>?</kbd> | Keyboard cheat sheet (every panel, the focused one first) |

Inside an Edit Mesh session the bare letters <kbd>E</kbd> <kbd>I</kbd> <kbd>G</kbd> <kbd>S</kbd> <kbd>B</kbd> <kbd>F</kbd> <kbd>X</kbd> / <kbd>W</kbd> <kbd>J</kbd> and the loop keys (<kbd>L</kbd>, <kbd>Ctrl</kbd>+<kbd>+</kbd>/<kbd>-</kbd>, <kbd>Ctrl</kbd>+<kbd>I</kbd>) belong to the mesh tools; see [Mesh Editing](../mesh-editing.md). That is why the panel shortcuts above use <kbd>Alt</kbd>: they keep working while a mesh session is open. The mesh tools' keys can be rebound too, in their own *Mesh edit* group of **Settings ▸ Shortcuts**.

**In the viewport picture-in-picture**: the small 3D view shown while a docked window is maximized (see
[The viewport picture-in-picture](../interface.md#the-viewport-picture-in-picture)). These keys work while the pointer is
over it. They have their own *Viewport picture-in-picture* group in **Settings ▸ Shortcuts**:

| Keys | In the viewport picture-in-picture |
|---|---|
| <kbd>W</kbd> / <kbd>E</kbd> / <kbd>R</kbd> | Move / Rotate / Scale |
| <kbd>F</kbd> | Frame the selection with the picture-in-picture's own camera |
| <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd>, <kbd>G</kbd>, <kbd>Delete</kbd>, <kbd>Ctrl</kbd>+<kbd>D</kbd>… | as in the 3D view |

**Over a field in Properties or Configure Scene**, <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> copy and
paste that value (or a whole section over its header); see [Copy, paste and reset values](transform-gizmo.md#copy-paste-and-reset-values).

### Keymap presets

**Settings ▸ Shortcuts ▸ Keymap ▸ Keymap preset** swaps the default keys for a set you may know from
another program:

| Preset | What it does |
|---|---|
| **ThePrototype** (the default) | the keys on this page: <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> pick the tool, <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> fly, <kbd>G</kbd> picks Move |
| **Blender style** | <kbd>G</kbd> / <kbd>R</kbd> start [Move now / Rotate now](transform-gizmo.md#move-now-rotate-now-resize-now), <kbd>Alt</kbd>+<kbd>S</kbd> Resize now (a bare <kbd>S</kbd> when **Fly with WASD** waits for the right mouse button); the same in the [UV editor](../uv-editor.md#keys) and [Edit Mesh](../mesh-editing.md), plus the UV editor's tool keys <kbd>W</kbd> / <kbd>B</kbd> / <kbd>C</kbd> / <kbd>P</kbd> |
| **Unity / Maya style** | <kbd>W</kbd> / <kbd>E</kbd> / <kbd>R</kbd> pick Move / Rotate / Scale, once **Fly with WASD** is set to *Only while holding the right mouse button*, which frees those letters |

Nothing changes until you pick one, and **your own key changes always win**: a preset key that lands on a key you set
yourself is left unbound. <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> stay the tool keys in every preset.

The keys the Blender preset takes, and where they went:

| Key | Was | Now |
|---|---|---|
| <kbd>G</kbd> (3D view) | Move | unbound; <kbd>1</kbd> still picks Move |
| <kbd>Alt</kbd>+<kbd>S</kbd> | Shader editor | <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (only while <kbd>Alt</kbd>+<kbd>S</kbd> resizes) |
| <kbd>G</kbd> (UV editor) | arm Move | unbound; <kbd>1</kbd> still arms Move |
| <kbd>G</kbd> (Edit Mesh) | arm Move | unbound; the toolbox button stays |
| <kbd>S</kbd> (Edit Mesh) | Subdivide | <kbd>Shift</kbd>+<kbd>S</kbd> |

The <kbd>?</kbd> sheet lists the new keys once they are bound.

### Keys follow the panel you are in

A shortcut fires only in the panel that has focus, the one you last clicked. The table above is the 3D view's, and the
node editor has its own set: see [Node editor: keyboard, groups and notes](../node-editor.md). Press <kbd>?</kbd> anywhere
for a cheat sheet of every panel's keys, the focused panel first.

This covers **every panel and tool window**, docked or floating: the Explorer, the Inspector, the node
editor's chrome, a behaviour's graph view, the [code workspace](../code-workspace.md), the HUD editor, Animation, UV,
Shader, Code, the Profiler, previews, chat… Clicking in one gives it the keyboard, and the panel that has the keys
shows an outline.

- **<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> / <kbd>Q</kbd> <kbd>E</kbd> never fly the camera from a panel**,
  and the 3D view's own letters (<kbd>C</kbd> chat, <kbd>1</kbd>/<kbd>2</kbd>/<kbd>3</kbd>, <kbd>P</kbd>, <kbd>M</kbd>…)
  do nothing there. Click the 3D view to give it the keys back.
- **<kbd>T</kbd>, <kbd>N</kbd> and <kbd>O</kbd>** (the tool dock, the node editor, the object list) are window management,
  so they also work from a panel. So do <kbd>Ctrl</kbd>+<kbd>B</kbd> / <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>,
  except inside the [code workspace](../code-workspace.md#sidebars), where they toggle its own sidebars.
- **Global keys work everywhere**: <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> (also with a checkbox
  or slider focused, and inside the Profiler timeline), <kbd>Ctrl</kbd>+<kbd>S</kbd>, <kbd>Ctrl</kbd>+<kbd>Enter</kbd>,
  the <kbd>Alt</kbd>+letter panel toggles, <kbd>?</kbd> and <kbd>V</kbd> (push to talk).
- **The object list** keeps its own keys and the scene's selection keys; see
  [The object list from the keyboard](selection.md#the-object-list-from-the-keyboard).
- A panel that has no keys of its own simply ignores the 3D view's letters: click the 3D view first to fly. Inside a
  text field or the code editor, typing is always typing.

The <kbd>?</kbd> cheat sheet and **Settings ▸ Shortcuts** list *Panels and tool windows* and *Object list* among the
places keys belong to.

## Right-click menus

**Empty viewport**: a quick right-click opens the scene menu:

- **Search objects…**: find an object in the scene by name (off by default: **Settings ▸ Interface ▸ Lists & menus ▸ Object search in menu**).
- **Add**: the full primitive catalog (meshes, building blocks, [architecture](../architecture.md) (walls, doors, windows and stairs), cameras, lights, [water](../water.md), [effects](../particles.md), a [fluid tank](../simulation.md#fluid-tank)) plus empty groups; objects spawn at the clicked point.
- **Undo / Redo**, **Ping here**.
- **Selected ▸**: the selected object's own menu (shown only while something is selected).
- **Tools**: Node editor, Draw mode (drag 3D strokes on surfaces, or click out an editable [spline](../splines.md)), Measure distance, Simulate physics (and *Reset simulation* while one runs), [Recording…](../recording.md) (export a Timeline, turntable or flythrough as MP4, WebM, GIF, WebP or PNG frames).
- **Snapping**: position / rotation / scale steps, snap to surface, element snapping, *More snapping settings…* (see [Snapping](../snapping.md)).
- **View**: Show grid, Grid & axes settings…, Show helpers in Play (debug), the Mouse wheel mode, Scene look…, Screenshot.
- **Module tools**: the toolboxes of installed modules.
- **Camera bookmarks**: Save current view, the saved views, *Manage saved views…*, Clear bookmarks.

**An object** (viewport or object list): Focus camera, Duplicate, Group selection / Ungroup, Origin and Pivot point, Convert to mesh, Transform ▸ ([Drop to ground, Align, Distribute](../measure-align.md#align-distribute-and-drop-to-ground)), Preview camera (on a [camera](../camera.md#camera-objects)); **Edit**: Properties, Rename, Edit shader, [Edit mesh](../mesh-editing.md), Edit spline, Sculpt mesh; **Physics & effects**: Physics ▸ Weld / Hinge, Effects, Enable / Disable flow effects; **Share**: Add note, Ping this object, [Save as…](../prefabs.md); and Delete. <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+click pings anywhere in the scene (since 1.25; <kbd>Alt</kbd>+click now [cycles the selection](selection.md#inside-and-behind-water)).

**Every right-click menu can be typed into.** Start typing and the menu turns into a filtered list of every entry in it,
submenus included; <kbd>↑</kbd>/<kbd>↓</kbd> walk the rows, <kbd>Enter</kbd> runs one, and with nothing typed
<kbd>→</kbd> opens a submenu and <kbd>←</kbd> goes back. <kbd>Esc</kbd> unwinds one step at a time: the text, then
the search, then the submenu, then the menu. Rows show their keyboard shortcut on the right. The search list's height
can be dragged, and each kind of menu remembers it. On a touch screen nothing pops a keyboard up unless you tap the
search row.

With **several objects** selected, the menu acts on the whole set (the entries are counted, "Delete 4 objects") and adds **Group selection**, **Convert to mesh** (merge them into one editable mesh, materials kept) and the Physics ▸ Weld / Hinge pair. With exactly two meshes selected, right-click the first one for **Boolean** (union, subtract, intersect; see [Mesh Editing](../mesh-editing.md#boolean)).
