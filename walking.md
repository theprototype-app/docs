# Walking in Play

A new scene walks with gravity out of the box. Press **Play** and your character stands on the ground, takes steps and
slopes, jumps, falls off edges and is stopped by walls. You do not need a Character Controller node.

The switch is **Configure Scene ▸ Play ▸ Walk with gravity, jumps and steps (no Character Controller needed)**. Older scenes that
never turned it on keep walking as before. To tune speed, jump height or eye height, add a
[Character Controller](https://docs.theprototype.app/build-a-game.md#3-a-character-that-walks).

![Configure Scene ▸ Play, with the switch Walk with gravity, jumps and steps (no Character Controller needed) turned on.](https://docs.theprototype.app/img/walking/walker-switch.webp)
*Figure: Configure Scene ▸ Play in a new scene, where walking with gravity is on.*
## Hidden objects are not in your way

*Since 1.97, a change in behaviour.* Something hidden no longer blocks the walker: a collected pickup, a gate opened by
hiding it, or an object someone deleted lets you walk through, and blocks you again when it is shown.

If a game of yours used an invisible object as a wall, make the wall visible again, for example with a see-through
material (opacity close to 0).

## Eye height

*Since 1.97.* In a **new** scene your feet stand exactly on the ground. A scene you saved earlier keeps the eye height
it had, about 2 cm higher on a flat floor and more on a slope. The next save writes that choice into the file, so the
scene looks the same wherever it is opened.
