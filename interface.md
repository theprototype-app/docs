# The Interface

Since 1.30 every window, menu, dialog, the main HUD and the phone layout are built from one small kit of parts and
one set of colours. This page is the map: where things are and what the shapes mean. Nothing you can *do* changed:
every shortcut, setting, scrub field and panel works as before; only the look and a few placements moved.

## One accent colour

**Blue** marks what you can act on or have selected: the armed tool, a switch that is on, the chosen chip, a primary
button, the focus ring. **Orange** is kept for things that are live (**Play**, recording, streaming), so it stands out
where it matters. A **Shared** or **This device** badge beside a heading says who a setting affects, instead of a
paragraph explaining it.

The light theme and every custom `.theme.json` restyle all of it; see [Themes & Appearance](https://docs.theprototype.app/appearance.md).

## The main HUD

- **The toolbar** at the bottom is one glass bar: Move, Rotate, Scale, Interact, **Play** (the only orange button), then
  the windows you keep there (Objects, Node editor, Explorer, Animation…). The accent fill marks the armed tool or an open
  window. It is still yours to arrange. Right-click any button (or press and hold it) ▸ **Edit positions** to drag the
  buttons into place; see [The toolbar](https://docs.theprototype.app/controls.md#the-toolbar). The two **corner stacks**, bottom-left (the AI
  assistant and **+**) and bottom-right (Chat and the microphone), are arranged the same way. Buttons that do not fit
  fold into a **»** button at the end of the bar; see [When the buttons do not fit](https://docs.theprototype.app/controls.md#when-the-buttons-do-not-fit).
  Since 1.35 the whole bar, each corner stack, the buttons beside the logo, the top-right group and the Connect bar can
  be dragged anywhere on the screen, and the bar turned vertical; see [Edit positions](https://docs.theprototype.app/controls.md#edit-positions).
- **The logo** (top-left) opens the main menu, grouped as File · Scene · Versions · Window · Help; see
  [The main menu](#the-main-menu). A press anywhere outside the menu closes it;
  pressing another button (a bottom-bar tab, the bell, Play) closes it and does that button's job in the same press,
  and pressing the 3D view only closes it, and nothing gets selected or deselected.
- **The Connect bar** (top centre) shows your ID (click it to copy your invite link) and the field to join someone,
  with the **status dot** at its left end. Once you are connected it **collapses to a chip**: the dot, the avatars of who
  is here and your mic. Click the chip to open the full bar again. On a computer the dot has no words beside it. Point
  at it to read them; see [The status dot](https://docs.theprototype.app/connection.md#the-status-dot). It is either **pinned** along the top row or
  **floats** as a pill (its drawer chooses, or right-click it, or press and hold on a touch screen, for Move, Pin to top
  row / Float, Reset position and Reset all); a floating bar with no room turns compact, and you can move or hide it;
  see [The Connect bar](https://docs.theprototype.app/controls.md#the-connect-bar).
- **Top right**: scene notes, the notification bell (with a count) and the [peers panel](https://docs.theprototype.app/connection.md#who-is-here-the-peers-panel)
  sit in one group beside your picture, which opens your [profile menu](#the-profile-menu).
  Since 1.33 that group is arranged with [Edit positions](https://docs.theprototype.app/controls.md#edit-positions) too; emptied, it leaves no box
  behind. Since 1.36 the profile menu opens under the profile button wherever it is, beside a pinned right sidebar too.
- **The Preview pill** (top right of the 3D view, *since 1.79*) turns the Cinematic view on, shows the budget percent of
  each device you judge for, and its menu holds Draw as, Quality, Judge for and Statistics. It replaced the Cinematic
  switch and the budget chip, and it sits beside an open side panel, never over it. See
  [The Preview pill](https://docs.theprototype.app/cinematic-view.md#the-preview-pill).
- **Toasts** are calm cards under the Connect bar, at most three at a time; more collect behind **+N more**. See
  [Toasts](https://docs.theprototype.app/notifications.md#toasts).
- Someone who is **speaking** in voice chat gets a soft green ring on their avatar.
- Buttons are 36–38 px with a mouse and grow to **44 px on a touch screen**.

### The HUD grid

*New in 1.79.* Every control that stands on the 3D view sits on one grid:

- **One top row.** The logo, the Connect pill, the files / notifications / panels group and your profile button are
  one height and share one centre line: 44 px with a mouse, 48 px on a touch screen.
- **One inset.** The logo, the undo / redo / box-select buttons, the Add and AI buttons, mic and chat, the profile
  button and the Preview pill all keep the same 12 px from the edge of the 3D view, also when a side panel is open
  (split view on an unfolded phone).
- **Undo, redo and box select are tiles** of the same shape and size as Add and AI.
- **A full toolbar** (one with a **»** button) spans the space between the corner buttons exactly.
- **The profile button holds still** when you tap it: the circle in the open menu is drawn in the same place as the
  button, with its whole border.

[Edit positions](https://docs.theprototype.app/controls.md#edit-positions) still moves any of them; **Reset position** puts them back on the grid.

![The right sidebar pinned at full height with Configure Scene open: the profile button has moved left of it and its menu (Customize character, Profile settings, Sign in to cloud) opens right under it, beside the sidebar](https://docs.theprototype.app/img/interface/profile-menu-pinned-sidebar.webp)
*Figure: With a sidebar pinned at full height, the profile menu opens under its button, beside the sidebar.*
### The profile menu

*Regrouped in 1.64.* Your picture at the top right opens the profile menu, in three groups:

- **Profile**: **Customize character**, and **Edit profile…** (your picture and name; the picture is a button, **Choose a picture**, that Tab reaches and Enter or Space opens; the Peer ID with a **Copy**
  button beside it).
- **Your stuff**: **Cloud saves**, **Your games & stats**, and on theprototype.app the community panels (and
  **Staff** for staff accounts).
- **Account**: your account card, **Download my data** and **Blocked people…** (since 1.76, see
  [Your account and data](https://docs.theprototype.app/account-and-data.md)), **Sign out** last, and a **Manage** link to **Settings ▸ Account**, where
  **Sign-in methods**, **Devices** and **Connected apps** live since 1.65 ([Settings ▸ Account](https://docs.theprototype.app/settings.md#account)).
  The phone sheet has the same group. Signed out, this group is **Sign in**:
  *Keep scenes in the cloud and open them on any device.*

A line of links closes the menu: **Community**, **Account help** and the project's **GitHub star**. Opening the menu
sends nothing to the server.

On theprototype.app a signed-in account is asked once, at the top of the Account group, **Get product updates by
email?** **Yes** or **No thanks**. Either answer is kept with your account, so the card does not come back; change it
later in **Settings ▸ Account ▸ Email** ([Settings](https://docs.theprototype.app/settings.md#account)).

## The command palette (Ctrl+K)

<kbd>Ctrl</kbd>+<kbd>K</kbd> opens one search box over everything. It opens in **Commands** mode, with `>` typed:
**tools** (Move, Scale, Interact…), **windows** (Explorer, Objects, the Profiler…), **menu items** and **every
setting**. Type a few letters, move with <kbd>↑</kbd> <kbd>↓</kbd>, press <kbd>Enter</kbd> to run it; <kbd>Esc</kbd> or
a click outside closes it.

*Since 2.3.0.* Delete the `>` to search the scene's objects and your Explorer files together, or type `@` for objects only or `#` for
files only. <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> move through the modes (the chips under the field).

| On a result | Key | What happens |
|---|---|---|
| Object | <kbd>Enter</kbd> | select it, frame it and give the 3D view the keyboard |
| Object | <kbd>Shift</kbd>+<kbd>Enter</kbd> | frame it only |
| Object | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | select it and focus the Inspector |
| File | <kbd>Enter</kbd> | show it in the Explorer |
| File | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | open it, the way its card does |

The highlighted object is outlined in the 3D view without being selected. Picking a
setting opens Settings already searching for that row. The palette is listed in the shortcut sheet (<kbd>?</kbd>) and
can be rebound there like any shortcut. *New in 1.64.* The palette is always drawn as a panel, the field above the list,
on every screen size; **Search commands…** at the top of the [main menu](#the-main-menu) opens it too.

## Windows and tabs

Every docked or floating window (Explorer, Objects, Chat, AI assistant, Notes, the Notification centre, the node
editor, Animation, UV, Shader, HUD editor, Profiler, the Code workspace) has the same header: icon, title,
the window's own actions, then pin and close in the same places. *Since 1.66* every **floating** window's header
also has a **Dock** button (the dock icon: puts it in the bottom dock) and, where the panel can live in a browser
window of its own, a **Pop out** button; a window in the dock or a sidebar does not show them. Windows in one group, and the views in the bottom dock,
share **one tab strip**: pill tabs with the view's icon and their own **✕** to close that view. More tabs than fit
scroll sideways (the wheel or a swipe; the strip fades where more tabs are hidden) while **+** stays in place, and the
strip **keeps its scroll** when you pick a tab. Moving, docking and tabbing are described in
[Floating windows](https://docs.theprototype.app/controls.md#floating-windows).

**Long names**: an object or file name in a window header stay on one line and end in "…", so they never push the
window's buttons out of place. Point at the name (or press and hold it on a touch screen) to read it whole. On a narrow
phone the [Animation](https://docs.theprototype.app/animation.md) window puts the name on its own line above its controls.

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
  [The "+" menus](#the-menus)). On a touch screen windows do not join the side columns yet, so there the **+** opens the
  window as it would anywhere.
- **Show or hide** a sidebar with <kbd>Ctrl</kbd>+<kbd>B</kbd> (left) and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>
  (right; <kbd>⌘</kbd> on a Mac, the same keys as VS Code) or its hide button. Hiding keeps every tab open: showing
  it again brings them back, and opening a panel onto a hidden sidebar shows it again. A sidebar that had nothing in
  it opens empty with its **+**. Rebind both in **Settings ▸ Shortcuts** (*Panels*); inside the
  [code workspace](https://docs.theprototype.app/code-workspace.md#sidebars) the same keys toggle its own sidebars. A hidden sidebar comes back after
  a reload; an emptied one stays empty.
- **Right-click a tab** (press and hold on a touch screen) for its menu: **Close**, **Close others**, **Undock into a
  floating window**, **Move to the other side** and **Move to the bottom dock**. Configure Scene and Properties live only
  in a sidebar, so their *Undock* and *bottom dock* rows are greyed out with the reason.
- **More tabs than fit** scroll sideways (the mouse wheel or a swipe), like the bottom dock's tabs; the tab in front is
  kept in view.
- **Drag a tab anywhere**. See [Dragging a tab](#dragging-a-tab) below.
- **Dock a floating window**: drag it (by its header or any empty part of it) to a screen edge, or onto a sidebar
  (*Add as tab* lights up), or right-click its header ▸ **Move to the left / right sidebar**: it becomes a tab of that
  side. Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) while you drag to place it floating over the sidebar instead;
  see [Moving a floating window](https://docs.theprototype.app/controls.md#moving-a-floating-window).
- *New in 1.64.* **The handle**: each column has one handle on its inner edge (the grip icon). Tap or click it to hide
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
  [The toolbar and sidebars](https://docs.theprototype.app/controls.md#the-toolbar-and-sidebars).
- *New in 1.63.* **Floating windows, menus and the toolbar use the space between the open sidebars**, pinned to full
  height or not, and the toolbar centres there. When the bottom dock leaves a sidebar less than about 240 px it hides
  itself and comes back when there is room again; when two sidebars would leave too little room, the one opened first
  hides. On an unfolded phone or a tablet the **Panels** button brings them back.
- *Changed in 1.66.* **Properties follows your selection without taking over.** Selecting an object never pulls the
  Properties tab over another tab of its sidebar; double-click the object (or pick **Properties** in its menu) to bring
  it forward. **Deselecting keeps the last object** in Properties on a computer, so you can still read and change it;
  the panel closes when that object leaves the scene. The lock and pin buttons are gone; see
  [Panel headers](#panel-headers).
- *New in 1.66.* **Configure Scene and Properties move on their own.** Drag Configure Scene to the other sidebar (or
  pick **Move to the left / right side** in its tab menu) and Properties stays where it was; each side then shows its own.
- *New in 1.66.* **Tabs keep their whole name**, at the size of the dock's tabs. When they no longer fit, the mouse
  wheel scrolls the tab row and a **…** button at its end lists every tab. In a **+** menu, a window that is open
  somewhere else reads **Move here** when you point at it.

![A sidebar on the right with two tabs, Objects and Configure Scene (in front), and the Full height button at the end of its tab strip](https://docs.theprototype.app/img/interface/sidebar-tabs.webp)
*Figure: Two windows as tabs in one sidebar; Full height is at the end of the tab strip.*
![The Objects tab of a sidebar right-clicked: Close, Close others, Undock into a floating window, Move to the left side, Move to the bottom dock and Hide this sidebar.](https://docs.theprototype.app/img/interface/sidebar-tab-menu.webp)
*Figure: A sidebar tab's right-click menu.*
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

**On a touch screen** (*since 1.64*) swipe a tab row sideways to scroll it; a vertical drag on the tabs does nothing. To
move a tab, hold it still for a moment (the phone buzzes), then drag. Drag it well out of the row and let go away from
the dock or a sidebar to make it a floating window. A mouse works as before.

![An Objects tab dragged out of the right sidebar into the 3D view: a dashed blue box reads Float here](https://docs.theprototype.app/img/interface/sidebar-drag-float-here.webp)
*Figure: Dragging a tab into the 3D view: drop it to float the window.*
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

![The right sidebar at full height, with Objects and Configure Scene as tabs: it runs from the top edge to the bottom, and the notes, bell and profile buttons have slid left of it.](https://docs.theprototype.app/img/interface/sidebar-full-height.webp)
*Figure: Full height: the sidebar runs from the top edge to the bottom.*
Which side Configure Scene and Properties dock to, each side's width and Full height, the tab order and the tab in front
are kept on this device and saved in [workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts). A phone keeps its
[bottom dock](#the-dock-on-a-phone) instead.

![Light theme: the Objects list as a sidebar on the left and Configure Scene as a sidebar on the right](https://docs.theprototype.app/img/interface/sidebars-both-sides-light.webp)
*Figure: A sidebar on each side, in the Light theme. The two are shown together, cut from one screen.*
#### Panel headers

The Properties and Configure Scene headers (the filter box) **always stay on top** while you scroll the properties,
and the scroll bar runs below them. In Properties the filter box shows the selected object's **name**; type in it to
filter. *Since 1.66* there is no header lock or pin (and no *Sticky panel headers* setting): the header is always
sticky, and Properties follows your selection as described in [Sidebars](#sidebars).

Every value in these two panels can be copied, pasted and reset from a right-click; see
[Copy, paste and reset values](https://docs.theprototype.app/controls.md#copy-paste-and-reset-values).

### Docked windows

Since 1.32 a window in the bottom dock has no **✕** or undock button of its own:

- **Close it from its tab.** Every tab carries its **✕**. From the keyboard, focus the tab and press <kbd>Delete</kbd>
  (since 1.46); a split pair closes together. The tab's right-click menu (<kbd>Shift</kbd>+<kbd>F10</kbd>) has **Close** too.
- **Undock** sits at the right end of the dock's tab strip, just left of **Minimize the dock**. It takes the window you
  are looking at out of the dock as a floating window. To have it take **every** docked window out as one floating
  window with tabs instead, set **Settings ▸ Interface ▸ Windows & chrome ▸ Undock button** to *All as one tabbed
  group* (the default is *Active window*).
- You can also drag a tab out of the strip (or right-click it ▸ **Undock into a floating window**) to undock that one
  window. A docked window moves by its tab, not by its header. The same menu has **Move to the left / right sidebar**
  (see [Any window in a sidebar](#any-window-in-a-sidebar)).
- **The dock's +** lists every window that can live in the dock: the [Node editor](https://docs.theprototype.app/node-editor.md) included, since
  1.33 also **Objects**, **Statistics** and **Chat**, and since 1.65 the **[Preview](https://docs.theprototype.app/explorer.md#the-preview-window)**
  (which holds the [Image editor](https://docs.theprototype.app/image-editor.md#in-the-dock)) and **[Generate 3D](https://docs.theprototype.app/ai/generation.md#the-generate-window)**
  It is the same list as the phone's **Windows** sheet. See
  [The "+" menus](#the-menus) for what a pick does.
- **An empty dock**: with nothing docked, <kbd>T</kbd> opens the dock **empty**: its tab strip with only **+** and the
  line *Press + or drag a tab here*. Drop a floating window on its strip or its body to dock it there; <kbd>T</kbd>
  again closes it.

#### The "+" menus

Every **+** (the dock's, a sidebar's, the floating Node editor's) lists every window, and since 1.35 it never makes a
second copy:

- A window that is **already open** (in the dock, in a sidebar or floating) is **ticked** and says where it is (*In
  dock*, *Left sidebar*, *Right sidebar*, *Floating*). Picking it brings it to the front **where it is**: it is not
  moved, docked or closed.
- Only a **closed** window opens, into the **+** you pressed.
- **Pick several at once**: hold <kbd>Ctrl</kbd> (<kbd>⌘</kbd> on a Mac) or <kbd>Shift</kbd> while you click rows. Each
  window opens and the menu stays open for the next pick. From the keyboard, type to filter and press
  <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. A plain click opens one window and closes the menu.

To close a docked window use its tab's **×**; to bring a floating window into the dock, drag it onto the dock or use its
[window menu](https://docs.theprototype.app/controls.md#the-window-menu) (**Dock to bottom**).

![The dock's + menu open: Node editor and Explorer are marked In dock, Objects is marked Floating, and every other window can be opened from the same list.](https://docs.theprototype.app/img/interface/dock-plus-menu.webp)
*Figure: The dock's + menu, in a small window: each row says where that window is now.*
**Dock any window exactly where you want it**: drag a floating window by its header or any empty part of it (or tear
a tab out of a tabbed window, or drag a whole tabbed window by its tab bar) onto the **dock's tab bar**. The window turns
see-through, the tab bar is outlined and a **caret** shows the slot between the docked tabs where it will land; let go
and it docks exactly there. This works for every editor and for Objects, Statistics, Chat (with its Assistant tab) and Generate 3D; since 1.65 the
file preview docks as the **Preview** tab with its pin ([Pin to dock](https://docs.theprototype.app/explorer.md#the-preview-window)), while the text
viewer, What's new and the tool palettes stay floating. The bottom edge of
the screen still docks a window at the end of the tabs (and is the only target while the dock is minimized; an
[empty dock](#docked-windows) opened with <kbd>T</kbd> takes a drop anywhere on it). Since 1.35 this works by touch too,
on an unfolded phone or a tablet.
Everywhere else a floating window simply moves (over the open dock, over the sidebars, partly off screen) and stays
under the cursor the whole way; a header that ends up under the Controls bar is nudged above it when you let go.

![The Objects window dragged over the dock's tab bar: it is see-through, the tab bar is outlined and a caret marks the slot after the Node editor tab](https://docs.theprototype.app/img/interface/dock-drop-objects.webp)
*Figure: Drop on the dock's tab bar; the caret shows the slot.*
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
- **Drop a floating window onto a pane** (since 1.39): drag it over one of the two panes. The pane lights up with
  *Show in this pane*; release. The window docks and shows in that pane; the view it replaced stays a tab.
- **The tab menu** (right-click or long-press a dock tab) has **Split right** and **Split with ▸** (pick the partner),
  and on a pair **Swap sides** and **Unsplit**. Closing the pair's tab (**×**) closes both windows.

Splits and the divider's position are kept on this device and in [workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts). If
the app closes one window of a pair for a while, the other fills the dock until it comes back. Splitting needs a wider
screen, such as a computer or an unfolded phone; on a folded phone the dock is one column and a pair shows as its two ordinary
tabs.

![The dock split side by side: one tab reads Node editor / Explorer, with the Node editor on the left and the Explorer on the right.](https://docs.theprototype.app/img/interface/dock-split.webp)
*Figure: The dock split side by side, in a small window.*
![A floating Objects window dragged over the right pane of a split dock: the pane is outlined and says Show in this pane.](https://docs.theprototype.app/img/interface/drop-into-split-pane.webp)
*Figure: A floating window dragged over a pane of a split dock.*
### Floating windows with tabs

- **Statistics groups too** (since 1.39): its header menu ▸ **Group with…**, another window's **Group with…** ▸
  Statistics, or drag its header onto another window's header.
- **Join a window as a tab:** drag a tab out of the dock and drop it onto a floating window. It joins that window as a
  tab instead of opening a second window.
- **Dock all tabs:** a floating window with tabs has a dock button just left of **Close all tabs**. It puts every tab
  back in the dock. For a window with one tab, drag its tab to the dock, or use the window's **Dock** button.
- **Move it by touch:** drag its tab bar (or any of its tab names) and the whole window follows your finger, on a phone
  or an unfolded foldable alike. A tap on a tab still switches to it. *Since 1.64* the whole group also moves by its
  **grip** at the start of the tab row.
- **Hold a tab** (press and hold; right-click with a mouse) for that window's [window menu](https://docs.theprototype.app/controls.md#the-window-menu):
  **Float (undock)** takes it out of the group, just beside it; **Dock to bottom** and **Move to the left / right
  sidebar** move only that view (greyed out for windows that always float, such as a file preview); **Close** closes
  that view and the rest of the group stays.

### Windows with side panes

*New in 1.64.* The Node editor, Shader, Animation, UV and HUD editors, the Explorer, the Profiler and Code have side
panes. A side pane hides and shows with the **arrow handle** on its edge. The handles take no room: with the panes
hidden, the window's content is full width.

- A window with several right-hand panels shows them as **tabs behind one handle** (in the Explorer, **Properties**,
  **File history** and **Settings**).
- A pane's handle shows only while the pane is hidden. To hide an open pane, right-click (long-press) its top band for
  **Hide**; **Lock** in the same menu keeps a stray tap from hiding it.
- In a narrow docked window the panes become a header instead; see [The dock on a phone](#the-dock-on-a-phone).

### Hiding buttons you do not use

*Since 1.64* most chrome buttons can be hidden: the buttons on a sidebar, the bottom dock and floating tab groups, and the
**Panels** button. Right-click one (or press and hold it on a touch screen) ▸ **Hide this button**. Bring it back from
that strip's menu ▸ **Show buttons**, or **Settings ▸ Interface ▸ Customize buttons**, which lists them all as switches.
The **+** button can never be hidden. Hidden buttons are saved with your
[workspace layout](https://docs.theprototype.app/controls.md#workspace-layouts).

The **Panels** button's menu (right-click, or press and hold) also shows or hides both sidebars; **Settings ▸ Interface ▸
Panels button** (*Auto* / *On* / *Off*) still works.

**Layouts…** (**Menu ▸ Layouts**) opens a regular dialog for your saved arrangements (on a folded phone, a
[tab of the bottom dock](#the-dock-on-a-phone)); see [Workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts).

Lists scroll with a thin scrollbar that appears only while you scroll or point at them; there are no chunky native
scrollbars anywhere.

## Windows on several monitors

Since 1.46 any panel (or a whole dock) can live in its **own browser window**. Drag it to a second monitor and keep
the 3D view full-size in the app. Everything stays live: it is the same app in a second window, not a copy.

![A popped-out dock in its own browser window: the Node editor and the Timeline as its tabs, the Node editor open with its flows list, node palette and graph. 1: the window's tabs.](https://docs.theprototype.app/img/interface/pop-out-dock.webp)
*Figure: A popped-out dock is its own browser window.*

1. The dock's **tabs**, now in their own window: drag it to another monitor.

- **Pop out a panel:** right-click a dock tab, a sidebar tab or a floating window's header ▸ **Pop out into a new
  window**. Or drag a tab out of the browser window and let go. Panels that pop out: the Explorer, Properties /
  Configure Scene, the Node editor, Timeline, Animation, UV, Shader and HUD editors, the Profiler, the Debugger, Chat,
  the AI assistant and [Code](https://docs.theprototype.app/code-workspace.md#pop-out-to-its-own-window).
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

## Focus mode

Press <kbd>Ctrl</kbd>+<kbd>Space</kbd> to maximize the area under the mouse pointer:

- over the **3D view** (or a toolbar or a floating window): every panel, window and dock is hidden and the 3D view fills
  the screen;
- over a **docked window** (the Code window, the Node editor, the Explorer…): since 1.34 that window fills the **whole
  browser window**. Its tab row runs along the top edge, so you can still switch tabs, and the window reaches every
  edge. The **sidebars step aside** while it lasts and come back exactly as they were (open, pinned, width and side)
  when you leave. You can still drag the window's top edge down to see the 3D view behind it.

Press <kbd>Esc</kbd> or <kbd>Ctrl</kbd>+<kbd>Space</kbd> again, or click **Exit focus** (in the tab row for a docked
window, at the top for the 3D view), and everything comes back exactly as it was; nothing is closed. Beside **Exit
focus** on a docked window, a **Viewport** button shows or hides the
[viewport picture-in-picture](#the-viewport-picture-in-picture) without leaving focus mode. Focus mode also
ends when a dialog opens or you press Play.

![Focus mode on the docked Explorer: it fills the whole window, the Viewport button (pressed) sits just left of Exit focus in the tab row, and the viewport picture-in-picture shows the scene in the bottom-right corner](https://docs.theprototype.app/img/interface/focus-mode-viewport-toggle.webp)
*Figure: Focus mode, in a small window: the Viewport button shows or hides the picture-in-picture.*
Without a keyboard: **View ▸ Focus mode** in the 3D view's right-click menu, right-click a dock tab ▸ **Maximize (focus
mode)**, or on a phone **More ▸ Tools & View ▸ Focus mode** (which you can also drag onto the
[phone bar](#the-phone-bar-and-more)).

Inside the UV editor and the Animation timeline <kbd>Ctrl</kbd>+<kbd>Space</kbd> keeps its own meaning (keyboard
selection) while you work there; use the menu entries, or rebind focus mode in **Settings ▸ Shortcuts**.

### The viewport picture-in-picture

While a docked window fills the whole window, the 3D view shows as a small **picture-in-picture** (PiP) in the
bottom-right corner, on top of the docked window. It is a live second view of the scene with **its own camera**, so
moving it never moves your main view.

- **Navigate**: left-drag orbits, right-drag pans, the wheel zooms; on a touch screen one finger orbits and two fingers
  pinch and pan.
- **Edit**: click (or tap) an object to select it (<kbd>Shift</kbd> adds). With the pointer over the PiP,
  <kbd>W</kbd> / <kbd>E</kbd> / <kbd>R</kbd> pick Move / Rotate / Scale (<kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> and
  <kbd>G</kbd> work too), drag the gizmo to transform, <kbd>F</kbd> frames the selection in the PiP, <kbd>Delete</kbd>
  deletes and <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes.
- **Move** it by its title bar and **resize** it by the grip in its top-left corner; double-click the grip for the
  default size (the size is remembered); it starts in the bottom-right corner each time. **⌖** puts its camera back on
  your main view.
- **Show or hide it** with the **Viewport** button beside **Exit focus**: filled while the picture-in-picture shows,
  outlined while it is hidden. Its **×** hides it the same way. Since 1.35 the choice is **remembered** for the next
  time you enter focus mode, and after a reload; it starts shown. The button is there only while the picture-in-picture
  can show; not once you have dragged the window down, and not on a folded phone.
- It shows only while the docked window covers the whole window: drag the window down and the real 3D view is back.
- While the 3D view is covered it is not drawn at all, so a maximized window with the PiP costs less than the normal
  editor.

The PiP's keys are listed in **Settings ▸ Shortcuts ▸ Viewport picture-in-picture**, where they can be rebound.

![Focus mode on the docked Code window (its Main flow code tab): it fills the whole window with its tab row, Viewport and Exit focus along the top edge, and the Viewport picture-in-picture shows the scene in the bottom-right corner](https://docs.theprototype.app/img/interface/focus-mode-pip.webp)
*Figure: Focus mode on the Code window, in a small window.*
## Menus

The right-click, Add (<kbd>Shift</kbd>+<kbd>A</kbd>) and viewport menus share one style: 32 px rows, an icon per row,
shortcuts right-aligned, quiet section labels.

**Right-click an object** and the everyday actions come first (**Properties**, **Rename**, **Duplicate**, **Delete**),
then **Focus**, **Ping** and **Add note**, then the editing modes. Rarer work is one level down: **Transform ▸**
(align to ground, origin, pivot…), **Mesh ▸** (convert, boolean…), **Physics & effects ▸** (joints, particles, flow
effects), **Prefab ▸** on a placed prefab copy, and **Save as… ▸**. Every action and its shortcut is still there.
*Since 1.99.1* the editing modes and the add rows share an **Edit & add ▸** submenu, and **Transform ▸** also holds
the [gizmo menu](https://docs.theprototype.app/controls.md#the-gizmo-menu)'s controls.

### The main menu

*Regrouped in 1.64.* The logo opens the main menu, grouped **File · Scene · Versions · Window · Help**. **Search
commands…** (<kbd>Ctrl</kbd>+<kbd>K</kbd>, the [command palette](#the-command-palette-ctrlk)) sits on top, and
**Settings** with the app's version at the bottom. The version opens the release notes (*since 1.66* the menu has no
*What's new* row; a **dot** on the version means this version's notes are still unread).

*Since 1.99.1* the Search row and the Settings row stay fixed on a computer and an unfolded phone, and the list scrolls
between them: rows fade where they slide under a fixed row, section labels stay at the top while their rows scroll, and
the <kbd>↑</kbd> and <kbd>↓</kbd> keys reach the fixed rows too. *Since 2.5.0* on a short window (a landscape phone) the
main menu opens over the docked Connect bar. A **Connect** section (Info, Rooms, Toasts) shows
while the Connect bar's More button is [removed](https://docs.theprototype.app/controls.md#the-connect-bar).

- **File**: **Load** is now **Open…**. On the Save row, **Save** is greyed until something changed; **Save as…** opens
  the formats.
- **Scene**: **Clear scene…** is the last row, on its own.
- **Versions**: the checkpoints, and **Sessions** with them.
- **Window**: **Layouts** on top (*since 1.66*), then **Windows ▸**, which lists every panel with its shortcut and a mark when it is open; a click brings it forward.
  It also has **Focus mode**, **Full screen**, **Reset positions and sizes**, **Close all floating windows** and three
  switches:
    - **Snap to edges**: a dragged window snaps flush to the screen edges within 16 px.
    - **Lock layout**: windows cannot be dragged, resized or torn off.
    - **Remember layout per scene**: each saved scene reopens with the window layout it was left in.
- **Help** has **Docs**, **Keyboard shortcuts** (<kbd>?</kbd>), the **Tour** and **Report a bug**, two to a row on a
  computer and an unfolded phone (*since 1.66*), one per row on a folded phone. See
  [Report a bug](https://docs.theprototype.app/profiler.md#report-a-bug).

![The main menu open from the logo, dark theme: Search commands… with Ctrl+K on top; File with New from template…, Open…, Save as…, Import and Export…; Scene with Configure Scene, Free assets (CC0), Modules, Layouts and Clear scene… on its own; Versions with Save checkpoint…, Checkpoints and Sessions; Window with Windows ▸ and Statistics; Help with Docs; Settings and the version at the bottom.](https://docs.theprototype.app/img/interface/main-menu.jpg)
*Figure: The main menu, grouped File · Scene · Versions · Window · Help.*
#### The File section's layouts { #the-main-menus-project-actions }

The File section has two layouts, picked in **Settings ▸ Interface ▸ Lists & menus ▸ Project actions**:

- **Compact** (the default on a computer and an unfolded phone) is a two-column grid: **New from template…** across the
  top, then **Open…** beside the Save row (**Save** and **Save as…**), then **Import** | **Export…**. **Save** saves
  straight away with your last-used options ([Save options](https://docs.theprototype.app/saving.md#save-options)); **Save as…** opens the formats.
  **Export…** opens Publish / Export.
- **List** (the default on a folded phone) is one row per action (Templates, Import, Open…, Save, Publish / Export),
  with the **Project | Scene | Save options** switch under Save; the last one (a cog) opens the same Save options.
- **Auto** is List on a phone and Compact everywhere else. Searching the settings for *burger* or *compact* finds it.

## Dialogs

Modules, Sessions, Checkpoints, Templates, Storage, Publish / Export, Import and every confirmation share one dialog
style: a header with the title and close, tabs directly under it where a dialog has them, one scrolling body and the
answers bottom-right. Each view has **one** emphasised action; a destructive answer is red. Escape, a click outside and
the close button behave as before. **Customize character** is a drawer you can resize by its edge; see
[Your Character](https://docs.theprototype.app/avatars.md#customize-character).

Since 1.32 every dialog (Modules, Sessions, Templates, confirmations) **covers the whole screen**, the logo and its
menu button included; close it with its own ✕, **Done**, <kbd>Esc</kbd> or a click outside. **Settings** is a window
beside your work: since 1.35 opening it no longer closes an open sidebar, the docked windows or the Node editor (on a
folded phone it is a full-screen sheet, and the dock comes back when you close it). **What's new**
opens above everything else: the logo, undo and redo, the connection pill, notifications, your profile and the bottom
bar.

**Questions are dialogs, outcomes are toasts.** Anything that asks you to decide something destructive or blocking is a
dialog: *Delete flow*, *Restore previous session?*, deleting a group or a prefab, rebuilding a mesh or terrain that
discards your edits, leaving a session to join another, exporting everything when nothing is selected, a scene too large
for this device. Passive results (*Saved*, *Copied*, *Exported…*) stay [toasts](https://docs.theprototype.app/notifications.md#toasts) and are kept
in the notification centre. Requests from other people (to load a session, to take control, to see your private scene)
stay cards in the corner, like connection requests: a dialog would take over your screen from afar.

*Since 1.91* a question someone else is waiting on stays on screen until you answer it: an AI's question (delete these
files? open that scene?), a request to take control of an object you are editing, and the **Stop** button while you
render a photo for someone. They used to close by themselves after 15 seconds.

![Delete this flow? as a dialog over the dimmed screen, with Delete flow in red beside Cancel.](https://docs.theprototype.app/img/interface/dialog-delete-flow.webp)
*Figure: A confirmation is a dialog over the dimmed screen.*
## On a phone

Below 640 px wide (a folded phone), the app switches to a phone layout with less on screen and nothing missing. An
unfolded phone and a computer share the desktop layout.

**Easier to hit, same look** (*since 1.64*): on any touch screen, small buttons, tabs and menu rows answer a tap up to
about 44 px around them without growing on screen, and never take a tap meant for something next to them, such as another
button, a label, a row, a window you drag by its body, or a toast or window peeking out under a panel. On a tablet a
floating window's body stays its drag handle, so controls there keep their exact size. A mouse is unchanged. To make
controls bigger on screen too, raise the [UI scale](https://docs.theprototype.app/accessibility.md#ui-scale).

**Sliders on touch** (*since 2.3.1*): on a phone or tablet every slider works the same way. Drag sideways to move it,
swipe up or down to scroll the panel (the value stays), and a tap sets the value where you tapped when you lift your
finger. Mouse, pen and keyboard are unchanged.

- **Top**: the logo (main menu) on the left, a **Connect chip** in the middle and, on the right, the notification bell,
  the peers button (while someone is connected) and your picture. The chip shows the
  [status dot](https://docs.theprototype.app/connection.md#the-status-dot) with the state beside it (**Connected**, **Connecting…** or **Offline**)
  whenever the top bar has room; when the bar is crowded (people are connected and you are in a call, so the peers
  button and the microphone take the space) it shrinks to the dot and ▾. Tap it for your invite link, the join field,
  Info and Toasts.
- **Bottom bar**: **Add · Objects · Play · Explorer · More** by default. Play stays the only orange control. **More**
  holds the rest: Chat, the AI assistant, Notes, Scene, the node editor and every other window, the edit tools,
  Statistics and Tools & View. You arrange the bar from More; see [The phone bar and More](#the-phone-bar-and-more).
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
  [The selection toolbar](#the-selection-toolbar). With nothing selected (just looking around) there is no toolbar;
  **More ▸ Edit** has Inspect, Move, Rotate, Scale, Undo, Redo, Select multiple and Interact mode, and any of them can go
  on the bar.
- **Panels are tabs of the bottom dock.** Properties, Objects, Notes, Configure Scene, Layouts and Statistics sit in the
  dock beside the Explorer and the node editor; see [The dock on a phone](#the-dock-on-a-phone).
- **Menus are sheets** that open over the dock from the bottom: the main menu, More, the profile menu, notifications, the
  peers panel, the Connection sheet, Add and the press-and-hold action sheets, Chat, the AI assistant, the tool palettes
  (mesh edit, sculpt, spline) and Customize character; see [Sheets on a phone](#sheets-on-a-phone). The bar with Play
  stays visible and tappable. Above the dock, the Add list and the other sheets that work on the selection, the
  selection toolbar rides just above the top edge (never on top of it) and follows that edge in the same frame while
  you drag a grab bar, so you can pick an object in Objects and move or undo without closing it. While a **menu** is
  open (the main menu, the profile menu, notifications, Connection, More, an object's or the viewport's action sheet,
  Customize character, Settings or any dialog), the selection toolbar hides, and it comes back when the menu closes.
- **Docked windows open with their sidebars hidden**: the Explorer, Node editor, UV editor, HUD editor, Profiler, Image
  editor and Code workspace give the screen to their work area (folded or unfolded). Open a side panel with its edge
  button or tab; it stays open next time, for that window.
- *New in 1.64.* **A narrow docked window shows a header instead of side panes**: on a folded phone, or in one half of
  a split dock. One row names every view (in the Explorer: **Folder tree**, **Files**, **Properties**, **File
  history**, **Settings**) and one shows at a time. Tap the view in front again to go back. The Animation tab works the
  same way (**Channels**, **Timeline**, **Key**, **Clip**). In a split dock, a header that does not fit scrolls sideways
  (drag it) instead of running into the other half.
- **The dock's +** at the end of its tab strip opens a **Windows** sheet: every window (the six dock panels included)
  with a show/hide switch. With floating windows allowed on the phone (**Settings ▸ Interface ▸ Windows & chrome ▸ Allow
  undocking on touch screens**), **+** works as on a computer: a menu that adds a window to the dock.
- **Editors fit a phone**: the [Animation](https://docs.theprototype.app/animation.md#on-a-phone) window shows one pane at a time, the [Shader
  editor](https://docs.theprototype.app/shader-graph.md#on-a-phone) gives the canvas the whole screen with the palette and properties as sheets,
  and every toolbar that does not fit (UV editor tools, Profiler controls) scrolls sideways (with a fade where
  more is hidden); nothing is out of reach.
- **Settings** is a list you tap into, with ‹ Back on every page; Settings and dialogs open full-screen and cover the
  logo while they are open.

Touch targets are at least 44 px, switches 51 × 31, and text fields use 16 px text so the browser never zooms.

![The Explorer docked on a folded phone, dark theme: under its search field a header row names Folder tree, Files, Properties and File history, and the Settings view shows below it, above the bottom bar.](https://docs.theprototype.app/img/interface/phone-dock-header.jpg)
*Figure: The Explorer on a folded phone: one header row names every view, one shows at a time.*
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

![More open on a folded phone, with Move being dragged from More ▸ Edit down onto the bottom bar; a line marks where it will land between Add and Objects.](https://docs.theprototype.app/img/interface/phone-bar-drag-in.webp)
*Figure: More open on a folded phone, with Move being dragged onto the bottom bar.*
**What can go on the bar**: everything in More:

- **Windows**: Add, More, Objects, Statistics, Chat, Explorer, Node editor, Animation, Scene, AI assistant, Notes,
  Shader editor, UV editor, HUD editor, Profiler, Code, and *since 1.79* **Preview** (an eye: a drawer with Draw as and
  Quality, the phone's version of the [Preview pill](https://docs.theprototype.app/cinematic-view.md#the-preview-pill); on an unfolded phone it is in
  **Customize toolbar**);
- **Edit**: Inspect, Move, Rotate, Scale, Undo, Redo, Select multiple, Interact mode. Move, Rotate, Scale and Inspect work
  on the selection and look pressed while active;
- **Tools & View**: snapping, view and camera, and **Focus mode** (see [Focus mode](#focus-mode)).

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

![Light theme: the bottom of More on a folded phone: Tools & View, then the Show switches (Selection toolbar, Dock tab row, Grab handle) and Reset bar.](https://docs.theprototype.app/img/interface/phone-more-show-switches-light.webp)
*Figure: The bottom of More on a phone, in the Light theme.*
The bar and the switches are kept on this device; they are never shared with peers or saved in scenes, but a
[workspace layout](https://docs.theprototype.app/controls.md#workspace-layouts) saved on the phone keeps the bar. On a wider screen (an unfolded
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
| **Layouts** | save and switch [workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts) | the main menu's **Layouts**, or the dock's **+** |
| **Statistics** | the scene's [budgets](https://docs.theprototype.app/performance.md#what-the-statistics-window-counts) | **More ▸ Statistics** (since 1.34; before, a floating window) |
| **Chat**, **Free assets** | the session chat and, on its **Assistant** tab since 1.65, the [AI assistant](https://docs.theprototype.app/ai/assistant.md); the free asset browser | their bar or More buttons (since 1.64; before, sheets over the view) |

- **All tabs share one height.** Drag the dock's grab bar to resize it; swipe it down to minimize the dock.
- **A tab's ✕** closes that panel. The dock's **+** lists every window, these included, with a show/hide switch.
- **More ▸ Statistics** (or Statistics on your bar) toggles like any bar button: tapped while its tab is in front, it
  minimizes the dock. With **Settings ▸ Interface ▸ Windows & chrome ▸ Allow undocking on touch screens** on, Statistics
  floats as before.
- **Chat, the AI assistant and Free assets** (*since 1.64*) dock the same way. Docked somewhere else on the unfolded
  phone (a sidebar or the bottom dock), they become tabs here when you fold it and go back where they were when you
  unfold. **Back** closes the one in front. With **Allow undocking on touch screens** on, they open as before.
- **Several can be open at once**: the properties no longer close when you open the notes.
- **Play stays on top** of whatever is open.
- **The main menu closes** as Configure Scene opens, since its tab is underneath the menu. On a computer the menu stays
  open, above the sidebar.

![On a folded phone: the selection toolbar above the dock, whose tab strip holds Properties with + beside it; the Properties of a box fill the dock above the bottom bar.](https://docs.theprototype.app/img/interface/dock-tabs-properties-phone.webp)
*Figure: The dock on a folded phone: tabs above it, the selection toolbar above them.*
**Folding and unfolding.** Unfold the phone (or widen the window past 640 px) and each tab goes back to its place on the
bigger screen: Properties and Configure Scene to their [sidebar](#sidebars) (the right side unless you moved them),
Objects to its window or sidebar, Notes to the notes drawer, Layouts to the Layouts dialog. Fold it again and the same
tabs come back, with the one you were looking at in front. What you open or close on the bigger screen carries over. A
reload starts with a clean slate.

### Sheets on a phone

Since 1.32 every sheet works the same way:

- **One grab bar** sits at the top of each sheet. It never scrolls away with the sheet's contents. (The **Grab handle**
  switch at the bottom of [More](#the-phone-bar-and-more) hides it; the sheet's top edge still resizes it.)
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
  to close. See [Who is here](https://docs.theprototype.app/connection.md#who-is-here-the-peers-panel).

For the Explorer's long-press actions on a phone, see [Explorer: on a phone](https://docs.theprototype.app/explorer.md#on-a-phone).

### The selection toolbar

When something is selected, a toolbar floats above the bottom bar (or above the dock or sheet that is open), moving
with its top edge in the same frame while you resize it:

| Button | What it does |
|---|---|
| **Move / Rotate / Scale** | the gizmo mode (keys <kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd>); tap it again to step its handles, or press and drag to transform at once (*since 1.79*, see [Gizmo styles](https://docs.theprototype.app/controls.md#gizmo-styles)) |
| **Select multiple** | a toggle: while it is on, every tap adds or removes an object (there is no <kbd>Shift</kbd> on a phone) |
| **Interact** | a toggle: tap the scene to play with it instead of editing (<kbd>I</kbd>); see [Edit and Interact](https://docs.theprototype.app/controls.md#edit-and-interact) |
| **Inspect** (the sliders icon) | opens the object's properties as the dock's **Properties** tab, or brings that tab to the front when another tab is in front; tap it again to close it. It looks pressed only while Properties is the tab on screen |
| **Undo / Redo** | |

Every toggle shows its state: a filled (tinted) button is on. Tapping a selected object deselects it; see
[Tapping to select](https://docs.theprototype.app/controls.md#tapping-to-select-on-a-touch-screen).

![The selection toolbar on a folded phone: Move (on), Rotate, Scale, Select multiple, Interact, then Inspect, then Undo and Redo, above the bottom bar with Play in its middle.](https://docs.theprototype.app/img/interface/selection-toolbar-phone.webp)
*Figure: The selection toolbar on a folded phone, above the bottom bar.*
## For module authors

Every part shown here is on the **/kit** page of the app, in every state, and module panels can use the same parts; see
[The UI kit](https://docs.theprototype.app/ui-kit.md).
