# Light Flicker

Makes the connected object's lights flicker like a fire, a candle or a lantern: a light object, or a lantern model with a light inside. Its glowing parts can flicker along.

*Since 2.8.*

**Output:** effect (wire into an [Object Selector](https://docs.theprototype.app/nodes/objectselector.md), or leave it in an object's own flow)

## Inputs

| Handle | Type | Meaning |
|---|---|---|
| strength | number | how deep it dips |
| speed | number | times the flame's own pace |
| level | number | times the light's own intensity; a wired true / false is lit / out |

## Parameters

| Parameter | Default | Range |
|---|---|---|
| kind | `fire` | `fire` (lively and deep), `candle` (calm with a dip now and then), `lantern` (a soft waver) |
| strength | 1 | 0 to 1.5 (0 = steady) |
| speed | 1 | 0.1 to 3 |
| level | 1 | 0 to 10 |
| glow | on | flicker the glowing parts too |

Everyone sees the same flame, and each object flickers at its own beat.

## Practical example

A lantern you light with a click: give the lantern model a **Light Flicker** set to `lantern`, and wire **On Click** into a
**Latch** and the Latch into **level**.
