# Deform

*Since 1.97.* Deform bends, squashes or twists an object **without editing its mesh**. A box of control points (a
*lattice*) sits around the object; moving a point pulls the surface near it. It works on a shape, a group, and an
imported or animated model.

The wireframe view, the selection outline, shadows, clicking on the object, **Frame** and array copies all follow the
bent shape, also on a subdivided object. Physics colliders keep the undeformed shape until you apply it.

## Add a deform

1. Select one object.
2. In the [Inspector](https://docs.theprototype.app/interface.md), open **Deform** and press **Add deform**. The object gets a lattice of
   3 × 3 × 3 points. Nothing moves yet.

Lights, decals and splats have no Deform section. For anything else that cannot be bent, the section says why.

![The Inspector's Deform section: points per axis, Smooth, the preset shapes with Twist chosen, amount and axis, the Edit points, Reset, Apply and Remove buttons, and the Forms list.](https://docs.theprototype.app/img/deform/deform-section.webp)
*Figure: Inspector ▸ Deform on a box twisted with the Twist preset.*
| Control | What it does |
|---|---|
| **Points X / Y / Z** | 2 to 5 control points along each axis. More points give finer control; the shape is kept. |
| **Smooth** | On: one smooth curve through the points. Off: straight between neighbours. |
| **Preset shape** | **Squash**, **Stretch**, **Bend**, **Twist**, **Taper** or **Skew** |
| **Amount** | How strong the preset is: 0.3 is 30 % of the size; for bend and twist, 1 is a quarter turn |
| **Axis** | The axis the preset works along |
| **Edit points** | Shows the control points. Click or tap a dot, then drag the gizmo. One drag is one undo step. **Done** closes it. |
| **Reset** | Every point back to rest. Saved forms are kept. |
| **Apply** | Turns the bent shape into the mesh and removes the lattice, as one undo step, for everyone in the session |
| **Remove** | Takes the lattice off; the mesh is as it was |

An animated model cannot be applied, because the scene keeps its original file. Its deform stays live.

## Forms

A **form** is a shape saved under a name, such as *squashed* or *open*. Every lattice has the form **rest**, the
undeformed shape.

1. Shape the object, type a name under **Forms** and press **Save form**. Saving under an existing name replaces it.
2. Press a form's name to blend to it. **Blend** sets the seconds (0 is at once) and **Easing** how the blend speeds up
   and slows down.
3. The pencil renames a form, the bin deletes it.

Timeline keys that use a form's old name stop moving it after a rename.

## Forms on the timeline

The [timeline](https://docs.theprototype.app/timeline.md) of a deformed object offers a row for each saved form (how strongly the form is on) and
X / Y / Z rows for control points you have moved or picked. With **REC** on, letting go of a control point writes a key.

In a flow graph, the [Set form](https://docs.theprototype.app/nodes/setform.md) node blends an object to a form when a pulse arrives.

## With an AI

A [connected AI](https://docs.theprototype.app/ai/build-with-an-agent.md) can add a deform, shape it, save and blend forms, and key them on the timeline. It can
give position keys as places in the scene (the default) or as offsets from where the object stands.

## Older versions

- **In a session:** someone on 1.96 or older joins and works as usual, but sees the plain mesh and does not see your
  lattice edits. Their copy keeps the lattice and saves it back untouched. While they are connected the section says so,
  and **Apply** waits until everyone is on 1.97.
- **In files:** 1.96 and older open a scene with a deformed object, draw the plain mesh and save the lattice back
  untouched.
