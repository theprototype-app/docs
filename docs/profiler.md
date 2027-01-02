# Profiler & performance recordings

The [Statistics window](performance.md#the-meter) tells you where a scene stands right now. The
**Profiler** tells you *what happened*: it records frame time, draw calls, triangles and the
quality level over time, and, in a detailed recording, which objects, materials and shadow
casters the draws went to. Everything is measured on the device it runs on, so a recording made
in a headset is a recording of the headset.

Recordings are **local**. They are kept in this browser, nothing replicates to your peers, and
nothing leaves the device unless you export a file, turn on
[Send performance reports](#send-performance-reports) or [send a problem report](#report-a-problem).

## Opening the Profiler

The Profiler is a tab in the bottom dock, next to the Explorer: press **＋** in the dock's tab
strip and choose **Profiler**. Like the other dock views, the dock's **Undock** button takes it out
as a floating window and the window's **Dock** puts it back.

## Recording

Pick a mode, then press **Record**; **Stop** ends it and the recording joins the list.

| Mode | What it records | Cost |
|---|---|---|
| **Light** | Frame time, draw calls, triangles and the quality level for every frame, plus the markers below. | Next to nothing. The app keeps a light recording running all the time anyway. |
| **Detailed** | Everything Light records, plus once a second a **capture**: which objects, meshes and materials the draw calls went to, which were shadow-map passes, CPU time per phase (input, physics, modules, flow, render, other) and memory. | It costs frame time, so the numbers you read are a little worse than the scene really is. Runs for **5 s**, **10 s**, **30 s** or **until stopped**. |

While a detailed recording runs, **Capture** takes one extra per-object capture right now.

**Last 30 s** saves what the app has *already* recorded: a light recorder is always on and keeps
about the last 30 seconds, so when something stutters you can save it after the fact instead of
trying to make it happen again.

!!! note "GPU time"
    Detailed captures include GPU milliseconds only where the browser offers the
    `EXT_disjoint_timer_query_webgl2` extension. Most mobile and headset browsers do not, and
    then the GPU column is simply absent.

### Markers

Every recording (including the always-on one) carries markers for what was going on:
scene loads, teleports, grabs, menus, quality changes from the
[quality governor](performance.md#the-quality-governor), entering and leaving VR, and every
**stall** over 100 ms together with what the app was doing at the time. They appear on the
timeline and in the **Events** list.

### The recordings list

Each recording keeps the build, the modules and their versions, the device, the scene and game,
and whether it was made in VR. **Rename** it, **pin** it, **export** it, or delete it. Up to 40
unpinned recordings are kept; past that the oldest unpinned ones make room for new ones, so pin
the ones you want to keep.

## Reading a recording

### The timeline

Five graphs share one time axis: **fps**, **frame ms**, **draw calls**, **triangles** and the
**quality** level. The Quest budget is drawn as a red dashed line in each graph that has one:
**72 fps**, **13.9 ms**, **150 draw calls** and **300k triangles**. Any column past it turns
red, so the moments you crossed the budget stand out.

| Do | To |
|---|---|
| Click | select one frame |
| Drag | select a range |
| Wheel | zoom about the pointer |
| <kbd>Shift</kbd>+wheel, or a middle-button drag | pan |
| Double-click, or <kbd>0</kbd> | fit the whole recording |
| <kbd>←</kbd> / <kbd>→</kbd> | step one frame (<kbd>Ctrl</kbd> for ten) |
| <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> | extend the range by one frame |
| <kbd>Home</kbd> / <kbd>End</kbd> | first / last frame |
| <kbd>+</kbd> / <kbd>−</kbd> | zoom in / out |
| <kbd>Z</kbd> | zoom to the selection |
| <kbd>Esc</kbd> | select the whole recording again |

A selection counts exactly the frames you picked, so the range's frame count is what you selected. (Before 1.35, on a
busy machine a selection could take in the neighbouring frame and read *5 frames* for four.)

### What the selection cost

Below the timeline, the selected frame or range is broken down four ways:

- **Tree**: scene → module or game → object → mesh and material, with draw calls, triangles and
  milliseconds on every row; click a column header to sort by it. The editor's own gizmo and
  helpers are listed last as **Editor (not in Play)**: they cost while you edit, not in the game.
- **Who draws most**: objects, materials, shadow casters and transparent surfaces, ranked by
  their share of the budget.
- **CPU phases**: the mean time per frame of each phase.
- **Events**: the markers inside the selection.

Tree, Who draws most and CPU phases need a **Detailed** recording; a light one counts the whole
frame only, and says so. When no capture falls inside your selection, the nearest one is shown
and labelled as such.

**Click a row** (in the Tree or *Who draws most*) to pick that object: its numbers fill the
[Details](#details-and-settings) sidebar, and it is selected in the scene with its settings open, straight to its
[LOD section](lod.md) when it has a LOD group, which is often the fix. Switch off **Settings ▸ Select picked objects
in the scene** and a row only fills Details.

!!! info "Triangles are what was drawn"
    A capture counts the triangles that were actually drawn, *after*
    [automatic levels of detail](lod.md) swapped in a lighter version. A far-away model can show
    far fewer triangles than it holds; hover the number to see both.

### Details and Settings

Since 1.32 the Profiler has a sidebar on each side. The **left** one lists the recordings; it hides and comes back with
its edge button, like the Explorer's. The **right** one has two tabs:

- **ⓘ Details**: what the selection cost. With nothing selected it is the whole recording, after a click on the graph
  that one frame, after a drag the range: frame time (p50 / p95 / max), FPS, draw calls and triangles against the Quest
  budget (150 / 300k), GPU time when the device measures it, the quality level, stalls and the heaviest CPU phases. From
  a **Detailed** recording it also shows how many materials were drawn, what each module or game cost, and the **picked
  object**: its draw calls, triangles, meshes, materials and CPU time.
- **Settings** (the cog): *Timeline graphs* (FPS, Frame ms, Draw calls, Triangles, Quality; one always stays), *Quest budget
  lines*, *Follow a live stream*, *Select picked objects in the scene* (on by default) and *FPS and draw calls overlay*
  (the same switch as **Settings ▸ Interface**).

**The splitter** between the graph and the list resizes them: drag it, or focus it and use the arrow keys;
double-click resets it. On a very wide screen the graph and the list sit side by side and the bar resizes the columns.
The sidebars, the tab and the split are remembered on this device.

![The Profiler docked on a computer, cut at the column: the Tree with Heavy crate picked, and the Details sidebar on the right for the picked frame, with the picked object's draw calls, triangles and meshes. 1: the picked object.](img/profiler/details-sidebar.webp){ .shot .fade-l width="688" height="560" loading=lazy }
/// caption
The Tree in the middle, Details for the picked frame on the right.
///

<div class="shot-key" markdown>
1. The **picked object**: its draw calls, triangles, meshes, materials and CPU time.
</div>

On a phone the Profiler opens with both sidebars hidden, so the graph gets the screen.

### Compare

**Compare** puts two recordings side by side: choose one as **A** (the baseline) and one as **B**.
The headline numbers come first, then the differences **by module or game** and **by object**,
biggest change first, and the CPU phases when both recordings have them. Per-object differences
need two Detailed recordings. Use it for before/after: record, change something, record again.

## Export and import

**Export** writes a recording as a `.tpprof` file. **Import** (or dropping files on the panel)
opens `.tpprof` files, several at once, including the exports the operators' performance-reports
script writes from [sent reports](#send-performance-reports). An imported recording is an
ordinary recording from then on: rename it, pin it, compare it.

## Report a bug { #report-a-bug }

<a id="report-a-problem"></a><a id="report-this-moment"></a>
When something is wrong (a bug, a hitch, a corner where the frame rate drops), **Menu ▸ Help ▸ Report a bug** sends
it to the theprototype team with a picture of what you saw. *Since 1.66* this is the one report view: *Report a
problem* and *Report this moment* were merged into it. In a headset it is the radial menu's **Tools ▸ Profile ▸
Report a problem** (or **Report moment**).

**On a desktop, a phone or the Quest browser** the picture and the numbers are of the moment you pressed. Then:

1. **Drag on the picture** to box what is wrong (**×** removes a box).
2. Keep or untick **Include the last 30 s**. It shows the frames, fps and stalls it would add.
3. Say **what happened** (a long note makes the card scroll).
4. When you are signed in, **Send as** *your name* lets staff reply to you; untick it to send without your account.
5. Press **Send** (it always goes to the developers) or **Save on this device** to keep it as a Profiler
   [recording](#the-recordings-list) and send nothing.

![Report a problem: a box drawn on the picture, a note, and the Send box ticked](img/profiler/report-a-problem.webp){ .shot width="560" height="641" loading=lazy }
/// caption
Report a problem: box what is wrong, add a note, choose whether to send it.
///

**In a headset** the VR keyboard asks what is wrong. Say where on the screen. When you are signed in, its title says
that <kbd>Enter</kbd> sends it.

### What is sent { #what-is-sent }

The picture, your note and boxes, the app version and your device (and the frame data, if ticked), with your account
only when **Send as** is ticked. Nothing leaves the device unless you press **Send**.

*New in 2.12.* In a game with other players the dialog can also offer **Include the last 30 s of play: where you and
the other players moved, objects and scores. No names, chat or voice.** Under it you see how many players and
seconds it holds. The tick is **off at first**, and the recorder behind it is off until you turn it on (the dialog
offers that when it is off; the first report can still go without it). It holds players as P1, P2 ..., their
positions (others and headset players to 25 cm), object movement, grabs, throws and hits, and the game's numbers and
Behaviour state with every text replaced by its length. It is never sent from a headset, **Save on this device**
keeps the report without it, and the server keeps it for 30 days. Details:
[Privacy: the last 30 s of play](privacy.md#last-30-s-of-play).

The report also carries the scene's budget lines: the device profile they were judged by (`phone`, `vr` or `desktop`),
the worst tier, and each budget with its value. *Changed in 1.89.1:* a phone is judged by phone limits (it used to
read `vr`), and when the frame time is your display's own refresh the frame row is left unjudged, with a `display`
line that says the display caps the frame rate.

## Profiling the headset from the desktop

A headset is where the budget matters and where the Profiler is hardest to read, so you can
record it there and read it on a desktop.

### Recording in the headset

The radial menu's **Tools ▸ Profile** holds **Record** and **Record detailed** (**Stop recording** while
one runs) and **Report moment**. While a recording runs, a small pill sits in your view:

- **● REC 0:12**: a light recording,
- **● REC DETAILED 0:04**: a detailed one (it costs frame time, so it says so),
- **◉ LIVE 1**: someone is watching this headset live from a desktop (see below).

A recording made in the headset is saved in the headset's browser; export it from there, or use
the live view below to keep a copy on the desktop.

### Watching a headset live

*Changed in 1.64.* The live profile is the **first row of the Profiler's list**, marked *live*; recordings are marked
*recorded*. The separate Live profiler window is gone: the **Live** button in the Profiler's header (beside Import and
Compare) opens the same row.

![The Profiler docked at the bottom, dark theme: Light and Detailed, Record, Last 30 s, Import, Compare and Live along its header; the first row of the list on the left is Live, marked live; the Details and Settings tabs are on the right.](img/profiler/live-row.jpg){ .shot .fade-t width="688" height="430" loading=lazy }
/// caption
The live profile is the first row of the Profiler's list.
///

On the desktop, the live row lists the other peers **in your room** (the same scene
as you). A peer in another room is not offered. Press **Watch** and that peer's frame time, draw
calls, triangles and quality level stream to you twice a second, drawn against the Quest budget
lines. A light stream is small (about 2 KB a second).

- **Detailed** asks the headset for a 10-second detailed recording: CPU phases and per-object
  captures. That costs the **headset** frame time; the recording is saved on the headset too,
  and its pill says **REC DETAILED** while it runs.
- **Capture now** takes one per-object capture.
- **Save recording** keeps the stream as one of *your* recordings, to read in the Profiler like
  any other.
- **Stop** stops watching; **Clear** forgets that peer's stream.

## Send performance reports

**Settings ▸ Interface ▸ Send performance reports** sends this device's numbers to the
developers, so slow spots on real devices get found and fixed.

- **Off by default.** A preview build offers it once; the production app never asks. You turn it
  on yourself or not at all. If the row is not there, the build you are using does not send
  reports at all.
- **What is sent**: every 10 seconds a window of frame times, draw calls, triangles and the
  quality level, with the markers above, the build and the versions of the modules in use. A
  window containing a stall is flagged as one. There is **no account** and **no scene content**;
  the session id is random for each run of the app.
- A **dot on the FPS counter** (on the desktop and in a headset) shows that reporting is on.
- Reports are **kept for 30 days** and are **readable only by the operators**. A moment you
  [report](#report-this-moment) and choose to send carries its screenshot; the picture is stored
  with that report and deleted with it.
- A report that fails to send is dropped, never retried.

## The stale-module warning

An installed module that never updates itself can quietly run an old version. When a module you
installed is **older than the version this release of the app shipped with**, you get one toast
naming it, with **Update** and **Open Modules**, and the module's card in the
[Modules manager](modules.md) shows an **Update** row. A module this release does not know (a
third-party one) is never flagged, and a newer one is fine. The recorder notes stale modules as
markers too, so a recording says which versions it ran with.

## The `.tpprof` format

A `.tpprof` file is a JSON document, normally gzip-compressed (plain JSON opens too). In outline:

- `meta`: the build and version, the modules and their versions, the device and GPU, whether it
  was in XR, the refresh rate, the scene and game, the start time and the mode (`light` or
  `detailed`);
- `frames`: one row per frame: its time, milliseconds, draw calls, triangles and quality level,
  plus CPU phases and GPU ms where they were measured;
- `events`: the markers, each with a time, a kind and details;
- `captures`: in a detailed recording, the per-object captures (object, path, owning module,
  draw calls, triangles, material, shadow pass, memory);
- `notes`: a reported moment's note and screenshot.

Unknown keys are kept, so a newer file still opens in an older app. The full definition is the
JSON Schema in the core repo:
[`src/lib/perf/tpprof.schema.json`](https://github.com/theprototype-app/core/blob/main/src/lib/perf/tpprof.schema.json).
