---
description: What does not work yet, or works with limits, in ThePrototype 2.5. Plain words, kept up to date with each release.
---

# Known issues

What we know does not work yet, or works only within limits, in **2.5.0**. Each line says what happens and what to do
instead. Fixed issues move to [What's new](whats-new.md). Found something that is not here? Open an issue on
[GitHub](https://github.com/theprototype-app/core/issues).

## Also known in 2.11.1 (not new in it)

- **On a Mac in Chrome, switching the Cinematic view on again takes up to about 5 seconds.** Wait for it; it comes on
  by itself.
- **Rarely, one picture is lost in the Cinematic view** when the scene is saved in the moment a new text appears. The
  next picture is right again.
- **Curly hair seen from very close is slower on a phone** (measured with 2.10.2): about 2.4 ms more per picture than in 2.9.1 (about 53
  instead of 58 pictures a second on an Honor foldable).
- **In VR the background picture of a game's title screen is not drawn.** The scene stays behind the title.
- **In the night street example the street looks dry for the first few seconds.** It turns wet by itself. Play links
  do not show this.
- **An AI cannot load a scene of more than 10,000 objects.** Nothing is loaded for it and it is told so.

Repaired in 2.11.1: an AI that joins a scene of more than 3,000 objects gets it, and a dialogue's talk panel in VR opens
in front of you.

The limits of each release are listed with it in [What's new](whats-new.md). The sections below were written for 2.5.0.

## Working together

- **Mixed versions after the update.** A 2.4 tab and a 2.5 tab still share a session, but the 2.5 fixes for a short
  connection drop and for a host that reloads only work when both sides run 2.5. Ask everyone to reload once.
- **After a short connection drop**, the newest copy wins per top-level object (a group counts as one). Flows, joints
  and animation are not compared, moves made while the simulation or Play runs are not compared, and more than 512
  changed objects in one drop fall back to the older behaviour (the other side's copy may come back). Clear all during
  a drop is undone when the link heals. A guest who reloads only adds what is missing, as before.
- **Limit floods from peers on Strict**: a drop that restores more than about 120 removed objects may need a second
  reconnect before every removal lands.
- **My files in a scene: Only ones I added or shared** covers the running session. A file reference left in a scene
  you saved during an earlier session counts as yours the next time you host it: check the scene's files before you
  host it again with new people. A file you add yourself while guests are linked is asked about once (**Share**). A
  Share question left open for more than 2 minutes lapses; that file stays with you and is not asked about again until
  you reload.
- **A drop longer than about 15 seconds** still ends the session for that person; they rejoin with the invite link.

## AI and agents

- **Agents that work together** is new in 2.5. An agent swaps in a model without asking only once per task, for the
  one object the task names; every other replace or removal asks you. Tasks that read as removing work or changing your
  screen ask you every time, even with the invite's task switch on.
- **Character motions** made by the AI hold up to 40 keys and 20 seconds per clip.
- **Hands-free voice is not on iPhone and iPad yet**: Safari can make the reply quiet or move it to the earpiece while
  the microphone is open. On Android, Bluetooth headphones switch to call quality while hands-free listens.
- **Captions for audio clips** run from the Timeline only; a connected AI cannot start them.

## Building and editing

- **Booleans** give the result the first object's first material. Without the Mesh booleans module, inputs with holes
  give a result with holes (the toast counts them); with the module loaded the result is always closed.
- **Paint by rule** counts only edges inside one mesh, not where an object touches another.
- **Parametric parts**: when a part's mesh was edited by hand, or objects sit parented under it, a recipe change asks
  once before rebuilding it. Its controls are off while someone else holds the part or while the simulation runs.
- **Edit Mesh in VR** opens meshes up to 5000 triangles (faces) and 1600 vertices by default. Larger meshes need a
  higher limit in **Settings ▸ VR**, and editing may then stutter in the headset.

## Views

- **The Cinematic view** draws a few things as plain stand-ins: shader-graph materials and hand-written shaders (their
  base colour), fluid tanks, particle effects, painted terrain layers and jiggle. Gaussian splats are hidden while it
  is on. A note under the Preview pill names the ones in your scene. See [Cinematic view](cinematic-view.md).
- **Rivers in the Cinematic view** now show the moving surface and the edge foam of plain rivers, as the normal view
  does. A river whose own material is hidden shows only its edge foam, in both views.

## For contributors

- Some end-to-end suites only hold against a local build: run against the live site, `lock-search`, `connector-scene`
  and `session-volume-limits` fail on premises of the hosted site (cloud rows, roles), not on a fault in the app.
- A handful of suites are red on a macOS browser host and green on the Linux GPU slots the release battery uses; the
  battery runs them there.
