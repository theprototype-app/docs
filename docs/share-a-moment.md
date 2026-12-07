# Share a Moment

*New in 1.68.* While you play, the app keeps the **last 10 seconds** of the game view. When something worth
showing happens — the jump you finally made, the tower falling over — press **F8** and turn those seconds into a
**GIF** or an **MP4** you can download, share or keep.

Nothing is sent anywhere: the moment stays in your browser tab until you make a file of it.

*Since 1.95* the app no longer keeps the last 10 seconds unless you ask it to. By default you start and stop a clip
yourself, as a [take](#record-a-take). To get the last-10-seconds behaviour back, turn on **Recording the last 10 s**
(see [What is recorded, and when](#what-is-recorded-and-when)).

## Share a moment

| Where | How |
|---|---|
| Keyboard | <kbd>F8</kbd> while playing |
| Play bar | the **clapperboard** button beside *Playing* at the top of the screen |
| Game controller | the **View / Select** button (the small button left of the centre) |
| Phone | tap the clapperboard button in the Play bar |

The game keeps running underneath while the preview is open; the pointer is free so you can use the controls.
**Esc** closes the preview and takes you straight back into the game.

## Trim and make the file

1. The preview loops the part you have picked. It starts on the **last 10 seconds** (or all of it, if you have played
   for less).
2. Drag **Start** and **End** to pick the moment: anything from **3 to 10 seconds**. Dragging one handle pushes the
   other along when the moment would get too short or too long.
3. Pick **GIF** (loops anywhere: chats, forums, docs) or **MP4** (smaller, sharper, plays everywhere).
4. Press **Make GIF** / **Make MP4**. The progress bar shows how far it is; **Cancel** stops it.

When the file is ready:

- **Download** saves it.
- **Share…** opens your device's share sheet (phones and some desktop browsers; the button only appears where the
  browser offers one).
- **Copy picture** puts the frame on screen on the clipboard as a picture. Clipboards take pictures, not GIFs or
  videos, so use Download or Share for the moving version.
- **Trim again** goes back to the trim to make another one from the same moment.

In the editor the file is also kept in **Explorer ▸ Recordings**, like a [video export](recording.md).

The file is as long as the part you picked. How sharp it is comes from **Quality** (see [Quality, logo and
sound](#quality-logo-and-sound)); the default is 15 frames per second at up to 640 pixels on its long side (480 on a
phone), small enough to send. Moments use the same encoders as
[Export a Video or GIF](recording.md); for a longer or sharper clip of a scene, use that instead.

## Record a take

*New in 1.95.* A **take** is a clip you start and stop yourself, for when 10 seconds is too short or you want to begin
on purpose.

- Press **Shift+F8**, or the **record** button in the Play bar (a red dot). While it runs the button shows the time so
  far, for example `0:12`. Press it again, or **Shift+F8**, to stop.
- A take lasts **60 seconds at most**. If it hits the time or size limit it ends by itself and
  the preview tells you why.
- When it stops, the same preview opens. The take is trimmed to the part you want, anywhere up to all of it.
- It needs no **Recording the last 10 s** setting. The record button is a person's button: the connected AI cannot
  press it.

![The Play bar while a take is recording. 1: the record button, a red square with the time so far, beside the stop button.](img/share-a-moment/record-button.webp){ .shot width="440" height="90" loading=lazy }
/// caption
A take running: the record button in the Play bar shows the time so far.
///

<div class="shot-key" markdown>
1. The **record** button: press it to start a take, again to stop; it shows the time so far.
</div>

## Quality, logo and sound

In the preview:

- **Quality**: **Small** (480 pixels, 10 frames per second), **Standard** (640, 15, the default) or **High** (960, 30).
  A line under it says what the file will be. The file is never larger than what was captured, and a phone caps the
  size lower.
- **Logo**: **Small logo** puts the logo in the bottom-right corner. **Big label** adds the name of the scene's share
  link beside the logo, so people who see the clip know where it came from: the name it was published under, an
  exported game's title, or the game you opened from its share page. When the scene has no name yet it says
  theprototype.app. **Remove logo** takes it off.
- **Scene sound**: on by default for MP4; a GIF has none.
- A GIF is **20 seconds** at most: for a longer clip, shorten the trim or pick MP4.

![The preview's lower part after a take. 1: Quality, with Small, Standard and High. 2: the line saying what the file will be. 3: Logo, with Small logo, Big label and Remove logo.](img/share-a-moment/preview-rows.webp){ .shot width="688" height="196" loading=lazy }
/// caption
The preview after a take: Quality and Logo, with what the file will be.
///

<div class="shot-key" markdown>
1. **Quality**: **Small**, **Standard** or **High**.
2. A line says what the file will be: its size and frame rate.
3. **Logo**: **Small logo**, **Big label** or **Remove logo**.
</div>

## What is recorded, and when

- **Only the game view**: the 3D picture. Not the editor, the chat, the HUD, other people's voices or your
  microphone.
- **The scene's own sound** (*since 1.82*): an MP4 moment carries the game's music, sound effects and instrument
  sounds, never voices or a microphone. **Scene sound** in the preview is on by default; untick it for a silent file.
  A GIF has no sound.
- **Only while you play.** Leaving Play forgets everything. Opening the preview pauses the recording, so the moment
  does not roll away while you trim it.
- **Not in VR**, and not on a device with little memory (under 4 GB). If keeping the last 10 seconds would slow a
  game down on your device, it switches itself off for the visit.

**Settings ▸ Privacy ▸ Share a moment ▸ Recording the last 10 s** is **off by default** (*since 1.95*) and is a
choice of this device. With it off, nothing is captured until you start a take, so there is no cost while you play.
Turn it on and the app keeps the last 10 seconds as before, for **F8** and the clapperboard button.

## Published games

Players of a **published game** — a play link, an embed on another site, or an exported game — can share moments
only when the game's author allows it. It is **off** by default.

To allow it: open **Configure Scene ▸ Play** and tick
**Players of the published game can share moments (the last 10 s)**. In the editor, everyone who plays the scene can
always share moments.

**Templates ▸ Topple tower** comes with it on, so a game made from it can be shared, moments
included, straight away.

## Limits

- Ten seconds at most, three at least.
- A slow game is recorded as it was drawn: if the game ran at 20 frames per second, the moment shows those frames,
  each held a little longer, so it still plays at the game's real speed.
- MP4 needs a browser that encodes video frame by frame (WebCodecs: current Chrome, Edge, Firefox and Safari);
  elsewhere the MP4 choice is greyed out with the reason, and GIF still works.
- A game that uses the controller's View / Select button for itself still opens the preview with it; use **F8** or
  the Play bar button in such games.
