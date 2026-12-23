# Things that break

*Since 2.7.* A window that shatters, a wall you can shoot a hole in, a gate that splinters. Turn on **Breakable** for a
solid object or group and it comes apart when it is hit hard enough while the game runs.

## Add one

Open **Add ▸ Breakable** and pick a glass pane, brick wall, stone pillar, wooden gate, crate or vase.

Your own objects work too: select one, open **Breakable** in the [Inspector](https://docs.theprototype.app/interface.md) and turn on **Breaks when hit
hard enough**. Some objects cannot break, and the section says why: a figure with bones, a mesh with too many triangles, or
one with no solid mesh.

## Settings

| Control | What it does |
|---|---|
| **Breaks like** | The way it comes apart: glass cracks out from the hit, brick loses bricks, wood splinters along its grain, stone breaks in chunks |
| **Strength** | How hard a hit has to be |
| **Pieces** | 4 to 200. More looks finer and costs more. |
| **Held by** | **Its bottom**, **All its edges**, **Its back**, or **Nothing (it breaks whole)**. What is no longer held falls. |
| **Inside** | What the broken faces look like: **Raw material**, **The same as outside** or **A color** |
| **Grain** | For wood: the way the boards run |
| **Pieces stay (s)** | How long rubble lies before it goes away |
| **Dust**, **Sound** | How much of each |
| **Variation** | Another set of cracks |
| **Falling pieces break other things** | A falling block can break what it lands on |

!!! note "A wall should stand still"
    An object that can move breaks all at once. For a wall that breaks piece by piece, press **Make it stand still** in the
    same section.

The hole is a real hole: people, balls and cloth go through it.

## In the node editor

- [On Break](https://docs.theprototype.app/nodes.md) fires at the first hit, at every hit, or when nothing stands any more.
- [Break](https://docs.theprototype.app/nodes.md) breaks all of it, only a place, or makes it whole again.

## With other people

What breaks or tears is decided by one device in the session; the others follow it. Everyone sees the same pieces come out,
and so does someone who joins later. How the loose pieces tumble is worked out on each device, so do not build a puzzle on
where one lies. When the run stops everything is whole again.

## With an AI

A [connected AI](https://docs.theprototype.app/ai/build-with-an-agent.md) can set all of it: "make the shop window breakable and open the door when it
shatters". The fields start with `breakable.`, such as `breakable.on`, `breakable.like` and `breakable.strength`.
