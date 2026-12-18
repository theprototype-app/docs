# Set Look Preset

Blends your view to a named look when a pulse arrives, in Play. A look comes from the scene's own looks, then the
project's `global.tpenv`, then a built-in preset such as Night. See [Look files](https://docs.theprototype.app/camera.md#look-files).

**Output:** effect

## Inputs

| Input | Type | Meaning |
|---|---|---|
| trigger | event | when to blend |

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| look | (empty) | the look's name, such as *Dusk* |
| blend | 1 | seconds to blend from the look now, 0 to 60 |

The trigger is shared, but each player blends their own view, and only while in Play. The authored look is not changed
and comes back when Play ends.

## Practical example

An [On Game State](https://docs.theprototype.app/nodes/ongamestate.md) pulse when the round ends into **Set Look Preset** with *Night* and a blend of 4: the
evening falls over four seconds for everyone who is playing.
