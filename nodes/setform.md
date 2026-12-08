# Set form

*Since 1.97.* Blends a [deformed](https://docs.theprototype.app/deform.md) object to one of its saved forms when a pulse arrives.

## Inputs

| Handle | Type | Meaning |
|---|---|---|
| trigger | event | the pulse that starts the blend |
| object | object | which object; without it, the object whose graph this is |

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| form | rest | a picker of the object's saved forms; **rest** is the undeformed shape |
| seconds | 0.4 | how long the blend takes, 0 to 10 |
| ease | inout | `linear`, `in`, `out`, `inout` or `spring` |

The blend is part of playing: every player sees it, and leaving Play puts the object back to the shape the scene has.
A game cannot leave a squashed crate in your saved scene.

## Practical example

A button that squashes: save a form named *pressed* on the button, wire [On Click](https://docs.theprototype.app/nodes/onclick.md) into **Set form** with
that form, then a [Timer](https://docs.theprototype.app/nodes/timer.md) into a second **Set form** set to **rest**.
