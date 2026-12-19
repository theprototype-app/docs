# Animation

Give any object a **clip**: a named animation made of keyframes. Open a door, run a lift, spin a turntable, blink a light. Clips are stored with the object, replicate to everyone in the session, play on a shared clock, and export with your glTF.

!!! info "Two different things called animation"
    This page is about animation **you author**: keys you place on a timeline. A model you *import* can also arrive with its own baked clips (a walk cycle from a rigged character); those play from the **Animation** section of the object's properties, and the [Play Animation](https://docs.theprototype.app/nodes/playanim.md) node drives either kind.

    **Imported clips do not start by themselves.** Placing or loading an animated model leaves it still; previewing a clip from the Animation section in Edit plays it on your screen only, without changing the scene. Only ambient pieces from the packs (a banner, a fan, a torch) move on their own, and only in Interact and Play. Animated pack items carry a small ▶ badge in the Explorer.

## Opening the timeline

Select an object, then open the **＋ Animation** tab. It sits with Flow and the UV editor in the bottom dock, and the dock's **Undock** button (right end of the tab strip) takes it out as a floating window.

The window has three parts:

| Part | What it is |
|---|---|
| **Clip list** (left) | Every clip on the selected object. **Add** creates one; the ✎ renames; drag the divider to resize the list. |
| **Timeline** (centre) | The keys themselves: a *dope sheet* of channel rows, or a *graph* of curves. |
| **Navigator** (above the timeline) | The whole clip at a glance, with the visible window as a thumb. Drag it to pan. |

## Clips, channels and keys

A **clip** owns a length, a loop mode (*once*, *loop* or *ping-pong*) and any number of **channels**. A channel is one animatable property; **Add channel** lists the ones that apply to the object you picked:

