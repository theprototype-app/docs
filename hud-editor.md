# HUD Editor

The **HUD** is the 2D layer over the game: a score, a health bar, a start menu, a pause screen. You lay it out in the
**HUD editor** and drive it from the flow graph. For a step-by-step game built this way, see
[Build a Game Loop](https://docs.theprototype.app/build-a-game.md); this page is the reference.

## Opening it

Press <kbd>Alt</kbd>+<kbd>H</kbd>, or the **＋** in the bottom dock's tab strip ▸ **HUD editor** (the toolbar can carry a
HUD button too; see [The toolbar](https://docs.theprototype.app/controls.md#the-toolbar)). Like every editor window it docks at the bottom or floats.

![The HUD editor on the Stars Room's menu screen: the toolbar with the arrange buttons and Snap along the top, and the stage below with the menu card, its title, Start round, Restart round, More stars, Resume and Quit to free play, the start button selected. 1: the selected start button. 2: the Snap box.](https://docs.theprototype.app/img/hud-editor/hud-editor.webp)
*Figure: The HUD editor on the Stars Room's menu screen.*

1. The **selected** element: drag it to move, drag its corner grip to resize; its fields fill the Properties pane.
2. **Snapping**: to the grid, the stage centre lines and other elements' edges.

| Part | What it holds |
|---|---|
| **Left column, top** | which HUD you are editing (the document picker), then the **screens** of that HUD. Click one to edit it; its **while** and **input** settings open under it; **★** makes it the default screen everyone starts on; **✕** deletes it; **+ Screen** adds one |
| **Left column, below** | the **palette**: every element kind, grouped *Display*, *Input* and *Layout*, with a filter box. Click one to add it, or drag it onto the stage |
| **Toolbar** | the Select and Multi-select tools, the arrange buttons, Duplicate, Delete and **Snap**; on the right, the stage size and element count |
| **Stage** (centre) | a fixed reference stage; the **dashed outline** is the shape of *your* window on it, so you can see what falls outside the frame you are actually looking at |
| **Properties** (right) | the selected element's own fields, its style, and its **Actions** |

## Which HUD: the scene's, or a camera's

The document picker at the top of the left column chooses which HUD you edit:

- **Scene HUD**: shown whatever camera you look through.
- **A camera**: this HUD shows **only while you look through that camera**. Attach a menu to a title-shot camera and it
  travels with the shot (see [Camera objects](https://docs.theprototype.app/camera.md#camera-objects)).

## Screens

A HUD holds one or more **screens**, named layers of elements: *Menu*, *Playing*, *Paused*, *Results*. Only one screen
of a HUD shows at a time. Each screen has two settings:

| Setting | Options | Meaning |
|---|---|---|
| **while** | *only when asked*, or a game state (`menu`, `playing`, `paused`, `over`…) | show this screen automatically whenever the shared game state is that state, including for someone who joins later |
| **input** | **game** / **menu** | *game*: the pointer stays locked and the screen is a readout (a score, a timer). *menu*: while this screen shows in play mode the pointer is freed and movement pauses, so the player can click it; hiding it locks the pointer again |

Un-starring every screen means nothing shows until a node, a game state or a peer asks for one. A screen with *only when asked* is shown by an action (**Show a HUD screen**) or a [HUD Screen](https://docs.theprototype.app/nodes.md#hud) node.
A scene with at least one screen bound to a game state counts as a **game**: its menu waits for **Start** instead of
painting itself over the editor, and the play button's menu offers **Test play**.

**Time and best** (*new in 2.9*): a finish screen shows the time and the score of the round with the best on this device, and
says **New best!** when it was beaten. The best is kept for each level, in this browser only. A time counts on a won round,
not when the clock runs out. The score is the Game Kit's own, or a variable called `score`. The lines stay away when your
screen already shows a best; the switch **time and best** on the screen turns them off.

## Placing elements

- **Click** an element to select it, **drag** to move, drag the grip at its bottom-right corner to resize; <kbd>Shift</kbd> adds to the selection.
  The **Multi-select** tool drags a box that selects everything it touches.
- Every element is **anchored** to one of nine points of the screen (the corners, the edge middles, the centre) plus a
  pixel offset, so it stays in its corner on any window size rather than stretching.
- **Snapping** (the **Snap** box in the toolbar, or right-click the stage) snaps to the grid, the stage centre lines and
  other elements' edges. With nothing selected, the properties pane's **Snapping** section sets the grid step and how
  close an edge must come.
- The **arrange** buttons need two or more selected: **Align** left / centres / right / top / middle / bottom,
  **Distribute** horizontally or vertically (three or more), **Equalize size**.
- <kbd>Ctrl</kbd>+<kbd>D</kbd> duplicates, <kbd>Del</kbd> deletes, <kbd>Ctrl</kbd>+<kbd>A</kbd> selects all.
- Right-click ▸ **Apply style to…** gives the selection (or the whole screen) a look in one go: **Sci-fi** (cyan edges,
  monospace), **Fantasy** (parchment and gold, serif), **Minimal** (no boxes, just text), **Clean** (light cards) or
  **Follow my theme** (each viewer's own [theme](https://docs.theprototype.app/appearance.md) colours).

A small mark on an element on the stage means something is wired to it, so a button with no action is obvious at a glance.

## Element kinds

**Display**

| Kind | What it is |
|---|---|
| **Text** | a line of text. Wire a number into a HUD Text node to make it a live score |
| **Rich text** | text with `**bold**`, `*italic*`, `{color:accent}colour{/color}` and `{icon:heart}` glyphs |
| **Bar** | a filled bar, horizontal or vertical, optionally showing %: the fill is (value − min) / (max − min), like health, fuel or progress |
| **Radial progress** | a ring that fills, such as a cooldown or a charge. Takes the same value/min/max as a Bar |
| **Icon row** | N repeated icons off a number, like hearts, ammo or keys |
| **Hotbar** | N slots with one selected |
| **Image** | an image from your [Explorer](https://docs.theprototype.app/explorer.md) (contain / cover / fill) |
| **List** | rows, one per line, such as a leaderboard, standings or an inventory |
| **Timer** | counts down (or up) from a HUD Timer node, off the shared clock, so everyone agrees |
| **Crosshair** | a centre reticle: thickness, gap, centre dot |
| **Key hint** | a key glyph and what it does, like *[E] Interact* |
| **Minimap** | a top-down plot of the scene with you and your peers as dots |
| **Damage flash** | a full-screen tint that spikes when pulsed, then fades |
| **Debug** | level, game state, round, variables, players and fps, as a pill that expands on click |
| **Custom (code)** | you write the render function; double-click it on the stage to edit the code. It draws text, boxes, styles, SVG and a 2D canvas in a [sandbox](https://docs.theprototype.app/security.md#scene-code-runs-in-a-sandbox), with no event listeners or timers; use a Button for presses |

**Input**

| Kind | What it is |
|---|---|
| **Button** | fires an event when pressed. Give it an action, or read it with a [HUD Button](https://docs.theprototype.app/nodes/hudbutton.md) node. *Since 1.74*: **sound** plays a press sound for the player who pressed (*none* by default), and **value** is what the button passes on to its HUD Button node. *Since 2.7*: **opens** makes it open the menu, settings, accessibility or help. |
| **Slider** | drag for a number |
| **Toggle** | on or off (reads as 1 or 0) |
| **Dropdown** | one of a list (read its index or its text) |
| **Text field** | typed text, such as a player name or a room code |
| **Tabs** | a segmented pager; its value is the selected index |
| **Confirm** | a question and two buttons, which fire `‹id›-yes` and `‹id›-no` |

Slider, Toggle, Dropdown, Text field and Tabs are read with a **HUD Input** node and have a **shared** switch: off, the value is yours alone (a volume slider);
on, every player sees the same value (a host setting).

**Layout**: **Panel** (a background box to group things on, so draw it first) and **Scroll panel** (a scrollable box of
rich text: credits, a rulebook, a quest log).

Modules can add element kinds of their own; they appear in the palette like the built-ins.

### Since 2.3.2

- A text element the AI adds with `create_hud`, with no width or height of its own, is sized to its text. A one-line
  message is no longer cut mid-word. Changing the words or the font size with `edit_hud` grows the box to fit.
- With no camera named and no scene HUD, `edit_hud` uses the only HUD in the scene. The answer names the HUDs there are
  instead of saying there is none.
- A HUD Text whose format is a single Game Value word such as `text` or `number` shows the value, not the word.

## Actions: a button in two clicks

Select a button and open **Actions ▸ ＋ Add action** in the properties pane. Actions are grouped: *Game* (start the
game, pause, resume, end the game, back to the menu, reset the game, set a variable, save best score, travel to a level,
reset a counter), *Camera* (look through a camera), *HUD* (show, hide or toggle a screen), *Scene* (count the presses,
play an animation, play a sound, fire particles, apply an impulse, toggle an object's visibility), and several can hang off one press. The
pane lists them back in plain language. Behind the scenes an action is ordinary flow nodes, so you can open the node
editor and extend it.

## Show a game value

*Since 1.74* a **Game Value** node (node palette ▸ Game) shows the common game values with no code: the score, your
score, the best score, the round's clock, the time left, the countdown, the round, the level and its name, stars,
lives, a variable, a stored value or a value a module publishes. It writes the value as words in the format you pick:

| Format | Example |
|---|---|
| number | `3` |
| time | `1:04`, or `1:04.2` with 1 decimal |
| fraction | `3 / 10` (needs a max) |
| percent | `30 %` |
| stars | `★★☆` |
| text | a level name as it is |

**prefix** and **suffix** wrap it (`Coins ` … ` pts`), and **when empty** replaces a 0 or a blank value (`Best —`,
`not cleared yet`). Wire its output into a **HUD Text**'s **format** socket; its **value** output is the raw number, for
a **HUD Bar**. Every read is local and needs no network. See [Game Value](https://docs.theprototype.app/nodes/gamevalue.md).

## Driving the HUD from the graph

| Node | Does |
|---|---|
| **HUD Screen** | shows, hides or toggles a screen each time it is triggered (for this player only) |
| **HUD Text** | puts a value into a Text element, like a live score |
| **HUD Timer** | runs a Timer element's countdown on the shared clock: duration, display format, start automatically or on a pulse |
| **HUD Bar** | drives a bar's (or radial's, icon row's, hotbar's) value from a number |
| **HUD Button** | fires a pulse when a button is pressed. With no element and a **screen** picked, one node answers every button on that screen, and its **value** output says which one (*since 1.74*) |
| **Show / Hide Element** | shows, hides or toggles **one** element on a pulse, or follows a wired **visible** (above 0 = shown); per player, like screens (*since 1.74*) |
| **Game Value** | writes a game value as words for a HUD Text. See [Show a game value](#show-a-game-value) |
| **HUD List** / **HUD Rows** | fill a list, or append rows to it, like a log or a scoreboard feed |
| **HUD Input** / **HUD Set Input** | read what a player typed, picked or dragged, or set it |

An element's own value in the properties pane is only the preview and the fallback. A node driving it always wins at
runtime. See the [HUD nodes](https://docs.theprototype.app/nodes.md#hud).

## Game feel: shake, flash and hit pause

*Since 1.74* three Game nodes make hits and pickups feel strong. Each fires on a pulse and works on each player's own
screen; nothing is saved in the scene.

| Node | Does |
|---|---|
| [**Camera Shake**](https://docs.theprototype.app/nodes/camerashake.md) | shakes the Play camera: strength, seconds, frequency. Never in VR, never the editor camera |
| [**Screen Flash**](https://docs.theprototype.app/nodes/screenflash.md) | a colour over the screen that fades out: colour, strength, seconds. It never blocks clicks |
| [**Hit Pause**](https://docs.theprototype.app/nodes/hitpause.md) | holds the picture for 20 to 500 ms. The game, the clock and physics keep running |

**who** picks who sees it: *me* (the default) is only the player whose press or hit made the pulse; *everyone* is every
player. A pulse that went through a Delay no longer knows whose it was, so use *everyone* there.

With [reduced motion](https://docs.theprototype.app/accessibility.md#motion) on, the shake is a quarter as strong and the flash a third.

## In VR

A game's menu-like screens (menu, pause, results) appear on a **game board** in front of you; buttons there answer the
laser and a poke. Since 1.24 the playing screen you lay out here also shows in the headset, arranged as you placed it,
on a curved band in front of the player (or on their wrist). See
[The game HUD in a headset](https://docs.theprototype.app/vr.md#the-game-hud-in-a-headset). The band is read-only; a crosshair, a minimap and a
full-screen flash have no headset form.
