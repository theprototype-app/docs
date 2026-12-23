# Timeline (cutscenes)

*New in 1.39.* The **Timeline** is a sequencer for cutscenes and scripted moments. A **sequence** is a set of tracks
laid out over time: camera shots, animation clips, sounds and events for your node graph.

Sequences are part of the scene: they are saved with it, shared live with everyone in the session (late joiners too),
undoable, and they play in exported and published games.

!!! info "Not the Animation timeline"
    The [Animation](https://docs.theprototype.app/animation.md) editor keys **one object's** clips. The Timeline arranges whole clips, shots and
    sounds into a scene-wide sequence.

![The Timeline docked under the viewport, in a small window: the Intro sequence with Camera, Animation, Audio and Event tracks holding a Cam A → Cam B shot, a Door clip, whoosh.wav and a boom event. 1: + Track, which adds a track of any kind. 2: the boom event item.](https://docs.theprototype.app/img/timeline/tracks.webp)
*Figure: The Timeline docked under the viewport.*

1. **+ Track** adds a Camera, Animation, Audio or Event track.
2. An **event** item: it pulses On Sequence Event in the game when the sequence passes it.

## Opening it

- <kbd>Alt</kbd>+<kbd>T</kbd>, or the dock's **+** menu ▸ **Timeline**.
- A toolbar button (the video icon) can be added from **Customize toolbar…** (see [The toolbar](https://docs.theprototype.app/controls.md#the-toolbar)).
- On a phone it opens as a tab of the bottom sheet: **More ▸ Timeline**.
- A [Play Sequence](https://docs.theprototype.app/nodes/playseq.md) node's **Open in Timeline** link jumps to its sequence.

## Sequences, tracks and Properties

*Since 1.65* the Timeline has three panes.

- **Sequences** (left): every cutscene in the scene. Click one to edit it; double-click renames it. The **⋯** button (or
  a right-click) duplicates it, deletes it or grows it to fit its items. **+** adds a new one. A small play mark means
  Autoplay is on, and a loop mark means Loop is on.
- **Tracks** (middle): the transport (start, play, stop, time), snapping, camera previews, **Fit** and **+ Track** sit
  above the tracks.
- **Properties** (right) has two tabs:
    - **Sequence**: Name, Length, **Frame rate** (type 1-120, or pick 24 / 25 / 30 / 60), Autoplay, Loop, and how many
      tracks and items it has. The frame rate is the grid items snap to and the time readout counts in.
    - **Item**: the picked item's fields (start, length, camera / clip / sound / event name, caption). Picking an item
      opens this tab. Clearing the pick puts it away again, unless you opened the tab yourself.

Each side pane hides with its edge tab and can be resized. Every edit is one undo step, and everyone in the session sees
it.

## Tracks

| Track | What an item does |
|---|---|
| **Camera** | A *shot*: everyone watching looks through a [camera object](https://docs.theprototype.app/camera.md#camera-objects) for the item's length. Pick a second camera in **→ glide to** and the view moves from the first camera to the second over the shot, a dolly or pan between two marks, *smooth* or *linear*. A camera driven by a [Camera Rig](https://docs.theprototype.app/nodes/camerarig.md) node follows its target during the shot. |
| **Animation** | Starts one of an object's clips: one you authored in the [Animation](https://docs.theprototype.app/animation.md) editor, or one the model was imported with. |
| **Audio** | Plays a sound from the Explorer, cut at the item's end. |
| **Video** | *New in 1.95.* A video clip or a still picture, shown full-screen for the item's length. See [Cutting video](#cutting-video-titles-and-captions). |
| **Title** | *New in 1.95.* Text drawn over the picture: a title, a lower third, an end card. |
| **Captions** | *New in 1.95.* Subtitle cues, one item per line, shown to everyone with captions on. |
| **Event** | Fires a named event into the node graph. The [On Sequence Event](https://docs.theprototype.app/nodes/onseqevent.md) node pulses. |
| **Property** | *New in 1.58.* Keys one value over time, such as a camera's zoom, roll, focus or aperture. A [Film](https://docs.theprototype.app/film.md) take records these; each key shows as a diamond. *Since 1.82* it can key an object's position, rotation, scale or visibility too, and opens as a [curve](#curves). |

## Building a sequence

1. **+** in the **Sequences** pane adds a sequence. Set its **Length** in **Properties ▸ Sequence**.
2. **+ Track** ▸ Camera / Animation / Audio / Event.
3. **Double-click a lane** to add an item at that time. It picks the selected camera or animated object (or the first
   one); audio takes the first sound in the Explorer. Select the item and finish it in **Properties ▸ Item**:
   time, length, camera(s), object + clip + speed, sound + gain + **caption**, event name.
   An audio clip's **Caption** (one line, up to 200 characters) shows at the bottom of the screen while the clip plays
   for anyone with captions on ([Accessibility](https://docs.theprototype.app/accessibility.md#captions)). *Since 1.92* a caption with no sound is a
   title that everyone watching sees.
4. **Drag** an item to move it; drag its **right edge** to change its length. Items snap to other items' edges, the
   playhead and the frame grid (the magnet button turns snapping off; hold <kbd>Alt</kbd> to drag freely). Each drag is
   one undo step.
5. **Scrub** by clicking or dragging the ruler: the viewport looks through the shot at that moment and animated objects
   take their pose. The eye button keeps your own view instead.
6. **Preview** with ▶ or <kbd>Space</kbd>. A preview is yours alone and does **not** fire graph events. Events fire
   when the sequence plays in the game.

![Scrubbing the Intro sequence at 1.15 s in a small window: the viewport looks through Cam A, half-way into the glide, with the Timeline below. 1: the playhead parked on the ruler. 2: the Previewing Cam A strip.](https://docs.theprototype.app/img/timeline/scrub-shot.webp)
*Figure: Scrubbing at 1.15 s.*

1. The **playhead**, parked at 1.15 s by a click on the ruler.
2. The viewport looks through the **shot camera** at that moment; Exit gives you your own view back.

| Key | Does |
|---|---|
| <kbd>Space</kbd> | Play / pause the preview |
| <kbd>←</kbd> / <kbd>→</kbd> | Nudge the selection one frame (<kbd>Shift</kbd>: 10), or step the playhead |
| <kbd>Home</kbd> / <kbd>End</kbd> | Playhead to the start / end |
| <kbd>K</kbd> | Add an item on the selected track at the playhead |
| <kbd>Delete</kbd> | Delete the selected items |
| <kbd>Esc</kbd> | Cancel a drag, or clear the selection |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select all |
| Wheel / <kbd>Shift</kbd>+wheel | Zoom / pan |

A track's **…** menu renames it, moves it up or down, or deletes it; its speaker button mutes it.

### A camera move in one press

*New in 2.6.0.* Select an object and press **Camera move** in the Timeline's toolbar. Pick **Push in**, **Pull back**, **Orbit**,
**Rise up** or **Follow**, with a length, an easing and, for Orbit, how far round it goes. With nothing selected the move frames
the whole scene. The shot goes in at the playhead with a camera of its own and normal position and rotation keys, so you can edit
every key afterwards. One undo takes it away.

**Follow** keeps its distance from an object that moves in the sequence. If the object has no keys there, the camera is tied to
it instead. It cannot follow motion that is only in a model's bones, such as a walk in place.

**Your own moves.** Animate a camera once, pick its shot and press **Save as my move**. The move is kept around the selected
object, or around the object the camera looks at. It then waits in **Camera move** under **My moves**: it fits the size of
the object you use it on and starts from the side you see. Rename and delete are beside it. Moves are files in your Library,
in the **Camera moves** folder, so you can share them or keep them in a project.

### Smoothing a recorded take

A take filmed by hand wobbles. On a **Property** track, the **…** menu's **Smooth keys** evens out the wobble and keeps
every key at its time, so cuts and markers stay where they were. It is one undo step; press it again to smooth more.

![The Timeline in a small window holding a Film take: two property tracks, Field of view · Film camera and Dutch roll · Film camera, each a row of key diamonds recorded by hand. 1: a key. 2: the track menu with Smooth keys.](https://docs.theprototype.app/img/timeline/property-track.webp)
*Figure: A Film take on the Timeline: the field of view and the roll, keyed.*

1. A **key**: the value the take recorded at that moment.
2. The track menu (**…**) has **Smooth keys**.

From 1.58, a track made by a newer version of the app says *Made with a newer version of the app* and is kept as it
is: it is shared and saved back unchanged, but this version cannot play or edit it.

## Curves

*New in 1.82.* A property track opens as a **curve**, so you can shape how a value moves between its keys right on the
Timeline. Press the curve button (the spline icon) in the track's header, or the track's **…** menu ▸ **Show curve**.
The curve opens under the track and shares the Timeline's time axis, zoom and playhead.

**Make a property track.** Select an object, then **+ Track** ▸ **Animate a property of** *its name* ▸ pick a
property: Position X / Y / Z, Rotation X / Y / Z, Scale, Visible, and a camera's lens values. The first key is the
object's value at the playhead. [Film](https://docs.theprototype.app/film.md) takes make property tracks too (camera position, rotation, lens).

| Do this | How |
|---|---|
| Add a key | Double-click the graph (the time snaps to a frame; hold <kbd>Alt</kbd> to place it freely). Or press <kbd>K</kbd>: it keys the object's value now at the playhead (move it with the gizmo first). |
| Move keys | Drag a key (time and value). The arrow keys nudge: left / right one frame (<kbd>Shift</kbd>: ten), up / down a step of the value. |
| Select | Click, <kbd>Shift</kbd>+click to add, drag on the background to box-select, <kbd>Ctrl</kbd>+<kbd>A</kbd> for all. |
| Shape | Select a key and its handles show. Drag a handle: the key's handles become **Broken** (each side on its own). |
| Mode | Pick a mode for the selected keys: Auto (no overshoot), Auto (smooth through), Aligned handles, Broken handles, Linear, Stepped. |
| Ease | Pick a preset for the stretch after each selected key: Linear, Stepped, Smooth, Ease in, Ease out, Ease in and out, Overshoot, Anticipate, Bounce. |
| Exact numbers | Type the selected key's **Time** and **Value** in the fields beside the graph. |
| Copy / paste | <kbd>Ctrl</kbd>+<kbd>C</kbd> copies the selected keys; <kbd>Ctrl</kbd>+<kbd>V</kbd> pastes them at the playhead, keeping their spacing and shape. |
| Delete | <kbd>Delete</kbd> or <kbd>Backspace</kbd>. |
| Frame | <kbd>F</kbd> frames every key, <kbd>Shift</kbd>+<kbd>F</kbd> the selected ones. |

Every edit is one undo step (a whole drag included), and everyone in the session sees it at once.

- **Rotations** show in degrees and can spin past 360. A pasted rotation lands on the nearest whole turn, so it never
  spins the long way round. A recorded camera rotation (a Film take) shows as three read-only angle curves; you can
  move its keys in time.
- **Position, scale and colour**: a track with three values shows the X, Y and Z curves together; the **X / Y / Z**
  buttons pick which one you edit.
- On a screen under 600 px wide the curve is view-only.
- Clip files (.tpanim) keep the curves of imported animations (cubic glTF clips); the
  [Animation](https://docs.theprototype.app/animation.md) window's own clips still export as samples at 30 frames per second.

## Cutting video, titles and captions

*New in 1.95.* The Timeline can edit a short film as well as a cutscene. Add a **Video**, **Title** or **Captions** track from **+ Track**, and the same sequence mixes camera shots, clips, titles and sound.

### Video clips

- Double-click an empty video lane, or drop a video or picture on it. **Import clip...** in the item's fields brings in an MP4, WebM or MOV (up to 200 MB) or an image and puts it in the Explorer.
- **Fill** crops the clip to cover the screen; **Fit** shows all of it with bars. **Opacity** fades it into what is below.
- **In** is where in the clip the item starts. Hold <kbd>Alt</kbd>+<kbd>Shift</kbd> and drag the item to slip the clip under it.
- **Sound** sets how loud the clip's own sound is.

![The Timeline with three lanes. 1: the Video lane, two clips overlapping where the second one crosses in. 2: the Title lane, a title that fades in. 3: the Captions lane with one subtitle cue.](https://docs.theprototype.app/img/timeline/film-lanes.webp)
*Figure: A short film: a video lane with a crossfade into the second clip, a title lane and a captions lane.*

1. A **Video** lane: the second clip **crossfades** in over the first.
2. A **Title** lane: the title fades in.
3. A **Captions** lane: one subtitle cue.

### Transitions

A transition belongs to the item that **comes in**. Pick it under **How this item comes in**, then set **Over**, its length in seconds.

| Transition | What you see |
|---|---|
| **Cut** | No transition. |
| **Crossfade** | The new clip fades in over the one before it. Clips only, not titles. |
| **Wipe** | The new clip is revealed from one side. |
| **Fade** | The picture comes up from black. For a title, the title fades in. |
| **Dip** | Centred on the cut: the picture dips to black, then comes back with the new item. |

**Fade out** dims the picture, or a title, to black over the item's last seconds.

### Titles

A title has a first line, an optional second line, a colour and a size. A preset sets where it sits and how it looks:
**Title** (centre, large), **Lower third**, **Caption line**, **Corner tag** and **End card**.

### Captions

A **Captions** track holds subtitle cues: text, an optional speaker, a start and a length. Captions show on screen for
anyone who has [Captions](https://docs.theprototype.app/accessibility.md#captions) on.

In the track's **Captions** menu:

![The track menu of a Captions lane, with the Captions submenu open. 1: Export .vtt, with Export .srt and Import .srt / .vtt beside it. 2: Caption the speech in audio clips.](https://docs.theprototype.app/img/timeline/captions-menu.webp)
*Figure: A captions track's menu: Captions has import, export and speech captioning.*

1. **Export .vtt** and **Export .srt** write the track out as a subtitle file; above them, **Import .srt / .vtt** reads one in.
2. **Caption the speech in audio clips** writes the words onto a new captions track.

- **Import .srt / .vtt** reads a subtitle file into the track. **Export .vtt** and **Export .srt** write one out.
- **Caption the speech in audio clips** listens to the audio clips (the selected ones, or all) and writes the words
  onto a new caption track.
- Voice chat can also be subtitled live. The app asks for consent first.

A recording or export can **burn in captions**, so the words are part of the picture. Without that, the **.vtt** file is
offered beside the video.

### Sound mix

- **Fade in** and **Fade out** (seconds) soften the start and end of a sound or clip.
- **Volume here** sets the level at the playhead and adds a volume key there. Add several and the sound follows the
  curve between them. **Clear volume** removes them.
- In a track's **...** menu, **Mark as dialogue** makes that track the voice. Other tracks can then **Duck under
  dialogue** by **Light (50%)**, **Medium (30%)** or **Deep (10%)**, or **Off**, so music drops while someone talks and
  comes back after.
- Tick **sound** in the recording dialog and the export carries the mix: the scene's music and effects, never a
  microphone.

Two people can edit one cut at the same time. Undone timeline edits end up the same for both. The connected AI reaches
the cut, captions and mix through the `timeline` tool.

## Playing it in the game

- **[Play Sequence](https://docs.theprototype.app/nodes/playseq.md)** node (Animation group): wire a trigger in, such as On Click, On Enter, Key Press.
  Actions: *play*, *stop*, *toggle*, *restart*. Every player runs the sequence from the same moment, and each player's
  own view cuts to the shots.
- **Autoplay** (in **Properties ▸ Sequence**): the sequence starts when a player enters Play, and when an exported game
  opens. **Loop** repeats it.
- **[On Sequence Event](https://docs.theprototype.app/nodes/onseqevent.md)** node: pulses when a running sequence passes an event with that name
  (blank = any), or **`end`** when it finishes. Wire it to Play Animation, Set Game State, a Sound.

!!! tip "An intro cutscene"
    Turn **Autoplay** on for the intro sequence, then wire **On Sequence Event** with event `end` → **Set Game State**
    *playing*. The game starts the moment the cutscene ends.

## Style sheets and shot lists

*New in 1.92.* An AI can give your animation a **style**, and write a story as a **shot list** that one call turns
into a sequence. Both are small JSON formats. The AI writes them; you can write, save and reuse them too.

### Style sheets

A style sheet says how every move between two keys plays: its timing, a wind-up before it, an overshoot past the end,
a settle, a squash when it lands, and an arc. It plays on one object's clip or on every property track of a sequence.
The keys you wrote are kept: take the style off and they play as written again.

Three sheets to start from:

**Snappy cartoon**

```json
{"format": "tp-anim-style", "version": 1, "name": "snappy cartoon",
 "feel": "quick starts, a little overshoot, squashes when it lands",
 "timing": {"scale": 0.8},
 "phases": {"anticipation": {"amount": 0.2, "share": 0.15}, "overshoot": {"amount": 0.12},
            "settle": {"share": 0.2, "bounces": 1}},
 "squash": {"amount": 0.25},
 "arc": {"lift": 0.1}}
```

**Heavy and slow**

```json
{"format": "tp-anim-style", "version": 1, "name": "heavy and slow",
 "timing": {"scale": 1.4},
 "phases": {"action": {"ease": "ease-in-out"}, "settle": {"share": 0.3, "bounces": 1, "ease": "ease-out"}},
 "squash": {"amount": 0.05}}
```

**Stop motion**

```json
{"format": "tp-anim-style", "version": 1, "name": "stop motion",
 "timing": {"fps": 12, "holdFrames": 2},
 "phases": {"action": {"ease": "linear"}}}
```

Every field is optional: `{}` plays the keys as written.

| field | default | range | what it does |
|---|---|---|---|
| `name`, `feel` | | | words for you and the AI |
| `timing.scale` | 1 | 0.1 – 10 | stretches every move in time (below 1 is quicker) |
| `timing.holdFrames` | 0 | 0 – 12, whole | holds each pose this many frames, stepped like stop motion |
| `timing.fps` | none | 1 – 120 | the frame rate the held poses count in |
| `timing.stagger` | 0 | 0 – 5 s | in a sequence, each next object starts this much later |
| `timing.minMove` | 0.1 | 0 – 2 s | moves shorter than this are left as they are |
| `phases.anticipation.amount`, `.share`, `.ease` | 0, 0.15, ease-out | 0 – 1, 0 – 0.4 | the wind-up: how far back, its part of the move's time |
| `phases.action.ease` | the key's own | an ease | the main move |
| `phases.overshoot.amount`, `.share`, `.ease` | 0, 0.15, ease-in-out | 0 – 1, 0 – 0.4 | how far past the end, and the swing back |
| `phases.settle.share`, `.bounces`, `.ease` | 0, 0, ease-out | 0 – 0.4, 0 – 4 | smaller swings as it comes to rest |
| `squash.amount` | 0 | 0 – 0.6 | squash and stretch |
| `squash.along` | travel | travel, up, x, y, z | the direction it squashes in |
| `squash.keepVolume` | true | true or false | stretch the other way to keep the volume |
| `arc.lift` | 0 | 0 – 2 | lifts a straight move into an arc |
| `overrides` | | up to 32 | a different sheet for some objects: `{match: {name, tag or uuid}, …fields}`, the first match wins |

An ease is one of `linear`, `smooth`, `ease-in`, `ease-out`, `ease-in-out`, `overshoot`, `anticipate`, `stepped` and
`bounce`, or four numbers like a CSS curve.

**A sheet is forgiving.** A value of the wrong type uses the default, a number out of range is clamped, and a field the
app does not know is kept in the file and ignored. The answer says what it corrected. Only something that is not a JSON
object, or a sheet over 16 KB, is refused.

**Use one yourself.** Save the sheet as a `.json` file in your Library (for example in a `Styles` folder). Then pick it
in the Timeline's **Style** row (**Properties ▸ Sequence**) or in the [Animation](https://docs.theprototype.app/animation.md#style-sheets) window's
**Style** select for a clip. **None** takes it off, and the keys play as written. It is one undo step, and everyone in
the session sees it.

### Shot lists

A shot list tells a story as beats: where it happens, what happens, the camera in words, who does what, a caption and a
sound. One call turns it into a sequence: a "Story camera", a shot per beat (labelled with the beat), the moves and the
captions.

**The brave mouse**

```json
{"format": "tp-shot-list", "version": 1, "title": "The brave mouse",
 "cast": [{"id": "mouse", "from": "find: small grey mouse", "note": "quick, never still"},
          {"id": "spiders", "from": "prefab: Spider", "count": 3}],
 "places": [{"id": "gate", "at": "object: Wall"}, {"id": "yard", "at": [0, 0, 4]}],
 "beats": [
   {"id": "b1", "duration": 4, "place": "yard", "what": "The mouse creeps toward the gate.",
    "camera": {"shot": "wide", "on": "mouse", "move": "slow push in"},
    "action": [{"who": "mouse", "do": "move", "to": "gate", "pace": "slow"}],
    "caption": "Nobody had crossed the gate in years."},
   {"id": "b2", "duration": 3, "place": "gate", "what": "Three spiders drop from the wall.",
    "camera": {"shot": "low", "on": "spiders"},
    "action": [{"who": "spiders", "do": "drop", "from": "top of gate", "stagger": 0.2}],
    "sound": "find: sting"}
 ]}
```

- **Cast**: a uuid or a name, `find:` and some words, or `prefab:` and a prefab's name. Anything the app cannot find
  becomes a labelled **stand-in** box, so the story still plays.
- **Camera**: the shot in words (wide, medium, close, low, top, over the shoulder) and a move (push in, pull out, pan,
  orbit, rise up). The camera also takes `angle` (how far an orbit goes, in degrees) and `ease`. A beat with no camera
  gets a wide shot on its first cast member.
- **Action**: move, drop or jump, with a pace and a stagger.
- A beat with no duration gets 3 seconds.
- A shot list can carry a `style` sheet for the whole sequence.

Like a style sheet, a shot list corrects what it can and says so; only something that is not a JSON object, or a list
over 32 KB, is refused. Writing a new shot list for the same sequence replaces only the tracks the last one made.

## Tours by the AI

*New in 1.92.* An AI can show you around a scene:

- It ranks the best viewpoints of an object or the whole scene, as data, without taking pictures.
- It builds a **tour** as a sequence: stops held on a view, glides between them, and captions at each stop.
- It plays the tour on your screen, and can stop or pause it.
- It can film a sequence to a video in your Library. In your own tab it asks you first; on an agent's own page it films
  at 480p by default.

This is not the editor's own [welcome tour](https://docs.theprototype.app/tours.md).

## On a phone

The Timeline is a tab of the bottom sheet (**More ▸ Timeline**). The controls wrap onto extra rows, and the tracks
scroll under them. On a phone or a touch handheld (folded or unfolded), the Sequences and Properties panes start hidden
and the top bar keeps a sequence picker.

![The Timeline as a tab of the bottom sheet on a folded phone: the controls wrap onto two rows over the four tracks with a narrow name column. 1: the Timeline tab of the sheet.](https://docs.theprototype.app/img/timeline/phone-sheet.webp)
*Figure: The Timeline as a tab of the bottom sheet on a folded phone.*

1. The **Timeline** **sheet tab** in the bottom sheet (More ▸ Timeline opens it).

## Limits

- One view at a time: a sequence's shots replace what that player looks through until it ends (or a later shot cuts
  in); then the previous view comes back.
- Clips a model was imported with start from their beginning, so playing from the middle of the sequence does not start
  them mid-clip.
- A preview never fires graph events, so it cannot change the game state for one player only.
- Scenes with sequences need 1.39 or later to show them; older versions open the scene without its sequences.
- Everyone in a session should be on 1.82 or later to edit curves: an older version reads curve keys without their
  handles.
- Property tracks need 1.58 or later. 1.57 and older show one as an empty Event track, and saving the scene there loses
  its keys.

![The Timeline in the light theme, in a small window: the Intro sequence with its Camera, Animation, Audio and Event tracks, a Cam A → Cam B shot, a Door clip, whoosh.wav and a boom event.](https://docs.theprototype.app/img/timeline/tracks-light.webp)
*Figure: The Timeline in the light theme.*
