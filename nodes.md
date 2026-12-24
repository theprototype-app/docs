# Flow Nodes

Every node the [Flow editor](https://docs.theprototype.app/node-system.md) offers, grouped exactly as the palette groups
them. Each node's one-line description is the same text the editor shows in its info pane
(and the palette's tooltip) when you select the node, so the two cannot disagree. Nodes with
their own page link to it.

Since 1.23 every node's properties are in the node editor's **ⓘ Params** tab, and a double-click on a
node with code (Script, Behaviour, a module's node) opens that code. See
[Main graph & node properties](https://docs.theprototype.app/main-graph.md).

## Input

| Node | What it does |
|---|---|
| [**Slider**](https://docs.theprototype.app/nodes/slider.md) | An interactive slider that outputs a number - the quickest way to hand-tune any numeric input live. |
| [**Color Picker**](https://docs.theprototype.app/nodes/colorpicker.md) | Outputs a color chosen with a swatch - the color source for anything that paints. |
| [**Switcher**](https://docs.theprototype.app/nodes/switcher.md) | A radio-button list that outputs the index of the selected item. Each item also has an input: the value output passes on whatever is wired into the selected item (a multi-way switch). Wire a number into index to choose by graph instead of by hand. |
| [**Number**](https://docs.theprototype.app/nodes/number.md) | A constant numeric value - the simplest source node. |
| [**Vector3**](https://docs.theprototype.app/nodes/vector3.md) | An x/y/z triple - used as a direction, an offset, or most often a fixed point in the world. |
| [**Toggle**](https://docs.theprototype.app/nodes/toggle.md) | A checkbox that outputs true or false - a hand-operated on/off switch. |
| [**Random**](https://docs.theprototype.app/nodes/random.md) | A random number in a range - deterministic, so every peer sees the same "random" value. |
| [**Time**](https://docs.theprototype.app/nodes/time.md) | The synced clock as a value - the heartbeat behind almost every animation recipe. |

## Scene

| Node | What it does |
|---|---|
| [**Object Selector**](https://docs.theprototype.app/nodes/objectselector.md) | Binds the graph to a scene object - the sink every effect must reach, and an object reference for sensor nodes. Pick by tag, group or name to drive many objects with one flow: effects act on every match, triggers fire for any of them. |
| **Fired Object** | The object a trigger fired for - which star was clicked, which coin was entered. Pairs with an Object Selector that picks by tag, group or name. *New in 1.82.* See [One flow, many objects](https://docs.theprototype.app/object-flows.md#one-flow-many-objects). |
| [**Velocity**](https://docs.theprototype.app/nodes/velocity.md) | Outputs how fast the connected object is moving right now, in metres per second. |
| **Read Wind** | The wind where an object stands: speed in m/s, its direction in degrees and as a vector - for a windmill, a weather vane, or a gust that sets something off (compare the speed). |
| **On Tear** | Fires when a cloth starts to tear, at every new tear, or when a piece comes off; torn says how much of it has come apart (0 whole, 1 in rags). Works on an object that moves as cloth with Tears on. |
| **Tear Cloth** | Tears a cloth when triggered: along its weak seam, down the middle, across, into strips, or where the object wired into blade has its longest edge. Works while the game runs; when it stops the cloth is whole again. |
| **On Break** | Fires when a breakable object breaks for the first time, at every new hit that takes pieces out, or when nothing of it stands any more; broken says how much of it is out (0 whole, 1 gone), place is where it was hit. Works on an object with Breakable on. |
| **Break** | Breaks a breakable object when triggered: all of it, or only what is within radius of a place, or makes it whole again (mend). Works while the game runs; when it stops everything is whole again. |
| [**Read Rope**](https://docs.theprototype.app/nodes/readrope.md) | How taut a rope is (0 slack, 1 pulled straight), the metres between its ends and its length: compare it to ring a bell or snap a trap. |
| **Set Wind** | Sets the wind of the whole scene while it is on (strength, direction, gusts); off gives the scene its own wind back. The same for everyone, someone who joins later too. |
| [**Measure**](https://docs.theprototype.app/nodes/measure.md) | Reads a number off an object: how tall it is, where its top is, how fast it is going. |
| [**Spawn**](https://docs.theprototype.app/nodes/spawn.md) | Makes copies of an object while the simulation runs - crates off a conveyor, targets, debris, ammo, waves of anything. |
| [**Stamp Decal**](https://docs.theprototype.app/nodes/decalstamp.md) | Presses a mark onto a surface - a footprint, a scorch, a paint splat - where the wired On Impact touched (or at a point you wire). Marks last for the run, the oldest go past the cap. |
| **Lightning** | Strikes lightning when a pulse arrives: at the wired point, at the connected object, or at a random place `distance` metres away. Everyone sees the same bolt; thunder follows at the speed of sound for each listener. At most two flashes a second whatever the graph asks, softer with reduced flashing. |
| **Set Storm** | Changes the storm for this Play when a pulse arrives: off, distant, rolling, violent, or scene (the storm the scene was saved with). The scene's own storm comes back when Play ends; someone who joins later sees that one. |
| **On Lightning** | Pulses at every strike of the scene's storm, at the same moment for everyone: at the flash, or when the thunder reaches the middle of the scene. within (metres) keeps only close strikes. Needs a storm in the scene or a Set Storm node; Lightning nodes do not count, wire their trigger instead. |

## Object Flow

| Node | What it does |
|---|---|
| [**Flow Input**](https://docs.theprototype.app/nodes/flowinput.md) | Declares a public input socket for an object flow - the way the Scene flow feeds a value into an object's own graph. |
| [**Flow Output**](https://docs.theprototype.app/nodes/flowoutput.md) | Declares a public output socket for an object flow - the way an object publishes a value back to the Scene flow. |
| [**Object Flow**](https://docs.theprototype.app/nodes/objectflow.md) | Embeds an object's own graph into the Scene flow as a single card - the way to compose object flows into a bigger machine without opening each one. |

## Game

| Node | What it does |
|---|---|
| [**Set Game State**](https://docs.theprototype.app/nodes/setgamestate.md) | Switches the shared game state (menu, playing, paused, over) when a pulse arrives - every peer follows the same state. |
| [**On Game State**](https://docs.theprototype.app/nodes/ongamestate.md) | Fires a pulse when the shared game state becomes the one you pick - the hook for "when the round starts". |
| [**Set Active Camera**](https://docs.theprototype.app/nodes/setcamera.md) | Makes a camera object the active view for every player when a pulse arrives. |
| [**Camera Rig**](https://docs.theprototype.app/nodes/camerarig.md) | Moves a camera object: it follows the target at an offset and/or turns to look at it, with damping (seconds of lag). Wire it into an Object Selector that picks a camera. It never moves the editor view or another player's view - look through the camera (Set Active Camera) to see it. |
| **Camera Follow 2D** | The 2D camera: moves a camera object in x and y after the target, with a dead zone (the target moves freely inside it), damping (seconds of lag), an offset and optional bounds that keep the view inside the level; its depth (z) never changes. Wire it into an Object Selector that picks a camera, and look through that camera (Set Active Camera). Each player's view follows on its own. |
| [**Set form**](https://docs.theprototype.app/nodes/setform.md) | Blends a deformed object (one with a lattice) to one of its saved forms over the seconds given when a pulse arrives; 'rest' is the undeformed shape. Pick the form from the object's list (Inspector > Deform saves them). Each player's screen runs the blend; the saved shape is not changed, and it comes back when Play stops. *Since 1.97.* See [deformed objects](https://docs.theprototype.app/deform.md). |
| [**Set Look**](https://docs.theprototype.app/nodes/setlook.md) | Switches a camera's look (its post-processing) on or off when a pulse arrives, and by default looks through that camera too. |
| [**Set Look Preset**](https://docs.theprototype.app/nodes/setlookpreset.md) | Blends this view to a named look when a pulse arrives: the scene's own looks, then the project's global.tpenv, then a preset such as Night. Blend is in seconds. This device only; the scene look comes back when Play ends. |
| **Set Rain** | Starts or stops the rain in Play when a pulse arrives: level 0 lets everything dry, 1 is a downpour, over the seconds given. Surfaces darken and shine, puddles gather on level ground and roofs keep the ground dry. Everyone in the session gets it; the scene's own rain comes back when Play ends. |
| [**Start camera**](https://docs.theprototype.app/nodes/gamestart.md) | Start camera: the camera every player looks through when the game state becomes playing (a late joiner too). A setting, not an event - it never pulses; use On Play start or On Game State to react. |
| [**On Play start**](https://docs.theprototype.app/nodes/onplaystart.md) | Fires once when Play begins - by default when the first player presses Play (every peer pulses), or with who: me when you press Play. The place to reset the score, spawn the gems and arm timers. |
| [**On Play stop**](https://docs.theprototype.app/nodes/onplaystop.md) | Fires once when Play ends - by default when the last player leaves Play (every peer pulses), or with who: me when you leave. |
| [**Travel to scene**](https://docs.theprototype.app/nodes/travel.md) | Loads another saved scene by name when a pulse arrives - a door to the next level, replicated to everyone. |
| [**All Players**](https://docs.theprototype.app/nodes/allplayers.md) | A group gate: every player in Play answers its condition for themselves, and it fires once when all of them say yes - travel together, start when everyone is ready. |
| [**Set Variable**](https://docs.theprototype.app/nodes/setvariable.md) | Stores a named value in the replicated scene variables when a pulse arrives - shared state without an object. |
| [**Get Variable**](https://docs.theprototype.app/nodes/getvariable.md) | Reads a named scene variable as a value - the read side of Set Variable, live on every peer. |
| [**Store Value**](https://docs.theprototype.app/nodes/storevalue.md) | Saves a value on THIS device when a pulse arrives (set, keep the max or min, or add) - a best score or a level reached that survives a reload; never sent to other players. |
| [**Stored Value**](https://docs.theprototype.app/nodes/storedvalue.md) | Reads what Store Value saved on this device, as a number or text - the read side of a best score; each player sees their own. |
| [**On Page Event**](https://docs.theprototype.app/nodes/onpageevent.md) | Pulses when the embedding web page fires this event (public in Publish > Embed); value carries what it sent. Embedded copy only. |
| [**Send to Page**](https://docs.theprototype.app/nodes/sendtopage.md) | Sends this event name and value to the embedding web page when a pulse arrives (public in Publish > Embed). Not in the editor. |
| [**Set Variant**](https://docs.theprototype.app/nodes/setvariant.md) | Shows a saved material variant on the wired object when a pulse arrives; the name comes from the variant input, else the field. This device only. |
| [**Game Value**](https://docs.theprototype.app/nodes/gamevalue.md) | Reads one game value (score, round clock, best, level, stars, lives, a variable, a stored or a published value) and writes it as text - a number, a clock (1:04.2), 3 / 10, a percent or stars - for HUD Text; its value output feeds HUD Bar. For: me shows each player their own entry of a value kept per player (a map keyed by player, such as a behaviour's team or score). |
| [**Camera Shake**](https://docs.theprototype.app/nodes/camerashake.md) | Shakes the Play camera on a trigger (strength, seconds, frequency) - on this device only, never in VR; who: me = the player who made the pulse, everyone = every player. Reduced motion turns it down. With vibrate on, the same player feels a rumble sized to the shake. |
| [**Screen Flash**](https://docs.theprototype.app/nodes/screenflash.md) | Flashes a colour over the screen that fades out (a hit, a pickup) - on this device; who: me or everyone. Reduced motion keeps it faint. With vibrate on, a light tap goes with it. |
| [**Hit Pause**](https://docs.theprototype.app/nodes/hitpause.md) | Holds this device's picture for a few milliseconds on a trigger (a hit-stop). The game, the clock and physics keep running. With vibrate on, a hit buzz goes with it. |
| [**Announce**](https://docs.theprototype.app/nodes/announce.md) | Shows a big banner - 'Ring 2 reached', 'GOAL!' - on every screen and in VR when a pulse arrives in Play; {v} in the text shows a wired number. In Edit it draws no banner: the line goes to the Debugger's Console with its time and this node. |
| [**Game Sound**](https://docs.theprototype.app/nodes/gamesound.md) | Plays one of the built-in game sounds (coin, ring, levelup, cheer...) when a pulse arrives, at the wired object if one is wired; no sound files needed. |
| [**Effect Burst**](https://docs.theprototype.app/nodes/effectburst.md) | Fires a short sparkle, confetti, smoke or sparks burst at the wired object (or in front of the player) when a pulse arrives; pooled and local to each device. |
| [**Controller Buzz**](https://docs.theprototype.app/nodes/hapticpulse.md) | Buzzes the VR controllers with a named pattern (tap, bump, success...) when a pulse arrives, on every player - only in Interact or Play, never while editing. Vibrate also reaches gamepads and phones. |
| [**Vibrate**](https://docs.theprototype.app/nodes/vibrate.md) | Vibrates the player's gamepad, Android phone or VR controllers with a pattern (tap, bump, hit, rumble...) or a custom strength and length - only the player who made the pulse (who: me) or everyone, only in Interact or Play, and only when that player has Vibration on. *Since 1.79.* |
| [**Game Music**](https://docs.theprototype.app/nodes/gamemusic.md) | Plays a looping built-in music preset while you are in Interact or Play - always, or only during a round; wire 'on' to switch it by a condition. |
| [**Game Setting**](https://docs.theprototype.app/nodes/gamesetting.md) | Declares one row in the game's Settings (a toggle, a range or a choice) and outputs this player's value - saved on this device for this game, never shared. |
| [**Grabbable**](https://docs.theprototype.app/nodes/grabbable.md) | Lets players pick the connected object up in Play and carry it - no physics needed - and on release it stays where it was put, or (release return) glides back to where it was taken from after a moment: a cup on a table, a book on a shelf, a key that returns to its hook. Every peer sees it move. |
| [**Sit Spot**](https://docs.theprototype.app/nodes/sitspot.md) | Makes the connected object a seat: click it (play crosshair, VR trigger) and you sit on top of it, facing its front; a move key, jump or a stick push stands you up. Each player sits for themselves; a seat someone already sits on says so. |
| [**Point Grab**](https://docs.theprototype.app/nodes/pointgrab.md) | While 'enabled' reads off, players cannot pick objects up by pointing at them (the VR grip ray, the desktop carry); a hand touching an object still moves it. |
| [**On Clap**](https://docs.theprototype.app/nodes/onclap.md) | Fires a pulse when a VR player brings both hands together and holds them - with where they met (point) and whether it was you (byMe); wire 'enabled' to a setting to switch it. |
| [**Game Time**](https://docs.theprototype.app/nodes/gametime.md) | Seconds since the game (or the round) started, the same on every peer - a clock that pauses with the game. |
| [**Player Variable**](https://docs.theprototype.app/nodes/peervariable.md) | A value kept PER PLAYER (score, lives, team) - each peer reads its own row, or a named player's. |

## Character

| Node | What it does |
|---|---|
| [**Character Controller**](https://docs.theprototype.app/nodes/charcontroller.md) | Sets how the player moves in Play - fly, walk or drive, speed, jump and eye height, gravity - driving the player's own view rather than an object (the newest one in the scene wins). Speed 0.1 = 6 m/s, the same at any frame rate. Drive is a kart: forward and back are gas and brake, left and right steer, with its own top speed (m/s), acceleration and turn rate; it follows the ground like a walker and in VR the player walks. Camera: first person, third person (behind you; walls pull it in), side-scroller (a locked plane, the view ahead) or top-down (a fixed angle); the wheel zooms the last three and your own avatar is drawn. VR stays first person. |
| [**Move Input**](https://docs.theprototype.app/nodes/moveinput.md) | This player's WASD keys as two numbers, x (A/D) and y (W/S), each -1 to 1 - read on every device for its own player. |
| [**Possess Object**](https://docs.theprototype.app/nodes/possessnode.md) | Puts the player in control of the connected object when a pulse arrives - a vehicle, a turret, a ball. W/S (or the left stick) drive it, A/D turn it, Space (or gamepad A) jumps (Jump height; 0 = no jump), Esc hands it back. |
| [**Camera Follow**](https://docs.theprototype.app/nodes/camerafollow.md) | On a pulse, the camera flies behind the target object and follows it until stop is pulsed - for an object something else moves (the sim, a clip). |
| [**Move Speed**](https://docs.theprototype.app/nodes/movespeed.md) | On a pulse into set, writes the player's movement speed - sprint, mud, slow motion. |

## HUD

| Node | What it does |
|---|---|
| [**HUD Screen**](https://docs.theprototype.app/nodes/hudscreen.md) | Shows, hides or toggles a whole HUD screen (a named layer of elements) on each pulse. |
| [**HUD Text**](https://docs.theprototype.app/nodes/hudtext.md) | Writes a number into a HUD text element through a format such as 'Gems: {v}' - a score, a count, a readout. |
| [**HUD Bar**](https://docs.theprototype.app/nodes/hudbar.md) | Drives a HUD bar element's fill from a number - health, fuel, progress. |
| [**HUD Button**](https://docs.theprototype.app/nodes/hudbutton.md) | Fires a pulse when a HUD button is pressed - the on-screen counterpart of On Click. |
| [**Show / Hide Element**](https://docs.theprototype.app/nodes/hudvisible.md) | Shows, hides or toggles ONE HUD element on a trigger, or follows a wired visible value (above 0 = shown) - per player, like a screen. |
| [**HUD Timer**](https://docs.theprototype.app/nodes/hudtimer.md) | Counts down in a HUD Timer element from its duration, formatted like '{v}s' - by itself (Autostart: from the round's start, or from Play when the game has no rounds; it waits in the editor) or from a pulse into start. A pause stops it. |
| [**HUD List**](https://docs.theprototype.app/nodes/hudlist.md) | Names a HUD List element and sets its title and how many rows it shows; HUD Rows and Leaderboard fill it. |
| [**HUD Rows**](https://docs.theprototype.app/nodes/hudrows.md) | Sets, appends or clears the rows of a HUD List element on each pulse - a log, a chat, a scoreboard feed. |
| [**Leaderboard**](https://docs.theprototype.app/nodes/leaderboard.md) | Ranks the players by their own per-player variable (laps, score) into a HUD List element, highest or lowest first, top N rows. |
| [**HUD Input**](https://docs.theprototype.app/nodes/hudinput.md) | Reads a HUD control as a value - a slider's number, a toggle's on/off, a dropdown's or tabs' choice, a text field's text. |
| [**HUD Set Input**](https://docs.theprototype.app/nodes/hudset.md) | Writes a value into a HUD input element when a pulse arrives - to prefill, clear or correct it. |
| [**Dialogue**](https://docs.theprototype.app/nodes/dialogue.md) | A conversation in a box at the bottom of the player's screen (a panel in VR): lines as 'Speaker: text', choices as '> text [set name = 1] -> part', parts as '# part', and '[if name = 1]' in front of a line, a jump or a choice so the talk branches on an earlier choice. Only the player who started it sees it; it pulses when the talk ends. |

## Logic

| Node | What it does |
|---|---|
| [**Script**](https://docs.theprototype.app/nodes/script.md) | Your own JavaScript - an effect that moves its object every frame, or (with declared typed inputs and outputs) a small pure function whose return feeds other nodes. v2 scripts also get `api`: object(uuid or name), raycast(from, dir), and in effects keys() (this device only) and spawn('/create ...') (the host spawns once for everyone). On an object with bones (a rigged model, or one create_bones gave a skeleton) an effect also gets api.bone(name) (position, quaternion, rotation, rest, reset(), rotateX/Y/Z(a), worldPosition()), api.bones() (the names), api.ik({chain: [upper, lower, end], target: [x, y, z], pole}) (world space; three bones bend toward the pole, longer chains curl), api.ground(point or a list of points) (the surface straight below: height, point, normal) and api.motion() (velocity, speed, heading, turnRate, distance). Bones start every frame from their own pose like the object does, so a script that stops leaves the skeleton at rest, and no pose is sent: every peer runs the script. For a walk every peer sees on the same legs take the phase from api.motion().distance while its shared is true (a Follow Path moves the object), otherwise from time. An effect runs every frame, in edit mode and in play, in a sandbox, on a view of its object: position, rotation, scale, quaternion, visible, userData, and material.color, emissive, emissiveIntensity, roughness, metalness, opacity, transparent, wireframe, visible. Change those in place (object.rotation.y = 1, object.material.color.set('#f00')); nothing else reaches the object. Every frame starts again from the base pose (position, rotation, scale and visible; material changes stay), so object.rotation.y += 0.02 lands at base + 0.02 and stays there: to keep turning write object.rotation.y = base.rot[1] + elapsed * speed (base holds pos, rot and scale as arrays). `time` is the shared clock, seconds of the day, so it is a large number that every peer agrees on. `elapsed` is seconds since Play started (shared from the round's Start in a game round, otherwise from this peer's own Play press, and in the editor from when this tab last left Play). |
| [**Behaviour**](https://docs.theprototype.app/nodes/behaviour.md) | Game logic written as a small JavaScript file (params, replicated state, event handlers, kit calls) - run once on the authority peer, with a live node view of its events, state and knobs. |
| [**Code link**](https://docs.theprototype.app/nodes/coderef.md) | Points at the module or kit file whose code runs part of this game - double-click (or Open code) to read it. It does nothing at runtime; it is how the Main graph shows where every rule lives. |
| [**Math**](https://docs.theprototype.app/nodes/math.md) | Combines numbers (+ - * / min max mod pow) or shapes one: sin/cos (b scales them, 0 = 1), abs, round, floor, clamp to 0..b, negate. + input adds sockets (up to 8) for + - * / min max. |
| [**Compare**](https://docs.theprototype.app/nodes/compare.md) | Compares two numbers and outputs true or false. |
| [**Gate**](https://docs.theprototype.app/nodes/gate.md) | Boolean logic - AND, OR, NOT, XOR. + input adds sockets (up to 8): AND = all true, OR = any true, XOR = an odd number true. |
| [**Map Range**](https://docs.theprototype.app/nodes/maprange.md) | Remaps a number from one range to another - the glue between free-range sources and bounded parameters. |
| [**Select**](https://docs.theprototype.app/nodes/select.md) | Picks one of up to four values (a, b, c, d) by a rounded index. |
| [**Latch**](https://docs.theprototype.app/nodes/latch.md) | Holds a boolean until told otherwise - set, reset and toggle pulses make it a memory bit. |
| [**Delay**](https://docs.theprototype.app/nodes/delay.md) | Passes a pulse on after a set number of seconds - the timing of a fuse, or a door that closes later. |
| [**Sequence**](https://docs.theprototype.app/nodes/sequence.md) | One pulse in, four pulses out in order - step1 to step4, each after its own wait (the waits add up from the trigger). |
| [**Once**](https://docs.theprototype.app/nodes/once.md) | Lets exactly one pulse through until it is re-armed - a checkpoint, a pickup, a first-time event. |
| [**Counter**](https://docs.theprototype.app/nodes/counter.md) | Counts trigger pulses and outputs the running total. |
| [**Loop**](https://docs.theprototype.app/nodes/loop.md) | Sweeps a number from one value to another over time, repeating - a ready-made animation ramp. |
| [**Timer**](https://docs.theprototype.app/nodes/timer.md) | A delay line: outputs its input as it was a set number of seconds ago. |
| [**Distance**](https://docs.theprototype.app/nodes/distance.md) | Measures the live distance between two things in the scene. |
| [**Proximity**](https://docs.theprototype.app/nodes/proximity.md) | True while two things are within a radius of each other - a distance sensor with the threshold built in. Set to: player to measure from object a to YOUR player (each peer reads its own player). Leave a unwired in an object's own graph to measure from that object. |
| **On Enter Area** | Fires a pulse when a player walks within a radius of the object - the walk-up trigger for a door, a story point or a finish line, with no Sensor and no physics. Put it in the object's own graph (or wire the object into a). to: object fires when the object wired into b comes near instead. once: only the first time in each Play. For a shaped trigger volume use On Enter. *Since 2.3.2.* |
| [**Look At**](https://docs.theprototype.app/nodes/lookat.md) | Keeps the connected object facing a target - another object or a fixed point - every frame. |
| [**Set Color**](https://docs.theprototype.app/nodes/setcolor.md) | Paints the connected object's material with a color, re-applied every frame. |
| [**Visibility**](https://docs.theprototype.app/nodes/visibility.md) | Shows or hides the connected object based on a boolean. |
| [**Set Shader Uniform**](https://docs.theprototype.app/nodes/setuniform.md) | Writes a number, a colour or a vector inside an object's shader graph, so a trigger, a timer or a counter can drive how the material looks. |
| [**Set Constraint Weight**](https://docs.theprototype.app/nodes/constraintweight.md) | Sets the weight (0-1) of one of the object's constraints (1 = the first in Inspector > Constraints) while it runs: fade an IK reach or a look-at in and out. |
| [**Set Constraint Target**](https://docs.theprototype.app/nodes/constrainttarget.md) | Points one of the object's constraints (1 = the first in Inspector > Constraints) at another object while it runs. |
| **Walk on Legs** | Switches the object's Walk on legs (Inspector > Constraints) on or off while it runs, and sets its pace (1 = as authored, 2 = steps twice as fast) and its stepping (by distance, or the same feet for everyone). The legs rest when it is off. What moves the body (a path, a player, physics) sets its speed. |
| **When True** (*since 2.3.2*) | Turns any true / false value into pulses. A library node. |
| **Objectives** (*since 2.3.2*) | Remembers up to eight steps done in any order, with an output per step, a count, how many are left and a **done** pulse at the last one. A library node. |

## Triggers

*Since 2.3.2:* **Turntable** (Animation) spins an object at a set number of seconds per turn.

| Node | What it does |
|---|---|
| [**On Click**](https://docs.theprototype.app/nodes/onclick.md) | Fires a short pulse when its object is clicked - the bridge from user input into the graph. |
| [**On Hover**](https://docs.theprototype.app/nodes/onhover.md) | Fires when a player's pointer goes over the object (on: enter), leaves it (leave), or stays high while it is over (over) - the mouse in Interact, the crosshair in Play, a tap on a phone, the laser in VR. who: anyone shares the pulse with every peer, me keeps it on yours; cooldown spaces repeats. |
| [**On Grab**](https://docs.theprototype.app/nodes/ongrab.md) | Fires a pulse when a player picks the object up - a carry in Play or Interact, or a VR grip in Interact; editor moves never fire it. |
| [**Key Press**](https://docs.theprototype.app/nodes/keypress.md) | Fires a pulse while a keyboard key is pressed - the bridge from your keyboard into the graph. |
| [**On Hit**](https://docs.theprototype.app/nodes/onhit.md) | Fires a pulse when a hand or a walking player knocks the object - with how hard it was hit (speed) and whether you did it (byMe). |
| [**On Rest**](https://docs.theprototype.app/nodes/onrest.md) | Fires a pulse when a physics body has finished moving - the counterpart to On Impact, which fires when it starts. |
| [**Gamepad Button**](https://docs.theprototype.app/nodes/gamepadbutton.md) | Fires a pulse (or holds a level) while a gamepad button is pressed - the pad's counterpart of Key Press. |
| [**Gamepad Axis**](https://docs.theprototype.app/nodes/gamepadaxis.md) | A gamepad stick axis (left or right stick, x or y) as a number between -1 and 1, with a dead zone (the L2/R2 triggers are Gamepad Button inputs). |

## Animation

| Node | What it does |
|---|---|
| [**Hover Animate**](https://docs.theprototype.app/nodes/hoveranimate.md) | Swings, wobbles or pops its object when its trigger pulses (wire an On Hover in). energy adds a swing per hover (a bell), once / restart / while / stop / inout pick how repeats behave; a sound can play at the start or at each swing's end. Every player sees the same motion. |
| [**Toggle Animation**](https://docs.theprototype.app/nodes/toggleanim.md) | Moves its object between poses - closed and open by default, or more named poses (ajar...). trigger toggles, open / close go there, go to takes the pose named in 'pose'. Outputs isOpen, moving, pose and the opened / closed pulses. The state is shared and saved, so late joiners see the same door. With no poses, open = a quarter turn about Y (a door); for a lid or a hatch give poses (see its poses field) or use Rotate To with axis x, pivot back. |
| [**Shake**](https://docs.theprototype.app/nodes/shake.md) | Jitters the connected object around its resting position - rumble, nervousness, impact feedback. |
| [**Spin**](https://docs.theprototype.app/nodes/spin.md) | Rotates the connected object continuously around one axis. |
| **Turntable** | Turns its object slowly round and round, said in seconds per full turn - the product-shot or showroom spin. It turns about the object's own up axis and origin, eases in from rest, and reverse turns it the other way. Put a group on it to turn everything inside, a camera included. |
| [**Rotate / Motor**](https://docs.theprototype.app/nodes/rotor.md) | Turns the connected object about its own local axis (and its origin, so a wheel turns on its hub) at a set rpm with a spin-up. Paddles and scoops it turns carry water from Fluid emitters. On a dynamic physics body during a simulation it becomes a real motor: torque-limited, so a load slows it. |
| [**Float Along Flow**](https://docs.theprototype.app/nodes/flowfloat.md) | Carries the connected object along a Flow path - a leaf, a toy boat - from where you placed it, at the path's speed, bobbing and turning with the current, looping at the end. Uses the nearest Flow path unless one is wired. |
| [**Bounce**](https://docs.theprototype.app/nodes/bounce.md) | Bounces the connected object up and down off its resting height, like a dribbled ball. |
| [**Orbit**](https://docs.theprototype.app/nodes/orbit.md) | Circles the connected object around its resting position on the horizontal plane. |
| [**Oscillate / Swing**](https://docs.theprototype.app/nodes/oscillate.md) | Swings, sways or bobs the connected object - a sine on its rotation (degrees, about a pivot face: top for a hanging sign or lamp, left for a door), position (metres) or scale - identical on every peer. Wire a trigger and it swings from that moment and dies away with damping, like a struck bell. |
| [**Move To**](https://docs.theprototype.app/nodes/moveto.md) | Moves the connected object to a goal over a duration with easing, and back: trigger goes, back returns, toggle alternates (On Click into toggle), open holds it at the goal while a boolean is true (Proximity = an automatic door). The goal is an offset (x, y, z), a world point, or a wired object. |
| [**Rotate To**](https://docs.theprototype.app/nodes/rotateto.md) | Turns the connected object to an angle over a duration with easing, and back - a door on its hinge (pivot left, axis y, angle 90, On Click into toggle), a lid, a drawbridge, a lever. Same inputs as Move To; wire an object into to and it turns to match that object's rotation. |
| [**Scale To**](https://docs.theprototype.app/nodes/scaleto.md) | Grows or shrinks the connected object to a factor of its size over a duration with easing, and back - a button that pops, a plant that grows from its foot (pivot bottom), a door that squashes shut. Same inputs as Move To. |
| [**Path patrol**](https://docs.theprototype.app/nodes/pathpatrol.md) | Walks the connected object along a Path object - stopping, speeding up, jumping and firing events where the Path's points say, looping, ping-ponging, walking once or picking random points. Pick the Path on the card (or wire one in); a trigger starts a Once walk, and an offset spreads several walkers on one Path. Old nodes with clicked waypoints keep walking them and offer Convert to a Path object. |
| [**On Path Event**](https://docs.theprototype.app/nodes/onpathevent.md) | Fires a pulse when a walker on a Path arrives at a point with an event name (set on the point in the Path's properties). Leave the path or the event blank to hear any. |
| [**Follow Path**](https://docs.theprototype.app/nodes/followpath.md) | Moves the connected object along a smooth path - a drawn Spline, a Flow path or its own waypoints - at a speed, looping, ping-ponging or once, facing along it and leaning into the turns. An offset spreads several riders out along one path. |
| [**Wander**](https://docs.theprototype.app/nodes/wander.md) | Drifts the connected object around a smooth, never-repeating target inside an area object (a water volume, a room) or a box around where it was placed - fish, birds, fireflies, idle drones. With ground on (the default for a new node) it walks across the floor only and keeps the height it was placed at - deer, a herd, a wandering NPC; switch ground off to drift up and down within ry. |
| [**Ambient Animal**](https://docs.theprototype.app/nodes/ambientanimal.md) | Brings the connected animal to life - it strolls around (inside an area object, or a box around where it stands), stops to rest, turns to look at the nearest player while it rests and, with a flee radius, shies away from players who come close; a model with idle / walk / run clips plays them. Deer, cats, chickens, fish (ground off), birds - identical on every peer. |
| [**Orient to Velocity**](https://docs.theprototype.app/nodes/orientvelocity.md) | Turns the connected object to face the way it is moving, smoothly, leaning into turns - put it after Wander, Orbit or any mover so it looks where it goes. |
| [**Body Wave**](https://docs.theprototype.app/nodes/bodywave.md) | Bends the connected object with a wave travelling along its body - a swimming fish, a snake, a flag, a tail - stronger and faster the faster it moves, curving into turns. A shader effect: physics and picking keep the rest pose. |
| [**Wind Sway**](https://docs.theprototype.app/nodes/windsway.md) | Makes the connected object sway in the wind - a plant, a tree, grass lean and shiver in gusts from their foot (anchor bottom), a flag or a banner waves from its pole (mode flag, anchor left; it needs points along the cloth, so subdivide a plain box or plane) - identical on every peer. With wind set to scene (a new node is) it follows the scene wind and Wind Zones. A shader effect: physics and picking keep the rest pose. |
| **Wind Zone** | Turns the connected object into a fan, a wind tunnel or a blast of air: sway, jiggle and particles that follow the scene wind move in it. Wire strength or on to switch it. It does not push physics bodies or players. |
| [**Hold Cloth**](https://docs.theprototype.app/nodes/holdcloth.md) | Lets go of a cloth's pins or takes it up again, and turns up how much wind it catches: a curtain that drops on a press, a banner that unfurls. Works on an object that moves as cloth. |
| [**Rope Length**](https://docs.theprototype.app/nodes/ropelength.md) | Sets how long a rope, cable or chain is while it is on: wire a tween to wind a winch, lower a swing or lift a crate (Holds weight on). |
| **Relief Depth** | Sets how much of its deep relief the connected object shows: 0 is a flat face, 1 is the full depth set in the Inspector. Wire a moving number into amount and stones rise out of a wall or a carving fades away. The look only: physics keeps the flat face. |
| **Wetness** | Makes the connected object look wet: darker, smoother, with a film of water. Wire a number into amount to soak it or dry it over time, and turn off "rain reaches it too" for something the scene rain should leave alone. The look only: nothing gets heavier or slippery. |
| **Wet Zone** | A ball round the connected object where things dry or get wet: a fire or a sun lamp keeps the ground near it dry in the rain, a sprinkler or a waterfall wets it. The four zones nearest to you are drawn. |
| [**Flowing Water**](https://docs.theprototype.app/nodes/waterflow.md) | Makes the connected surface flow like water - its textures scroll with the current (speed, direction) and the surface swells gently - a river, a fountain basin, an aquarium top. Best with the Water material preset; a plain material gets ripples of its own. |
| [**Animation Finished**](https://docs.theprototype.app/nodes/animfinished.md) | Fires a pulse when the connected object's animation clip reaches its end. |
| [**Animation Marker**](https://docs.theprototype.app/nodes/animmarker.md) | Fires a pulse when the connected object's animation passes a named marker. |
| [**Animation State**](https://docs.theprototype.app/nodes/animstate.md) | Reads the connected object's animation transport as a number - playing, position or progress. |
| [**Play Animation**](https://docs.theprototype.app/nodes/playanim.md) | Starts, stops or restarts an animation clip on the connected object when a pulse arrives - an authored clip, an imported one, or a sprite's flipbook clip (an empty clip on a sprite plays its autoplay or first clip). Crossfade blends from the clip already playing instead of snapping. |
| **Set Expression** | Sets a VRM character's facial expression (happy, angry, blink, aa or one of its own) to a weight when a pulse arrives. |
| **Blend by Speed** | Blends a character's idle, walk and run clips by a speed (its own speed when nothing is wired), so it never snaps between poses. |
| **Set Animation Parameter** | Sets a parameter of the object's Animation states (on a pulse, or all the time when nothing is wired to trigger), or fires a trigger such as jump. |
| **Attach to Socket** | On a pulse, makes the wired item follow one of this model's named nodes (a hand, a hook), or lets it go. |
| **On Animation State** | Fires a pulse when the object's Animation states enter a state (leave the name empty for any state). |
| [**Play Sequence**](https://docs.theprototype.app/nodes/playseq.md) | Plays, stops, toggles or restarts a Timeline sequence (camera shots, clips, audio, events) for every player when a pulse arrives. |
| [**On Sequence Event**](https://docs.theprototype.app/nodes/onseqevent.md) | Fires a pulse when a running Timeline sequence passes a named event, or reaches its end ('end'). |
| **Set Joint Target** | Sends a servo joint (Inspector > Constraints > Servo) to a target angle, or a slide to a target length, at its speed. Wire a trigger to move on a pulse; unwired, it follows the value (a HUD slider through HUD Input). |
| **Joint Reached Target** | Fires a pulse when a servo joint on the connected object finishes its move: it reached its target, or a stroke stop held it. |

## Physics

On Impact, On Enter and On Exit sit here since 1.22. Each has an **only with** input (fire only for one other
object) and an **other** output (the body it touched). See [Contact filters](https://docs.theprototype.app/colliders.md#contact-filters-only-with-and-other).

| Node | What it does |
|---|---|
| [**On Impact**](https://docs.theprototype.app/nodes/onimpact.md) | Fires a pulse when the connected object hits something in a physics simulation - from any side (a wall, a target), or only when it lands with From: landing only. |
| [**On Enter**](https://docs.theprototype.app/nodes/onenter.md) | Fires a pulse when something enters a trigger volume (an object with Sensor on) - the checkpoint, doorway and pressure-plate node. The player counts too: whoever walks in, on any peer, fires it (other = 'player'); set who to player or objects to narrow it. |
| [**On Exit**](https://docs.theprototype.app/nodes/onexit.md) | Fires a pulse when something leaves a trigger volume - the other half of On Enter, the player included (who: player / objects narrows it). |
| [**Mass**](https://docs.theprototype.app/nodes/mass.md) | Gives the connected object weight for the physics simulation - objects with a Mass fall and collide. |
| [**Bounciness**](https://docs.theprototype.app/nodes/bounciness.md) | Sets how much the connected object rebounds in the physics simulation (restitution). |
| [**Friction**](https://docs.theprototype.app/nodes/friction.md) | Sets how much the connected object grips surfaces in the physics simulation. |
| [**Angular Velocity**](https://docs.theprototype.app/nodes/angularvelocity.md) | Gives the connected object a constant spin under physics - a rolling barrel, a spinning hazard, a rotating platform other objects can stand on. |
| [**Collider**](https://docs.theprototype.app/nodes/collider.md) | Overrides the collision shape the physics simulation uses for the connected object - the flow equivalent of the Inspector's Physics > Collider pick, and it wins over it. |
| [**Motor**](https://docs.theprototype.app/nodes/motor.md) | Drives every hinge joint attached to the connected object - the flow way to make wheels turn, turntables spin and doors swing under power. |
| [**Impulse**](https://docs.theprototype.app/nodes/impulse.md) | Pushes or spins a physics body when an event fires - a jump, a kick, a cannon, a nudge. |
| [**Set Velocity**](https://docs.theprototype.app/nodes/setvelocity.md) | Sets a physics body's speed outright - to launch it at an exact velocity, to hold it at a constant one, or to stop it dead. |
| [**Joint**](https://docs.theprototype.app/nodes/joint.md) | Attaches two objects to each other when an event fires - a hinge, a rigid weld, a ball joint, a slider along an axis, a spring or a rope. |

## Effects

| Node | What it does |
|---|---|
| [**Pulse**](https://docs.theprototype.app/nodes/pulse.md) | Throbs the connected object's scale in and out around its resting size. |
| [**Blink**](https://docs.theprototype.app/nodes/blink.md) | Flashes the connected object on and off at a steady rate. |
| [**Light Switch**](https://docs.theprototype.app/nodes/lightswitch.md) | Switches the lights in the connected object (a light, or a lamp model with one inside) on and off with a fade, glowing parts included: trigger = on, back = off, toggle flips (On Click into toggle), or wire a boolean into on. |
| [**Light Intensity**](https://docs.theprototype.app/nodes/lightintensity.md) | Fades the connected object's lights to a level (1 = their own intensity, 0 = off, 2 = twice as bright) whenever the level changes - wire a variable, a Proximity or a Map Range into level. |
| [**Light Flicker**](https://docs.theprototype.app/nodes/lightflicker.md) | Makes the connected object's lights and glowing parts flicker like a fire, a candle or a lantern, the same for everyone. Wire a Latch into level to light it and put it out. |
| [**Light Colour Cycle**](https://docs.theprototype.app/nodes/lightcycle.md) | Cycles the colour of the connected object's lights (and glowing parts) through the rainbow or a list of colours - a disco light, a warning beacon, a mood lamp - identical on every peer. |
| [**Highlight**](https://docs.theprototype.app/nodes/highlight.md) | Makes the connected object glow while you point at it (a VR laser, the play-mode crosshair, the mouse in Interact or a phone tap), or while a boolean wired into on is true. Each player sees their own; pair it with Press Button and On Click for a button that feels pressable. |
| [**Press Button**](https://docs.theprototype.app/nodes/pressbutton.md) | Pushes the connected object in along one of its own axes and springs it back each time a pulse arrives (On Click into press). Every player sees the same press at the same moment. |
| [**Sound**](https://docs.theprototype.app/nodes/sound.md) | Plays an Explorer audio clip on the connected object when a pulse arrives - spatial, replicated, by content hash. target (an object uuid) plays it at that object from any graph. |
| [**Particles**](https://docs.theprototype.app/nodes/particle.md) | Emits a particle effect from the connected object - a preset burst, a stream, a trail. gravity is the acceleration along world Y in m/s^2: negative falls (-9.8 is real gravity), positive rises like smoke. target (an object uuid) emits from that object from any graph, so a button's click can start smoke elsewhere. |
| [**Jiggle**](https://docs.theprototype.app/nodes/jiggle.md) | Makes the connected object jiggle - it lags behind when moved, wobbles like jelly on impact and sways in the scene wind; skinned models swing their bone chains. |

## Music

| Node | What it does |
|---|---|
| [**Device Param**](https://docs.theprototype.app/nodes/deviceparam.md) | Writes a number into one parameter of the connected audio device every frame - an LFO on a cutoff, a fader on a level. |
| [**Device Level**](https://docs.theprototype.app/nodes/devicelevel.md) | The live output level of the connected audio device (or a wired one) as a number - a meter you can drive anything with. |
| [**Transport**](https://docs.theprototype.app/nodes/transportbeat.md) | The shared music transport as a number - beat, bar, phase, bpm or playing - identical on every peer. |
| [**Note Trigger**](https://docs.theprototype.app/nodes/notetrigger.md) | Plays a note on the connected audio device when a pulse arrives - a drum pad, a sampler pad, a synth key. Snap moves the note to the next beat or step of the shared transport. |
| [**On Beat**](https://docs.theprototype.app/nodes/onbeat.md) | Pulses on the shared music transport: every N beats or bars, shifted by an offset in beats. Every peer gets the same beats, and a wired Note Trigger plays exactly on the beat. |
| [**Euclidean Rhythm**](https://docs.theprototype.app/nodes/euclid.md) | A Euclidean rhythm on the shared transport: k hits spread as evenly as possible over n steps, turned by a rotation (3 of 8 is x..x..x.). |
| [**Scale Note**](https://docs.theprototype.app/nodes/scalenote.md) | A MIDI note from a scale degree (0 is the root), or the third, fifth or seventh of the chord built on that degree. |
| [**Arpeggio**](https://docs.theprototype.app/nodes/arpeggio.md) | Plays a chord's notes in turn, one per step of the shared transport (or a wired step): up, down, up and down, or a seeded shuffle. |
| [**Random in Key**](https://docs.theprototype.app/nodes/randomkey.md) | A random note of a scale, one per step of the shared transport. The seed is part of the node, so every player hears the same notes. |

## Kit

The [game kit](https://docs.theprototype.app/game-kit.md)'s nodes, one group per piece. Every node is generated from the same
description as the kit's code interface, and one peer applies each change, so a press seen by
every peer counts once. The [Game kit](https://docs.theprototype.app/game-kit.md#the-pieces) page lists them all.

| Group | What it covers |
|---|---|
| **Kit: Rules** | Grab reach, jump height and play bounds that every grab path obeys; a pulse when a grab is refused. |
| **Kit: Round** | Round setup, start, restart, pause, win, lose and add time; the phase, time left and countdown; an event for each step. |
| **Kit: Levels** | Go to a level, next level, finish a level, game mode; stars, unlocks and progress saved per device. |
| **Kit: Score** | Add, set and reset the score, counted once; my score, best score and the leader. |
| **Kit: Pickups** | Collect a pickup once for everybody, with respawn; how many are left; a "collect them all" event. |
| **Kit: Race** (*since 2.3.2*) | Race gate, Start race and Race time; lap, last and best lap values; events for a gate passed, a lap and the finish. See [Race kit](https://docs.theprototype.app/game-kit.md#race). |
| **Kit: Spawner** | Spawn entities as copies of a template, remove or clear them, count the living; an event when the wave is over. |
| **Kit: Health** | Damage, area damage, heal and revive entities; their hit points; damaged, healed, died and revived events. |
| **Kit: Mover** | Make entities chase a target round walls and each other, stop them, knock them back; an event when one is stuck. |
