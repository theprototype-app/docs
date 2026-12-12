# Controls

How to move the camera, select and transform objects, and find every keyboard shortcut, on desktop and in VR.

## Parts of this page

This page is the overview. The long sections have their own pages:

- [Selecting objects](controls/selection.md): How picking, box select, groups and the selection set work.
- [The transform gizmo](controls/transform-gizmo.md): Move, rotate and scale handles, snapping, pivots and gizmo styles.
- [The toolbar and keyboard shortcuts](controls/toolbar-and-shortcuts.md): The bottom toolbar, the Settings window link, every keyboard shortcut and the right-click menus.

## Viewport navigation

![The editor with three objects on the floor grid. 1: the selected crate with the Move gizmo on it. 2: the transform tools on the bottom bar: Move, Rotate, Scale and Pivot. 3: the floor grid.](img/controls/viewport-overview.webp){ .shot .fade-l .fade-r .fade-t width="680" height="683" loading=lazy }
/// caption
The 3D view with one object selected.
///

<div class="shot-key" markdown>
1. The **selected** object, with the transform gizmo on it.
2. The **gizmo tools** on the bottom bar: Move, Rotate, Scale and the multi-selection Pivot.
3. The **floor grid**, which fades out with distance.
</div>

[Try it](https://theprototype.app/){ .tryit data-tryit="controls-viewport" }

- **Orbit**: drag with the left mouse button (right-drag also orbits; a quick right-click *tap* opens the context menu instead, when you let go, so a right-drag never opens it).
- **Zoom**: mouse wheel. A two-finger swipe on a trackpad pans instead; see [The mouse wheel](#the-mouse-wheel) if yours does the wrong thing.
- **Fly**: hold <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> to pan on the camera's horizontal plane, <kbd>Q</kbd>/<kbd>E</kbd> to fly down/up, hold <kbd>Shift</kbd> for 3× speed. These keys fly only while the 3D view has the keyboard. If a panel has it, click the 3D view first (see [Keys follow the panel you are in](controls/toolbar-and-shortcuts.md#keys-follow-the-panel-you-are-in)). two settings shape it, in **Settings ▸ Shortcuts ▸ Keymap** and in the viewport menu ▸ **View**: **Fly with WASD**: **Always** (the default) or **Only while holding the right mouse button**, and **Fly direction**: **Level** (the default: W / S stay on the horizontal plane) or **Where I look** (W / S follow the view; Q / E still go straight down and up). The fly direction toggle can be given a key in **Settings ▸ Shortcuts**.
- **Focus**: <kbd>F</kbd> frames the selected object.
- **Camera bookmarks**: save the current view from the right-click menu (**Camera bookmarks ▸ Save current view**), recall with <kbd>Shift</kbd>+<kbd>1</kbd>…<kbd>5</kbd>.

<figure class="shot-figure">
<video class="shot vignette" autoplay loop muted playsinline preload="metadata" width="960" height="590" poster="../img/controls/orbit-zoom-focus.poster.webp" aria-label="A short loop: dragging on the 3D view orbits the camera around the scene, the mouse wheel zooms in, and pressing F with the ball selected frames it.">
<source src="../img/controls/orbit-zoom-focus.webm" type="video/webm">
<source src="../img/controls/orbit-zoom-focus.mp4" type="video/mp4">
</video>
<figcaption>Loop, 5 s: drag to orbit, scroll to zoom, click an object and press <kbd>F</kbd> to frame it.</figcaption>
</figure>

### The mouse wheel

A scroll over the viewport is classified by **what the device is**, not by how big one tick was: a mouse wheel zooms, a two-finger swipe pans, and a pinch zooms. High-resolution wheels (a Steam Deck trackpad in wheel mode, a hi-res mouse on Linux) send tiny ticks that used to be mistaken for a swipe; they zoom now.

If the guess is still wrong on your hardware, pick it yourself: right-click the viewport ▸ **View ▸ Mouse wheel** and choose **Zoom (mouse wheel)**, **Pan (trackpad swipe)** or **Auto-detect**. The same switch is **Settings ▸ Controls ▸ Trackpad gestures**, next to the two-finger pan, pinch zoom and reverse-pan toggles. The first time a scroll pans, a one-time toast points you at that menu.

**Settings ▸ Controls ▸ Wheel diagnostics** shows the last eight wheel events over the viewport: the delta on each axis, the browser's wheel value, and how each one was classified and why. It is there for the odd machine: if a wheel refuses to zoom, copy those rows into a bug report.

## VR basics

Enter VR from the headset button (WebXR). The essentials below get you started; the [VR Guide](vr.md) has the full control and radial-menu map.

- **Radial menu**: press <kbd>B</kbd>/<kbd>Y</kbd> on your menu hand to toggle it (or, in hold mode, hold the button and release over a sector). Its first ring is Objects, Add, Scene, Tools, Redo, Undo, Chat and Settings (every VR setting, the microphone, exit VR); the hub is **Selected** when something is selected.
- **Hand tracking**: hands have no <kbd>B</kbd>/<kbd>Y</kbd>, so **pinch and hold** (about half a second) on the menu hand to toggle the radial menu; a quick pinch stays a normal click.
- **Trigger** points and selects; **grip** grabs and moves objects; gripping with **both hands** grabs the world itself to reposition yourself.
- Floating panels (menu, objects, properties, keyboard, chat…) can be grabbed and repositioned with the grip.

!!! note
    Everything above replicates: selection locks, transforms, notes, pings and draw strokes are all visible to your peers in real time.
