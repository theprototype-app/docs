# Race

A racing game for up to four players: a circuit in a valley of mountains, four cars, three laps. The first driver
across the line after every lap wins; everyone else gets 30 seconds to finish. It works with one player too.

**Templates ▸ Games ▸ Race.** Race is built into the app, so it needs no module.

![The Race start screen over the start line: the title RACE, click a car to take the wheel then Start, 3 laps, the Start button, the keys W / S drive, A / D steer, R back on the road, and In the car — press Start. 1: the Start button. 2: the line that says you are in a car.](img/race/menu.webp){ .shot .fade-t .fade-b width="640" height="440" loading=lazy }
/// caption
The Race start screen.
///

<div class="shot-key" markdown>
1. **Start** runs the countdown for everyone in the session.
2. Says whether you are **in a car**: click one of the four cars first.
</div>

## How to play

1. Press **▶ Play** (the simulation starts by itself).
2. **Click a car** to take the wheel. Players still on foot when the race starts get a free car.
3. Press **Start**. A 3-2-1 countdown, then go.
4. Drive:

    | Key | Does |
    |---|---|
    | <kbd>W</kbd> / <kbd>S</kbd> | drive / brake |
    | <kbd>A</kbd> / <kbd>D</kbd> | steer |
    | <kbd>R</kbd> | puts you back on the road where you are |

The HUD shows your lap, the race clock, the current lap time, your position and your best lap. The results screen lists
everyone's laps; your best race and best lap are saved on this device.

![Lap 1 of 3 just after the countdown: the chase camera behind your car on the start line, the other cars beside it, and the HUD with your lap, the race clock, the lap time and your position.](img/race/start.webp){ .shot .vignette width="1440" height="900" loading=lazy }
/// caption
Lap 1 of 3: the countdown has just ended.
///

!!! note "A lap only counts when you have driven all of it"
    Cutting across the infield, or reversing back and forth over the line, counts nothing: the game follows your
    progress along the road, not the line alone.

## On a phone

Race plays on a touch screen: once you are in a car, the [touch controls](touch-controls.md) change to **pedals**.

- The **stick** (bottom left) steers; push it up to drive.
- **Gas** is the big button under your right thumb, **Brake** sits beside it, and **Reset** puts you back on the road
  (the <kbd>R</kbd> key).
- On foot you get the normal walk controls; tap a car (or press **Start**) to take the wheel.

The usual **Settings ▸ Touch controls** apply (visibility, haptics), and you can move the pedals from the pause menu ▸
**Touch controls**. The pedals are on / off, like keys, so the throttle is not analogue on a phone.

![Race on a folded phone, just after the countdown: the HUD along the top, your car on the road, the steering stick at the lower left and the race buttons at the lower right. 1: the steering stick. 2: Reset. 3: Brake and Gas.](img/race/phone-pedals.webp){ .shot width="390" height="896" loading=lazy }
/// caption
Race on a phone.
///

<div class="shot-key" markdown>
1. The **stick** steers: drag anywhere on the left half.
2. **Reset** puts you back on the road where you are (the <kbd>R</kbd> key).
3. **Brake** and **Gas** are on / off, like keys.
</div>

## In VR

In a headset you sit **in** the car. Your view rides with it, turning with the car but never tilting the horizon, and
the **left stick** drives and steers. Walking, snap turn and teleport are off while you drive. When the race ends (or
you leave Interact) you step out beside the driver's door.

The game's comfort vignette (**Game settings ▸ Comfort**) also applies while driving.

**Shadows in the headset** (1.37). Race keeps its sun's shadows in VR: one sun casts (the scene's own; the sky
preset's sun stops casting), and its shadow covers the 45 m around you instead of the whole valley, so sharper shadows
near you, none far away. That brings the start line from 142 to 89 draw calls and from 306k to 153k triangles, inside
the Quest budget. If the headset cannot hold its frame rate, [adaptive quality](performance.md#the-quality-governor)
still turns shadows off.

![The view from the driver's seat in a headset: the road ahead from inside your car on the start line, with the other cars beside you.](img/race/vr-seat.webp){ .shot .vignette width="1126" height="569" loading=lazy }
/// caption
The view from the driver's seat in a headset.
///

## Make it yours

Everything the race runs on is on the **Main graph** (node editor, <kbd>N</kbd>; see [Main graph](main-graph.md)):

- **Race rules** node: laps, countdown seconds, top speed, acceleration, braking, turn rate and grip. Change a number and
  the next race uses it.
- **The road is a spline** (`Race road`): move its points with the [spline tool](splines.md) and the starting grid, the
  lap counting and the "back on the road" reset all follow. There are no gates to re-place.
- **Finish line** is a sensor: its **On Enter** node beeps; wire it to anything: particles, a sound.
- **Race info** nodes feed the HUD texts (lap, clock, lap clock, position, best, countdown, status, standings, result);
  the **Leaderboard** node shows the laps on the results screen.
- The mountains are one parametric [Terrain](terrain.md) (Inspector ▸ Geometry: seed, height, detail…), painted grass,
  rock and snow.

## Limits

- The cars are arcade cars (one body, they cannot flip). They drive on the flat valley floor and can climb the mountain
  slopes a little.
- On a phone the throttle is on / off. In a headset the eye point is fixed just above the cabin roof.
