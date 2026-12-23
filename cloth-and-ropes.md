# Cloth and ropes

*Since 2.6.* A flag that waves, a curtain that hangs in folds, a tablecloth over a table, a rope between two posts, a
chain that carries a crate. Cloth and ropes move by themselves in the scene's wind, while you edit and while you play.

## Add one

Open **Add ▸ Cloth and rope** and pick a **Flag**, **Curtain**, **Cape**, **Tablecloth**, **Sail**, **Rope**, **Chain** or
**Cable**.

Your own shapes work too: select a plane or a mesh, open **Cloth** in the [Inspector](https://docs.theprototype.app/interface.md) and turn on
**Move as cloth**. A mesh with too many points cannot be cloth, and the section says so; simplify it or start from a plane.

## Cloth

![The Inspector's Cloth section for a curtain: five fabrics with Cotton chosen, Held by Top edge, Fastened to Its own place, sliders from Gathered to Detail, and the two switches Lies on things and people and Folds touch each other.](https://docs.theprototype.app/img/cloth/cloth-section.webp)
*Figure: Inspector ▸ Cloth on a curtain.*
| Control | What it does |
|---|---|
| **Fabric** | **Silk**, **Cotton**, **Canvas**, **Leather** or **Rubber**. Sets the numbers below in one press. |
| **Held by** | What stays in place: an edge, the two top corners, all corners, **Picked points**, or **Nothing (it falls)** |
| **Pick points** | With **Picked points**: click the cloth to hold it there, click a dot to let go, then press **Done** |
| **Fastened to** | The object it hangs on and moves with. For a figure, **Bone** picks the part of the body, such as the shoulders for a cape. |
| **Gathered** | Pushes the held edge together, so a curtain hangs in folds |
| **Catches wind** | How much of the scene's wind it takes. 0 is none. |
| **Stiffness**, **Stretch**, **Weight**, **Damping** | How it folds, gives, hangs and comes to rest |
| **Detail** | 1 to 3. More gives finer folds and costs more. |
| **Lies on things and people** | The cloth rests on objects and on the people who walk into it |
| **Folds touch each other (slower)** | Folds do not pass through each other. Use it for a gathered curtain or a tablecloth, not for a flag. A very small cloth leaves it out. |

Light comes through thin cloth, so a sail glows with the sun behind it. For that, the material has to be the standard one,
not see-through, and drawn on both sides; the ready-made cloths are.

!!! note "Cloth does not push things"
    Cloth lies on objects, but a ball that lands on it does not get carried. To hold weight, use a rope.

## Tears

Turn on **Tears** and the cloth gives way while the game runs: pulled too hard by a gale, hit by something heavy, or cut by
the object you pick under **Cut by**. A **Weak seam** gives first. Everyone sees the same tear in the same place, also someone
who joins later, and the cloth is whole again when the run stops.

- **Torn already** makes it with rags and holes, for old banners and pirate flags.
- **Loose threads** sets how far torn edges fray.
- A mesh with several materials shows its first one once it is torn.
- In the node editor, **On Tear** fires when it tears and **Tear Cloth** tears it.

## Ropes, cables and chains

![The Inspector's Rope section: Rope, Cable and Chain, Start and End both fixed where they are, sliders for the end's place, Length and Thickness, Fit to its ends, and the switches Never swings, Holds weight and Lies on things.](https://docs.theprototype.app/img/cloth/rope-section.webp)
*Figure: Inspector ▸ Rope on a new rope.*
| Control | What it does |
|---|---|
| **Kind** | **Rope**, **Cable** or **Chain** |
| **Start**, **End** | **Fixed where it is**, or an object it is tied to and moves with. The end can also be **Hangs loose**. |
| **End X / Y / Z** | Where a fixed end is, seen from the start |
| **Length** | Longer than the way between its ends, it sags. **Fit to its ends** makes it just long enough. |
| **Thickness** | The radius in metres |
| **Never swings (costs nothing)** | A still curve. Use it for power lines and cables in the background. |
| **Holds weight while the simulation runs** | It carries what is tied to it: a crate on a crane, a boat on its mooring. Needs both ends. |
| **Catches wind**, **Lies on things** | As for cloth |

## Hang a crate from a crane

1. Put the crate below the arm of the crane and give it [physics](https://docs.theprototype.app/physics.md).
2. Add a **Chain**. Set **Start** to the arm and **End** to the crate.
3. Press **Fit to its ends**, then turn on **Holds weight while the simulation runs**.
4. Press Play. The crate hangs. A [Rope Length](https://docs.theprototype.app/nodes/ropelength.md) node with a tween on its length winds it up.

## In the node editor

- [Hold Cloth](https://docs.theprototype.app/nodes/holdcloth.md) drops a curtain and hangs it up again, or lets it catch more wind.
- [Rope Length](https://docs.theprototype.app/nodes/ropelength.md) is a winch.
- [Read Rope](https://docs.theprototype.app/nodes/readrope.md) says how taut a rope is.

## With other people

What tears is decided by one device in the session; the others follow it.

Everyone sees the same cloth hang from the same place in the same wind, and so does someone who joins later. The small folds
are worked out on each device, so they are not the same to the millimetre. Cloth and ropes are saved, undone and published
with the scene.

## Keep it fast

A device moves only so much cloth at once. When there is too much, the cloth farthest from you holds still and its
section in the Inspector says so. A phone or a headset has room for less than a computer. If that happens:

- lower **Detail**, first on cloth far from the viewer
- turn off **Folds touch each other**; it about doubles the cost
- set cables in the background to **Never swings**
- do not stack several cloths in one place

| The section says | What to do |
|---|---|
| It fell away | Pin it, or put something under it |
| It keeps blowing apart | Less wind, more weight, or a bigger mesh |
| The thing it was tied to is gone | Pick another object |

## With an AI

A [connected AI](https://docs.theprototype.app/ai/build-with-an-agent.md) can add and change all of this: "hang a red silk flag from the mast and tie the
boat to the pier".
