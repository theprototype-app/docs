# Saving & Sessions

How to save and load your work: the recommended `.tpscene` bundle, the whole-project `.tp`, GLTF interchange, named sessions, and autosave.

The main menu (the logo button) has **Import** (bring 3D files into the scene), **Open…** (open a saved file; called **Load** before 1.64) and **Save** in its **File** section (**Project** before 1.64). Since 1.32 that section has two layouts (see [The File section's layouts](https://docs.theprototype.app/interface.md#the-main-menus-project-actions)):

- **Compact** (a computer or an unfolded phone): **New from template…**, then **Open…** beside the Save row, then **Import** | **Export…**. **Save** saves straight away with your last-used options ([Save options](#save-options)). *New in 1.64:* **Save** is greyed until something changed, and **Save as…** opens the formats.
- **List** (a folded phone): one row per action, with a format switch under **Save**: **Project | Scene | Save options**. The last one (a cog) opens the same Save options.

Either way you save one of two things:

- **Project** saves the whole project as one `.tp` file: the Explorer library, every scene and its history (see [Projects](https://docs.theprototype.app/projects.md#the-tp-file)).
- **Scene** saves the open scene as a `.tpscene` bundle (below).

GLTF and JSON join them once you offer them in Save options.

### Save options

**Save options** puts every save setting in one dialog:

- **Save as**: **Project** (`.tp`) or **Scene** (`.tpscene`), plus GLTF and JSON once you offer them.
- **A scene (.tpscene) includes**: Assets, Imported packs, Flow graph (see [below](#scene-tpscene-recommended)).
- **A project (.tp) includes**: Scene version history, and *since 1.99* **Assistant and agent chats**:
  **None** (the default), **Pick** (tick the chats in a list) or **All**. The chats kept on this device
  (the chat window's [History](https://docs.theprototype.app/ai/chat.md#history-a-menu-on-every-chat)) then travel in the `.tp` as chat files in the
  scene's Chats folder, and the file says how many it left out.
- **More formats**: **Offer GLTF** and **Offer JSON** (both off by default) add those formats.
- **Optimize for**: **Full quality** or **For Quest / web** (1.37): compressed textures and LOD chains in a GLTF or
  Scene export. See [Publish & Export](https://docs.theprototype.app/publish-export.md#optimize-for-quest-web).
- **Bake constraints** (1.75): a GLTF keeps the pose your [constraints and IK](https://docs.theprototype.app/constraints-and-ik.md#exporting-bake-constraints)
  make right now, instead of the pose you set by hand.
- **Bake looks into textures** (*since 2.3.1*, on by default) and **Texture size** (1024 px or 2048 px): see
  [GLTF keeps what you see](#gltf-keeps-what-you-see).

Its **Save** remembers the options and saves; **Cancel** forgets the changes. On a folded phone the dialog opens full
screen.

![Save options on a computer: Save as Project or Scene, what a scene (.tpscene) includes (assets, imported packs, the flow graph), what a project (.tp) includes, and More formats, with Cancel and Save at the bottom.](https://docs.theprototype.app/img/saving/save-options.webp)
*Figure: Save options on a computer.*
<kbd>Ctrl</kbd>+<kbd>S</kbd> saves the **open scene** as a new version in the [Explorer](https://docs.theprototype.app/explorer.md); a scene that has never been named asks for a name first.

## Where you left off

Restoring a session (from the **Restore previous session?** dialog, from *auto-restore* in
*Settings ▸ Scene*, or by loading a scene file) brings back more than the objects:

- the **panels and windows** you had open, and which dock tab was in front,
- what you had **selected**, and
- an open **Edit Mesh** or **Sculpt** session, with the faces, edges or vertices you had
  picked.

A **plain page reload starts clean**, with everything closed. The workspace comes back
when you ask for your scene back, not every time you refresh, and a scene whose author
had nothing open will not close the panels *you* have open.

### Saving and reopening a project

Pressing **Save** with the Project format while the open scene has unsaved changes names the scene and offers
**Save scene and project** or **Save project without these changes**. A scene with no name is not in the project yet,
so it offers to save the scene first. The `.tp` remembers which scene was open, and opening it takes you back there;
if that scene is gone, the scene on screen stays. On Android, `.tp` and `.tpscene` downloads now keep their extension
(no more `.tp.zip`).

## Starting from a template

**Menu ▸ Templates** (**New from template…** in the Compact layout) opens a picker of ready-made scenes, in four tabs:

- **General**: starting points and walkable kit levels, including a **Blank** card that clears the scene (it asks first).
  **Motion starter** (*since 2.3.0*) shows five things that move, one idea each (a bouncing ball, a turning sign, a breathing lamp, a
  fading cube and a door that opens when you click it): press Play, then open the [Animation window](https://docs.theprototype.app/animation.md) and
  pick Graph to see each curve.
- **Examples**: worked showcases to pull apart and learn from. 1.22 adds five: **Aquarium**, **Pool party** and
  **Island ocean** ([Water](https://docs.theprototype.app/water.md)), **Jelly room** and **Fluid tank toy** ([Fluid Tank & Jiggle](https://docs.theprototype.app/simulation.md)).
- **Games**: playable scenes. A game is a scene plus, sometimes, a module: a card wears a *Needs …* badge when it depends on one, and loading it offers to install it. Every player needs their own copy. If you have the module but an **older version** than the scene asks for, the load prompt offers to **update** it (an installed module never updates by itself). [The Games tab](https://docs.theprototype.app/games.md) describes each one.
- **Community**: scenes other people published from the app; see [Community](https://docs.theprototype.app/community.md).

Templates load through the same path as a `.tpscene` file, so with peers connected everyone gets the usual Accept/Decline proposal and your current scene is stashed as a backup first. The Welcome overlay has a shortcut into the same picker.

Each card also has a small **save to Library** button in its corner (*Save "Towers" to your Library as a new scene*). It files the starter as a new scene in your [Explorer](https://docs.theprototype.app/explorer.md) without loading it (the scene you have open stays as it is), so you can collect a few and open them later.

## Opening another scene, and modules

A game usually brings a module with it (Waves brings *Waves* and *Health*). When you open another
scene that does not need them, the app **asks**: *Unload* (the default; the modules are switched
off and the new scene starts clean), *Keep* (they stay loaded; their music, menus, levels and spawn
stop counting until you go back to their scene), or *Cancel*. Tick *Remember my choice*, or set it
in **Settings ▸ Scene ▸ When opening another scene** (Ask / Keep modules / Unload modules). Modules
you installed as tools and no scene uses are never asked about. Opening a scene that needs a module
you unloaded offers to turn it back on.

**Clear scene** asks what to clear: *Clear objects* (the default), or tick *Also reset the game
setup and unload its modules* to **Clear everything**: the game's menu, HUD, flow nodes, play and
physics settings, sky and look go too, so no leftover Menu or Play button stays behind.

Big scenes **load without freezing the app**: pieces stream in, and since 1.25 a scene draws its shapes first and its
water a moment later.

**The scene you open last is the one you get.** Open Island Ocean and then, while it is still downloading, another
level: Island Ocean is abandoned at once and never replaces the level later. From the moment you click, a bar at the top
says what is happening: **Loading *scene* — downloading…**, then **getting ready…**, then **N / M objects**. There is
no Cancel button: to stop a load, open something else (or **Clear scene** once it is in).

## Scene (`.tpscene`) — recommended

A `.tpscene` file is a zip bundle containing everything a scene needs:

- **the scene snapshot**: objects, transforms, materials, camera, annotations,
- **assets**: the audio files, textures and config scripts the scene uses (stored by content hash),
- **imported packs** (optional),
- **the flow graph**: nodes and edges (optional).

[Save options](#save-options) control what the bundle includes:

| Switch | Default |
|---|---|
| Assets (audio, textures, configs) | on |
| Imported packs | off |
| Flow graph (nodes + edges) | on |
| Project (.tp) includes: Scene version history | on. Off exports each scene's current version only |
| Project (.tp) includes: Assistant and agent chats | None. **Pick** or **All** puts chats kept on this device into the file |

**Repeated meshes are saved once** *(since 1.74)*: ten crates of one mesh store that mesh one time and point at it
nine times, so a scene full of copies is much smaller. Nothing changes in the scene itself: each object still owns
its own mesh once loaded. A file written by 1.74 still opens in 1.73: there, every copy of a repeated mesh is
drawn as a plain box of its size (the file says so with `formatMinor` 4), so open it in 1.74 or newer to see it whole.
Rounded boxes are stored as numbers too (see [Rounded boxes](https://docs.theprototype.app/controls.md#rounded-boxes)).

**Animated models** are carried as their **original file bytes** rather than as exported geometry: an animation clip lives beside the scene, not on the object, and no exporter can carry it. That means an imported rig comes back animated instead of as a dead static mesh, and animations you authored in the Animation window are stored too. There's a size cap per model, with a toast if one is skipped.

**Loading** a `.tpscene` restores the bundle in the right order: assets are put back into your Explorer library first (deduplicated by hash, landing in *Shared*), packs are re-registered, then the scene and flow graph load, so sound nodes and textures resolve immediately instead of waiting for a peer to push bytes. One file moves a whole project between machines.

## GLTF

Turn it on first with **Save options ▸ Offer GLTF**. Exports the **selected objects** as standard GLTF. Use this to take your work into other 3D tools. With nothing selected it asks first and offers **Export all** for the whole scene. Loading accepts `.gltf` back. Animated flow effects are parked at their base pose during export so the file stores clean transforms. Animation clips leave as glTF animation. Since 1.59 they carry their material, visibility, light and field-of-view channels, and camera objects leave as glTF cameras (see [Animation ▸ Saving and export](https://docs.theprototype.app/animation.md#saving-and-export)).

### GLTF keeps what you see

*Since 2.3.1.* Objects drawn by a shader, and objects under [baked light](https://docs.theprototype.app/baked-light.md), are written as plain
textures, so Blender, game engines and web viewers show the look you see in the app:

- A shader's colour goes into the colour texture.
- Baked light goes into an emissive texture, with its ambient occlusion as the occlusion texture, on a second UV set.
  Light probes stay in the app.
- Maps you baked from a detailed mesh already leave as they are.

The scene itself is never changed. One progress row shows the bake, with **Cancel** (then no file is made), and a
summary names every object left plain and why (for example a shader on a mesh with no UVs). It works for a GLTF save,
**For Quest / web** and **Save as ▸ GLB or GLTF**, on a desktop; a phone or headset exports plain materials and says so.
Turn it off with **Save options ▸ Bake looks into textures**.

!!! note "For now"
    A shader's colour is baked, not its roughness, metalness or glow, and a material's look animation does not follow
    a baked copy.

## 3D print and AR

*New in 1.75.* Right-click ▸ **Save as…** also offers **3D print (.stl)**, **3D print (.3mf)** and **AR (.usdz)**
(or press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>E</kbd>): sized in millimetres for a slicer, or a file for AR Quick
Look on an iPhone or iPad. See [Simplify and export for print or AR](https://docs.theprototype.app/simplify-and-export.md#export-for-3d-printing-and-ar).

## JSON (legacy)

A legacy scene format, hidden by default. Enable it via **Save options ▸ Offer JSON** if you need it; otherwise prefer Scene.

## Sessions manager

**Menu ▸ Sessions** manages named in-browser save slots:

- **Save current scene** stores a named snapshot with a thumbnail. (<kbd>Ctrl</kbd>+<kbd>S</kbd> no longer does this; it saves the open scene to the Explorer.)
- **Load** restores a slot. With peers connected, loading is a *proposal*: everyone gets an Accept/Decline toast and the load only applies when all peers accept.
  See [Accepting a load keeps a backup](#accepting-a-load-keeps-a-backup).
- **⤵ Import objects…** cherry-picks individual objects out of a session into the current scene.
- **⬇ .json / ⬇ .zip** downloads a session. The `.zip` variant bundles the scene's assets, like a `.tpscene`.
- **Import session file** accepts `.json` and `.zip`; a zip restores its assets into the Explorer first.
- Rename and delete slots inline.

**Save current scene** on a scene too large to write out says it is too large to save (*since 1.91*; it used to fail
without a word).

*Since 2.7.1* a very large scene (past about 127 MB in memory) is stored in this browser in parts, so it opens again;
before, it could come back empty. If a scene cannot be opened, a message says so.

A model with bones over 12 MB is saved with smaller textures, or whole when that does not help (*since 2.7.1*; before, it
was left out of the saved scene). The model on screen does not change.

### Accepting a load keeps a backup

*Since 1.91.* When you accept a session someone else proposed, the app keeps a backup of your own scene first. A card
names it (*Backup before …*) and has **Restore backup**.

- If your scene is too large to back up, you decline automatically and are told why.
- If the person who proposed the load cannot back up their own scene, everyone who accepted is told the session was not
  loaded, and nobody's scene changes. The proposer gets a notice that stays until they close it, with
  **Download scene**.
- When you join a session, a backup that cannot be written no longer clears your scene.
- Only the person who proposed a load can stop it. A session name from someone else is shown as plain text, at most 80
  characters.

## Autosave

A snapshot of the scene, node graph and camera is written to your browser automatically: 30 seconds after a change, plus every 3 minutes. On a **heavy scene** a snapshot takes longer to prepare, so the delay stretches (up to 5 minutes) to keep saving from stuttering the app; the [Storage panel](https://docs.theprototype.app/explorer.md#storage) (the Explorer's storage chip, or **Settings ▸ Explorer ▸ Storage used ▸ Show breakdown**) shows the current cadence and what the last snapshot cost. If a snapshot **cannot be written** (the disk is full, say), a toast stays up with **Manage storage**, and the Storage panel says *Autosave is failing*. Autosave can be turned off in **Settings**.

*Since 2.4.0.* When the tab is in the background (a phone put away, or you are talking to your AI while it builds), a change is saved within about two seconds, and a change made during a large save is written right after it. If the last save could not finish, **Restore previous session** says "This copy is older than your last change at (time), so the newest changes are not in it." and auto-restore adds the same line. A save never writes an empty scene over a good one: it is refused and says why. **Scene saved** shows the file size next to the object count, and a failed save to a file says so, with **Try again**.

*Since 2.5.0.* The restore point keeps an **earlier copy** too, so an edit made before you answer the restore question
no longer replaces the copy you wanted. The question then says *An earlier copy is also kept: N objects, saved (date).*
with a **Restore earlier copy** button; restoring it keeps the newest copy as the earlier one. The Storage panel lists it
as **Earlier restore point**, which you can remove. A smaller copy does not push a larger earlier one out for a week.
Autosave never writes a broken restore point either: when the scene could not be exported, or the app was put away
while a scene was still loading, the good copy stays, autosave says it could not write, and it tries again.

If a snapshot exists when you open the app, a **Restore previous session?** dialog offers to bring it back. If the last attempt to restore it never finished a frame, the prompt warns you: that snapshot may be what stopped the app, so think before pressing **Restore**.

**Auto-restore on load** (*Settings ▸ Scene*, off by default) skips the prompt: your last scene is simply there when the app opens, and a notice tells you it was restored so an empty canvas is still one click away.

To go back further than the last snapshot, autosave can also keep **automatic checkpoints** every few minutes, beside
the ones you save by name. See [Checkpoints](https://docs.theprototype.app/checkpoints.md).

!!! tip
    Autosave protects against crashes; [checkpoints](https://docs.theprototype.app/checkpoints.md) and sessions are for milestones; `.tpscene` files are for backups and sharing outside the browser. Use them all.
