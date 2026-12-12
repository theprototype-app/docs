# The Interface

Every window, menu, dialog, the main HUD and the phone layout are built from one small kit of parts and
one set of colours. This page is the map: where things are and what the shapes mean. Nothing you can *do* changed:
every shortcut, setting, scrub field and panel works as before; only the look and a few placements moved.

## Parts of this page

This page is the overview. The long sections have their own pages:

- [Windows and tabs](interface/windows-and-tabs.md): Docking, tabs, popping windows out, several monitors.
- [The interface on a phone](interface/on-a-phone.md): How every part of the interface changes on a small touch screen.

## One accent colour

**Blue** marks what you can act on or have selected: the armed tool, a switch that is on, the chosen chip, a primary
button, the focus ring. **Orange** is kept for things that are live (**Play**, recording, streaming), so it stands out
where it matters. A **Shared** or **This device** badge beside a heading says who a setting affects, instead of a
paragraph explaining it.

The light theme and every custom `.theme.json` restyle all of it; see [Themes & Appearance](appearance.md).

## The main HUD

- **The toolbar** at the bottom is one glass bar: Move, Rotate, Scale, Interact, **Play** (the only orange button), then
  the windows you keep there (Objects, Node editor, Explorer, Animation…). The accent fill marks the armed tool or an open
  window. It is still yours to arrange. Right-click any button (or press and hold it) ▸ **Edit positions** to drag the
  buttons into place; see [The toolbar](controls/toolbar-and-shortcuts.md#the-toolbar). The two **corner stacks**, bottom-left (the AI
  assistant and **+**) and bottom-right (Chat and the microphone), are arranged the same way. Buttons that do not fit
  fold into a **»** button at the end of the bar; see [When the buttons do not fit](controls/toolbar-and-shortcuts.md#when-the-buttons-do-not-fit).
  Since 1.35 the whole bar, each corner stack, the buttons beside the logo, the top-right group and the Connect bar can
  be dragged anywhere on the screen, and the bar turned vertical; see [Edit positions](controls/toolbar-and-shortcuts.md#edit-positions).
- **The logo** (top-left) opens the main menu, grouped as File · Scene · Versions · Window · Help; see
  [The main menu](#the-main-menu). A press anywhere outside the menu closes it;
  pressing another button (a bottom-bar tab, the bell, Play) closes it and does that button's job in the same press,
  and pressing the 3D view only closes it, and nothing gets selected or deselected.
- **The Connect bar** (top centre) shows your ID (click it to copy your invite link) and the field to join someone,
  with the **status dot** at its left end. Once you are connected it **collapses to a chip**: the dot, the avatars of who
  is here and your mic. Click the chip to open the full bar again. On a computer the dot has no words beside it. Point
  at it to read them; see [The status dot](connection.md#the-status-dot). It is either **pinned** along the top row or
  **floats** as a pill (its drawer chooses, or right-click it, or press and hold on a touch screen, for Move, Pin to top
  row / Float, Reset position and Reset all); a floating bar with no room turns compact, and you can move or hide it;
  see [The Connect bar](controls/toolbar-and-shortcuts.md#the-connect-bar).
- **Top right**: scene notes, the notification bell (with a count) and the [peers panel](connection.md#who-is-here-the-peers-panel)
  sit in one group beside your picture, which opens your [profile menu](#the-profile-menu).
  Since 1.33 that group is arranged with [Edit positions](controls/toolbar-and-shortcuts.md#edit-positions) too; emptied, it leaves no box
  behind. The profile menu opens under the profile button wherever it is, beside a pinned right sidebar too.
- **The Preview pill** (top right of the 3D view turns the Cinematic view on, shows the budget percent of
  each device you judge for, and its menu holds Draw as, Quality, Judge for and Statistics. It replaced the Cinematic
  switch and the budget chip, and it sits beside an open side panel, never over it. See
  [The Preview pill](cinematic-view.md#the-preview-pill).
- **Toasts** are calm cards under the Connect bar, at most three at a time; more collect behind **+N more**. See
  [Toasts](notifications.md#toasts).
- Someone who is **speaking** in voice chat gets a soft green ring on their avatar.
- Buttons are 36–38 px with a mouse and grow to **44 px on a touch screen**.

### The HUD grid

Every control that stands on the 3D view sits on one grid:

- **One top row.** The logo, the Connect pill, the files / notifications / panels group and your profile button are
  one height and share one centre line: 44 px with a mouse, 48 px on a touch screen.
- **One inset.** The logo, the undo / redo / box-select buttons, the Add and AI buttons, mic and chat, the profile
  button and the Preview pill all keep the same 12 px from the edge of the 3D view, also when a side panel is open
  (split view on an unfolded phone).
- **Undo, redo and box select are tiles** of the same shape and size as Add and AI.
- **A full toolbar** (one with a **»** button) spans the space between the corner buttons exactly.
- **The profile button holds still** when you tap it: the circle in the open menu is drawn in the same place as the
  button, with its whole border.

[Edit positions](controls/toolbar-and-shortcuts.md#edit-positions) still moves any of them; **Reset position** puts them back on the grid.

![The right sidebar pinned at full height with Configure Scene open: the profile button has moved left of it and its menu (Customize character, Profile settings, Sign in to cloud) opens right under it, beside the sidebar](img/interface/profile-menu-pinned-sidebar.webp){ .shot .fade-l .fade-b width="688" height="460" loading=lazy }
/// caption
With a sidebar pinned at full height, the profile menu opens under its button, beside the sidebar.
///

### The profile menu

*Regrouped in 1.64.* Your picture at the top right opens the profile menu, in three groups:

- **Profile**: **Customize character**, and **Edit profile…** (your picture and name; the picture is a button, **Choose a picture**, that Tab reaches and Enter or Space opens; the Peer ID with a **Copy**
  button beside it).
- **Your stuff**: **Cloud saves**, **Your games & stats**, and on theprototype.app the community panels (and
  **Staff** for staff accounts).
- **Account**: your account card, **Download my data** and **Blocked people…** (since 1.76, see
  [Your account and data](account-and-data.md)), **Sign out** last, and a **Manage** link to **Settings ▸ Account**, where
  **Sign-in methods**, **Devices** and **Connected apps** live since 1.65 ([Settings ▸ Account](settings.md#account)).
  The phone sheet has the same group. Signed out, this group is **Sign in**:
  *Keep scenes in the cloud and open them on any device.*

A line of links closes the menu: **Community**, **Account help** and the project's **GitHub star**. Opening the menu
sends nothing to the server.

On theprototype.app a signed-in account is asked once, at the top of the Account group, **Get product updates by
email?** **Yes** or **No thanks**. Either answer is kept with your account, so the card does not come back; change it
later in **Settings ▸ Account ▸ Email** ([Settings](settings.md#account)).

## The command palette (Ctrl+K)

<kbd>Ctrl</kbd>+<kbd>K</kbd> opens one search box over everything: **tools** (Move, Scale, Interact…), **windows**
(Explorer, Objects, the Profiler…), **menu items** and **every setting**. Type a few letters, move with
<kbd>↑</kbd> <kbd>↓</kbd>, press <kbd>Enter</kbd> to run it; <kbd>Esc</kbd> or a click outside closes it. Picking a
setting opens Settings already searching for that row. The palette is listed in the shortcut sheet (<kbd>?</kbd>) and
Can be rebound there like any shortcut. The palette is always drawn as a panel, the field above the list,
on every screen size; **Search commands…** at the top of the [main menu](#the-main-menu) opens it too.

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

![Focus mode on the docked Explorer: it fills the whole window, the Viewport button (pressed) sits just left of Exit focus in the tab row, and the viewport picture-in-picture shows the scene in the bottom-right corner](img/interface/focus-mode-viewport-toggle.webp){ .shot width="688" height="840" loading=lazy }
/// caption
Focus mode, in a small window: the Viewport button shows or hides the picture-in-picture.
///

Without a keyboard: **View ▸ Focus mode** in the 3D view's right-click menu, right-click a dock tab ▸ **Maximize (focus
mode)**, or on a phone **More ▸ Tools & View ▸ Focus mode** (which you can also drag onto the
[phone bar](interface/on-a-phone.md#the-phone-bar-and-more)).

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
  outlined while it is hidden. Its **×** hides it the same way. The choice is **remembered** for the next
  time you enter focus mode, and after a reload; it starts shown. The button is there only while the picture-in-picture
  can show; not once you have dragged the window down, and not on a folded phone.
- It shows only while the docked window covers the whole window: drag the window down and the real 3D view is back.
- While the 3D view is covered it is not drawn at all, so a maximized window with the PiP costs less than the normal
  editor.

The PiP's keys are listed in **Settings ▸ Shortcuts ▸ Viewport picture-in-picture**, where they can be rebound.

![Focus mode on the docked Code window (its Main flow code tab): it fills the whole window with its tab row, Viewport and Exit focus along the top edge, and the Viewport picture-in-picture shows the scene in the bottom-right corner](img/interface/focus-mode-pip.webp){ .shot width="688" height="840" loading=lazy }
/// caption
Focus mode on the Code window, in a small window.
///

## Menus

The right-click, Add (<kbd>Shift</kbd>+<kbd>A</kbd>) and viewport menus share one style: 32 px rows, an icon per row,
shortcuts right-aligned, quiet section labels.

**Right-click an object** and the everyday actions come first (**Properties**, **Rename**, **Duplicate**, **Delete**),
then **Focus**, **Ping** and **Add note**, then the editing modes. Rarer work is one level down: **Transform ▸**
(align to ground, origin, pivot…), **Mesh ▸** (convert, boolean…), **Physics & effects ▸** (joints, particles, flow
effects), **Prefab ▸** on a placed prefab copy, and **Save as… ▸**. Every action and its shortcut is still there.

### The main menu

*Regrouped in 1.64.* The logo opens the main menu, grouped **File · Scene · Versions · Window · Help**. **Search
commands…** (<kbd>Ctrl</kbd>+<kbd>K</kbd>, the [command palette](#the-command-palette-ctrlk)) sits on top, and
**Settings** with the app's version at the bottom. The version opens the release notes (the menu has no
*What's new* row; a **dot** on the version means this version's notes are still unread).

- **File**: **Load** is now **Open…**. On the Save row, **Save** is greyed until something changed; **Save as…** opens
  the formats.
- **Scene**: **Clear scene…** is the last row, on its own.
- **Versions**: the checkpoints, and **Sessions** with them.
- **Window**: **Layouts** on top, then **Windows ▸**, which lists every panel with its shortcut and a mark when it is open; a click brings it forward.
  It also has **Focus mode**, **Full screen**, **Reset positions and sizes**, **Close all floating windows** and three
  switches:
    - **Snap to edges**: a dragged window snaps flush to the screen edges within 16 px.
    - **Lock layout**: windows cannot be dragged, resized or torn off.
    - **Remember layout per scene**: each saved scene reopens with the window layout it was left in.
- **Help** has **Docs**, **Keyboard shortcuts** (<kbd>?</kbd>), the **Tour** and **Report a bug**, two to a row on a
  Computer and an unfolded phone, one per row on a folded phone. See
  [Report a bug](profiler.md#report-a-bug).

![The main menu open from the logo, dark theme: Search commands… with Ctrl+K on top; File with New from template…, Open…, Save as…, Import and Export…; Scene with Configure Scene, Free assets (CC0), Modules, Layouts and Clear scene… on its own; Versions with Save checkpoint…, Checkpoints and Sessions; Window with Windows ▸ and Statistics; Help with Docs; Settings and the version at the bottom.](img/interface/main-menu.jpg){ .shot .fade-r width="688" height="430" loading=lazy }
/// caption
The main menu, grouped File · Scene · Versions · Window · Help.
///

#### The File section's layouts { #the-main-menus-project-actions }

The File section has two layouts, picked in **Settings ▸ Interface ▸ Lists & menus ▸ Project actions**:

- **Compact** (the default on a computer and an unfolded phone) is a two-column grid: **New from template…** across the
  top, then **Open…** beside the Save row (**Save** and **Save as…**), then **Import** | **Export…**. **Save** saves
  straight away with your last-used options ([Save options](saving.md#save-options)); **Save as…** opens the formats.
  **Export…** opens Publish / Export.
- **List** (the default on a folded phone) is one row per action (Templates, Import, Open…, Save, Publish / Export),
  with the **Project | Scene | Save options** switch under Save; the last one (a cog) opens the same Save options.
- **Auto** is List on a phone and Compact everywhere else. Searching the settings for *burger* or *compact* finds it.

## Dialogs

Modules, Sessions, Checkpoints, Templates, Storage, Publish / Export, Import and every confirmation share one dialog
style: a header with the title and close, tabs directly under it where a dialog has them, one scrolling body and the
answers bottom-right. Each view has **one** emphasised action; a destructive answer is red. Escape, a click outside and
the close button behave as before. **Customize character** is a drawer you can resize by its edge; see
[Your Character](avatars.md#customize-character).

Every dialog (Modules, Sessions, Templates, confirmations) **covers the whole screen**, the logo and its
menu button included; close it with its own ✕, **Done**, <kbd>Esc</kbd> or a click outside. **Settings** is a window
beside your work: since 1.35 opening it no longer closes an open sidebar, the docked windows or the Node editor (on a
folded phone it is a full-screen sheet, and the dock comes back when you close it). **What's new**
opens above everything else: the logo, undo and redo, the connection pill, notifications, your profile and the bottom
bar.

**Questions are dialogs, outcomes are toasts.** Anything that asks you to decide something destructive or blocking is a
dialog: *Delete flow*, *Restore previous session?*, deleting a group or a prefab, rebuilding a mesh or terrain that
discards your edits, leaving a session to join another, exporting everything when nothing is selected, a scene too large
for this device. Passive results (*Saved*, *Copied*, *Exported…*) stay [toasts](notifications.md#toasts) and are kept
in the notification centre. Requests from other people (to load a session, to take control, to see your private scene)
stay cards in the corner, like connection requests: a dialog would take over your screen from afar.

*Since 1.91* a question someone else is waiting on stays on screen until you answer it: an AI's question (delete these
files? open that scene?), a request to take control of an object you are editing, and the **Stop** button while you
render a photo for someone. They used to close by themselves after 15 seconds.

![Delete this flow? as a dialog over the dimmed screen, with Delete flow in red beside Cancel.](img/interface/dialog-delete-flow.webp){ .shot .fade-l .fade-r .fade-t .fade-b width="576" height="303" loading=lazy }
/// caption
A confirmation is a dialog over the dimmed screen.
///

## For module authors

Every part shown here is on the **/kit** page of the app, in every state, and module panels can use the same parts; see
[The UI kit](ui-kit.md).
