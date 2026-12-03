# Constraints and IK

*New in 1.75.* A **constraint** makes an object, or one bone or part inside it, follow another object while the scene
runs: it looks at it, copies it, or reaches for it. Constraints are part of the scene: they save with it, and every
person in the session sees the same result. Each computer works the pose out itself from the objects' positions, so a
constraint sends nothing while it runs.

## Add a constraint

Select one object and open **Inspector ▸ Constraints**. Pick a kind from **Add a constraint**:

| Kind | What it does |
| --- | --- |
| **Look at** | Turns the object (or a bone) so one axis points at the target. Pick the **Aim axis** (cameras and lights look down -Z) and the **Up axis** that stays up. |
| **Copy transform** | Copies the target's position (per axis), rotation and scale. |
| **Parent (follow with offset)** | Copy transform that keeps the distance and turn it had when you added it: the object rides along with the target from where it is. **Keep offset** turns this on and off. |
| **Limit rotation** | Keeps the local rotation inside a range per axis (degrees): tick **Limit X**, **Y** or **Z**, then set its min and max. Put it after an IK to stop an elbow bending backwards. |
| **Two-bone IK (arm, leg)** | Bends the two parents of the **Tip** (a hand, a foot) so the tip reaches the target. The **Pole** is an object the elbow or knee points at; without one the joint keeps bending the way it bends now. **Tip turns with the target** also copies the target's rotation onto the hand. |
| **Chain IK (tail, tentacle)** | Bends a chain of **Joints** (2-16) above the tip towards the target. More **Iterations** = closer, slower. |
| **Walk on legs (finds the legs)** | *Since 1.89.* Makes a body with legs walk on them. See [Walk on legs](#walk-on-legs). |
| **Servo (turn or slide to a target)** | *Since 1.89.* Turns or slides a joint to a target angle or length. See [Servos and stroke stops](#servos-and-stroke-stops). |
| **Stroke stop (a piston between two parts)** | *Since 1.89.* Keeps a piston between its shortest and longest length. |
| **Damped follow (ears after a head)** | *Since 1.91.* Follows the target like Copy transform, but trails it by a set lag, like ears catching up after a turning head. |
| **Spring chain (a tail that swings)** | *Since 1.91.* The tip and the joints above it swing from how the object moves: a tail, an antenna. |

![Inspector ▸ Constraints with a Two-bone IK (Tip, Target, Pole, On target) above a Limit rotation on Z from -150 to 0, and Add a constraint at the bottom](https://docs.theprototype.app/img/constraints-and-ik/constraints-section.png)

## What every constraint has

- **Weight** (0-1): how much of the effect is applied. 0 = off, 0.5 = half way.
- **Mute** (eye button): turn it off without losing its settings.
- **Key weight** (the diamond button): adds a key for the weight on the [Timeline](https://docs.theprototype.app/timeline.md) at the playhead (it
  makes a sequence if there is none). Key 0 at one moment and 1 at another to blend an IK in and out.
- **Move up** / **Move down**: constraints run from top to bottom, and an object that is a target is always worked out
  before the objects that use it.
- **Select target** / **Select pole** (crosshair): selects that object so you can move it with the gizmo.

On a model with bones, **Moves** / **Tip** picks the bone; **Target bone** aims at a bone of the target. While the
object is selected, a blue line runs to each target and a dashed orange line runs to each pole (in Edit mode only;
nobody sees them in Play).

The status line under a constraint says what happened in the last frame: **On target**, **Out of reach by 0.25 m**
(the chain is fully stretched), **Pick a target**, **Weight 0** or **Muted**.

## Moving a constrained object

While you drag a constrained object with the gizmo, its constraints let go so you move the pose you set by hand; they
come back when you let go. Saves always keep the pose you set by hand, not the pose the constraints make.

**Keyboard:** <kbd>Tab</kbd> through the section like the rest of the Inspector. Each button has a name and a tooltip,
and the lists open with <kbd>Enter</kbd> or <kbd>Space</kbd> and take the arrow keys.

## From the flow graph

Two nodes in the **Logic** group change a constraint while the game runs:

- [Set Constraint Weight](https://docs.theprototype.app/nodes/constraintweight.md) sets the weight (0-1) of one of the object's constraints. Wire a
  number into it, for example from a trigger and a smooth step, to fade a reach in and out.
- [Set Constraint Target](https://docs.theprototype.app/nodes/constrainttarget.md) points one of the object's constraints at the wired object (the
  hand reaches for whatever the graph picks).

Both are local to each computer like [Set Color](https://docs.theprototype.app/nodes/setcolor.md): every peer runs the same graph, so every peer gets
the same weight and target. When the node stops, the constraint goes back to its own settings.

## Walk on legs

<!-- 65-walk mac-biped-steps -->
*New in 1.89.* **Inspector ▸ Constraints ▸ Add ▸ Walk on legs** finds the legs of the selected body (two-legged
characters, and bodies with four, six or eight legs: a rigged model's bones, or parts you built) and gives each foot an
IK. Then move the body as you like: along a path, as a player, or with physics. Its feet step onto the ground, up
slopes and steps and onto moving platforms, and the body rides its feet. A person-sized walker climbs stairs up to
about 18 cm (60 % of its knee height).

- Tune **stride**, **step height**, **step time** and **tilt**.
- How fast and how high the body goes belongs to whatever moves it (Follow Path, Wander, a player, physics).
- **By distance** (the default) steps each foot when the body has carried it a stride, so the gait is the same on every
  computer. **Same feet for everyone** also plants the feet in the same spots on every computer.
- The **Walk on Legs** flow node switches it on and off, and Claude can set it up too (a bug that crawls, for example).

Older versions keep the constraint as it is and show the legs at rest.

## Servos and stroke stops

<!-- 65-servo -->
*New in 1.89.* A joint can move to an angle. Give it a **Servo** and it turns (or slides) to the target at its speed and
with an ease, and every computer plays the same move. 0° is the pose the joint was built in. A **Stroke stop** keeps a
piston between its shortest and longest length, so the rod never leaves the barrel: put it on the joint that drives the
piston, after its servo.

Two flow nodes in the **Animation** group drive them:

- **Set Joint Target** moves a servo to a target in degrees (or metres for a slide). Speed 0 uses the servo's own speed.
  Wire a trigger and it moves on the pulse; unwired, it follows the value. A flow command is this tab's own and is not
  saved (like Rotate To); a target set in the Inspector, or by Claude, is the saved one. During a game's Pause the servo
  keeps moving.
- **Joint Reached Target** fires when a move ends: the joint arrived, or the stroke stop held it while the move ran out.

Claude can build both, for example an excavator arm with two servos and two pistons.

## Exporting: Bake constraints

A GLTF export normally carries the pose you set by hand. Turn on **Bake constraints** in
[Save options](https://docs.theprototype.app/saving.md#save-options) (under **Scene and GLTF files are made for**) to export the pose your
constraints and IK make right now instead. Scenes (`.tpscene`) and projects (`.tp`) keep the constraints themselves.

## See also

- [Animation](https://docs.theprototype.app/animation.md): clips and keys.
- [Characters and motion](https://docs.theprototype.app/characters-and-motion.md): rigged characters and their clips.
- [Look At](https://docs.theprototype.app/nodes/lookat.md): a flow node that turns an object to face a target while it runs.
