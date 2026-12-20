# Colliders

Physics never collides your triangles. It collides a simple stand-in (a **collider**) that is fast to test and
forgiving: a box, a sphere, a capsule, a convex skin, a handful of convex pieces you build yourself, or (for scenery
that never moves) the object's own triangles. Picking the right
one is the difference between a ball that rolls and a ball that slides like a crate. This page covers every collider
setting; for running a simulation, gravity, joints and grabbing see [Physics & Simulation](https://docs.theprototype.app/physics.md).

## Where the settings are

Select an object and open **Properties ▸ Physics**:

![A torus knot selected beside its Physics properties: Body Dynamic, Mass, Material, Bounciness, Friction, Collider set to Convex hull and Show collider ticked, with the green hull wireframe drawn round the knot. 1: the Collider choice. 2: Show collider. 3: the collider wireframe.](https://docs.theprototype.app/img/colliders/physics-section.webp)
*Figure: The Physics section of an object's properties.*

1. The **Collider**: the simple shape physics tests instead of your triangles.
2. **Show collider** draws it as a green wireframe, on this device only.
3. The **hull** wraps the knot: holes and dents are filled in.

| Row | Options / range | Default |
|---|---|---|
| **Body** | Auto (scenery) · Static · Dynamic | Auto (scenery) |
| **Mass** (Dynamic only) | 0.1 – 100 kg | 1 |
| **Material** | Custom · Ice · Rubber · Wood · Metal | Custom |
| **Bounciness** | 0 – 1 | 0.3 |
| **Friction** | 0 – 2 | 0.5 |
| **Collider** | Box · Sphere · Capsule · Cylinder · Cone · Convex hull · Exact mesh (static) · Custom (edit…) | inferred from the shape (below) |
| **Decompose** | max pieces 2 – 16 · **Run** | See [Decompose](#decompose-concave-dynamic-bodies) |
| **Group** | Default · A · B · C · D · Water | Default. See [Collision groups](#collision-groups) |
| **Collides with** | the same groups + Player | all |
| **Sensor** | no collision, fires On Enter / On Exit | off |
| **Lock rotation** (Dynamic only) | X · Y · Z | off |
| **Lock position** (Dynamic only) | X · Y · Z | off |
| **Gravity scale** (Dynamic only) | −5 – 5 | 1. How strongly gravity pulls this body: 0 floats in place, below 0 rises |
| **Drag** (Dynamic only) | 0 – 5 | the scene's drag. It slows its movement over time |
| **Spin drag** (Dynamic only) | 0 – 5 | the scene's spin drag. It slows its spinning over time |
| **Floats** (Dynamic only) | Auto · Foam · Cork · Wood · Ice · Rubber · Stone · Metal · From mass ÷ volume · Off | Auto. See [Things float](https://docs.theprototype.app/physics.md#things-float) |
| **Show colliders (this device)** | draws the collider as a wireframe | off |

With several objects selected, every change applies to all of them as **one undo step**. Everything here replicates and
saves with the scene, except *Show collider*, which is only for you.

**Body**: *Auto (scenery)* and *Static* never move. Things land on them and bounce off them. *Dynamic* falls and
collides. An Auto or Static object that the flow graph animates (a [Path Patrol](https://docs.theprototype.app/nodes/pathpatrol.md) platform, a
[Spin](https://docs.theprototype.app/nodes/spin.md) paddle) becomes a **moving platform** automatically: it pushes dynamic bodies, and a player
standing on it is carried along.

## Collider shapes

| Shape | Best for |
|---|---|
| **Box** | crates, walls, floors, anything boxy. The fastest, and the fallback for everything |
| **Sphere** | balls; they roll |
| **Capsule** | characters and posts. Rounded ends slide off edges instead of catching |
| **Cylinder** | barrels, columns, wheels |
| **Cone** | cones and spikes |
| **Convex hull** | irregular shapes: a skin shrink-wrapped around the mesh. Exact for ramps, gems and rocks; it seals over any opening (a bowl becomes a lump) |
| **Exact mesh (static)** | concave **scenery** such as an arch, a pool or a tunnel: the object's own triangles ([below](#exact-mesh-colliders)) |
| **Custom** | anything concave that moves, such as an L-shape, a frame or a chair: several convex pieces you build or [decompose](#decompose-concave-dynamic-bodies) (below) |

Primitive colliders are sized from the object's own extents and **follow its rotation**. A tilted box collides as a
tilted box, a rotated ramp is really a ramp.

**The default is inferred from the object**, so most objects need no choice at all:

| Object | Default collider |
|---|---|
| Sphere · Cylinder · Capsule · Cone | the matching shape |
| Arch, Corner (Auto or Static body) | Exact mesh |
| Torus, Torus knot, the polyhedra, Lathe, Tube, Wedge, Stairs, and a Dynamic Arch or Corner | Convex hull |
| everything else (cubes, imported models, groups) | Box |

Stairs keep the ramp-like hull, so things slide up them smoothly; pick **Exact mesh** for real steps.

**Limits.** A convex hull works on a single mesh of up to 5000 vertices; a denser mesh (and **any group**) falls back
to a box. When a collider looks wrong, turn on *Show collider* first: a fallback box is nearly always the answer.

## Groups: one shape per part

*Since 2.3.2.* A new group gets one physics shape per object in it, each by that object's own shape: a ball stays a ball
and a wall keeps its doorway. Before, a group got one box around everything, which walled in a square covered by
banners. A scene built inside one group is now walkable.

**Properties ▸ Physics ▸ Collider** on a group offers **Per part**. Pick **Box** to get one box around the group on
purpose. Groups in scenes saved before 2.3.2 keep their one box until you pick **Per part**. A dynamic group shares its
mass between its parts by their size.

The connected AI does the same with `collider: "compound"` on `set_physics` and `update_objects`. Groups it makes are
per part.

## Exact mesh colliders

**Collider ▸ Exact mesh (static)** makes the object's own triangles its collider, so concave scenery behaves as it looks:
a ball rolls through an arch's opening, falls into a pool or a tank, drives through a tunnel. The choice is shown only
while **Body** is *Auto (scenery)* or *Static*. A group (an imported model) is merged into one mesh. Static **Arch** and
**Corner** blocks use it automatically.

![A static arch with an exact mesh collider: the green wireframe follows the arch's opening, so a ball can roll through it. 1: the opening, kept by the exact mesh.](https://docs.theprototype.app/img/colliders/exact-mesh.webp)
*Figure: An arch with an exact mesh collider.*

1. The **opening kept**: an exact mesh's wireframe follows every face of the arch.

**Limits.**

- Static and kinematic bodies only. A **Dynamic** body that asks for it gets its convex hull instead, and a toast says
  why. Use [Decompose](#decompose-concave-dynamic-bodies) for a concave object that moves.
- Up to 20 000 triangles. A denser mesh falls back to a box, and the toast gives the reason.
- Contacts against a mesh are one-sided, so a very fast, thin body can pass through a thin wall. Turn on
  **Configure Scene ▸ Physics ▸ Defaults (advanced) ▸ Continuous collision** if that happens.
- The [Collider](https://docs.theprototype.app/nodes/collider.md) node (`trimesh`), the [AI assistant](https://docs.theprototype.app/ai/assistant.md) and a pack item's collider hint
  accept it too.

## Decompose: concave dynamic bodies

A dynamic object can't use an exact mesh, and its convex hull seals every opening. **Decompose** splits the mesh into
convex pieces for it:

1. Select the object and open **Properties ▸ Physics ▸ Decompose**.
2. Set the **maximum pieces** (2 – 16; remembered on this device) and press **Run**.
3. After about a second (it runs in the background) the pieces are saved as the object's **Custom** collider.

A dynamic arch, cup or U-shaped crate now keeps its openings. One undo restores the previous collider, and the result
replicates to everyone. Fine-tune it afterwards with **Edit collider…** ([below](#custom-compound-colliders)). In VR it is
**Decompose (auto)** in the [collider editor](#editing-a-collider-in-vr).

![The same arch, dynamic, after Decompose: its collider is a handful of convex pieces drawn as green wireframes, and the opening stays open. 1: one convex piece.](https://docs.theprototype.app/img/colliders/decomposed.webp)
*Figure: The same arch decomposed into convex pieces.*

1. Each **convex piece** is a simple hull; together they keep the opening.

The result has to fit the custom-collider budget (about 400 points). Pieces past it are dropped, and the toast says so.

## Collision groups

**Properties ▸ Physics ▸ Group** puts an object in **Default**, **A**, **B**, **C**, **D** or **Water**. **Collides with**
ticks which groups, and whether the **Player**, it collides with. Everything starts in Default and collides with
everything, so existing scenes behave exactly as before.

Recipes:

- **Ghost wall**: Group **A**, untick **Player**: the player walks through it, crates do not.
- **Projectile barrier**: Group **B**, collides with **B** only. Put your projectiles in **B** too: they stop at the
  barrier, and everything else passes through it.
- **Water / trigger**: anything in the **Water** group is a pass-through trigger that still fires
  [On Enter](https://docs.theprototype.app/nodes/onenter.md) and [On Exit](https://docs.theprototype.app/nodes/onexit.md). [Water](https://docs.theprototype.app/water.md) volumes are in it by default, so bodies
  fall **into** water instead of landing on it; the floating comes from the water itself
  ([Things float](https://docs.theprototype.app/physics.md#things-float)).

The [Collider](https://docs.theprototype.app/nodes/collider.md) node has a `group` parameter; `inherit` keeps the Properties choice.

## Materials: bounciness and friction

**Material** sets bounciness and friction together, so you pick a feel instead of two numbers:

| Material | Friction | Bounciness | Feels like |
|---|---|---|---|
| **Ice** | 0.02 | 0.05 | slides forever, dead on landing |
| **Rubber** | 0.9 | 0.85 | grippy and bouncy |
| **Wood** | 0.55 | 0.25 | the everyday default feel |
| **Metal** | 0.3 | 0.1 | slick and heavy |

Move either slider afterwards and the dropdown reads *Custom*. **Configure Scene ▸ Physics ▸ Defaults (advanced) ▸ Material** sets
the material of every object that does not set its own, which is the fastest way to make a whole scene icy.

## Sensors: trigger volumes

Tick **Sensor** and the object stops colliding: things pass straight through it (players included). Instead, every
overlap fires [On Enter](https://docs.theprototype.app/nodes/onenter.md) when something comes in and [On Exit](https://docs.theprototype.app/nodes/onexit.md) when it leaves, once per
entry, on every peer. Use it for a doorway that opens as you approach, a lava pit, a scoring zone, a checkpoint, a
finish line.

*Since 2.3.2.* A sensor inside a group fires On Enter and On Exit too, for bodies and for the player, and is no longer
part of the group's solid shape. Pickups, finish lines and areas can stay tidy in their group. For bodies a trigger in a
group stays where it stood when the run started. The player is tested against where it is now. `set_physics` no longer
warns about a trigger in a group; it still says so for a body in a group.

A sensor is still a visible mesh, so give it a transparent material (or hide it) once it works. With *Show collider* on,
a sensor draws **amber** instead of green.

## Locking axes

A **Dynamic** body can be pinned per axis:

- **Lock rotation** X / Y / Z stops it tipping, for example a character capsule that must stay upright or a spinning top that only
  turns around Y.
- **Lock position** X / Y / Z keeps it on rails, for example a lift that only goes up and down or a puck that stays on the table.

## Gravity and damping

Gravity is a **scene** setting: **Configure Scene ▸ Physics ▸ World ▸ Gravity**, from −20 to 5 (positive falls *up*).
Since 1.74 each **Dynamic** body can change how much of it it feels: **Properties ▸ Physics ▸ Gravity scale**
(−5 to 5). 1 is normal, 0 makes the object hang in the air where it is when the simulation starts, 0.2 makes it drift
down like a feather, and a value below 0 makes it rise like a balloon. A jump pad that feels floaty, a moon section in
one corner of a level, a lantern that rises: each is one number on one object, no water and no nodes.

**Drag** and **spin drag** (linear and angular damping) slow a body's movement and spinning over time. The scene's
values are under **Configure Scene ▸ Physics ▸ Defaults (advanced)**; **Properties ▸ Physics ▸ Drag / Spin drag**
override them for one Dynamic body (a parachute: Drag 3; a coin that stops spinning quickly: Spin drag 2). The small
mark beside a row means the object has its own value; press it to go back to the scene's.

**Continuous collision** is scene-wide too, with a [per-object pick](https://docs.theprototype.app/physics.md#continuous-collision-per-object). A body thrown or knocked faster than about 5 m/s
switches continuous collision on for itself until it settles, so a hard throw does not pass through a thin wall.

All three values replicate to everyone, undo, save with the object and take effect at once during a running
simulation. A scene that never sets them behaves exactly as before. The agent tool `set_physics` takes
`gravityScale`, `linearDamping` and `angularDamping`.

## Seeing the collider

**Show colliders (this device)** draws the collision shape as a wireframe over the object: **green** for a solid
collider, **amber** for a sensor. It is local to you (peers do not see your debug wireframes) and it is hidden in the
Wireframe render mode and in Interact and Play. **Configure Scene ▸ View ▸ Show colliders** shows every object's at once, and
draws the ground plane as a translucent sheet.

Turn it on when something rests oddly, hovers above the floor or falls through it.

## Custom compound colliders

For a shape no single convex piece can represent, pick **Collider ▸ Custom (edit…)**. Later, **Edit collider…** re-opens
it. The [mesh editor](https://docs.theprototype.app/mesh-editing.md) opens on a **stand-in copy** of the object, where you build the collision shape with
the ordinary mesh tools.

- **Each separate piece becomes its own convex hull**, so an L-shape is two boxes, a hollow frame four, a chair five or
  six.
- The **Collider** section of the toolbox has **add box** and **add sphere** buttons to drop a primitive piece straight in;
  the status bar shows how many shells (pieces) you have.
- **✓** stores it; **✕** or <kbd>Esc</kbd> cancels. The visible mesh is never touched either way.
- A custom collider holds up to about **400 vertices** in all; a larger one is refused with a toast. Mass is shared evenly
  between its pieces.

!!! tip "Keep it rough"
    A collider only has to be right where things touch. Three boxes that cover a sofa's seat, back and arms collide better, and faster,
    than a hull of every cushion.

## Changing colliders while it runs

Collider settings apply **live**: change a shape, a material, a sensor flag, a locked axis or the mass while a simulation
is running and the body is rebuilt in place (joints, velocity and momentum survive), so you can tune a contraption
without restarting it. The one exception is **Body**: switching between Auto, Static and Dynamic takes effect the next
time the simulation starts.

## From the flow graph

The [Collider](https://docs.theprototype.app/nodes/collider.md) node overrides the shape (and can make it a sensor, scale it, or borrow **another
object's** geometry); [Mass](https://docs.theprototype.app/nodes/mass.md), [Bounciness](https://docs.theprototype.app/nodes/bounciness.md) and [Friction](https://docs.theprototype.app/nodes/friction.md) override
those rows. A node wired to an object **wins** over its Properties settings. A wired Mass node also makes its object
dynamic.

## Contact filters: only with, and other

[On Impact](https://docs.theprototype.app/nodes/onimpact.md), [On Enter](https://docs.theprototype.app/nodes/onenter.md) and [On Exit](https://docs.theprototype.app/nodes/onexit.md) are in the palette's
**Physics** group. Each can be limited to one other body, and each tells you what it touched:

- Wire an [Object Selector](https://docs.theprototype.app/nodes/objectselector.md) into **only with** and the node fires only when the *other* body is
  that object, or a spawned copy of it.
- The **other** output carries the body it touched. Wire it into [Look At](https://docs.theprototype.app/nodes/lookat.md),
  [Distance](https://docs.theprototype.app/nodes/distance.md) and the like.

The other body travels with the trigger, so every peer reads the same object. A contact with the ground plane reports an
empty *other*.

![The node editor: an On Impact node whose only with input is wired from the Target's Object Selector and whose other output feeds a Distance node, and an On Enter node on a sensor zone filtered to the Ball. 1: only with. 2: other, the body that was hit.](https://docs.theprototype.app/img/colliders/contact-filter.webp)
*Figure: On Impact and On Enter nodes with only with wired to Object Selectors.*

1. **only with**: an Object Selector wired here makes the node fire only when the other body is that object.
2. **other** carries the body that was hit, here into a Distance node.

## Editing a collider in VR

Select an object, open the radial menu's **Selected** ring and pick **Edit collider**. The edit side-menu opens, titled
*Edit Collider*:

- **Vertices** and **Faces** tabs edit the collider shape, never the object.
- **+ Box piece** and **+ Sphere piece** add a primitive piece.
- **Decompose (auto)** runs [Decompose](#decompose-concave-dynamic-bodies).
- **Done: save collider** stores it; **Cancel** (or ✕) throws the edit away.

Grip a face of the green collider to pull it. See the [VR Guide](https://docs.theprototype.app/vr.md#selected).

## Doors and other moving pack items

The functional pack items (doors, gates, lids, trapdoors) come with colliders that do the right thing on their own. A
door's frame becomes solid slabs with the doorway left open, and the moving leaf follows its animation while a
simulation runs, so you can walk through an open door and not through a shut one. (Pack authors: this is the item's
`collider: 'follow'` behaviour, the default for a door, described in [Packs](https://docs.theprototype.app/packs.md).)
