# Settings

**Settings** holds everything that is yours to set: how the app looks, your keys and controllers, the scene defaults,
VR, AI and the connection. Open it from the **logo menu ▸ Settings**, or follow a link that names a page (the Connect
drawer's *Connection settings*, the HUD's AI button, a VR edit-limit toast) and it opens on that page.

Since 1.35 Settings opens **beside** your work: an open sidebar, the docked windows and the Node editor stay where they
are on a computer and an unfolded phone. On a folded phone Settings is a full-screen sheet, and the dock comes back when
you close it.

Since 1.26 Settings has a new layout. No setting was lost or changed meaning: every switch keeps the value it had.

![Settings on a computer: the grouped menu on the left (General, Workspace, Devices & Services) and the Interface page with its Appearance rows on the right, cut at the column's edge.](https://docs.theprototype.app/img/settings/interface-desktop.webp)
*Figure: Settings on a computer, the grouped menu beside the page.*
## Finding your way

- **On a computer** the window has a menu on the left in three groups, with **About & what's new** pinned at the bottom:

    | Group | Categories |
    |---|---|
    | **General** | Interface, Accessibility, Controls, Input, Touch controls, Shortcuts |
    | **Workspace** | Scene, Explorer, Node types, Export |
    | **Devices & services** | VR, AI, Connection, Privacy |
    | **Account** | Account (on theprototype.app) |

    A dot on **About & what's new** means there is an update you have not read. <kbd>↑</kbd> / <kbd>↓</kbd> walk the menu.

- **On a phone** Settings opens on the list of categories. Tap one to open it; **‹ Settings** goes back.

- **Sub-pages.** Some rows open a page of their own instead of a pop-up: **VR ▸ Remap buttons**, a touch button's look
  (**Touch controls ▸ Jump**), an AI provider, the voice-typing server, a custom signaling server, a node group
  (**Node types ▸ Physics**), **About ▸ What's new**. A breadcrumb (*VR › Remap buttons*) or **‹ Back** returns, and
  <kbd>Esc</kbd> backs out of a sub-page first.

![Settings on a phone: a search box above the list of categories in their groups: General, Workspace and Devices & Services.](https://docs.theprototype.app/img/settings/home-phone.webp)
*Figure: On a phone, Settings opens on the list of categories.*
### Search

The search box sits in the header (on a phone, at the top of the list). It finds a setting by its name, its description
or the words people use for it: **dark** finds Theme, **southpaw** finds Swap sticks. Each match shows where it lives
(*INTERFACE › APPEARANCE*); click a setting's **name** to jump to it on its page. <kbd>Esc</kbd> clears the search, a
second <kbd>Esc</kbd> closes Settings.

## Reading a row

Every setting is one row: its name and a one-line description on the left, the control on the right. Switches are
on / off; two to four choices are a segmented control; a value with a range is a slider with its number beside it.

Since 1.32 each row decides its own layout from the room it really has in the **Settings window**, not from the size
of the screen. A small control (a switch, a colour swatch, a key box, a short dropdown, a single button, a number, a
segmented choice that fits) stays on the same line as its name. Only a control that cannot fit beside the name and its
description (a wide segmented choice, a text field, a slider on a narrow phone) moves onto its own line underneath. So
the same row can sit on one line on an unfolded phone or a computer and stack on a folded phone. A segmented choice too
wide even for its own line (**Scene ▸ Editing ▸ Double-click action** on a phone) shows its options in two columns.

![Settings ▸ Scene on a folded phone: Double-click action's four choices in two columns under its name, while Length's dropdown, Angle's Degrees and Radians and the Duplicates switches stay beside their names.](https://docs.theprototype.app/img/settings/rows-phone.webp)
*Figure: Rows on a narrow screen: long choices wrap under the name, short ones stay beside it.*
| Badge | Means |
|---|---|
| **This device** | the setting is kept only on this computer or headset |
| **Shared** | other people see its effect: your ping colour and sound, your VR hands, shared materials |

## Notifications

*New in 1.64.* **Settings ▸ Interface ▸ Notifications** switches off the pop-ups and sounds you do not want, on this
device. Each one is on until you switch it off.

| Switch | What it turns off |
|---|---|
| People leaving | the pop-up when someone disconnects or is removed from the session |
| Chat badge | the unread count on the Chat button, and its mention colour when someone @mentions you |
| Ping sounds | the chime when someone else pings (the marker still shows; your own pings always chime). The row links to **Customize character**, where you pick your own ping sound |
| AI assistant | the pop-up when the AI answers you or an agent starts building while the AI assistant is closed |
| Auto quality | the pop-up when the app lowers the quality to keep it smooth (the quality still changes) |
| Room invites | the pop-up when someone invites you to their room (on theprototype.app) |
| Contest reminders | the reminder, at most once a day, while a community contest is open (on theprototype.app) |

![Settings ▸ Interface ▸ Notifications: switches marked This device for People leaving, Chat badge and Ping sounds, whose line links to Customize character. 1: the Customize character link.](https://docs.theprototype.app/img/settings/notifications.webp)
*Figure: The Notifications switches in Settings ▸ Interface.*

1. **Ping sounds** links to Customize character, where you pick your own ping.

*What's new* after an update has its own switch (**Announce new versions**). Questions someone must answer (a
connection request, a take-control or role request, an agent asking permission) and safety notices cannot be switched
off. Search finds *notifications* and every switch by name. **Reset Interface** turns them all back on.

*Since 1.99.1* a tab left open across an update reloads once by itself when a new part of the app fails to load and
nothing is unsaved. With unsaved changes it shows *A new version is ready* with a **Reload** button instead, so you can
save first.

## Account

*On theprototype.app.* **Settings ▸ Account** holds your account: its emails, the ways you sign in, your devices,
your data and the apps you connected. Since 1.76 it has five groups:

| Group | What it holds |
|---|---|
| **Email** | **Product updates** (below) and **New sign-in alerts** ([New sign-in emails](https://docs.theprototype.app/account-and-data.md#new-sign-in-emails)) |
| **Sign-in methods** | the providers you sign in with; **Link** a second one ([Sign in from another device](https://docs.theprototype.app/sign-in-from-another-device.md#if-you-lose-your-github-or-google-account)) |
| **Devices** | every device signed in to your account, with **Sign out** for each and **Sign out everywhere** ([Where you are signed in](https://docs.theprototype.app/account-and-data.md#where-you-are-signed-in)) |
| **Your data** | **Download my data** and **Delete account** ([Your account and data](https://docs.theprototype.app/account-and-data.md)) |
| **Connected apps** | the AI apps you connected with the [connector](https://docs.theprototype.app/ai/claude-connector.md) (Claude, Claude Code and others), each with its last use and **Revoke**; **Disconnect everything** (**Disconnect all**) ends them all, and this tab's own link |

Sign-in methods and Devices used to be in the profile menu, and Connected apps was a settings page of
its own. The [profile menu](https://docs.theprototype.app/interface.md#the-profile-menu) keeps the email-updates question and **Sign out**, with a
**Manage** link to this page. Settings search finds every row.

*New in 1.64.* **Settings ▸ Account ▸ Email ▸ Product updates**: product news by email, off by
default. It is the same choice as the one-time *Get product updates by email?* card in the
[profile menu](https://docs.theprototype.app/interface.md#the-profile-menu); switching it either way counts as your answer. Signed out, the switch is
greyed out with a hint to sign in.

## AI rows

*Since 1.93* Every Settings row has one tier for a connected AI: **ask once** (the AI asks, you answer Always / This
time / No), **prepare** (the AI fills the change and a card asks you to press Apply), **never** (the AI is told no, with
the reason) or **read** (it may look). Sign-in, account, privacy, payment, sharing and the VR comfort rows are never. The
**Pace** and **Camera moves** rows under **AI ▸ Showing you things** are yours alone, and **AI ▸ Voice** holds the voice
typing and spoken replies settings. See [AI Assistant](https://docs.theprototype.app/ai/assistant.md#spoken-replies) and
[Pace](https://docs.theprototype.app/ai/claude-connector.md#pace-how-fast-an-ai-may-show-you-things).

### AI permissions

*Since 2.3.2.* **Settings ▸ AI** opens with **What AI apps may do without asking**. One level covers every AI, your own
Assistant included:

| Level | What it does |
|---|---|
| **Ask** | asks before each new kind of action |
| **Allow everything** | only asks before removing or replacing work. It lasts until you close the tab |
| **Bypass** | never asks. Pick **1 hour** (the default), **Until reload** or **Permanent** |

Every question from a connected AI app also has an **Allow everything** button, except a question about removing or
replacing work.

A folded **Safety** section keeps some questions above your level. All three are on by default:

- **Ask before removing or replacing work**: clear the scene, delete many things, undo or restore a turn or version, open
  a scene over unsaved work, move files to Deleted.
- **Ask before spending my AI credits**: an AI app hands a task to your Assistant, which runs on your provider key.
- **Ask before an AI sees my reference pictures**: they leave this device.

**Bypass everything** turns all three off. Turn it off again and they come back.

Turn on **Set per connected app** to give **Your Assistant** and each connected AI app a level and Safety of their own.
With it off, the one level applies to every AI.

After you answer an AI question, a short note says what you chose and for how long, with **Change in Settings**. When a
1 hour Bypass runs out, a note says so. In [hands-free](https://docs.theprototype.app/ai/assistant.md#hands-free) mode these notes are read out.

While any AI is on Bypass, a **Bypass on** badge shows. Press it to change the level, or hide it in Permissions or in
Edit positions.

Sign-in, account, settings, consent and payment stay out of reach at every level. A level is kept on this device only:
it never comes from a settings file, a scene, another person or the AI itself.

### Privacy rows for AI

*Since 2.4.0.* **Settings ▸ Privacy** has **APP may run a Play check**, with **Revoke**. An older Always for starting
Play does not cover it. The answers to the Play and game-button questions are kept the moment you press them. **Panels
you allowed** lists the [scene panels](https://docs.theprototype.app/make-your-own-tools.md) whose scripts you let run, each with **Revoke**.

### New rows in 2.5.0

- **Settings ▸ Connection ▸ My files in a scene**: **Any the scene uses** (default, as before) or **Only ones I added or
  shared**, for hosting people you do not know ([details](https://docs.theprototype.app/connection.md#my-files-in-a-scene)). The AI cannot change it.
- **Settings ▸ VR ▸ Face edit limit** and **Vertex edit limit**: the defaults are now 5000 triangles and 1600 vertices
  (were 2500 and 800). A device that still held the old default moves to the new one; a value you picked yourself
  stays.
- **Settings ▸ AI ▸ Assistant on your screen ▸ Load official modules**: lets a connected AI load an
  official module, such as Mesh booleans, without asking each time. **Modules ▸ Load official modules when a tool
  needs them** (**Ask** or **Always**) does the same for your own tool presses ([Mesh booleans](https://docs.theprototype.app/modules.md#mesh-booleans-manifold)).

## Saving and resetting

Changes save as you make them: there is no Save button; **Done** closes the window.

- **Reset ‹Category› to defaults** (bottom left on a computer, at the end of the page on a phone) puts every setting
  on that page back, after asking. There is no undo for it. It never touches your work: the AI page keeps your saved
  providers and keys, the Interface page keeps the themes you loaded.
- **About ▸ Danger zone** holds the two big ones, each asking first:
    - **Clear saved session**: the autosaved copy of your work (see [Autosave](https://docs.theprototype.app/saving.md#autosave)).
    - **Reset all settings**: every setting on this device, in every category at once. A toast then offers **Undo**
      for about 8 seconds (see [Undo after Clear, Delete, Remove](https://docs.theprototype.app/notifications.md#undo-after-clear-delete-remove)).

## Third-party licences

*New in 1.39.* **Settings ▸ About ▸ Third-party licences** opens a page listing every open-source library the app is
built with, its licence and a link to its source, with the full licence text under each one. The page is generated when
the app is built, so it always matches the version you are running; an exported game carries it too. The HEIC / HEIF
photo decoder (libheif-js) is LGPL-3.0: it ships unmodified as its own file, loaded only when such a photo is opened.

## Density

**Settings ▸ Interface ▸ Density** chooses how tightly the interface is packed:

- **Comfortable** (the default).
- **Compact**: tighter 32 px rows and controls on a computer screen. Phones keep finger-sized targets.

## Downloads kept on this device

*New in 1.44.* Pack files, skies, converted textures (the optimized copy of an imported model) and files from the
CC0 browser are kept in the browser's private file storage, once per content. The next time a scene needs them they
load from the device, which is faster, and without the network.

*New in 1.53:* the five skies in Configure Scene ▸ Environment ([sky images](https://docs.theprototype.app/camera.md#sky-images-hdri)) are no longer part of the app. A sky downloads the first time
you pick one and stays here. Offline or with the download blocked, it shows its flat colours and tries again when you are back
online. Exported games still carry their sky.

**Where:** **Settings ▸ Storage**:

- **Cached downloads**: how much is kept, split into packs / skies / converted textures / downloads, and **Clear**.
- **Cache size limit**: 256 MB, 512 MB, 1 GB (default) or 2 GB. Past the limit, the files used longest ago go first.
- **Keep on this device**: whether the browser has agreed to keep this storage when it runs short of space, with
  **Ask the browser**.
- **Storage breakdown**: everything the app keeps (the same window as Explorer ▸ Disk), with pack downloads per pack
  and the cached kinds under *Cached downloads*, each with a tick to reclaim it.

The first time something is cached, a notice explains why and offers **Keep them** (asks the browser to keep the
storage) or **Not now**. It is asked once, never again, and the Settings row can ask later. The app itself (its code and pages)
is never kept here, so updates always arrive on the next load. Where the browser has no private file storage the
cache uses the older Cache Storage, and where neither exists everything downloads each time, as before.

## Where things moved

| Setting | Was | Now |
|---|---|---|
| What's new | the bottom of the window | **About ▸ What's new** |
| Reset settings | the bottom of the window | **About ▸ Danger zone ▸ Reset all settings** |
| Clear saved session | the bottom of the window | **About ▸ Danger zone ▸ Clear saved session** |
| Workspace layouts | new | **Interface ▸ Windows & chrome ▸ Workspace layouts**. See [Workspace layouts](https://docs.theprototype.app/controls.md#workspace-layouts) |
| Knocked-off idle | new | **Interface ▸ Avatars ▸ Knocked-off idle**. See [Knocked-off idle](https://docs.theprototype.app/avatars.md#knocked-off-idle) |
| Density | new | **Interface ▸ Density**. See [above](#density) |
| Sky image quality | new in 1.27, sizes in 1.59 | **Scene ▸ Performance ▸ Sky image quality**: **Auto** / **Low (headset)** / **Standard (1K)** / **High (2K)** / **Max (4K)**, this device only; see [Sky image quality](https://docs.theprototype.app/camera.md#sky-image-quality-this-device) |
| World grab snapping | new in 1.28 | **VR ▸ Controls ▸ World grab snapping**: on by default, this device only; see [Snapping the world while you grab it](https://docs.theprototype.app/vr.md#snapping-the-world-while-you-grab-it) |
| Placement preview | new in 1.31 | **Scene ▸ Performance ▸ Placement preview**: **Full model** / **Within budget** / **Box only**, plus the preview triangle budget and **Show dimensions**, this device only; see [The Placement preview setting](https://docs.theprototype.app/explorer.md#the-placement-preview-setting) |
| Undock button | new in 1.32 | **Interface ▸ Windows & chrome ▸ Undock button**: **Active window** / **All as one tabbed group**, this device only; see [Docked windows](https://docs.theprototype.app/interface.md#docked-windows) |
| Project actions | new in 1.32 | **Interface ▸ Lists & menus ▸ Project actions**: **Auto** / **Compact** / **List**, this device only: how the main menu lays out New from template, Load, Save, Import and Export; Auto is List on a phone and Compact elsewhere. See [The main menu's Project actions](https://docs.theprototype.app/interface.md#the-main-menus-project-actions) |
| Sticky panel headers | new in 1.33, removed in 1.66 | gone: the Properties and Configure Scene headers always stay on top. See [Panel headers](https://docs.theprototype.app/interface.md#panel-headers) |
| Lift corner buttons above docked panels | new in 1.33 | **Interface ▸ Windows & chrome ▸ Lift corner buttons above docked panels**: off by default, beside *Lift toolbar above docked panels*; this device only. See [The toolbar](https://docs.theprototype.app/controls.md#the-toolbar) |
| Selection toolbar · Dock tab row · Grab handle | new in 1.33 | **Interface**: the phone's Show switches, all on by default, this device only; also at the bottom of **More** on a phone. See [The phone bar and More](https://docs.theprototype.app/interface.md#the-phone-bar-and-more) |
| Distant scatter | new in 1.43 | **Scene ▸ Performance ▸ Distant scatter**: **Auto** / **Headset** / **Phone** / **Desktop** / **All**, this device only: far scattered models fade out to stay inside the device's budget; nearby instances and colliders never thin. See [Distant scatter](https://docs.theprototype.app/scatter.md#distant-scatter-each-device) |
| GPU fluid | new in 1.40 | **Scene ▸ Performance ▸ GPU fluid**: **Auto** / **Off**, this device only; Auto runs fluid tanks on the graphics card only where a one-time measurement says it is clearly faster, with **Measure again**. See [GPU fluid](https://docs.theprototype.app/simulation.md#gpu-fluid) |
| Quality preset | new in 1.33 | **Scene ▸ Performance ▸ Quality preset**: **Auto** / **High** / **Medium** / **Low**, this device only; the same as **Configure Scene ▸ Quality ▸ Preset**. See [The Quality preset](https://docs.theprototype.app/performance.md#the-quality-preset) |
| Reset tips | new in 1.34 | **Interface ▸ Reset tips**: brings back tips that have gone away (on a phone, the *Hold and drag items to or from the bar* line at the bottom of More, which hides itself once you have arranged the bar). See [The phone bar and More](https://docs.theprototype.app/interface.md#the-phone-bar-and-more) |
| Show / hide left sidebar · Show / hide right sidebar | new in 1.35 | **Shortcuts ▸ Panels**: <kbd>Ctrl</kbd>+<kbd>B</kbd> and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> (<kbd>⌘</kbd> on a Mac), rebindable like any shortcut; hiding keeps every tab open. See [Sidebars](https://docs.theprototype.app/interface.md#sidebars) |
| Viewport picture-in-picture | new in 1.34 | **Shortcuts ▸ Viewport picture-in-picture**: the keys of the small 3D view shown while a docked window is maximized (<kbd>W</kbd> / <kbd>E</kbd> / <kbd>R</kbd>, <kbd>F</kbd>), rebindable like any shortcut. See [The viewport picture-in-picture](https://docs.theprototype.app/interface.md#the-viewport-picture-in-picture) |
| Import | new in 1.37 | **Import ▸ Import defaults**: optimize big models automatically, the triangle and texture thresholds, max texture size, KTX2 compression and the LOD levels, this device only. See [Importing Big Models](https://docs.theprototype.app/import-optimize.md#settings-import-this-device) |
| Optimize for | new in 1.37 | **Export ▸ Optimize for**: **Full quality** / **For Quest / web** (replaces the *Compress textures — not in this release* row), this device only; the same as **Save options ▸ Optimize for**. See [Optimize for Quest / web](https://docs.theprototype.app/publish-export.md#optimize-for-quest-web) |
| Send anonymous error reports | new in 1.39 | **Privacy ▸ Send anonymous error reports**: on by default; see [Privacy & Error Reports](https://docs.theprototype.app/privacy.md#anonymous-error-reports) |
| Third-party licences | new in 1.39 | **About ▸ Third-party licences**. See [above](#third-party-licences) |
| Notifications | new in 1.64 | **Interface ▸ Notifications**: people leaving, the chat badge, ping sounds, AI assistant and auto-quality pop-ups (and room invites and contest reminders on theprototype.app), this device only; see [above](#notifications) |
| Customize buttons | new in 1.64 | **Interface ▸ Customize buttons**: every hideable chrome button as a switch; see [Hiding buttons you do not use](https://docs.theprototype.app/interface.md#hiding-buttons-you-do-not-use) |
| Product updates by email | new in 1.64 (was a box on the sign-in sheet) | **Account ▸ Email ▸ Product updates**, on theprototype.app; see [above](#account) |
| Sign-in methods · Devices | the profile menu (until 1.64) | **Account ▸ Sign-in methods** and **Account ▸ Devices**, on theprototype.app; see [above](#account) |
| Connected apps | its own page, **Settings ▸ Connected apps** (until 1.64); then **Account ▸ Connected apps** | **AI ▸ AI apps that work in your scene ▸ Connected apps**; Account keeps a link row. See [Use any AI](https://docs.theprototype.app/ai/use-any-ai.md#revoke-an-app) |
| Tools & connections | the page's earlier name | **AI**, in two cards; see [Settings ▸ AI](https://docs.theprototype.app/tools-and-connections.md) |
| Show my status | new in 1.65 | **Interface ▸ Show my status**: off by default, this device only: Available, Busy or Away beside your name in People; see [Show my status](https://docs.theprototype.app/people.md#show-my-status) |
| Hide my IP | new in 1.76 | **Privacy ▸ Hide my IP**: off by default, this device only; see [Hide my IP](https://docs.theprototype.app/connection.md#hide-my-ip) |
| Limit floods from peers | new in 1.76 | **Connection ▸ Limit floods from peers**: **Off** / **Normal** / **Strict**, this device only; see [Limit floods from peers](https://docs.theprototype.app/connection.md#limit-floods-from-peers) |
| Require approval to join | new in 1.76 | **Connection ▸ Require approval to join**: this session only, off when you leave; see [Blocking a guest](https://docs.theprototype.app/connection.md#blocking-a-guest) |
| New sign-in alerts · Your data | new in 1.76 | **Account ▸ Email ▸ New sign-in alerts** and **Account ▸ Your data**, on theprototype.app; see [Your account and data](https://docs.theprototype.app/account-and-data.md) |
| Keymap preset · Fly with WASD · Fly direction | new in 1.79 | **Shortcuts ▸ Keymap**: **ThePrototype** (the default) / **Blender style** / **Unity / Maya style**, and the two fly rows, this device only; see [Keymap presets](https://docs.theprototype.app/controls.md#keymap-presets) |
| Gizmo style · Handle size · Show | new in 1.79, in **Scene ▸ Gizmo** (until 1.89) | **Controls ▸ Gizmo**: **All in one** (the default on every device) / **Puck** / **Separate** / **Box**, this device only; see [Gizmo styles](https://docs.theprototype.app/controls.md#gizmo-styles) |
| Show axis and orientation chips | new in 1.92 | **Controls ▸ Gizmo ▸ Show axis and orientation chips**: **Off** / **Compact** / **Always open**, for each gizmo style, this device only; also in the [gizmo menu](https://docs.theprototype.app/controls.md#the-gizmo-menu). See [Gizmo styles](https://docs.theprototype.app/controls.md#gizmo-styles) |
| Hold on gizmo centre opens | new in 1.99.1 | **Controls ▸ Gizmo ▸ Hold on gizmo centre opens**: **Gizmo menu** (the default) / **Object menu**, this device only; see [The gizmo menu](https://docs.theprototype.app/controls.md#the-gizmo-menu) |
| Play starts from | new in 1.90 | **Scene ▸ Play ▸ Play starts from**: **Start point** / **Where I am** / **Where I look**, this device only; see [Play starts from](https://docs.theprototype.app/play-here.md#play-starts-from) |
| Haptic tick | Touch controls (until 1.78) | **Touch controls ▸ Touch feedback**: **Off** / **Light** / **Medium** / **Strong** and four switches, this device only; your old choice carries over. See [Touch feedback](https://docs.theprototype.app/touch-controls.md#touch-feedback) |
| Pen only draws | new in 1.79 | **Controls ▸ Pen and touch**: on by default, this device only; also in the UV editor's Brush panel. See [Touch](https://docs.theprototype.app/uv-editor.md#touch) |
| Two-finger zoom | new in 2.8 | Beside each brush's own settings (Brush panel, Sculpt toolbox, weight brush): off by default, this device only; see [Turning the view with a brush in hand](https://docs.theprototype.app/terrain.md#turning-the-view-with-a-brush-in-hand) |
| Shadow quality · Scene shadow quality | the Shadow quality row, now with a second | **Scene ▸ Performance ▸ Shadow quality** caps what this device draws; **Scene shadow quality** opens **Configure Scene ▸ Lights**, where the scene's own level is set for everyone. See [Shadow quality](https://docs.theprototype.app/camera.md#shadow-quality) |
| Vertex dot size · Show triangulation | new in 1.94 | **Scene ▸ Colours**: how big vertex dots draw in [mesh editing](https://docs.theprototype.app/mesh-editing.md), and whether faces show their triangles; the AI can set them too (it asks once per app) |
