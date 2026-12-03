# Performance & Budgets

How big a scene can get, how to see where it stands, and what the app does on its own when a
scene is more than your machine can draw.

Everything on this page is **local**. A budget is a fact about *your* graphics card and *your*
tab: nothing here is saved with the scene, replicated to a peer or undoable, and two people on
different hardware are allowed to disagree about all of it.

To see *what happened* over time rather than where the scene stands now — which objects draw
most, what a stall was doing, how a headset copes — record it with the
[Profiler](https://docs.theprototype.app/profiler.md).

## The meter

The object count in the status line carries a coloured dot:

| Dot | Meaning |
|---|---|
| Green | Within budget. Nothing to do. |
| Amber | Over the comfortable ceiling on at least one measure. Still fine, but worth knowing. |
| Red | Over the second ceiling. This is what the gateway and the auto-stops below read. |

Hover it and it names what is over (*Scene budget: over on draw calls / frame, triangles /
frame*). Click it and the **Statistics** window opens — the same window as the burger
menu ▸ **Statistics**. On a folded phone, **More ▸ Statistics** opens it as a tab of the bottom
dock (see [The dock on a phone](https://docs.theprototype.app/interface.md#the-dock-on-a-phone)), and on a computer it can be
a [sidebar tab](https://docs.theprototype.app/interface.md#any-window-in-a-sidebar) too.

## Judge for: will it fit on a Quest?

*New in 1.37, in the Preview pill since 1.79.* The meter above judges what *this* device draws right now. **Judge for**
answers a different question while you build: **does this scene fit the device you mean to ship to** — **Quest**,
**Phone** or **PC**? The numbers are the ones the [perf gate](#budgets-in-ci) holds every Games-tab game and General-tab
level to (Quest: 150 draw calls, 300k triangles, 2 lights, 64 MB of textures); phone and desktop have starting values
beside them.

**Where it is.** In the **Preview pill** at the top right of the 3D view (see
[The Preview pill](https://docs.theprototype.app/cinematic-view.md#the-preview-pill)). Its menu's **Judge for** has **This device**, **Phone**,
**Quest** and **PC**: each one you tick shows as a part of the pill with its icon and percent, so you can judge for
several devices at once. Nothing is ticked at first; **This device** ticks itself once, the first time the scene goes
over 100 % of this device's budget, and Quest is never ticked for you. The device you picked on the old **budget chip**
(1.37 to 1.78) carries over, and so do its place and a hide in [Edit positions](https://docs.theprototype.app/controls.md#moving-the-clusters). On a
folded phone there is no pill: **More ▸ Tools & View ▸ Budget** shows the device, the percentage and a coloured dot,
and opens Statistics ▸ Budget (hold and drag it onto the bottom bar if you want it there).

**Reading it.** Each part shows how much of that device's tightest budget the scene uses (*87%*), in its colour:

| Colour | Meaning |
|---|---|
| Green | under 80 % of every budget |
| Amber | 80–100 % of at least one |
| Red | over a budget |

Lights and shadow-casting lights are small counts: at the budget is fine, over it is red. You can also pick the device
with the Quest / Phone / Desktop switch at the top of the Budget section. The choice is per device and remembered.

### Statistics ▸ Budget

Click a device's part in the Preview pill (or **Statistics…** in its menu) and **Statistics** opens on its **Budget** section for that device: draw calls, triangles, texture memory, lights,
shadow-casting lights and shadow draws, each against the device, and **Heaviest objects** — the objects taking the
largest share of a budget, with their triangles, calls and texture memory, and what
[optimizing them on import](https://docs.theprototype.app/import-optimize.md) would save (≈, by your **Settings ▸ Import** numbers). Click a row to
select that object.

*Since 1.64* Statistics also has a **Baked light** line: the lightmap atlas size, its memory and how many objects are
baked out of those shown (for example *256 px · < 0.1 MB · 3 baked / 3 shown*), or *none* for an unbaked scene — a bake
leaves draw calls and triangles as they were and only adds texture memory. See [Baked light](https://docs.theprototype.app/baked-light.md).

![Statistics ▸ Budget on Quest for six knots and four point lights: draw calls, triangles, texture memory, lights in red, shadow-casting lights and shadow draws against the budget, then the heaviest objects. 1: the share of the tightest budget.](https://docs.theprototype.app/img/performance/statistics-budget.webp)
*Figure: Statistics ▸ Budget against the Quest limits.*

1. How much of the **tightest budget** the scene uses: over 100 % is red.

**What is counted.** The scene's *content* as that device would draw it: every visible object, the environment (sky,
sun, ground) and module content — not the editor's grid, gizmos or helpers — at full detail (the closest view), so the
reading does not change as you orbit. Kit pieces that instance count one call. Texture memory is counted the way the
perf gate counts it (uncompressed, one upload per image). Shadow draws = shadow casters × shadow-casting lights (every
mesh casts by default; switch **Cast shadow** off on small props). Under the section, *This device, this view* is what
this editor draws right now, overlays and post included.

**Limits.** An estimate, not a frame-time measurement: the perf gate measures from the spawn point with culling and LOD,
so a big level can read red here and pass there. The phone and desktop numbers are starting values.

**Gaussian splats** (1.75) have their own budget. On Meta Quest they are off for now (1.75.1): even a 30,000-splat scan
took a Quest 3 from 72 to 23 frames a second, so a headset draws none and says why. A phone draws up to 2 million splats;
past that, whole splat objects are hidden on the phone (in scene order), with one notice. A PC has no splat budget. See
[Gaussian splats](https://docs.theprototype.app/gaussian-splats.md#where-splats-are-not-drawn).

## What the Statistics window counts

Seven budgets, each with its own dot, its value, and its two ceilings beside it:

| Budget | Why it is a budget |
|---|---|
| **Objects** | Every object is at least one draw call, one wire message per joiner, one row in the object tree and one node in every traversal. |
| **Triangles / frame** | Vertex and fill cost, counted across every render call in a display frame — the shadow pass draws each mesh a second time, so the number is about twice a naive count. |
| **Draw calls / frame** | CPU time per call. In a many-object scene this, not triangle count, is what binds. |
| **Textures** | A stand-in for graphics-card bytes. The tab is *killed* on mobile, and the 3D context is lost on desktop, when it runs out. |
| **Geometries** | Buffers held on the card. A leak shows here first — a delete that never gave its memory back. |
| **Frame time p95** | An FPS average smooths a stutter away; p95 is the frame you actually feel. |
| **Long tasks / min** | The direct measure of "the window froze" — a task over 50 ms blocks input. |

Hovering a row's name says why that budget exists.

Below the table: frame times as **p50 / p95 / p99**, long tasks in the last minute with the
worst one, the JS heap where the browser reports it, meshes and how many are hidden, how many
objects are still arriving, and a **Wire** table of per-message-type counts in and out over the
last few seconds. The refresh button re-reads everything and resets the wire counters.

!!! note "Three profiles"
    The same scene is comfortable on a desktop and fatal on a headset, so the ceilings come in
    sets. The line at the top of the window says which you are being judged against —
    **desktop**, **VR** or (*since 1.64*) **phone**. A phone keeps the headset's limits for what a
    scene holds (draw calls, triangles, memory, lights) but its own for frames: a steady 30 fps is
    fine on a phone. While quality is already lowered to keep a heavy scene smooth, the dot beside
    the object count is a calm grey note instead of a warning.

The whole set rides along in the [diagnostics bundle](https://docs.theprototype.app/connection.md#diagnostics-you-can-copy).

### Shadows redraw only when something changes

<!-- mac-shadow-cubes -->
*Since 1.89* a light's shadow is redrawn only when the light, or something near it, changes, so shadows cost nothing
while nothing moves: on the Tavern starter a still frame drops from 426 to 67 draw calls. While things move,
shadowed point lights catch up a few per frame on the lower **Shadow detail** settings. In Play, the sun's shadow is no
longer redrawn every frame because of resting physics objects or a slowly moving camera. Statistics shows the shadow
maps drawn each frame.

## The overload gateway

Four stages, in the order a heavy scene meets them. Nothing here is silent, and every stop is
reversible.

### 1. A big scene arriving does not freeze you

Objects are created in slices rather than all at once, the viewport is refreshed once a frame
instead of once per object, and an object list of thousands of rows draws only the rows you can
actually see. A scene that used to take minutes to land while the tab sat frozen now arrives
while you watch it. Since 1.35 opening or restoring a big scene on a phone no longer freezes the window in steps
longer than about 200 ms — the object list's icons cost far less to draw.

### 2. Something oversized asks before it lands

Opening a file big enough to hurt is held at the door:

> **This scene is large** — "Arena" has 4,812 objects — above the 3,000 recommended for this
> device. It may be slow, and on a phone or headset the tab can be closed by the browser.

with **Open anyway** and **Cancel**. An imported *model* gets the same ask with a third way out;
see [Importing files](https://docs.theprototype.app/explorer.md#when-a-model-is-too-heavy).

This asks only where a **person** opened something. Travelling to a scene, a peer's proposal and
an autosave restore never stop at a dialog nobody is standing at.

### 3. A simulation that cannot keep up stops

When a physics step takes longer than a frame lasts — over **24 ms**, for half a second of steps
in a row — the simulation stops once and says so:

> **Physics stopped** — the simulation was too slow for this device (over 24ms a step). The
> scene is intact.

with **Resume**. Consecutive, not cumulative: one hitch while a texture uploads is not a scene
that is too heavy.

The guard counts only the physics' own work, so a page stall is not taken for a slow device. In Play you are held in
place while the physics is stopped, instead of walking through the walls ([details](https://docs.theprototype.app/physics.md#how-it-stays-in-sync)).

### 4. A window that cannot draw pauses instead of freezing

When frames each take longer than a quarter of a second, for ten frames in a row, drawing stops
and a panel explains it rather than leaving you looking at a tab that appears to have crashed.
**Nothing is lost**, and autosave keeps running while the panel is open. It offers:

- **Save now** — the scene is intact, because it lives in the page rather than on the graphics card.
- **Reduce** — stop drawing the newest objects **on this device** until the scene fits the
  budget. Peers are unaffected and nothing is deleted; **Show them again** puts them back.
- **Resume** — carry on. The next few frames are expected to be slow, so a grace window stops it
  from immediately re-pausing.

!!! note "A lost graphics context is a different panel"
    If the browser takes the 3D context away — a driver update, a graphics reset, a phone under
    memory pressure — you get its own panel instead, with a button to save the scene. The view
    restores itself when the browser hands the context back.

## The Quality preset

**Configure Scene ▸ Quality** is the first section of Configure Scene (*This device*):

- **Preset** — **Auto** (full quality, lowered on its own when the scene is heavy — see
  [the quality governor](#the-quality-governor)), **High**, **Medium** (shadows off, 72 % resolution) or **Low**
  (shadows, ambient occlusion and the scene look off, 50 % resolution). These are the same levels a game's own
  **Quality** setting uses; a game's setting wins while you play it.
- **Shadow detail** (Off / Low / Medium / High; called *Shadows* before 1.79) — this device's cap on shadow-map size.
  *Since 1.79* it caps the scene's own [shadow quality](https://docs.theprototype.app/camera.md#shadow-quality) here.
- **Shadow detail**, **Simplify distant models** and **Draw repeated kit pieces together** are the same switches as
  **Settings ▸ Scene ▸ Performance**, which has the **Quality preset** row too. *Since 1.64* **Reduce quality when the
  scene is heavy** is only in Settings; Configure Scene has a line that says what **Auto** does instead.

The preset is saved on this device only; it is never sent to peers or saved in a scene.

*Since 1.79* the preset is also in the Preview pill's menu (**Quality**), and in the phone's Preview drawer.

![Configure Scene with Quality first: Preset Auto / High / Medium / Low, Reduce quality when the scene is heavy, Shadows, Simplify distant models and Draw repeated kit pieces together, above Environment; one Lowered resolution to keep it smooth notice with Keep full quality at the top](https://docs.theprototype.app/img/performance/configure-scene-quality.webp)
*Figure: Configure Scene opens with Quality first.*
## The quality governor

Before any of the stops above, the app tries to keep the frames. **Settings ▸ Scene ▸ Performance ▸
Reduce quality when the scene is heavy** (on by default): when a heavy scene cannot hold 30 frames a
second on this machine, quality comes down one step at a time, and each step is given back as
soon as frames recover.

**Shadows go first**, then resolution, then effects — measured rather than guessed, because the
shadow pass draws every mesh a second time and so is where the cost actually is:

*Since 1.82*, if you turned [contact shadows](https://docs.theprototype.app/camera.md#contact-shadows-this-device) on, they go before anything else.

1. Shadows off
2. Resolution 85%
3. Resolution 72%
4. Ambient occlusion off
5. Resolution 61%
6. Scene look lighter — volumetric fog, god rays, lens flare, TRAA and ambient occlusion go; the colour grade, tone
   mapping, bloom and vignette stay *(new in 1.63)*
7. Scene look (post-processing) off
8. Resolution 50%
9. Fewer particles
10. Your camera updates to peers halved

A look change (a [pro preset](https://docs.theprototype.app/pro-look.md), a new effect) does not count against the scene: the first frames after it,
while its effects get ready, are left out of the measurement *(1.63)*.

While it is acting, a **Reduced quality (scene is heavy)** chip sits beside the object count, and
its tooltip names exactly which steps are in force. Click the chip to **hold** it there — useful
when you would rather have steady frames than watch quality breathe in and out — and click it
again to give full quality back.

**On a phone** the governor judges frames against the phone's own refresh rate (60, 90 or 120 Hz), and never lowers
quality on a scene that is trivially light — a menu, an empty room.

**A phone starts lighter.** A phone or small tablet is limited by how many pixels it can fill, not by how many objects
it draws, so with automatic quality on it starts the app at step 4 — shadows off, resolution 72 %, ambient occlusion off — and climbs back up
by the ordinary rule when it holds its frames. The [notice](#when-quality-is-lowered-for-you) says what was lowered;
its **Keep full quality** starts you at full detail for the rest of the visit.

**In a headset** the governor judges by the headset's own refresh rate (72, 90 or 120 Hz) instead of 30 fps. With automatic quality on, a VR
session starts with **shadows off** and keeps them off for the session — the Quest budget — and never lowers the eye
resolution, which would blur every panel's text; the quality you had on the desktop comes back when you leave VR. A
game whose Settings pin a **Quality** preset (Low, Medium, High) overrides all of this.

Nothing the governor does changes the scene for anybody else, and nothing it does is written to
a preference: it is a fact about this device right now.

### When quality is lowered for you

When this device lowers quality on its own to keep frames smooth — shadows, resolution, ambient occlusion, the scene
look, particles, [water](https://docs.theprototype.app/water.md#quality) and fluid quality — it tells you with a small toast, once per session
for each thing it lowers: *Lowered water quality to keep it smooth · **Keep full quality***. The notice shows on any
device, whether or not the object list is open. It never shows in Play or in a headset; a drop there is announced when
you are back.

Since 1.33 there is only ever **one** such card: when quality drops further, the card you already have is reworded to
say what is lowered now, instead of a second card stacking under it.

**Keep full quality** gives full quality back and keeps it for the rest of this visit. Your
**Reduce quality when the scene is heavy** switch is unchanged, so the next visit is protected again.

**No switching back and forth.** Since 1.32, if a step came back once and the frames dropped again, it stays lowered for
the rest of the scene instead of switching off and on. The chip's tooltip says so. Opening another scene, **Keep full
quality**, or turning automatic quality off and on gives it a fresh start.

## Faster start

*Since 1.82* the editor loads about 265 KB less before it starts and the play page about 140 KB less (compressed).
Nothing to switch on: the mesh editor's face and edge tools, ambient occlusion, the *What's new* text, the file preview
window, the KTX2 texture reader and the FBX importer now arrive the first time you use them. The editor fetches the mesh
tools quietly in the background right after it opens, so the first double-click into Edit Mesh is not a wait.

*Since 1.86* the **Animation, UV, Shader, HUD and Timeline editors**, the mesh toolbox and **Settings ▸ AI** load in the
background once the editor is up, instead of before it: about 120 KB less to download before the editor appears. With
**Save-Data** on, or on a 2G link, they load the first time you open them instead.

On a slow connection, the very first use of one of these (before the background fetch has finished) can take a moment
longer, once. A phone in plain **Shaded** view never downloads the ambient occlusion effect at all.

## 3D view does not start

*Since 1.54.3.* If the page opens on **"This browser can't show the 3D view"** instead of the editor, the browser refused
to give the page a **WebGL 2** context — the graphics interface every scene is drawn with. Nothing else can run without
it, so the app stops there rather than showing a blank page. It is usually a browser setting, not your device. Try, in
this order:

1. **Turn on hardware acceleration** (also called graphics acceleration), then restart the browser completely:
    - Chrome and Edge: **Settings ▸ System ▸ Use graphics acceleration when available**.
    - Firefox: **Settings ▸ General ▸ Performance**: untick *Use recommended performance settings*, then tick
      *Use hardware acceleration when available*.
2. **Update your browser** and, on a computer, your **graphics drivers** (from your graphics card's or computer
   maker's site). Browsers switch WebGL off for some old drivers.
3. **Try another browser** — a current Chrome, Edge, Firefox or Safari. If it works there, the first browser's settings
   or an extension are the cause.
4. Press **Reload** on the screen after each change.

Still stuck? In Chrome or Edge, open `chrome://gpu` (`edge://gpu`) and look at the *WebGL2* line: *Hardware accelerated*
is what the app needs; *Disabled* or *Unavailable* says the browser has switched it off. The page also sends one short
[error report](https://docs.theprototype.app/privacy.md#anonymous-error-reports) about the missing WebGL, if reports are on.

**A browser older than the app needs** (*since 1.91*) shows one plain sentence naming what it needs (Chrome or Edge
111, Firefox 114, Safari 16.4 or iOS 16.4, or newer, with WebGL 2) instead of an error page or buttons that do nothing.

### "The 3D view has stopped"

This card appears when the browser takes the page's graphics away while you are using it — after a graphics driver
reset, for example. Your scene is still there: press **Save scene**, then **Reload**. Often the view comes back by
itself. Since 1.59 the card waits until the view has stayed stopped for **3 seconds** on a page you can see, so a phone
that hands the graphics back a moment after you return to the browser shows nothing at all.

## Budgets in CI

For contributors to the core repo: every Games-tab game and every General-tab level is held to
the Quest budget on every pull request and before every release.

| Measure | Budget |
|---|---|
| Draw calls per frame | 150 |
| Triangles per frame | 300,000 |
| Real-time lights | 2 |
| Texture memory | 64 MB (an uncompressed estimate of the visible textures) |

The budgets live in `perf/budgets.json` and `node scripts/perf-games.cjs --check` is the gate. It
measures **counts only** — draw calls, triangles, lights and texture size, taken in a
headset-like view with the post stack, shadows and the quality governor off — because counts come
out the same on a CI runner without a graphics card as on a desk. Frame time is deliberately *not*
gated: no runner reproduces it. Measure milliseconds on the device, with the
[Profiler](https://docs.theprototype.app/profiler.md) or [performance reports](https://docs.theprototype.app/profiler.md#send-performance-reports).

A scene that is over budget *today* ships on an **allow-list** in the same file: each entry names
the scene and measure, a ceiling close to what was measured, the date it was added, a review date,
an owner and a note on what would fix it. Anything above its ceiling is red like any other
regression. The core repo's `perf/README.md` explains how to run the check locally and add an
entry.

Alongside it, `scripts/scene-lint.cjs` checks saved scenes for what a scene can get silently
wrong — unknown node types or environment presets, a spawn inside a wall or outside the bounds,
nondeterministic scripts, pack items with behaviour or LOD issues. The template authoring
scripts run it, and so does CI.