| Group | Channels |
|---|---|
| **Transform** | `pos.x/y/z`, `rot.x/y/z`, `scale` (uniform) or `scale.x/y/z` |
| **Visibility** | `visible`, a *stepped* channel: it holds its value until the next key instead of fading |
| **Look** | `opacity`, `color.r/g/b`, `metalness`, `roughness`, `Emission` |
| **Lights** | `light.intensity` |
| **Camera** | **Field of view** (`camera.fov`, in degrees), on a perspective [camera object](https://docs.theprototype.app/camera.md#camera-objects); *new in 1.59* |
| **Deform** | a row per saved [form](https://docs.theprototype.app/deform.md#forms) (how strongly it is on) and X / Y / Z rows for control points you picked or moved, on a deformed object; *since 1.97* |

A **key** is a value at a time. Click a channel row at the playhead to add one; drag it to move it; <kbd>Del</kbd> removes the selection. Whatever you change (adding a channel, typing a value, retiming, moving a marker), the object re-poses straight away, so you see the result without touching the timeline.

!!! tip "Rotation turns around the object's origin"
    A door swings on its hinge only if its **origin** sits on the hinge. Set it from the object's properties (*Transform ▸ Origin*) before you key the rotation, and the animation follows it.

!!! note "Emission needs a colour"
    Emission is a *strength* multiplied by an emission colour, and a default material's is black, so turning the strength up alone would light nothing. The properties panel has one **Emission** block with both Strength and Colour; leave the colour alone and the object glows in its own.

A character's clip file (`.tpanim`, VRMA, glTF) can be edited here as keys too: **Edit as keys** in its clip tools,
then **Save as clip file** ([Edit as keys](https://docs.theprototype.app/characters-and-motion.md#edit-as-keys), *since 1.89*).

### Movements play from where the object is

A position channel is stored as an **offset from its first key**, not as an absolute place in the world. Move an object after animating it and the clip runs from its new home: a door authored at the origin opens wherever you later put it, and a lift you drag up one floor still travels the same distance from there.

Rotation, scale and the look channels are absolute. Only position works this way, because it is the one people move.

### A clip changes only what it keys

*Since 2.3.1.* A playing clip drives only the channels it has keys for. A clip that keys position or rotation leaves the
colour, metalness, roughness and glow alone, so a recolour while it plays stays. A move, turn or resize typed in the
Inspector, or made by the connected AI, after a clip stopped is kept, shows in the scene list and is saved, and a scene
saved while a clip plays keeps your latest colour. When a playing clip keys what the AI edits, its answer says so
(`drivenByClip`).

!!! warning "This changed in 1.5.0"
    Clips saved before 1.5.0 are read the same way, so a movement authored in an older version now replays relative to the object's current position instead of snapping back to where it was keyed. For most scenes that is the behaviour you wanted. If a clip depended on returning to a fixed spot, re-key it where it belongs.

## The transport

| Control | Does |
|---|---|
| **Play** (▶) / **Pause** (❚❚) | Play or pause **on every peer** |
| **Play backwards** (◀) | Play backwards from the playhead. Press it again to pause where you are |
| **Stop** | Stop and return to where playback started |
| **To start** / **To end** | Jump to the start / end of the clip |
| **A** / **B** | Set the loop start / end. Playback stays inside that window while you work on one part |
| **Speed** | Playback rate. It changes nothing in the data |
| **Fit** | Frame the whole clip |

## Timing: three separate things

These are deliberately not the same control, because collapsing them means giving a door more room silently makes it slower:

| You want | Use |
|---|---|
| The clip to be **longer or shorter** (keys stay where they are) | the clip **length** field |
| The movement itself **stretched or squashed** | **Retime**: scales every key time |
| It to **play** faster or slower, changing no data | the **speed** control |

Each clip also has its **fps** (what its key times mean, and the grid the arrow keys step on) and an optional **step**, which samples the clip on a coarser grid for a deliberately stepped, "on twos" look.

## Animate this

*Since 2.3.0.* Right-click (or long press) a value in the Inspector and pick **Animate this**. It adds a key at the object's playhead
with the value it has now, and the Animation window opens in the bottom dock at that track. It works on Position,
Rotation and Scale (the whole row, or one axis from its box), Color, Opacity, Roughness, Metalness, Emission strength
and a light's Intensity. A connected AI keys the same channels with `key_object` and reads them with `list_clips`.

## The dope sheet and the graph

Switch with the sheet / graph toggle:

- **Dope sheet**: one row per channel, keys as diamonds. Best for timing.
- **Graph**: the actual curves. Best for *how* a movement feels.

In the graph, each key carries the **easing** of the segment that follows it. Drag its tangent handles right on the curve, or type the numbers in the pad. Handles are allowed to overshoot past the value. That overshoot is what makes a bounce read as a bounce.

## Selecting and editing keys

| Action | How |
|---|---|
| Select | Click a key; **Shift+click** adds |
| Box / lasso select | Drag on an empty part of the plot (the toolbar switches which) |
| Add the key under the playhead | <kbd>Ctrl</kbd>+<kbd>Space</kbd> |
| Drop the selection | <kbd>Esc</kbd> |
| Move / scale the selection | <kbd>1</kbd> / <kbd>2</kbd>, then <kbd>Shift</kbd>+arrows (X = time, Y = value) |
| Grab with the pointer | **Middle-click**: the keys follow the cursor, click or <kbd>Enter</kbd> commits, <kbd>Esc</kbd> puts them back |
| Copy / paste / duplicate | <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>V</kbd> / <kbd>D</kbd> |
| Mirror in time | <kbd>M</kbd> |
| Delete | <kbd>Del</kbd> |

The clipboard is held **by channel** and relative to the earliest key copied, so a paste works across clips and across objects, creating any channel the target is missing.

## Navigating

| Action | How |
|---|---|
| Step the playhead by a frame | ← / → (<kbd>Ctrl</kbd> ×10, <kbd>Shift</kbd> ×100) |
| Jump key to key | <kbd>Alt</kbd>+← / → |
| Zoom | Wheel (up = in), or the ± buttons |
| Pan | Right- or middle-drag, <kbd>Shift</kbd>+wheel, or the navigator thumb |

## On a phone

Since 1.30 the Animation window fits a phone (and any window narrower than 640 px): it shows one pane at a time:
**Channels**, **Timeline**, **Key** or **Clip**, from a switch in its header. Drag keys and easing handles with a
finger, two fingers pan and pinch-zoom the timeline, and a long press opens the key or plot menu (the right-click
menu on a desktop). Tool rows that do not fit scroll sideways. The Graph view has finger-sized tangent handles, so you
can shape a curve's easing by dragging them.

## Curves in VR

*Since 2.3.0.* In a headset, **Selected ▸ Curves** (with one object that has keys selected) opens a panel in front of you: one lane per
channel with its curve, its keys and the playhead. It follows playback and edits as they happen. It is view only; edit
curves in the Animation window on a computer or phone.

## Auto-key

Switch **Auto-key** on and posing the object records it: drag the gizmo or type a number in the properties panel and a key lands at the playhead, creating the channel if it does not exist yet. Switch it off and the object goes back to being just an object.

On a [deformed](https://docs.theprototype.app/deform.md) object, letting go of a control point writes its keys too (*since 1.97*).

Material edits count as posing. Pick a colour, drag Roughness or Metalness, change Emission. The key lands as you make the change, so you can work entirely in the properties panel and watch the channels appear.

If **Auto-key** is on and the object has no clips at all, the first change you make creates one and tells you it did.

## Presets

**Door**, **Drawer**, **Elevator**, **Turntable**, **Pulse** and **Blink out** drop a finished clip onto the selected object, a starting point you then retime and re-ease. Door and Drawer expect a sensible **origin** (see the tip above).

## Style sheets

*New in 1.92.* A **style sheet** says how every move between two keys plays: timing, a wind-up, an overshoot, a
settle, squash and an arc. Save one as a `.json` file in your Library, then pick it in the clip row's **Style** select.
**None** takes it off, and the keys play as you wrote them. The keys you wrote are kept underneath, so nothing is lost.
An AI can write a sheet, read one out of a clip you animated, and put it on another object. The format, three sheets to
start from and every field are in [Style sheets and shot lists](https://docs.theprototype.app/timeline.md#style-sheets-and-shot-lists).

## Markers

Name a moment inside a clip (*"footstep"*, *"latch"*, *"dust"* ) and the [Animation Marker](https://docs.theprototype.app/nodes/animmarker.md) node fires as the playhead crosses it, on every peer. Add one at the playhead from the marker row; double-click to rename; ✕ removes it.

Markers ride with the clip, so they save, replicate and undo with it.

## Onion skin

Switch **Onion skin** on to see faint ghosts of the object at the keys either side of the playhead, the classic way to judge spacing. It is a local view setting: your peers do not see your ghosts. A ghost that would land exactly on the object hides itself, so a clip driving only colour or opacity does not read as a second solid copy.

## Everyone sees the same thing

Both halves replicate. The **data** (clips, keys, markers) syncs latest-wins, and the **transport** (which clip is playing, from when, at what speed, inside which A/B window) rides the session's synced clock, so every peer evaluates the same pose at the same moment. Someone joining late receives all of it.

Every gesture is **one undo step**: a drag of twelve keys undoes as one, not twelve.

## Driving clips from the flow graph

| Node | Does |
|---|---|
| [Play Animation](https://docs.theprototype.app/nodes/playanim.md) | Play, stop, restart or toggle a clip. Wire *On Click* to it and a door opens for everyone who sees it clicked |
| [Animation Finished](https://docs.theprototype.app/nodes/animfinished.md) | Pulses when a *once* clip reaches its end. Hand off to a sound, a counter, or the next door |
| [Animation Marker](https://docs.theprototype.app/nodes/animmarker.md) | Pulses as a named marker passes |
| [Animation State](https://docs.theprototype.app/nodes/animstate.md) | Reads progress, playing, position, duration or remaining as a number |

To put several clips, camera shots and sounds into one cutscene, arrange them on the [Timeline](https://docs.theprototype.app/timeline.md) and
start it with [Play Sequence](https://docs.theprototype.app/nodes/playseq.md).

## Saving and export

Clips are part of the object, so they travel in your `.tpscene` files and autosaves. Saving a **glTF** samples every clip into real keyframe tracks, so other tools play them back. Since 1.59 that includes the look channels too:

| Channel | Leaves in the glTF file as |
|---|---|
| Position, rotation, scale | ordinary glTF animation |
| Opacity, colour, metalness, roughness, Emission | the material's own values, through `KHR_animation_pointer` (Emission as `KHR_materials_emissive_strength`) |
| Visible | `KHR_node_visibility`, through `KHR_animation_pointer` |
| Light intensity | the light (`KHR_lights_punctual`), through `KHR_animation_pointer` |
| Field of view | the camera, through `KHR_animation_pointer` |

- **Camera objects export as real glTF cameras**, with their field of view (or orthographic size), clip planes and
  framing, so a viewer can look through them, and a field-of-view clip has something to drive.
- A viewer needs **`KHR_animation_pointer`** support to play the look channels (and `KHR_node_visibility` for
  visibility). One without it still opens the file: the model moves, and its look just holds still. In the Animation
  window, hover a look channel's name to see the same note.
- **For Quest / web** ([Optimize for](https://docs.theprototype.app/publish-export.md#optimize-for-quest-web)) leaves the look channels out and says
  so; a full-quality glTF keeps them.
- **Re-importing the file does not bring look animation back**: the app reads the movement, not the pointer channels.
  Keep the `.tpscene` as your working file.
- Exporting **several objects** at once keeps every object's movement (before 1.59 such an export kept none).
