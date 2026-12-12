# Windows and tabs

Docking, tabs, popping windows out, several monitors.

## Windows and tabs

Every docked or floating window (Explorer, Objects, Chat, AI assistant, Notes, the Notification centre, the node
editor, Animation, UV, Shader, HUD editor, Profiler, the Code workspace) has the same header: icon, title,
The window's own actions, then pin and close in the same places. every **floating** window's header
also has a **Dock** button (the dock icon: puts it in the bottom dock) and, where the panel can live in a browser
window of its own, a **Pop out** button; a window in the dock or a sidebar does not show them. Windows in one group, and the views in the bottom dock,
share **one tab strip**: pill tabs with the view's icon and their own **✕** to close that view. More tabs than fit
scroll sideways (the wheel or a swipe; the strip fades where more tabs are hidden) while **+** stays in place, and the
strip **keeps its scroll** when you pick a tab. Moving, docking and tabbing are described in
[Floating windows](../controls/transform-gizmo.md#floating-windows).

**Long names**: an object or file name in a window header stay on one line and end in "…", so they never push the
window's buttons out of place. Point at the name (or press and hold it on a touch screen) to read it whole. On a narrow
phone the [Animation](../animation.md) window puts the name on its own line above its controls.

### Sidebars

On a computer or a tablet-width window, each side of the screen holds **one sidebar**. Every panel docked to that side
is a **tab** of it: Configure Scene / Properties, the Objects list and any window you dock to the edge (the Node editor,
the Explorer…). Only the tab in front is shown, so opening a panel on a side that already has a sidebar brings its tab
forward instead of opening a second column. The sidebar's header strip holds one tab per panel, a **+** after the tabs
and, at its far end, the **Full height** button (↕) and the **hide** button.

- **Switch** by clicking a tab (or <kbd>←</kbd> / <kbd>→</kbd> with a tab focused).
- **Close** a panel with the **×** on its tab. It leaves the sidebar, and its side is remembered for next time. Since
  1.35 closing (or moving away) the **last** tab leaves the sidebar **open and empty**, with its **+** and *Press + or
  drag a tab here*. Drag a tab or a floating window onto it, or hide it.
- **Add a window** with the sidebar's **+**: it lists every window. One that is closed opens as a tab of this sidebar;
  one that is already open is ticked, says where it is and comes to the front there (see
  [The "+" menus](windows-and-tabs.md#the-menus)). On a touch screen windows do not join the side columns yet, so there the **+** opens the
  window as it would anywhere.
- **Show or hide** a sidebar with <kbd>Ctrl</kbd>+<kbd>B</kbd> (left) and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>
  (right; <kbd>⌘</kbd> on a Mac, the same keys as VS Code) or its hide button. Hiding keeps every tab open: showing
  it again brings them back, and opening a panel onto a hidden sidebar shows it again. A sidebar that had nothing in
  it opens empty with its **+**. Rebind both in **Settings ▸ Shortcuts** (*Panels*); inside the
  [code workspace](../code-workspace.md#sidebars) the same keys toggle its own sidebars. A hidden sidebar comes back after
  a reload; an emptied one stays empty.
- **Right-click a tab** (press and hold on a touch screen) for its menu: **Close**, **Close others**, **Undock into a
  floating window**, **Move to the other side** and **Move to the bottom dock**. Configure Scene and Properties live only
  in a sidebar, so their *Undock* and *bottom dock* rows are greyed out with the reason.
- **More tabs than fit** scroll sideways (the mouse wheel or a swipe), like the bottom dock's tabs; the tab in front is
  kept in view.
- **Drag a tab anywhere**. See [Dragging a tab](windows-and-tabs.md#dragging-a-tab) below.
- **Dock a floating window**: drag it (by its header or any empty part of it) to a screen edge, or onto a sidebar
  (*Add as tab* lights up), or right-click its header ▸ **Move to the left / right sidebar**: it becomes a tab of that
  side. Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) while you drag to place it floating over the sidebar instead;
  see [Moving a floating window](../controls/transform-gizmo.md#moving-a-floating-window).
- **The handle**: each column has one handle on its inner edge (the grip icon). Tap or click it to hide
  or show the column; drag it up or down along the edge to move it; the place is remembered. On every layout a handle
  shows only while its column is hidden; to hide an open column, right-click (long-press) its header for **Hide**,
  **Switch sidebar side** and **Lock**, or press <kbd>Ctrl</kbd>+<kbd>B</kbd>. **Settings ▸ Interface ▸ Show
  viewport sidebar handles** (*Auto* / *On* / *Off*) and **Dim at rest** set how they show. The **Panels** button
  cycles through both columns, the left one, the right one and none.
- **Resize** by dragging the sidebar's inner edge; a double-click resets it. On a computer, drag the edge well past
  the smallest width to close the column. All tabs of a side share the width. The
  logo and the profile button move with the edge as you drag. On a touch screen the edge is easy to grab, the sidebar
  stops at its minimum width (250 px), and its content never scrolls sideways: rows that do not fit wrap onto a second
  line.
- **Full height**: press **↕** and the sidebar runs from the top edge to the bottom edge. The buttons in that top corner
  (the logo and menu on the left; notes, notifications and your profile on the right) move inward at once. Since 1.36
  they jump to their new place instead of sliding, the Connect bar too. The bottom dock
  gets narrower so it sits beside the sidebar, never under it, every docked view, Statistics, Chat, Objects, the AI
  assistant and the Shader editor included. Press it again to fit the sidebar under the top buttons.
  The main menu always opens above sidebars. With one or both sides at full height the Connect bar stays a pill,
  centred between the logo and the corner buttons. The toolbar never slides under a full-height sidebar; see
  [The toolbar and sidebars](../controls/toolbar-and-shortcuts.md#the-toolbar-and-sidebars).
- **Floating windows, menus and the toolbar use the space between the open sidebars**, pinned to full
  height or not, and the toolbar centres there. When the bottom dock leaves a sidebar less than about 240 px it hides
  itself and comes back when there is room again; when two sidebars would leave too little room, the one opened first
  hides. On an unfolded phone or a tablet the **Panels** button brings them back.
- *Changed in 1.66.* **Properties follows your selection without taking over.** Selecting an object never pulls the
  Properties tab over another tab of its sidebar; double-click the object (or pick **Properties** in its menu) to bring
  it forward. **Deselecting keeps the last object** in Properties on a computer, so you can still read and change it;
  the panel closes when that object leaves the scene. The lock and pin buttons are gone; see
  [Panel headers](windows-and-tabs.md#panel-headers).
- **Configure Scene and Properties move on their own.** Drag Configure Scene to the other sidebar (or
  pick **Move to the left / right side** in its tab menu) and Properties stays where it was; each side then shows its own.
- **Tabs keep their whole name**, at the size of the dock's tabs. When they no longer fit, the mouse
  wheel scrolls the tab row and a **…** button at its end lists every tab. In a **+** menu, a window that is open
  somewhere else reads **Move here** when you point at it.

![A sidebar on the right with two tabs, Objects and Configure Scene (in front), and the Full height button at the end of its tab strip](../img/interface/sidebar-tabs.webp){ .shot .fade-b width="340" height="440" loading=lazy }
/// caption
Two windows as tabs in one sidebar; Full height is at the end of the tab strip.
///

![The Objects tab of a sidebar right-clicked: Close, Close others, Undock into a floating window, Move to the left side, Move to the bottom dock and Hide this sidebar.](../img/interface/sidebar-tab-menu.webp){ .shot .fade-l .fade-b width="520" height="330" loading=lazy }
/// caption
A sidebar tab's right-click menu.
///

#### Dragging a tab

Drag a sidebar tab and a highlight shows what will happen before you let go. There is never a silent drop:

| Let go over | Highlight | What happens |
|---|---|---|
| the **other side** | *Move to the left / right side*, or *Add as tab* when a sidebar is already open there | the panel docks on that side |
| the **bottom dock** or the bottom edge | *Move to dock* (on the dock's tab bar a marker shows the spot) | the panel becomes a dock tab |
| anywhere else in the **3D view** | *Float here* | the panel becomes a floating window where you dropped it |
| its **own sidebar** | *Stays here* | nothing |

Dragging a floating window onto a sidebar (or a screen edge), or a bottom-dock tab onto a sidebar, shows the same
highlights, painted above every panel; the window you drag turns see-through so the highlight stays readable.

**On a touch screen** swipe a tab row sideways to scroll it; a vertical drag on the tabs does nothing. To
move a tab, hold it still for a moment (the phone buzzes), then drag. Drag it well out of the row and let go away from
the dock or a sidebar to make it a floating window. A mouse works as before.

![An Objects tab dragged out of the right sidebar into the 3D view: a dashed blue box reads Float here](../img/interface/sidebar-drag-float-here.webp){ .shot .fade-l .fade-r .fade-t .fade-b width="688" height="480" loading=lazy }
/// caption
Dragging a tab into the 3D view: drop it to float the window.
///

#### Any window in a sidebar

Every window that can be docked at the bottom can also be a sidebar tab: the Node editor, Animation, UV, Shader and
HUD editors, the Explorer, the Profiler, Code, the Preview, Objects, Statistics, Chat (since 1.65 with the AI assistant
as its **Assistant** tab) and Generate 3D:

- **Into a sidebar**: drag the floating window (by its header or any empty part) to the left or right edge or onto an
  open sidebar, drag its bottom-dock tab onto a sidebar, right-click its dock tab or its floating header ▸ **Move to the
  left / right sidebar**, or pick it in the sidebar's **+** while it is closed.
- **Back to the bottom**: right-click its sidebar tab ▸ **Move to the bottom dock**, or drag the tab onto the dock.

**No second header.** A window in a sidebar shows no window header of its own: the sidebar tab is its header (name, ×,
menu). Windows whose header carries tools keep a slim tools row without the title, ×, Dock or **+**: Objects (search),
the Explorer (search and filters; its search hides when the sidebar is narrower than about 520 px, as in a narrow
floating window), the Shader editor, Code, the Profiler and Statistics (the budget dot
and re-read).

![The right sidebar at full height, with Objects and Configure Scene as tabs: it runs from the top edge to the bottom, and the notes, bell and profile buttons have slid left of it.](../img/interface/sidebar-full-height.webp){ .shot .fade-l width="688" height="900" loading=lazy }
/// caption
Full height: the sidebar runs from the top edge to the bottom.
///

Which side Configure Scene and Properties dock to, each side's width and Full height, the tab order and the tab in front
are kept on this device and saved in [workspace layouts](../controls/transform-gizmo.md#workspace-layouts). A phone keeps its
[bottom dock](on-a-phone.md#the-dock-on-a-phone) instead.

![Light theme: the Objects list as a sidebar on the left and Configure Scene as a sidebar on the right](../img/interface/sidebars-both-sides-light.webp){ .shot width="688" height="620" loading=lazy }
/// caption
A sidebar on each side, in the Light theme. The two are shown together, cut from one screen.
///

#### Panel headers

The Properties and Configure Scene headers (the filter box) **always stay on top** while you scroll the properties,
and the scroll bar runs below them. In Properties the filter box shows the selected object's **name**; type in it to
Filter. there is no header lock or pin (and no *Sticky panel headers* setting): the header is always
sticky, and Properties follows your selection as described in [Sidebars](windows-and-tabs.md#sidebars).

Every value in these two panels can be copied, pasted and reset from a right-click; see
[Copy, paste and reset values](../controls/transform-gizmo.md#copy-paste-and-reset-values).

### Docked windows

A window in the bottom dock has no **✕** or undock button of its own:

- **Close it from its tab.** Every tab carries its **✕**. From the keyboard, focus the tab and press <kbd>Delete</kbd>
 ; a split pair closes together. The tab's right-click menu (<kbd>Shift</kbd>+<kbd>F10</kbd>) has **Close** too.
- **Undock** sits at the right end of the dock's tab strip, just left of **Minimize the dock**. It takes the window you
  are looking at out of the dock as a floating window. To have it take **every** docked window out as one floating
  window with tabs instead, set **Settings ▸ Interface ▸ Windows & chrome ▸ Undock button** to *All as one tabbed
  group* (the default is *Active window*).
- You can also drag a tab out of the strip (or right-click it ▸ **Undock into a floating window**) to undock that one
  window. A docked window moves by its tab, not by its header. The same menu has **Move to the left / right sidebar**
  (see [Any window in a sidebar](windows-and-tabs.md#any-window-in-a-sidebar)).
- **The dock's +** lists every window that can live in the dock: the [Node editor](../node-editor.md) included, since
  1.33 also **Objects**, **Statistics** and **Chat**, and the **[Preview](../explorer.md#the-preview-window)**
  (which holds the [Image editor](../image-editor.md#in-the-dock)) and **[Generate 3D](../ai/generation.md#the-generate-window)**
  It is the same list as the phone's **Windows** sheet. See
  [The "+" menus](windows-and-tabs.md#the-menus) for what a pick does.
- **An empty dock**: with nothing docked, <kbd>T</kbd> opens the dock **empty**: its tab strip with only **+** and the
  line *Press + or drag a tab here*. Drop a floating window on its strip or its body to dock it there; <kbd>T</kbd>
  again closes it.

#### The "+" menus

Every **+** (the dock's, a sidebar's, the floating Node editor's) lists every window, and it never makes a
second copy:

- A window that is **already open** (in the dock, in a sidebar or floating) is **ticked** and says where it is (*In
  dock*, *Left sidebar*, *Right sidebar*, *Floating*). Picking it brings it to the front **where it is**: it is not
  moved, docked or closed.
- Only a **closed** window opens, into the **+** you pressed.
- **Pick several at once**: hold <kbd>Ctrl</kbd> (<kbd>⌘</kbd> on a Mac) or <kbd>Shift</kbd> while you click rows. Each
  window opens and the menu stays open for the next pick. From the keyboard, type to filter and press
  <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. A plain click opens one window and closes the menu.

To close a docked window use its tab's **×**; to bring a floating window into the dock, drag it onto the dock or use its
[window menu](../controls/transform-gizmo.md#the-window-menu) (**Dock to bottom**).

![The dock's + menu open: Node editor and Explorer are marked In dock, Objects is marked Floating, and every other window can be opened from the same list.](../img/interface/dock-plus-menu.webp){ .shot width="688" height="840" loading=lazy }
/// caption
The dock's + menu, in a small window: each row says where that window is now.
///

**Dock any window exactly where you want it**: drag a floating window by its header or any empty part of it (or tear
a tab out of a tabbed window, or drag a whole tabbed window by its tab bar) onto the **dock's tab bar**. The window turns
see-through, the tab bar is outlined and a **caret** shows the slot between the docked tabs where it will land; let go
and it docks exactly there. This works for every editor and for Objects, Statistics, Chat (with its Assistant tab) and Generate 3D; since 1.65 the
file preview docks as the **Preview** tab with its pin ([Pin to dock](../explorer.md#the-preview-window)), while the text
viewer, What's new and the tool palettes stay floating. The bottom edge of
the screen still docks a window at the end of the tabs (and is the only target while the dock is minimized; an
[empty dock](windows-and-tabs.md#docked-windows) opened with <kbd>T</kbd> takes a drop anywhere on it). This works by touch too,
on an unfolded phone or a tablet.
Everywhere else a floating window simply moves (over the open dock, over the sidebars, partly off screen) and stays
under the cursor the whole way; a header that ends up under the Controls bar is nudged above it when you let go.

![The Objects window dragged over the dock's tab bar: it is see-through, the tab bar is outlined and a caret marks the slot after the Node editor tab](../img/interface/dock-drop-objects.webp){ .shot width="688" height="840" loading=lazy }
/// caption
Drop on the dock's tab bar; the caret shows the slot.
///

**Floating windows can overlap the dock**: move them over it and resize them past its top edge. Only the screen edge
stops the resize corner. The Objects list remembers whether you last had it docked, and the toolbar button and
<kbd>O</kbd> open it there.

### Splitting the dock

The bottom dock can show **two windows side by side** (the Node editor beside the Explorer, the Shader editor beside
Statistics) with a divider between them. The pair is one tab in the dock's strip, named with a slash: **Node editor /
Explorer**.

- Press **Split** (the two-columns button left of *Undock* and *Minimize*): the tab in front is shown beside the next
  tab in the strip. If it is the last tab, the right pane starts empty. Press its **+** (or drag a tab onto it) to
  choose its window. Press **Split** again (it shows pressed) to **unsplit**: the two windows become two tabs again.
- **Drag the divider** to give one side more room (mouse, pen or touch); double-click it to centre it. With the divider
  focused, the arrow keys move it (<kbd>Shift</kbd> for bigger steps). Each pane keeps at least 15 % of the dock's width.
- **Click inside a pane** to work in it. Its name is bold in the pair's tab, and *Undock*, the tab menu and the
  shortcuts act on it.
- **Drag a tab onto a pane** to show it there instead; the window it replaces stays a tab.
- **Drop a floating window onto a pane**: drag it over one of the two panes. The pane lights up with
  *Show in this pane*; release. The window docks and shows in that pane; the view it replaced stays a tab.
- **The tab menu** (right-click or long-press a dock tab) has **Split right** and **Split with ▸** (pick the partner),
  and on a pair **Swap sides** and **Unsplit**. Closing the pair's tab (**×**) closes both windows.

Splits and the divider's position are kept on this device and in [workspace layouts](../controls/transform-gizmo.md#workspace-layouts). If
the app closes one window of a pair for a while, the other fills the dock until it comes back. Splitting needs a wider
screen, such as a computer or an unfolded phone; on a folded phone the dock is one column and a pair shows as its two ordinary
tabs.

![The dock split side by side: one tab reads Node editor / Explorer, with the Node editor on the left and the Explorer on the right.](../img/interface/dock-split.webp){ .shot width="688" height="840" loading=lazy }
/// caption
The dock split side by side, in a small window.
///

![A floating Objects window dragged over the right pane of a split dock: the pane is outlined and says Show in this pane.](../img/interface/drop-into-split-pane.webp){ .shot width="688" height="840" loading=lazy }
/// caption
A floating window dragged over a pane of a split dock.
///

### Floating windows with tabs

- **Statistics groups too**: its header menu ▸ **Group with…**, another window's **Group with…** ▸
  Statistics, or drag its header onto another window's header.
- **Join a window as a tab:** drag a tab out of the dock and drop it onto a floating window. It joins that window as a
  tab instead of opening a second window.
- **Dock all tabs:** a floating window with tabs has a dock button just left of **Close all tabs**. It puts every tab
  back in the dock. For a window with one tab, drag its tab to the dock, or use the window's **Dock** button.
- **Move it by touch:** drag its tab bar (or any of its tab names) and the whole window follows your finger, on a phone
  Or an unfolded foldable alike. A tap on a tab still switches to it. the whole group also moves by its
  **grip** at the start of the tab row.
- **Hold a tab** (press and hold; right-click with a mouse) for that window's [window menu](../controls/transform-gizmo.md#the-window-menu):
  **Float (undock)** takes it out of the group, just beside it; **Dock to bottom** and **Move to the left / right
  sidebar** move only that view (greyed out for windows that always float, such as a file preview); **Close** closes
  that view and the rest of the group stays.

### Windows with side panes

The Node editor, Shader, Animation, UV and HUD editors, the Explorer, the Profiler and Code have side
panes. A side pane hides and shows with the **arrow handle** on its edge. The handles take no room: with the panes
hidden, the window's content is full width.

- A window with several right-hand panels shows them as **tabs behind one handle** (in the Explorer, **Properties**,
  **File history** and **Settings**).
- A pane's handle shows only while the pane is hidden. To hide an open pane, right-click (long-press) its top band for
  **Hide**; **Lock** in the same menu keeps a stray tap from hiding it.
- In a narrow docked window the panes become a header instead; see [The dock on a phone](on-a-phone.md#the-dock-on-a-phone).

### Hiding buttons you do not use

Most chrome buttons can be hidden: the buttons on a sidebar, the bottom dock and floating tab groups, and the
**Panels** button. Right-click one (or press and hold it on a touch screen) ▸ **Hide this button**. Bring it back from
that strip's menu ▸ **Show buttons**, or **Settings ▸ Interface ▸ Customize buttons**, which lists them all as switches.
The **+** button can never be hidden. Hidden buttons are saved with your
[workspace layout](../controls/transform-gizmo.md#workspace-layouts).

The **Panels** button's menu (right-click, or press and hold) also shows or hides both sidebars; **Settings ▸ Interface ▸
Panels button** (*Auto* / *On* / *Off*) still works.

**Layouts…** (**Menu ▸ Layouts**) opens a regular dialog for your saved arrangements (on a folded phone, a
[tab of the bottom dock](on-a-phone.md#the-dock-on-a-phone)); see [Workspace layouts](../controls/transform-gizmo.md#workspace-layouts).

Lists scroll with a thin scrollbar that appears only while you scroll or point at them; there are no chunky native
scrollbars anywhere.

## Windows on several monitors

Any panel (or a whole dock) can live in its **own browser window**. Drag it to a second monitor and keep
the 3D view full-size in the app. Everything stays live: it is the same app in a second window, not a copy.

![A popped-out dock in its own browser window: the Node editor and the Timeline as its tabs, the Node editor open with its flows list, node palette and graph. 1: the window's tabs.](../img/interface/pop-out-dock.webp){ .shot .fade-b width="688" height="600" loading=lazy }
/// caption
A popped-out dock is its own browser window.
///

<div class="shot-key" markdown>
1. The dock's **tabs**, now in their own window: drag it to another monitor.
</div>

- **Pop out a panel:** right-click a dock tab, a sidebar tab or a floating window's header ▸ **Pop out into a new
  window**. Or drag a tab out of the browser window and let go. Panels that pop out: the Explorer, Properties /
  Configure Scene, the Node editor, Timeline, Animation, UV, Shader and HUD editors, the Profiler, the Debugger, Chat,
  the AI assistant and [Code](../code-workspace.md#pop-out-to-its-own-window).
- **Pop out a whole dock:** **Pop out the whole dock** (dock tab menu) or **Pop out this sidebar** (sidebar tab menu)
  opens one window with every tab in it.
- **One panel, one tab:** a window with a single panel shows no tab strip. Its header shows the panel's name, and
  that name *is* the tab. Drag it to move the panel; right-click it for **Dock back**, **Move to…**, **Always show tab
  strip in windows** and **Close**. Hover shows it can be grabbed.
- **More tabs:** drop a second panel on a window's header (or use the header's **+**) and a tab strip appears; the
  title becomes the first tab. Back to one panel, the strip goes again. A popped-out *dock* always shows its tabs, and
  Settings ▸ Interface ▸ **Always show tab strip in windows** shows them everywhere.
- **One panel, one place:** a panel is only ever open in one spot. Adding it somewhere else (another window, a dock
  or a sidebar) moves it there. While you drag a tab, every window and dock that can take it shows a drop zone on its
  header. Drag a popped tab back into the app (left sidebar, right sidebar, bottom dock, or anywhere else to put it
  back where it was), or right-click ▸ **Dock back**. Closing a window docks its panels back.
- **Your windows come back:** the windows you had open are remembered per monitor setup and reopen when you come back.
  Browsers open one pop-up per click, so if pop-ups are blocked a bar offers **Open 2 windows**. Each click opens the
  next one (or allow pop-ups for the site). Settings ▸ Interface ▸ **Remember windows per screen setup** (Chromium asks
  to see every screen for this).
- **Bring all windows back** (command palette, or any tab menu) puts every panel back in the app. Closing or reloading
  the app's tab closes its windows.
- **Keys** in a popped-out window are the panel's own; undo and redo still reach the scene.
- **Not for pop-out:** the Objects list, file previews (and the image editor in them) and phone tabs. Phones, touch screens and VR
  keep one window. The pop-out entries are hidden there.
