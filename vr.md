# VR Guide

ThePrototype runs in a WebXR headset browser. Build, edit and collaborate in room-scale with the same scene your desktop peers see. This page maps out the controls, the radial menu and the VR-specific settings.

!!! note
    VR is fully collaborative: your movement, hands, selections, edits, notes and pings all replicate. Desktop and VR peers share one scene.

## Entering VR

Open the app in your headset browser and press the on-screen **Play** button. When a headset is present the button wears a pair of goggles instead of the play triangle, so you can see where the press is about to take you, and with passthrough on it shows **A** and **R** in the lenses. Passthrough/mixed-reality is a Settings toggle that keeps your room visible behind the scene.

No headset? On an Android phone you can [play the scene on a real table](https://docs.theprototype.app/ar-table.md) through the camera.

In a Quest's browser the page can also offer the browser's own **Enter VR** button, once per visit (the **Offer Enter VR**
setting; see [Tours](https://docs.theprototype.app/tours.md#settings)). The first time you enter VR on a device, the [welcome tour](#welcome-tour)
shows you your controllers.

**Signing in on the headset**: skip typing a password in the headset. Use account menu ▸ **Sign in to cloud** ▸ **Sign in
from another device** shows a code you approve from your phone or PC. See
[Sign in from another device](https://docs.theprototype.app/sign-in-from-another-device.md#quest-sign-in-on-the-headset).

If someone is in the room **with** you, see [Colocation](https://docs.theprototype.app/colocation.md). A short calibration puts the same objects on the same real table for both of you.

**Refresh rate**: under **Settings ▸ VR ▸ Display** (or radial **Settings ▸ Display**) you can pick **Max / 90 / 120 Hz**. *Max* uses the highest your headset reports; 120 Hz needs the Quest 120 Hz system setting enabled and applies on VR entry.

**The scene's look**: since 1.59 a scene's tone mapping, colour grading, LUT (approximately) and vignette show in the headset too; bloom, ambient occlusion and the other screen effects stay desktop-only (see [Scene look ▸ In a headset](https://docs.theprototype.app/post-processing.md#in-a-headset)). Sky images go up to High (2K) in a headset ([sky quality](https://docs.theprototype.app/camera.md#sky-quality-for-the-scene)).

## The controllers at a glance

| Input | Does |
|---|---|
| **Trigger** | Point & select: pick objects, press menu tiles, paint colors, draw, pick faces/vertices. |
| **Grip / squeeze** | Grab the pointed object and move it. |
| **Both grips (empty air)** | Grab the *world*: move, rotate and scale yourself relative to the scene. |
| **Left thumbstick** | Move / strafe (forward follows your aim while VR flying is on). |
| **Right thumbstick up** | Aim & fire a teleport arc. |
| **Right thumbstick left/right** | Turn: in snap steps or smoothly (**Settings ▸ Comfort ▸ Turning**). |
| **Right-hand B button** | Toggle the radial menu (**Y** on the left hand if your menu hand is the left). |
| **Right-hand A button (hold)** | Push-to-talk voice. In a game (Interact or Play) whose character can jump, **A** jumps instead. |
| **Left-hand X button** | In a game, opens the game's pause menu (Resume, Restart, Levels, Settings, How to play, Main menu). |
| **Right thumbstick click** | Ping where you're pointing. |

One hand is the **menu/pointer hand** (right by default; **Settings ▸ Controls ▸ Menu hand**), the other drives
locomotion. These are the default buttons: every action except grab and select can be
[remapped](#remapping-your-buttons).

## Playing games in VR: Edit and Interact

A **game** (a scene with a menu screen, a start spot, or a game module) opens in **Interact** when
you put the headset on:

- your **grips grab and knock** things. They do not move the world, unless the game asks for it: Untangle and the
  Jam Room let a grip in empty air move, turn and scale the whole scene, as in Edit (a grip on something you can hold
  still holds it);
- the **left stick walks** you: walls stop you, gravity keeps you on the floor, small steps climb.
  No flying or teleporting unless the scene allows it (see [Flying](https://docs.theprototype.app/physics.md#flying)). Where a game allows teleport it **keeps you inside**: you land
  only on walkable ground inside the play area, never through a wall; a **red arc** means that spot is refused and
  releasing does nothing;
- editor helpers (the grid, light and collider wireframes, outlines) are hidden;
- the game's menu, pause and results screens float in front of you. Point the laser and pull the
  trigger (or poke them); what you read *while* playing (the score, the timer, the hints) floats in front of you on the
  [game HUD](#the-game-hud-in-a-headset) and sits on your **left wrist** (turn it to read). The laser ends in a solid dot and the button under it lights up, and menus are drawn over the scene so
  a floor or a wall never hides them;
- the left **X** button opens the game's pause menu;
- **hold the trigger and sweep** across piano keys, drum steps, pads, mixer mutes or pedal
  footswitches: each one you pass fires once;
- the controllers vibrate for touches, presses, grabs and knocks.

Press **Y** on the left controller (B on the right if your radial menu is on the left hand, or the
button you mapped to **Edit / Interact**) to switch to **Edit**. A tick in your hand and a small wrist label say which mode you are in. In
Edit your grips move, turn and scale the world again, you can fly and teleport, and the helpers
come back. Press it again to return to Interact; the game puts you back on its start spot. The
menu board's **Edit mode** button does the same.

On a desktop, press **Esc** to leave Play, then the bar's Edit/Interact cell (or **I**).

In [Race](https://docs.theprototype.app/race.md#in-vr) you sit in the car: the left stick drives and steers, and you step out beside the driver's door
when the race ends.

## The game HUD in a headset

Since 1.24, when you play a game in VR its HUD (the score, the timer, the level, the hints its author laid out) floats
in front of you on a gently curved band, arranged the way the author arranged it on the desktop: the score card up and
to the left, the clock up and to the right, the hint along the bottom. It replaces the single strip of short text lines
earlier versions showed.

![Waves in a headset: the arena ahead, the game's HUD on a curved band in front of you (the score card up and to the left, the wave and level in the middle, more readouts below) and the pistol on the pedestal.](https://docs.theprototype.app/img/vr/game-hud-waves.webp)
*Figure: Waves in a headset.*
It appears by itself whenever a game is running and you are in Interact or Play; there is nothing to set up. Menus (the
start screen, pause, results) still appear on the board in front of you. The band carries what you read while playing.

- Small motions of your head leave the band still, so it doesn't jitter; when you turn, it follows you smoothly.
- If you walk up to a wall or a game board, the band moves in front of it, so it never looks as if it is behind
  something it is drawn over. Its apparent size stays the same.
- The card on your **left wrist** is still there (turn your wrist to read it), with the **Edit mode** button, **Menu**,
  and a **HUD** button that switches where the band goes.

**Settings ▸ VR ▸ Display** (also the headset's Settings panel and the radial menu's **Settings ▸ Display**):

| Setting | Choices |
|---|---|
| **Game HUD** | **Follow head** (the default: follows with a little lag), **Fixed in world** (stays put until you turn about 50° away or walk off, then moves in front of you again), **Wrist only** (no band; the wrist card carries the readouts, as before 1.24). The wrist card's **HUD** button cycles the same three |
| **Game HUD size** | Small / Medium / Large |
| **Button hints** | a row under the HUD saying which controller button does what in this game, for example *Trigger Fire · X Menu*. It lists only what you can actually press in a headset |

!!! note "Limits"
    - The band is read-only: you can't point at it or press it. Anything pressable (a menu, a settings screen) goes on
      the board.
    - A crosshair, a minimap, the debug pill and a full-screen damage flash have no headset form (you aim with a
      controller).
    - A module's own HUD element shows in the headset only if the module says what it reads there (see the
      [Module SDK](https://docs.theprototype.app/module-sdk.md#for-module-authors-124)). Untangle's clock does from Untangle 2.4.1; its old floating
      *Level · crossings* sprite is gone on 1.24, because the app shows the template's HUD now.
    - Keyboard hints written into a game's HUD (*WASD to move*) show as written. The **Button hints** row is the
      headset's own.

## The radial menu

Press **B** on the right controller (or the button you [mapped](#remapping-your-buttons) to it) to open the radial menu on
that hand. On hand-tracked hands, which have no buttons, **pinch and hold** for about half a second instead; a quick pinch
stays a normal click.

Point at a sector with the other hand's laser, or push either thumbstick toward it, then pull the trigger or press the
stick. The hovered sector lifts toward you and a picked one flashes. The ring you are in is named above the menu, and
nothing is more than two rings below the first one.

The **centre hub** is:

- **Close** on the first ring,
- **Selected** on the first ring when something is selected: everything you can do to the selection,
- **Back** in every other ring.

With **Hold to open menu** on (Settings ▸ Controls), hold the menu button and let go over a sector. Letting go over a
sector that opens another ring opens that ring and keeps the menu up.

### The first ring

![The first ring of the VR menu, eight sectors around a Close hub: Objects at the top, then Add, Scene, Tools, Redo, Undo, Chat and Settings going round; the sectors with a › open another ring.](https://docs.theprototype.app/img/vr/radial-root.webp)
*Figure: The first ring.*
The names and icons match the desktop menus:

| Sector | Does |
|---|---|
| **Objects** | opens the scene object list panel |
| **Add ▸** | the viewport menu's Add: Cube, Wedge, Stairs, Sphere, Cylinder, Torus, **Terrain**, **Architecture ▸**, **Prefabs**, **Assets** (the [Asset Browser on your wrist](https://docs.theprototype.app/building-in-vr.md#the-asset-browser-on-your-wrist)) and, on a Quest in passthrough, **Scan my room** ([Scan my room](https://docs.theprototype.app/scan-my-room.md)) |
| **Scene ▸** | **Environment ▸** (Studio, Daylight, Sunset, Night, Classic), **Colocate ▸** (see [Colocation](https://docs.theprototype.app/colocation.md)), **Grid**, **World 1:1** (undo a scaled or rotated world grab), **Dollhouse** ([below](#dollhouse-teleport)) |
| **Tools ▸** | Select, Box select, Draw mode, **Measure** ([Building in VR](https://docs.theprototype.app/building-in-vr.md#measure)), Ping, Simulate physics, **Profile ▸**, **Play here** ([Play here](https://docs.theprototype.app/play-here.md)), **AI** ([below](#the-ai-assistant-in-vr)) |
| **Redo** · **Undo** | step through history |
| **Chat** | opens the VR chat panel |
| **Settings ▸** | every VR setting, the microphone, the welcome tour and Exit VR ([below](#settings)) |
| **Back to 1:1** | only while the world is scaled, turned or moved; puts it back to life size ([miniature mode](https://docs.theprototype.app/building-in-vr.md#shrink-the-world-miniature-mode)) |

Since 1.28 **Add ▸ Terrain** puts a terrain in front of you and starts [sculpting](#sculpting-terrain-in-vr) it, and
**Add ▸ Architecture ▸** lists the same twelve pieces as the desktop's
[Add ▸ Architecture](https://docs.theprototype.app/architecture.md#adding-a-piece): **Wall**, **Wall with door**, **Wall with windows**, **Wall with
door and windows**, **Door**, **Double door**, **Window**, **Casement window**, **Stairs (straight)**, **Stairs (L)**,
**Stairs (U)** and **Stairs (spiral)**. Each one lands 3 m in front of you.

**Tools ▸ Profile ▸** holds **Record** and **Record detailed** (**Stop recording** while one runs) and **Report moment**:
see [Profiling the headset](https://docs.theprototype.app/profiler.md#profiling-the-headset-from-the-desktop).

### Selected

With something selected, press the hub. The **Selected** ring follows the desktop object menu's order, with **Delete**
last:

**Duplicate** · **Edit mesh** · **Properties** · **Color** · **Snapping** · **Wireframe** · **Save prefab** ·
**Edit collider** · **Delete**

- **Edit mesh** opens the face and vertex tools (Extrude, Inset, Move, Delete; see [below](#editing-meshes-in-vr)). Its
  slot shows **Ungroup** for a group, **Edit spline** for a spline, **Sculpt terrain** for a terrain
  ([below](#sculpting-terrain-in-vr)), and **Group selection** when several objects are selected.
- **Color** opens a live palette, **Snapping** its side-menu.
- **Edit collider** shapes the object's collider in the headset; see
  [Colliders](https://docs.theprototype.app/colliders.md#editing-a-collider-in-vr).
- With several objects selected, Duplicate, Save prefab and Delete act on all of them and show how many, and
  **Arrange** aligns, spaces or drops them ([Building in VR](https://docs.theprototype.app/building-in-vr.md#arrange-align-distribute-drop-to-ground)).
- A selected object with keys has **Curves** (*since 2.3.0*): a read-only panel of its [animation curves](https://docs.theprototype.app/animation.md#curves-in-vr).
- A selected measurement item shows **Edit measurement** ([Measure](https://docs.theprototype.app/building-in-vr.md#measure)).

### Settings

![The Settings ring of the VR menu: Comfort, Body, Controls, Display, Editing, Microphone, All settings and Exit VR around a Back hub, each with its icon.](https://docs.theprototype.app/img/vr/settings-ring.webp)
*Figure: The Settings ring.*
**Settings ▸** has a ring per page (**Comfort**, **Body**, **Controls**, **Display** and **Editing**), plus:

- **Microphone**: press to cycle *Push to talk* / *Open* / *Off*;
- **Welcome tour**: plays the [VR welcome](https://docs.theprototype.app/tours.md#welcome-to-theprototype-vr) again;
- **All settings**: the settings panel;
- **Exit VR**.

Each sector in a page's ring shows the setting's current value. Pressing it flips, cycles or steps the value, and the ring
stays open so you can see the change.

**All settings** opens a panel with the same rows, one page per tab, plus a **Buttons** tab
([remapping](#remapping-your-buttons)). Point and pull the trigger, or use a stick: up and down move between rows, left
and right change a value (or the page, on the tab strip), and a stick press presses the row. **Back to menu** returns you
to the Settings ring.

![The All settings panel in the headset on its Comfort tab: the title Settings · Comfort, the row of page tabs, then the comfort rows with their values and switches, and Back to menu at the bottom.](https://docs.theprototype.app/img/vr/settings-panel.webp)
*Figure: The All settings panel on its Comfort tab.*
**Search**: the last tab of the panel. Press the query row and type on the VR keyboard: the results follow every key
(*turn* lists Turning, Snap angle, Smooth speed and Mirror turn). Press a result to change it right there. <kbd>Esc</kbd>
on the keyboard puts the previous search back.

![The Search tab of the All settings panel in the headset: the query row reads turn, and the results below are Turning, Snap angle, Smooth speed and Mirror turn, each with its value.](https://docs.theprototype.app/img/vr/settings-search.webp)
*Figure: The Search tab.*
## Getting around

- **Move**: push the left thumbstick. With **VR flying** on, forward follows where your controller aims; otherwise it stays level. Hold the **left grip** to switch the stick to panning and elevation.
- **Teleport**: push the **right thumbstick up** to arc a beam, release to blink to the landing spot (in Edit: the ground or any upward-facing surface; in a game, only walkable ground inside the play area; a red arc is refused). Toggle teleport in Settings.
- **Turn**: push the right thumbstick left/right. **Turning** is *Snap* (fixed steps of the **Snap angle**, 15–90°, default 45°), *Smooth* (a steady turn at the **Smooth speed**) or *Off*, in **Settings ▸ Comfort**; **Mirror turn** flips the direction, and the **Comfort vignette** darkens the edges of your view while you turn or move. This works in Edit and in games alike.
- **World grab**: grip with **both hands** to grab the whole world. Since 1.45 it works wherever you point, even over objects: pull your hands apart/together to scale (down to a 1:50 [miniature](https://docs.theprototype.app/building-in-vr.md#shrink-the-world-miniature-mode)), twist to rotate, move to reposition. The turn and the scale [snap to steps](#snapping-the-world-while-you-grab-it). **Scene ▸ World 1:1** snaps it back to normal. Holding the world with **one** grip, push the stick **up/down** to send it away or bring it closer, as with an object.
- **Dollhouse**: **Scene ▸ Dollhouse** shows the whole scene as a model in front of you; point into it to [stand anywhere](#dollhouse-teleport).

### Snapping the world while you grab it

Since 1.28, when you hold **both grips in empty air** and pull your hands apart or together, or twist them, the world
**turns in 15° steps** and **sticks at 1×, 2×, 5× and 10×** (and at ½, ⅕, ⅒ and, since 1.45, 1:50). Each step gives a light tick in your
hands, and a readout between your hands says where you are, for example *2× · 45°*.

To move the world freely again, turn off **Settings ▸ VR ▸ Controls ▸ World grab snapping** (also radial **Settings ▸
Controls**). It is on by default.

### Dollhouse teleport

Radial menu ▸ **Scene ▸ Dollhouse** (since 1.28) shows the whole scene as a model on a table in front of you, with an
amber pin where you stand.

- Point into the model: a green ring marks where you would land. **Pull the trigger** to stand there, at full size.
- Pull the trigger at nothing, or pick **Dollhouse** or **World 1:1** again, to leave without moving.
- Grab the model with both grips to turn or scale it, as you would the world.
- In a game (Interact) the dollhouse works only when the game allows teleporting, and a **red ring** means you cannot
  land there.

## Grabbing, scaling and stretching

- **Grip** an object to grab it. The default *rigid* grab treats the controller as a handle: the grabbing hand's thumbstick reels the object nearer/farther and scales it. (Other grab styles: **Settings ▸ Controls ▸ Grab style**.)
- **Two hands** on the same object scales it uniformly by the distance between them. Since 1.45, grab it with one hand and move it a little first, then add the second grip. Two grips that arrive together grab the world ([why](https://docs.theprototype.app/building-in-vr.md#shrink-the-world-miniature-mode)). Two hands on **two different** objects hold one each (Towers' blocks): letting go of one never freezes the other.
- In **Edit**, walls and floors are scenery and a grip on them moves the world, so **select** one first to grip it.
- **VR Stretch**: non-uniform, per-axis scaling. From the Edit menu, grab the **W/H/D slider handles** and drag horizontally to stretch that axis; the result is baked when you confirm.
- **Box select** (Tools ▸ Box select): pull the trigger to anchor one corner, drag out a box, release to select everything inside it.

### Grabbing a selection

In Edit, gripping any object that is part of a selection of two or more carries the **whole selection**: move your hand
to move them all, twist your wrist to turn them, push the thumbstick left / right to scale them, about the
[pivot point](https://docs.theprototype.app/controls.md#the-pivot-of-a-multi-selection), which you set in **Settings ▸ Editing ▸ Pivot point**
(*Active object* is the one you grip). Letting go is one undo step.

Grid and surface snapping, and the stick's push / pull reel, apply to single-object grabs only.

## Editing meshes in VR

VR supports both face and vertex editing:

- **Faces**: point at a face and Extrude, Inset, Move or Delete it. Extrude/Inset become a live adjust you drive by moving the controller; you can also grip a face to grab it directly.
- **Vertices**: pick vertex handles with the ray, or grip-drag them. *Hold to move vertex* (Settings) chooses between hold-style and toggle-style dragging.

!!! warning "Density caps"
    To stay smooth in VR, mesh editing is limited to **5000 triangles** for face editing and **1600 vertices** for vertex editing by default (*since 2.5.0*, measured on a Quest 3; 2500 and 800 before); denser meshes refuse with a toast. Both limits are yours to change in **Settings ▸ VR ▸ Editing ▸ Face edit limit / Vertex edit limit** (also radial **Settings ▸ Editing**). A limit you set yourself stays; a stored old default moves to the new one. The full-featured mesh editor is desktop-only.

## Sculpting terrain in VR

Since 1.28 you can shape [terrain](https://docs.theprototype.app/terrain.md#sculpting-by-hand) from the headset with the desktop's Raise, Lower,
Smooth and Flatten brush.

- **Start**: radial menu ▸ **Add ▸ Terrain** puts a 24 m terrain in front of you (its middle about 6 m ahead) and starts
  sculpting it. For a terrain that is already there, select it, then **Selected ▸ Sculpt terrain**.
- **Sculpt**: point at the terrain with your pointing hand (the one that does not open the menu, the left one by
  default): a blue ring shows the brush. **Hold the trigger** to sculpt. Every stroke is one undo step, and everyone in
  the session sees it.
- **Brush size and strength**: on the pointing hand's thumbstick: **left / right** sets the size (0.25 – 20 m), **up /
  down** the strength (5 – 100 %). A label on that hand shows the tool and both numbers. While you sculpt, that stick
  does not walk or turn you; the other stick still does.
- **Tools**: while you sculpt, the radial menu opens on the **Sculpt** ring: **Raise**, **Lower**, **Smooth**,
  **Flatten** and **Done**, plus (since 1.45) **Paint ▸** terrain layers and **Scatter ▸** brushes; see
  [Brushes on the controller](https://docs.theprototype.app/building-in-vr.md#brushes-on-the-controller). **Back** goes to the usual menu.

!!! note "Limits"
    - Only terrain can be sculpted in the headset; [sculpting other meshes](https://docs.theprototype.app/terrain.md#sculpting-any-mesh) is a desktop
      tool.
    - Sculpting is an Edit tool: switching to Interact ends it.

## Floating panels

The menu opens follower panels that hang in space: Objects, Properties, Color palette, Prefabs, Keyboard, Chat, Stats, plus the Edit/Snap/Settings menus. Every panel is **grip-grabbable**: hold the grip on a panel to detach and reposition it, and the gripping hand's stick resizes it. Your layout is remembered; **Reset panel positions** (VR Settings, or the desktop Settings button) restores the defaults.

Typing uses the **VR keyboard**: it pops up for renaming an object, for chat messages and for **Ask AI**; point at keys
with the laser and press with the trigger, or walk the keys with the stick. Since 1.24 it has
<kbd>-</kbd> <kbd>'</kbd> <kbd>;</kbd> <kbd>,</kbd> <kbd>.</kbd> <kbd>?</kbd> (with Shift: <kbd>_</kbd> <kbd>"</kbd>
<kbd>:</kbd> <kbd><</kbd> <kbd>></kbd> <kbd>/</kbd>) and a **clear** key.

## The AI assistant in VR

Radial menu ▸ **Tools ▸ AI** (the sparkles icon) opens a panel above your menu hand with the **same conversation as the
desktop [AI Assistant](https://docs.theprototype.app/ai/assistant.md) window**: what you asked on the desktop is there in VR, and the other way
round. Your messages show as violet chips on the right, the assistant's answers below them; grey lines are what it is
doing (*Creating 3 object(s)*).

![The AI Assistant panel in the headset: your messages as violet chips on the right, make a campfire ring with six rocks and make the flame taller, the assistant's answer under the first, and the Ask AI row with the mic at the bottom.](https://docs.theprototype.app/img/vr/ai-panel.webp)
*Figure: The AI Assistant panel in the headset.*
- **Ask**: point at **＋ Ask AI…** and pull the trigger (or press the stick): the VR keyboard opens; type and press ⏎.
  Everything the assistant builds replicates to your peers and undoes as one step.
- **Talk**: hold the **mic** button (keep the trigger held on it), or hold your **talk button** (A on the right
  controller by default, whichever button you [mapped](#remapping-your-buttons) to **Talk / jump**) while the panel is up; let go to send. A red dot and
  *Listening…* show while it records. Peers do not hear you while you talk to the assistant.
- **Stop**: press it while the assistant is working.
- Grip the panel and drag to move it (it remembers where you put it); ✕ closes it.

There are **no AI settings in VR**: the provider and [voice typing](https://docs.theprototype.app/ai/assistant.md#voice-typing) are set up in desktop
**Settings ▸ AI**. Until a provider is set up, the panel says so and the input row stays shut.

!!! note "Limits"
    - The panel shows the last 7 turns, two lines each; long answers are shortened; read them in full in the desktop
      window.
    - Voice needs a browser that can record audio (Quest Browser, Chrome, Edge, Safari) and microphone permission. A
      recording stops itself after 60 seconds.

## The sleeve palette (experimental) { #the-sleeve-palette }

**Settings ▸ VR ▸ Editing ▸ Sleeve palette** (experimental, off by default; also radial **Settings ▸ Editing**) puts a strip
of ghost primitives along the forearm of your other hand (not the menu hand), like a bracer: Box, Wedge, Stairs, Sphere,
Cylinder and Torus, then your own slots.

**Taking a shape.** Point at a slot and pull the **trigger** (a **pinch** with tracked hands), or reach over with your
taking hand and **grip** (or pinch) right at a slot.

**Pulling it out** (*since 1.54.3*). The shape starts at ghost size in your hand and **grows to its true size as you draw
your hand away from the sleeve wrist**. Full size about 40 cm out. It is held out along your hand's ray, far enough that
it never fills your view. Reaching full size **latches** it with a click you feel in the controller; from then on it is
held like any grab: the **grip-move sticks reel it** in and out (forward and back) and **scale it** (left and right).
Let go of the button to place it, as one undo step, with the same snapping as a grip-grab drop.

**Cancelling.** Bring your hand back to your **wrist** (or let go before it has latched) and the shape shrinks and
flies back into its slot; nothing is added.

**In a miniature world** ([shrink the world](https://docs.theprototype.app/building-in-vr.md#shrink-the-world-miniature-mode)) the shape grows to its
size *in that world* (as small as the shrunk world around it) and lands at its true size in the scene: a 1 m box is a
1 m box when you scale the world back up.

**Your own slots.** **Grip-drop** an object of yours onto the strip to keep it as a personal slot; those are saved on
this device only, and take it out the same way.

## Hand models

How you see hand-tracked *peers* is a local choice: **Settings ▸ VR ▸ Display ▸ Peer hands** (also radial **Settings ▸ Display**):

- **Model**: rounded capsule hands,
- **Hands**: cuboid finger bones,
- **Spheres**: a sphere per joint.

You can also set **My hand model** to a GLB from your Explorer library: it becomes part of your identity, pushed to peers so they see your custom hands rigidly posed at your wrists.

## Pinging in VR

Click the **right thumbstick** (or **Tools ▸ Ping**) to ping where you're pointing. If the ray hits an object, the ping flashes a highlight on it for everyone; otherwise it marks the point on the ground. Pings carry your chosen color and chime and buzz a short haptic pulse; see [Pinging](https://docs.theprototype.app/notifications.md#pinging).

## Voice in VR

Hold the **right-hand A button** for push-to-talk, or set a mic mode (**Push to talk / Open / Off**) with the radial menu's **Settings ▸ Microphone**. A mic dot in the corner glows green while you transmit. Voice is spatial: peers hear you from where your avatar stands.

## VR settings reference

The same settings, with the same names and in the same order, are in the radial menu's **Settings ▸** rings, the
headset's **All settings** panel, and desktop **Settings ▸ VR**. Search desktop Settings by any word in a row (*vr*,
*seated*, *smooth turn*, *vignette*, *remap*) or by what it is for (*wheelchair* finds **Stance**).

| Page | Settings |
|---|---|
| **Comfort** | **Turning** (Snap / Smooth / Off), **Snap angle** (15 – 90°, default 45°), **Smooth speed** (45 – 180°/s, default 90°/s), **Mirror turn**, **Comfort vignette**, **Teleport**, **Flying** |
| **Body** | **Stance** (Standing / Seated), **Height** (±50 cm in 5 cm steps) |
| **Controls** | **Menu hand** (Right / Left), **Hold to open menu**, **Left-handed**, **Grab style**, **World grab snapping** ([world grab](#snapping-the-world-while-you-grab-it)), **Both grips scale the world** (Always / Only in empty air; [miniature mode](https://docs.theprototype.app/building-in-vr.md#shrink-the-world-miniature-mode)), **Remap buttons**, **Reset buttons** |
| **Display** | **Refresh rate** (Max / 90 / 120 Hz), **FPS and draw calls**, **Statistics card**, **Peer hands**, **Passthrough** (applies the next time you enter), **Selection wireframe**, **Reset panel positions**, **Game HUD** (Follow head / Fixed in world / Wrist only), **Game HUD size** (Small / Medium / Large), **Button hints** ([game HUD](#the-game-hud-in-a-headset)) |
| **Editing** | **Hold to move vertex**, **Sleeve palette** (experimental), **Face edit limit** (5000), **Vertex edit limit** (1600), **Pivot point** |

- **Smooth turning** and the **comfort vignette** (the edges of your view darken while the stick moves or turns you) work
  everywhere, in Edit as well as in games. Before 1.22 they only worked inside games. A game whose own Turning setting is
  *Default* follows yours.
- **Seated** lifts your view to a standing eye height, measured from your head when you switch to it. **Height** adds to
  that. While you walk in a game your feet stay on the floor.

## Comfort for everyone

- **Comfort vignette** (Settings ▸ VR ▸ Comfort) is **Off / Low / High**: the edges of your view darken while the stick
  moves or turns you. A saved "on" from before 1.41 is *High*. A game's own Comfort vignette row is *Default / Off /
  Low / High* (Default follows yours).
- **Recenter** (Settings ▸ VR ▸ Body, and the game menu's Accessibility page in the headset) measures a seated head
  again from where you sit now and turns you to face the game's spawn (or the scene's forward). The headset's own
  recenter does the same.
- **One-handed** (Settings ▸ VR ▸ Controls): *Off* / *Left only* / *Right only* puts everything on one controller:
  the stick walks forward and back and turns sideways, holding the stick press aims a teleport (release jumps), B / Y
  opens the radial menu (which then also offers *Edit / Interact*, *Game menu* and *Ping*), A / X talks or jumps, and
  that controller's laser points at every panel.
- In a game, the pause menu's **Accessibility** page repeats Comfort vignette, Stance, One-handed and Recenter, and adds
  captions and HUD text size (the colour filter is for flat screens only). See
  [Making your game accessible](https://docs.theprototype.app/making-your-game-accessible.md#vr-comfort).

## Remapping your buttons

**Settings ▸ VR ▸ Controls** on the desktop, or **Settings ▸ Controls ▸ Remap buttons** in the headset (the **Buttons** tab
of All settings), lists every VR action with its hand and button:

**Move** · **Turn** · **Teleport** · **Radial menu** · **Edit / Interact** · **Game menu** · **Talk / jump** · **Ping** ·
**Drag the world**

**Grab** and **Select / use** are not on the list: they are always either grip and either trigger.

- If you pick a button another action already uses, you get a warning and nothing changes. Choose **Swap them**, or press
  the row again in the headset, to trade places. For example, moving Move to the right hand takes Turn and Teleport over
  to the left stick.
- **Left-handed** mirrors every button to the other hand. **Reset buttons** brings back the defaults.
- Remapping is saved on this device only. Your peers keep their own buttons.
- The [welcome tour](https://docs.theprototype.app/tours.md) names and lights *your* buttons, not the defaults.

!!! note
    The Quest's **≡ menu button** (left hand) is reserved by the system and is not available to web apps, so the radial
    menu uses **B** / **Y** instead.

## Welcome tour

The first time you enter VR on a device, **Welcome to ThePrototype VR mode** walks you through your controllers in eight
short steps; each one moves on when you do what it asks. Replay it from the radial menu's **Settings ▸ Welcome tour**, or
from desktop **Settings ▸ Interface ▸ Tours**. See [Tours](https://docs.theprototype.app/tours.md).

!!! note
    On-device feel (comfort, reach, turning speed) is best judged in the headset. If motion bothers you, start with
    teleport on, **Snap** turning and the **Comfort vignette**, or switch **Stance** to **Seated**.
