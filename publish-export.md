# Publish & Export

**Menu ▸ Publish / Export** (**Export…** in the main menu's Compact layout) puts a scene somewhere other people can play it.
New to it? [Publish your game](https://docs.theprototype.app/publish-your-game.md) walks through publishing here, itch.io and CrazyGames step by step,
what the check rows mean, updating an upload and taking a game down. The window has four tabs:

| Tab | What it does |
|---|---|
| **Publish** | puts the scene on theprototype.app's community, with its own page and a **play link** that opens straight into the game. Needs you signed in on theprototype.app (a self-hosted build says where publishing lives) |
| **Export** | builds the game as a **zip of plain HTML** you can host anywhere (itch.io, your own site, any static host) or an `<iframe>` snippet |
| **Community gallery** | builds a submission for the open [community gallery](#the-community-gallery-tab) on GitHub. No sign-in needed |
| **Settings** | how an exported or embedded game starts: fullscreen, FPS counter, quality, VR button (also in **Settings ▸ Export**) |

<!-- 36-docs: images are the 36-export lane's e2e captures; re-shoot from the 1.21 preview before release -->

## Publish: the play link

Publishing works as before: sign in, title, tags, license, visibility, contest (see [Community](https://docs.theprototype.app/community.md#publish)).
When it is done you get two links:

- **Play link**: `https://theprototype.app/p/‹id›` opens straight into the game, with no editor around it. **Copy** it,
  or scan its **QR code** with a phone or a headset. Unlisted scenes have a play link too; only people with the link can
  open it.
- **Scene page**: `https://theprototype.app/s/‹id›` has likes, comments, remix and download. Its **Play** button now uses the
  play link.

In a self-hosted copy of the app the Publish tab only says where publishing lives. **Export works everywhere.**

## What a player sees

A play link, an embed and an exported game all open the same **player**:

- Before play starts (and after <kbd>Esc</kbd>) a start card offers **▶ Play**, and, in a headset's browser,
  **Enter VR**, with the hint *Click to look around · Esc to pause*. The click is needed: a browser only locks the
  pointer, goes fullscreen or enters VR after a real click.
- A **fullscreen** button sits in the bottom-left corner where the page may go fullscreen.
- An **Info points** button sits beside it when the author left [info points](https://docs.theprototype.app/notifications.md#info-points-for-visitors)
  for visitors (*1.74*).
- While the game plays, the screen does not dim or lock ([the screen stays awake](https://docs.theprototype.app/physics.md#the-screen-stays-awake), *1.74*).
- A play link or embed also has *Open in theprototype.app ↗*, which opens the same scene in the full editor, and
  *Remix*, which opens it as your copy (*1.57*). Since 1.57 play links and embeds open the slim **play view**. See
  [Share a Game](https://docs.theprototype.app/share-a-game.md).
- The **Made with ThePrototype** badge (a small, semi-transparent TP logo with solid dark-grey accents, so a game's colours never tint it) sits in the bottom-right corner; hovering
  shows *Made with ThePrototype*, clicking opens theprototype.app in a new tab. It moves up out of the way of a game's
  touch buttons and is not drawn inside a VR headset.

![Mini Golf exported for itch.io: the game's start card, playing in the itch.io frame.](https://docs.theprototype.app/img/publish-export/itch-mini-golf.webp)
*Figure: Mini Golf exported for itch.io.*
The badge is **always on** in play links, embeds and exports. An exported file is yours to edit, so this is a request,
not a lock. Please keep it: it is how other people find the tool you made your game with. Clicks on the badge are
counted per game, with no personal data, so we can see how many people arrive from games made here, and you can see
yours in [Your games & stats](https://docs.theprototype.app/community.md#your-games-stats).

## Export: a game in a zip

![The Export tab of Publish / Export with the itch.io preset selected: the three presets itch.io, Static host and Embed, the title Mini Golf, the viewport size, the cover image and CDN boxes, the size estimate, the itch.io upload notes and Build & download zip. 1: the itch.io preset.](https://docs.theprototype.app/img/publish-export/export-tab.webp)
*Figure: The Export tab with the itch.io preset selected.*

1. The **itch.io** **preset**: a zip with `index.html` at its root, and the viewport size to type into itch.io.

1. Open the scene, then **Menu ▸ Publish / Export ▸ Export**.
2. Pick a **preset**:

    | Preset | Use it for |
    |---|---|
    | **itch.io** | an HTML5 game page on itch.io: a zip with `index.html` at the root (guide below) |
    | **CrazyGames** | the CrazyGames portal: their SDK, told when the game loads, plays and pauses; their size limits checked ([step by step](https://docs.theprototype.app/publish-your-game.md#crazygames-step-by-step), *1.83*) |
    | **Static host** | the same zip plus a `.nojekyll` file, for example Netlify, Cloudflare Pages, GitHub Pages, any web server |
    | **Embed** | an `<iframe>` snippet for a game that is already online (below) |

3. Set the **Title** (the page title and the zip's name) and the **Viewport size** (the size of the game's frame: for itch.io, the numbers you type into its
   *Viewport dimensions*).
4. Options: **Cover image** (a `thumbnail.png`, 630 × 500, taken from your current view) and **Use CDN for packs**
   (a smaller zip: kit pieces load from the packs CDN when the game starts, so it needs internet; off, every pack file the
   scene uses is copied into the zip).
5. **Made for phones too** (*1.83*): for a game meant for phones; the checks then look for touch controls.
6. The panel shows how big the engine is and estimates the zip, and **Checks** lists what would trip a player or the
   preset's limits: the same scene rows as [Before you publish](https://docs.theprototype.app/publish-your-game.md#before-you-publish), plus the
   preset's size rows. A red row stops the download; a yellow one is a warning. Press **Build & download zip**.

The build is **checked before it downloads** (relative paths only, the file limits of the preset); the result line names
the file, its size and its file count, and says *checked OK*. The zip holds `index.html`, the engine (the same build the
app runs), your scene, the installed modules it uses, the pack files it uses and a README. All paths are relative, there
is no service worker, and nothing loads from another site unless you chose the packs CDN. The game starts in Play on its
own. Since *1.83* the zip boots the slim player (not the editor), carries every pack piece with its LOD files and every
sky size the game offers, and sends no error reports: it plays with no internet at all. A small game's zip is about
13 MB, almost all of it the engine. After the build, the result lists the **15 biggest files and what uses them**;
exporting the same scene again keeps the zip's **name and export id**, so an upload replaces the old build.

Some web hosts add their own scripts to the pages they serve. The exporter copies the app from the site you are on, so
it removes any script or link that points at another site before the check. An exported game loads nothing from the
internet:

- the host's own **analytics script** (Cloudflare Pages Web Analytics) is removed quietly, and listed under **Details**
  (collapsed) in the export result;
- any **other** script from the internet is removed too, with a visible warning, because you may want to know about
  that one.

### Hosting it elsewhere

Unzip it into any folder of any static host. A subfolder works too. It does **not** run from `file://` (browsers refuse
module scripts there); for a quick local look, run `npx serve .` in the folder.

### Limits

- Exporting needs a built copy of the app (theprototype.app, a preview, or `npm run build`); a development server cannot
  export.
- An exported game is **single player**: multiplayer is off.
- Models the scene loads from absolute web addresses (the Khronos sample models, for example) still load from there.
- Textures go into the zip exactly as authored, unless **Optimize for** is **For Quest / web**
  ([below](#optimize-for-quest-web)): then they are resized and a compressed KTX2 copy of each rides along.

## Publishing on itch.io

1. Export with the **itch.io** preset and download the zip.
2. On [itch.io](https://itch.io), open **Upload new project** (the menu under your name, or *Dashboard*).
3. Give it a title, and set **Kind of project** to **HTML**.
4. Under **Uploads**, upload the zip **as it is**, and tick **This file will be played in the browser**.
5. Under **Embed options**, type the export's **Viewport size** into *Viewport dimensions*, tick **Fullscreen button**,
   and **Mobile friendly** if your game has [touch controls](https://docs.theprototype.app/touch-controls.md). Leave **SharedArrayBuffer support** off;
   the engine does not use it.
6. Save as a **Draft**, open the page and play it once; then set **Visibility** to *Public*.

itch.io's limits (at most 1,000 files, 500 MB unzipped, 200 MB per file and 240 characters per file path) are checked
by the export before it downloads. From the command line, `butler push mygame-itch.zip ‹user›/‹game›:html5` uploads it.

!!! tip "Updating the game"
    Upload the new zip and delete the old one (or use itch.io's `butler push`, which uploads only what changed). Keep the
    same project page, so the link people have keeps working.

## Embedding on your own site

Choose the **Embed** preset and paste the game's address into **Game URL**: a play link from the Publish tab (it is
filled in for you once you have published), or the address where you host a static export. The panel shows the
`<iframe>` snippet, sized from the **Viewport size**; **Copy snippet** and paste it into your page.

A public community scene also has an **Embed** button on its page. See [Embedding a scene](https://docs.theprototype.app/community.md#embedding-a-scene).

## The Community gallery tab

The community gallery (shown in **Templates ▸ Community**) is a public GitHub repository, and a submission is a pull
request a maintainer reviews before anyone sees it. **Publish / Export ▸ Community gallery** builds
the submission for you, and works without signing in:

1. Fill in the **Title**, your **GitHub handle**, the **License** (CC0, CC BY or MIT), a short description and up to six
   tags. The thumbnail is taken from your current view (**Retake from this view** to change it).
2. Tick **Everything in this scene is mine to license this way**.
3. **Build submission zip** downloads `‹slug›-gallery-submission.zip`: the `‹slug›/` folder (`scene.tpscene`, the
   thumbnail, `entry.json`), `gallery-row.json` and `HOW-TO-SUBMIT.txt`.
4. **Upload the folder on GitHub** opens GitHub's upload page for that folder: drop the three files in. GitHub forks the
   repository for you and offers **Propose changes**.
5. **Copy the gallery.json row** copies the row and opens `gallery.json` for editing: add it to the `entries` list on the
   same pull request.

![The Community gallery tab after Build submission zip: the card's fields above, then the line that the submission zip was downloaded and the two GitHub steps, Upload the folder on GitHub and Copy the gallery.json row, with the row itself below. 1: Upload the folder on GitHub. 2: Copy the gallery.json row.](https://docs.theprototype.app/img/publish-export/gallery-tab.webp)
*Figure: The Community gallery tab after Build submission zip.*

1. **Upload the folder on GitHub** (**step one**): drag in the three files; GitHub forks the repository and offers *Propose changes*.
2. **Copy the gallery.json row** (**step two**): add it to the `entries` list on the same pull request.

The app never sends anything itself; every step on GitHub is your click. Before you start, the tab checks the same rules
as the gallery's own checks: the scene at most 25 MB, the thumbnail at most 512 KB, a license, a title of at most 80
characters and a description of at most 300.

## Export settings

**Publish / Export ▸ Settings**, also in **Settings ▸ Export** (all per device, used by the next export):

| Setting | Default | What it does |
|---|---|---|
| Show Made with ThePrototype badge | on (always) | cannot be switched off. See above |
| Start fullscreen | off | the first Play press also asks the browser for fullscreen |
| Show FPS | off | the game starts with its frame counter on; players can still switch it in the game's menu |
| Quality | Auto | the quality a player starts at: Auto, High, Medium, Low. Auto steps down by itself when frames run slow |
| Include VR button | on | on a headset browser the start card offers **Enter VR**; off, the game always plays on the screen |
| Use CDN for packs | off | as in the Export tab |
| Optimize for | Full quality | **For Quest / web** compresses textures and adds LOD chains to the exported scene (see [below](#optimize-for-quest-web)) |

**Materials in a glTF.** A glTF carries plain materials: an object with several
[material slots](https://docs.theprototype.app/materials.md#material-slots) exports one material per slot, a node shader (on the object or on one slot)
is left out, and the export's note counts the slots that lost one (*since 1.79*).

## Optimize for Quest / web

*New in 1.37.* [Save options](https://docs.theprototype.app/saving.md#save-options) (the cog next to Save) and **Settings ▸ Export** have **Optimize
for: Full quality / For Quest / web**. Your last choice is remembered on this device, and every export uses it.

- **Full quality** is the export you know: everything as it is.
- **For Quest / web**:
    - **GLTF** becomes one **`<name>-quest.glb`** with KTX2/Basis textures (at most 2048 px), compressed geometry
      (meshopt) and the LOD chain (MSFT_lod). Viewers need KTX2 + meshopt support (three.js, Babylon.js,
      model-viewer); ThePrototype loads it back with the textures compressed on the GPU. The optimizer cannot keep
      [look animation](https://docs.theprototype.app/animation.md#saving-and-export) (material, visibility, light and field-of-view channels), so
      this file leaves it out and a note says so; a Full quality glTF keeps it.
    - **Scene** (`<name>-quest.tpscene`) keeps its format: textures are resized and a KTX2 copy of each rides in the
      file, and heavy objects get an LOD chain. ThePrototype puts the compressed textures on the GPU when it opens it;
      an older version opens it with the (resized) pictures.
    - **Publish / Export** game bundles (itch.io, static host, embed) use the same choice for their scene.

The full-quality file is never overwritten by accident: the Quest file has its own name.

![Save options: Save as Project or Scene, then Optimize for with Full quality or For Quest / web, then what a scene file includes (Assets, Imported packs, Flow graph), with Cancel and Save at the bottom. 1: the Optimize for choice.](https://docs.theprototype.app/img/publish-export/save-options-optimize-for.webp)
*Figure: Save options with Optimize for.*

1. **Optimize for**: **Full quality**, or **For Quest / web**. That gives KTX2 textures at most 2048 px and an LOD chain, much smaller.

Measured on a 65,024-triangle model with a 4096 px texture:

| | Full quality | For Quest / web |
|---|---|---|
| GLTF | 3.59 MB `.gltf` (2.69 MB as a plain `.glb`) | 0.97 MB `.glb` (−64 %), texture 2048 px KTX2, LOD chain inside |
| Scene (`.tpscene`) | 17.4 MB | 7.8 MB (−55 %), texture 2048 px + KTX2 copy, LOD chain |
| Texture memory after loading | 85.3 MB | 5.6 MB on a desktop GPU; ≈ 2.8 MB on a Quest |

Imports get the same treatment on the way in: see [Importing Big Models](https://docs.theprototype.app/import-optimize.md).
