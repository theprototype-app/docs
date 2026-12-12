# The interface on a phone

How every part of the interface changes on a small touch screen.

## On a phone

Below 640 px wide (a folded phone), the app switches to a phone layout with less on screen and nothing missing. An
unfolded phone and a computer share the desktop layout.

**Easier to hit, same look**: on any touch screen, small buttons, tabs and menu rows answer a tap up to
about 44 px around them without growing on screen, and never take a tap meant for something next to them, such as another
button, a label, a row, a window you drag by its body, or a toast or window peeking out under a panel. On a tablet a
floating window's body stays its drag handle, so controls there keep their exact size. A mouse is unchanged. To make
controls bigger on screen too, raise the [UI scale](../accessibility.md#ui-scale).

- **Top**: the logo (main menu) on the left, a **Connect chip** in the middle and, on the right, the notification bell,
  the peers button (while someone is connected) and your picture. The chip shows the
  [status dot](../connection.md#the-status-dot) with the state beside it (**Connected**, **Connecting…** or **Offline**)
  whenever the top bar has room; when the bar is crowded (people are connected and you are in a call, so the peers
  button and the microphone take the space) it shrinks to the dot and ▾. Tap it for your invite link, the join field,
  Info and Toasts.
- **Bottom bar**: **Add · Objects · Play · Explorer · More** by default. Play stays the only orange control. **More**
  holds the rest: Chat, the AI assistant, Notes, Scene, the node editor and every other window, the edit tools,
  Statistics and Tools & View. You arrange the bar from More; see [The phone bar and More](on-a-phone.md#the-phone-bar-and-more).
- **A bar button toggles its view.** Tapping Objects, Explorer or any view you put on the bar while its tab is on
  screen **minimizes** the dock: every tab stays open and the 3D view clears; tap it again to bring it back. With
  **Settings ▸ Interface ▸ Windows & chrome ▸ Allow undocking on touch screens** on and that window floating, the button
  opens and closes the floating window instead.
- **Play plays on the screen** on a phone or tablet until you choose otherwise (a headset still enters VR). **Press and
  hold Play** for its menu: *Play as* (Play, Enter VR, Enter AR passthrough), *Test play* in a game scene, **Move left /
  Move right** (Play moves along the bar, and this device remembers where) and **Arrange the bar…**. Choosing *Enter VR*
  or *Enter AR passthrough* turns Play's icon into the headset (with *A R* for passthrough), as on a computer;
  **Settings ▸ VR ▸ Play on the screen, even in a headset** is the same choice.
- **The selection toolbar** appears only while something is selected; see
  [The selection toolbar](on-a-phone.md#the-selection-toolbar). With nothing selected (just looking around) there is no toolbar;
  **More ▸ Edit** has Inspect, Move, Rotate, Scale, Undo, Redo, Select multiple and Interact mode, and any of them can go
  on the bar.
- **Panels are tabs of the bottom dock.** Properties, Objects, Notes, Configure Scene, Layouts and Statistics sit in the
  dock beside the Explorer and the node editor; see [The dock on a phone](on-a-phone.md#the-dock-on-a-phone).
- **Menus are sheets** that open over the dock from the bottom: the main menu, More, the profile menu, notifications, the
  peers panel, the Connection sheet, Add and the press-and-hold action sheets, Chat, the AI assistant, the tool palettes
  (mesh edit, sculpt, spline) and Customize character; see [Sheets on a phone](on-a-phone.md#sheets-on-a-phone). The bar with Play
  stays visible and tappable. Above the dock, the Add list and the other sheets that work on the selection, the
  selection toolbar rides just above the top edge (never on top of it) and follows that edge in the same frame while
  you drag a grab bar, so you can pick an object in Objects and move or undo without closing it. While a **menu** is
  open (the main menu, the profile menu, notifications, Connection, More, an object's or the viewport's action sheet,
  Customize character, Settings or any dialog), the selection toolbar hides, and it comes back when the menu closes.
- **Docked windows open with their sidebars hidden**: the Explorer, Node editor, UV editor, HUD editor, Profiler, Image
  editor and Code workspace give the screen to their work area (folded or unfolded). Open a side panel with its edge
  button or tab; it stays open next time, for that window.
- **A narrow docked window shows a header instead of side panes**: on a folded phone, or in one half of
  a split dock. One row names every view (in the Explorer: **Folder tree**, **Files**, **Properties**, **File
  history**, **Settings**) and one shows at a time. Tap the view in front again to go back. The Animation tab works the
  same way (**Channels**, **Timeline**, **Key**, **Clip**). In a split dock, a header that does not fit scrolls sideways
  (drag it) instead of running into the other half.
- **The dock's +** at the end of its tab strip opens a **Windows** sheet: every window (the six dock panels included)
  with a show/hide switch. With floating windows allowed on the phone (**Settings ▸ Interface ▸ Windows & chrome ▸ Allow
  undocking on touch screens**), **+** works as on a computer: a menu that adds a window to the dock.
- **Editors fit a phone**: the [Animation](../animation.md#on-a-phone) window shows one pane at a time, the [Shader
  editor](../shader-graph.md#on-a-phone) gives the canvas the whole screen with the palette and properties as sheets,
  and every toolbar that does not fit (UV editor tools, Profiler controls) scrolls sideways (with a fade where
  more is hidden); nothing is out of reach.
- **Settings** is a list you tap into, with ‹ Back on every page; Settings and dialogs open full-screen and cover the
  logo while they are open.

Touch targets are at least 44 px, switches 51 × 31, and text fields use 16 px text so the browser never zooms.

![The Explorer docked on a folded phone, dark theme: under its search field a header row names Folder tree, Files, Properties and File history, and the Settings view shows below it, above the bottom bar.](../img/interface/phone-dock-header.jpg){ .shot .fade-t width="390" height="874" loading=lazy }
/// caption
The Explorer on a folded phone: one header row names every view, one shows at a time.
///

### The phone bar and More

You choose what is on the bottom bar, and in what order, from **More** itself, with no separate editor:

- **Press and hold** any item in More, then **drag it onto the bar**; it lands where you let go.
- Press and hold an item **on the bar** and drag it **along the bar** to move it, or **up into More** to take it off.
- **Play** works the same way: drag it anywhere on the bar, or into More. While Play is off the bar it waits at the
  start of **More ▸ Windows**, ready to be dragged back.

The tip at the bottom of More says it: *Hold and drag items to or from the bar.* It goes away by itself once you have
added, moved or removed an item on the bar, and stays away; **Settings ▸ Interface ▸ Reset tips** brings it back. A dot
on an item in More means it is already on the bar, and **Reset bar** (at the end of More) brings back the default. With More closed nothing moves by
accident: a long press on a bar item opens More and picks that item up in one gesture.

![More open on a folded phone, with Move being dragged from More ▸ Edit down onto the bottom bar; a line marks where it will land between Add and Objects.](../img/interface/phone-bar-drag-in.webp){ .shot .fade-t width="390" height="550" loading=lazy }
/// caption
More open on a folded phone, with Move being dragged onto the bottom bar.
///

**What can go on the bar**: everything in More:

- **Windows**: Add, More, Objects, Statistics, Chat, Explorer, Node editor, Animation, Scene, AI assistant, Notes,
  Shader editor, UV editor, HUD editor, Profiler, Code, and **Preview** (an eye: a drawer with Draw as and
  Quality, the phone's version of the [Preview pill](../cinematic-view.md#the-preview-pill); on an unfolded phone it is in
  **Customize toolbar**);
- **Edit**: Inspect, Move, Rotate, Scale, Undo, Redo, Select multiple, Interact mode. Move, Rotate, Scale and Inspect work
  on the selection and look pressed while active;
- **Tools & View**: snapping, view and camera, and **Focus mode** (see [Focus mode](../interface.md#focus-mode)).

**How many**: up to **seven**, Play included. Up to five items show their names; with six or seven on a narrow phone the
bar shows icons only (each still at least 44 px wide, with its name as the tooltip and for screen readers). An eighth is
refused, and the last item cannot leave, because the bar is how you get back to More. If you take **More** itself off the bar,
the app tells you once: press and hold any item on the bar to get More back.

**Show switches** sit at the bottom of More (and in **Settings ▸ Interface**). All are on by default:

| Switch | Off means |
|---|---|
| **Selection toolbar** | no floating Move / Rotate / Scale / Inspect strip over a selection. Handy once those tools are on your bar |
| **Dock tab row** | the row of tabs above docked windows is hidden; the bar and More still switch views |
| **Grab handle** | no grab bar on docked windows and sheets (and no tap to step the size); drag the top edge to resize |

![Light theme: the bottom of More on a folded phone: Tools & View, then the Show switches (Selection toolbar, Dock tab row, Grab handle) and Reset bar.](../img/interface/phone-more-show-switches-light.webp){ .shot .fade-t width="390" height="550" loading=lazy }
/// caption
The bottom of More on a phone, in the Light theme.
///

The bar and the switches are kept on this device; they are never shared with peers or saved in scenes, but a
[workspace layout](../controls/transform-gizmo.md#workspace-layouts) saved on the phone keeps the bar. On a wider screen (an unfolded
phone, a tablet, a computer), the desktop toolbar is used instead, and your phone bar is waiting for the next fold. A bar
you customised in 1.32 carries over.

### The dock on a phone

On a folded phone the panels you work in are **tabs of the bottom dock**, in the same strip as the Explorer, the node
editor and the other editors:

| Tab | What it shows | Opens from |
|---|---|---|
| **Properties** | the selected object's properties | **Inspect** in the selection toolbar |
| **Objects** | the object list | the bar's **Objects** |
| **Notes** | the scene's notes; opening a note shows it as a page of the tab, closing it returns to the list | **More ▸ Notes** |
| **Configure Scene** | the scene's settings | **More ▸ Scene**, or the main menu's **Configure Scene** |
| **Layouts** | save and switch [workspace layouts](../controls/transform-gizmo.md#workspace-layouts) | the main menu's **Layouts**, or the dock's **+** |
| **Statistics** | the scene's [budgets](../performance.md#what-the-statistics-window-counts) | **More ▸ Statistics** (since 1.34; before, a floating window) |
| **Chat**, **Free assets** | the session chat and, on its **Assistant** tab since 1.65, the [AI assistant](../ai/assistant.md); the free asset browser | their bar or More buttons (since 1.64; before, sheets over the view) |

- **All tabs share one height.** Drag the dock's grab bar to resize it; swipe it down to minimize the dock.
- **A tab's ✕** closes that panel. The dock's **+** lists every window, these included, with a show/hide switch.
- **More ▸ Statistics** (or Statistics on your bar) toggles like any bar button: tapped while its tab is in front, it
  minimizes the dock. With **Settings ▸ Interface ▸ Windows & chrome ▸ Allow undocking on touch screens** on, Statistics
  floats as before.
- **Chat, the AI assistant and Free assets** dock the same way. Docked somewhere else on the unfolded
  phone (a sidebar or the bottom dock), they become tabs here when you fold it and go back where they were when you
  unfold. **Back** closes the one in front. With **Allow undocking on touch screens** on, they open as before.
- **Several can be open at once**: the properties no longer close when you open the notes.
- **Play stays on top** of whatever is open.
- **The main menu closes** as Configure Scene opens, since its tab is underneath the menu. On a computer the menu stays
  open, above the sidebar.

![On a folded phone: the selection toolbar above the dock, whose tab strip holds Properties with + beside it; the Properties of a box fill the dock above the bottom bar.](../img/interface/dock-tabs-properties-phone.webp){ .shot .fade-t width="390" height="596" loading=lazy }
/// caption
The dock on a folded phone: tabs above it, the selection toolbar above them.
///

**Folding and unfolding.** Unfold the phone (or widen the window past 640 px) and each tab goes back to its place on the
bigger screen: Properties and Configure Scene to their [sidebar](windows-and-tabs.md#sidebars) (the right side unless you moved them),
Objects to its window or sidebar, Notes to the notes drawer, Layouts to the Layouts dialog. Fold it again and the same
tabs come back, with the one you were looking at in front. What you open or close on the bigger screen carries over. A
reload starts with a clean slate.

### Sheets on a phone

Every sheet works the same way:

- **One grab bar** sits at the top of each sheet. It never scrolls away with the sheet's contents. (The **Grab handle**
  switch at the bottom of [More](on-a-phone.md#the-phone-bar-and-more) hides it; the sheet's top edge still resizes it.)
- **Drag the bar** to make the sheet taller or shorter. It stops at a minimum and a maximum height, and each sheet
  **remembers** its height on this device.
- **Swipe the bar down to the bottom** to close the sheet; a tap on the bar steps its size.
- **No sheet covers Play** or the selection toolbar, and none rises into the top bar.

Since the 1.32 review a sheet also **moves by its body**, the way a phone's own sheets do (Add, the main menu, the
notification centre, the profile menu, More and Chat):

- A list inside the sheet **scrolls** as usual. When the list is at its top, **pulling down** moves the sheet, and
  letting go far enough (or **flicking** down) closes it.
- A drag that started as a scroll stays a scroll: scrolling up and back down in one movement never closes the sheet.
  Pulled down and then back up, the sheet stops at its height and the list carries on scrolling.
- A quick flick closes the sheet from any height; a gentle one steps down to the next size. Past its tallest size the
  sheet stretches with resistance and springs back.
- Sideways strips, sliders, number fields and canvases inside a sheet keep their own gestures.
- **The dock minimizes instead of closing.** Its grab bar (or a pull down from the top of a tab's list) minimizes the
  dock with every tab still open (Properties, Objects, Notes, the Explorer, the node editor and the rest). The bottom
  bar's buttons bring it back.
- **Your profile menu** (tap your picture) is a sheet too, without a second copy of your picture in its header (it is
  already at the top right). **Customize character** and **Profile settings** open from it with a tap.
- **The peers panel** (the peers button in the top bar) opens as a sheet like the notifications: grab bar, swipe down
  to close. See [Who is here](../connection.md#who-is-here-the-peers-panel).

For the Explorer's long-press actions on a phone, see [Explorer: on a phone](../explorer.md#on-a-phone).

### The selection toolbar

When something is selected, a toolbar floats above the bottom bar (or above the dock or sheet that is open), moving
with its top edge in the same frame while you resize it:

| Button | What it does |
|---|---|
| **Move / Rotate / Scale** | the gizmo mode (keys <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd>); tap it again to step its handles, or press and drag to transform at once (see [Gizmo styles](../controls/transform-gizmo.md#gizmo-styles)) |
| **Select multiple** | a toggle: while it is on, every tap adds or removes an object (there is no <kbd>Shift</kbd> on a phone) |
| **Interact** | a toggle: tap the scene to play with it instead of editing (<kbd>I</kbd>); see [Edit and Interact](../controls/selection.md#edit-and-interact) |
| **Inspect** (the sliders icon) | opens the object's properties as the dock's **Properties** tab, or brings that tab to the front when another tab is in front; tap it again to close it. It looks pressed only while Properties is the tab on screen |
| **Undo / Redo** | |

Every toggle shows its state: a filled (tinted) button is on. Tapping a selected object deselects it; see
[Tapping to select](../controls/selection.md#tapping-to-select-on-a-touch-screen).

![The selection toolbar on a folded phone: Move (on), Rotate, Scale, Select multiple, Interact, then Inspect, then Undo and Redo, above the bottom bar with Play in its middle.](../img/interface/selection-toolbar-phone.webp){ .shot .fade-t width="390" height="196" loading=lazy }
/// caption
The selection toolbar on a folded phone, above the bottom bar.
///
