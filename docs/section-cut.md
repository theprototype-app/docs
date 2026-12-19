# Section cut

*Since 2.3.1.* A section cut is a plane through the scene that hides everything on one side of it, so you can look
inside a building, a machine or a model without taking it apart.

## Add a cut

**Add ▸ Section cut** puts a cut in the scene. Move and turn it with the gizmo like any object; its arrow points at the
side you keep. Several cuts can work together: what any of them hides stays hidden.

**Properties ▸ Section cut** has:

- **On**: switch the cut on or off without deleting it.
- **Flip side**: keep the other side.
- **Players can slide it in Play**: gives players a slider for this cut (see below).

Cuts are saved with the scene and everyone in the session sees them. Only editors can change them.

## In Play

In Play, and on a shared play page, a cut with **Players can slide it in Play** gets a slider. It moves the cut along
its arrow on the player's own screen only: it is never saved or sent to anyone else.

!!! note "For now"
    The cut face is open: you see into the objects, there is no cap over the cut.

## With your AI app

The connected AI can do the same: `create_objects` takes `kind: "section_cut"`, and `update_objects` sets
`sectionCut.on`, `sectionCut.flip` and `sectionCut.visitors`.
