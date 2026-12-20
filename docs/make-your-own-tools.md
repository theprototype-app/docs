# Make your own tools

A **scene panel** is a small tool window you build for *your* scene: a "Tree tool", a "Lighting rig", a "Wave spawner". It has sliders, toggles and buttons, and a short script that runs when you press a button. Panels are for editing only: they close when you press Play and are left out of exported games.

## Try the example

1. Open the app menu and choose **Scene panels**.
2. Press **Add example: Tree tool**. A window opens with *How many trees*, *Spread* and a **Scatter trees** button.
3. Press **Scatter trees**. The trees appear as **one undo step**, and the history says "Tree tool: scattered 12 trees".

**New panel** starts the same kind of tool with a "Make boxes" button, ready to change.

## What a panel is

A panel is a layout plus a script:

- The **layout** is a list of controls: slider, number, select, toggle, colour, text, text area, button, image, file list, progress, status line and table. Labels are plain text.
- The **script** runs when a button is pressed or a control changes. It gets `event` (which control, what kind), `values` (the controls' current values), `scene`, `panel` and `rand()`.

```js
if (event.control === 'scatter') {
  for (let i = 0; i < values.count; i++)
    scene.create({ kind: 'cone', name: 'Tree ' + (i + 1),
      position: [rand() * 20 - 10, 1, rand() * 20 - 10] });
  panel.log('scattered ' + values.count + ' trees');
}
```

What a script can do to the scene:

| Call | Does |
|---|---|
| `scene.find(name)`, `scene.selected()` | read a copy of an object (name, position, rotation, scale) |
| `scene.create(spec)` | add an object, as the Add menu would |
| `scene.copy(name, {position, rotation, scale, name})` | duplicate an object |
| `scene.move(name, {position, rotation, scale})` | move, turn or resize an object |
| `scene.remove(name)` | remove an object |
| `panel.set(id, value)`, `panel.status(text)`, `panel.log(text)` | change a control, set the status line, write the history line |

A script cannot reach the network, the page or anything outside the scene. One press makes at most 200 changes and may remove at most 10 objects.

## Pin a panel to the toolbar

In a panel you made yourself, press the pin in its header. Then place the optional **Scene panels** button on the toolbar (**Customize toolbar**, or the **+** list). It opens and closes all your pinned panels together; with none pinned it opens the Scene panels list.

## Save, share and reuse

- A panel is saved **in the scene** and sent to the people editing it with you. Viewers see it, read only.
- The save icon in a panel's header saves it as a `.tppanel` file in the Explorer. Open the file in another scene to add the panel there.

## Panels from other people

A panel that arrives with a script from someone else (a room, a scene file, a `.tppanel`) shows **Scripts are off** with **Allow** and **Not now** inside the panel. Nothing runs until you press **Allow**, because a press runs the script **as you**. If someone changes the panel afterwards, its scripts are off again. **Settings ▸ Privacy ▸ Panels you allowed** lists what you allowed, with **Revoke**.

The app's own "Scene panel" mark in each window's header cannot be changed by a panel.

## On a phone and in a headset

- On a phone a panel opens as a **bottom sheet**.
- In a headset the panel is a board in front of you. Point the laser at a button and pull the trigger. Panels whose scripts are off are shown, but their buttons do nothing.
