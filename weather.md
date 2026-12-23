# Wind, rain and storms

*Since 2.6.* A scene can have its own weather: wind that everything light moves in, rain that soaks the ground, and storms
with lightning and thunder. You set it in **Configure Scene**; it is saved with the scene, and everyone in the session
sees the same.

## Wind

**Configure Scene ▸ Wind**: pick a preset (**Breeze**, **Windy**, **Strong**, **Storm**), then set **Strength (m/s)**,
**Direction (°)** and **Gusts**.

New plants, flags, scattered grass, hair and other jiggle, [cloth and ropes](https://docs.theprototype.app/cloth-and-ropes.md), smoke, rain, snow and
confetti move in it together, and gusts roll over a field. Scenes you already have look the same until you switch the wind
on; an older object joins in when you set its wind to **scene**.

**Fans and wind tunnels**: **Add ▸ Effects ▸ Fan** or **Wind tunnel**. Wire a lever to switch one on. The wind does not
push physics bodies or players.

| Node | What it does |
|---|---|
| **Wind Zone** | turns an object into a fan, a tunnel or a blast of air |
| **Read Wind** | the speed and direction where an object stands, for a windmill or a weather vane |
| **Set Wind** | the wind of the whole scene while it is on; off gives the scene its own wind back |

## Rain, wetness and puddles { #rain }

**Configure Scene ▸ Rain and wetness**: pick a preset (**Damp**, **Wet street**, **Downpour**), or press **Start rain** and
**Stop rain** to watch the scene soak and dry.

- Surfaces turn dark and glossy, and puddles gather on level ground. Puddles take three times as long to dry.
- **Roofs keep the rain off**: anything under a roof stays dry.
- **Gets wet in (s)** and **Dries in (s)** set the pace. **Show falling rain** hides the drops and keeps the wet look.
- On a computer, puddles mirror the scene: lit windows, neon and lamps show in the water. Nearby lamps light the rain, and
  water drips off roof edges. Phones and headsets show a lighter version.
- **Inspector ▸ Material ▸ Wetness** makes one object look wet. It works on Standard and Physical materials, and changes
  the look only: nothing gets heavier or slippery.

| Node | What it does |
|---|---|
| **Set Rain** | starts or stops the rain in Play; the scene's own rain comes back when Play ends |
| **Wetness** | soaks or dries the connected object |
| **Wet Zone** | a fire keeps the ground round it dry, a sprinkler wets it |

## Storms

**Configure Scene ▸ Storm**: **Distant**, **Rolling** or **Violent**. A storm brings clouds, branching lightning, light that
falls on the scene from the strike, and thunder that arrives later the farther away it is. Everyone sees the same strikes,
also someone who joins later. **Test strike** shows one now.

| Setting | What it does |
|---|---|
| **Brightness** | how bright the flash is |
| **Strikes a minute** | how often lightning strikes |
| **Nearest (m)**, **Farthest (m)** | how far away the strikes are |
| **Visible bolts**, **Clouds**, **Thunder** | how much you see of the bolts and clouds, and how loud the thunder is |
| **Colour** | the colour of the lightning |

| Node | What it does |
|---|---|
| **Lightning** | one bolt when a pulse arrives: at a point, at an object, or somewhere in the distance |
| **Set Storm** | changes the storm while playing |
| **On Lightning** | a pulse at every strike of the scene's storm, at the flash or when the thunder arrives |

!!! note "Flashes are limited for everyone"
    Lightning and the Screen Flash node never flash more than twice in one second.
    [Flashing lights](https://docs.theprototype.app/accessibility.md#flashing-lights) turns them into a slow, soft glow on your device.

## With an AI

A [connected AI](https://docs.theprototype.app/ai/build-with-an-agent.md) can set all of this together with the sky: "make it a stormy night".
