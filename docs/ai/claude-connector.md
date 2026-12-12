# Use theprototype from claude.ai and voice

Add **theprototype** as a connector in claude.ai, switch on **AI building** in your open
theprototype tab, and talk Claude through building, in a chat on the web or desktop, in the
Claude phone app, or out loud in voice mode. Claude works **in your own tab, with your own
access**: everything it does shows up for everyone in your session and can be undone, exactly
like your own edits.

!!! tip "ChatGPT, Gemini CLI, VS Code, Cursor"
    The same connector works with other AI apps: see [Use any AI](use-any-ai.md) for their steps and
    which one you need.

!!! info "New"
    The Claude connector needs a theprototype account and works on theprototype.app (the hosted
    app). Running the open-source app yourself? Use the [agent bridge](build-with-an-agent.md)
    instead; it gives Claude Code or Claude Desktop the same tools over a session link.

## Parts of this page

This page is the overview. The long sections have their own pages:

- [See and undo what the AI did](claude-connector/see-and-undo.md): The activity feed, undo, checkpoints and how to review a build.

## What you need

- A theprototype account, signed in on theprototype.app.
- A Claude plan that lets you add custom connectors in claude.ai.
- A theprototype tab that **stays open** while Claude works (a computer is easiest; your phone can
  be the one you talk to).

## Set it up (once)

1. Press **Add to Claude** in the **AI assistant** window (shown while no AI provider is set up), or find
   theprototype in [Claude's connector directory](https://claude.ai/directory/connectors/theprototype).
   Or add it by hand: in claude.ai open **Settings ▸ Connectors ▸ Add custom connector** and enter
   `https://theprototype.app/mcp`; the window has a copy button beside the address.
2. claude.ai sends you to theprototype to approve it. The page names the app asking and where it
   will return (claude.ai). Leave **Allow changes** ticked to let Claude build, or untick it for a
   **look-only** connection that can only read the scene and take pictures. Press **Allow**.
   Not signed in? Use **Sign in on theprototype.app**, then **I signed in — retry**.
3. Back in claude.ai, switch the connector on for your chat (the tools menu under the message box).

## Connect your tab (each time you build)

1. Open theprototype.app, sign in, and open or join the scene you want to work on.
2. Press the **AI** button and switch on **AI building** (also **Connect AI** in **Settings ▸ AI ▸ Connected apps**).
   The window reads **On in this tab · Claude is connected** and a chip **Claude connected · this tab**. The AI button always opens the Chat window on its **Assistant** tab
   (since 1.65 the AI assistant is a tab of the one Chat window); signed out,
   the same card offers **Sign in to connect**, which opens your profile menu at the top right, the one place to
   sign in. With no AI provider set up, the window also offers **Use your own AI provider** (**Open settings**).
   Working with a local model or your own key while signed out? **Sign in to connect** stays in the window's header.
3. Ask Claude something: *"Build a campfire with five logs and a warm light"*, *"Make the flame
   flicker"*, *"What can you do here?"*

![The AI assistant window, signed out: Choose how the assistant thinks, with the Connect Claude card: Sign in to connect, step 1 Add theprototype to Claude with the connector address and How it works, step 2 sign in and press Connect Claude. 1: Sign in to connect. 2: Add to Claude. 3: How it works.](../img/ai-claude-connector/connect-card.webp){ .shot width="518" height="574" loading=lazy }
/// caption
The AI window's Connect Claude card, before you sign in.
///

<div class="shot-key" markdown>
1. **Sign in to connect** opens your profile menu: **sign in** first.
2. **Add to Claude** adds the connector in claude.ai, **once only**.
3. **How it works** opens **this page**.
</div>

One tab at a time per account: turning it on in another tab moves it there. The second tab first
says *On in another tab. The AI builds there.*; **Use this tab** moves it, and the first tab says
*Moved to another tab. This tab is off now.* If your network blips, the tab reconnects by itself.
See [Use any AI](use-any-ai.md#ai-apps-that-work-in-your-scene-the-connector).

!!! warning "Keep the tab open and in front"
    Claude's tools run in that tab. If you close it, Claude answers *"No theprototype tab is
    connected: open theprototype.app, sign in and press Connect Claude"*. A tab left in the
    background is slowed down by the browser and cannot take pictures; after a few minutes the tab
    warns you. On a phone, talk to Claude in the Claude app and keep theprototype open on a
    computer or tablet beside you.

## Voice mode

In voice mode Claude keeps its answers short and says what changed in plain words (*"Added three
trees by the fire"*). It never reads out ids or numbers. Good things to say:

- *"What can you do here?"*: a short spoken summary of what it can build in this tab.
- *"Put a table in the middle and four chairs around it."*
- *"Make the box spin slowly"*, *"Open the door when I click it."*
- *"Make it bigger"*, *"Paint the walls light blue"*, *"Undo that"* (or press **Ctrl+Z** yourself).

## What Claude can and cannot do

| Claude can | Claude cannot |
|---|---|
| Add shapes, lights and groups; move, resize, recolour, rename, hide and delete them | Open or import files from your computer, or change your settings (*since 1.92* it may change a few of this device's preferences, after asking: see below) |
| Make things move and react with flow nodes (spin, bounce, follow a path, open on click) and look up how each node wires | Install modules, approve people who knock, or answer the app's questions for you |
| Add physics and run the simulation in your tab at its full frame rate, whether you host or joined (your own assistant's **Physics tools** setting is not changed), and make things float or sink in water ([Worlds](agent-world.md#make-things-float-or-sink)) | See anything outside the theprototype tab, or move anyone else's view |
| Animate a model's named parts, and see where everyone stands and looks, so *"put a tree in front of me"* lands in front of you, in VR too (a look-only connection sees only your own position) | |
| Ask your tab to join a session from a link you give it: nothing happens until you press **Join** on the card in the tab (see below) | |
| Write small code behaviours (*since 1.95* a refusal says what to send next; `replace: true` overwrites one of the same name), and wire flow graphs by an object's name (`graph: "box called button"`) | Do more than you can: a **viewer's** Claude can look but not build, and locked objects stay locked |
| Take a picture of the scene to check its work, and save the open scene as a new version in your Library (see below) | Keep working after you close the tab |
| Make shapes the basic objects cannot (a vase on a lathe, a rail along a path, an extruded sign, a mesh from its own points) and reshape or model them ([Shapes and modelling](agent-geometry.md)) | Fetch an image from your computer or your local network |
| Change materials and textures, node shaders, UV mapping and the scene's post effects; a change to the whole scene's look asks you first with **Allow** / **Deny** in the tab ([Materials and looks](agent-look.md)) | |
| Set the point a thing turns about, and put an image into your library from an https address or one it draws ([Undo, pivots and images](agent-assist.md)) | |
| Read the ground and the water under a point (`probe`), and know which camera you look through ([Here, this and you](agent-spatial.md#the-camera-you-look-through)) | |
| Work with the text files in your Explorer, rename and move any file, open, move and arrange your panels, select things, move your own view and open code for you (it asks first), and open your other scenes ([Your files, your screen and your scenes](your-files-and-screen.md)) | |
| Read what your screen shows (your selection, the open panels, the Inspector, the Flow editor, the camera) and your Statistics and Profiler numbers, without changing anything | |

*Since 1.95* The tool list the connector sends is about 3 KB shorter (repeated field texts are listed once). Nothing was removed and you do nothing: a tool's full text is still one `what_can_you_do {tool, action}` call away.

**It checks its work** (*since 1.92*). Every edit answers what it changed (`changed`: the counts and the size before and
after), so Claude can check a result as numbers, and it takes a picture only when the look matters. To check, it can
ask `probe` how two things stand to each other (`relate`: on, above, in front of, overlapping, sunk into, and by how
much) or how far apart they are (`measure`). `screenshot` has fallbacks for when the numbers leave a doubt: `shading:
"wireframe"`, `projection: "ortho"`, `dims` (the size drawn on the box), `selection` (what is selected, outlined),
`only` (just the subject), `compare: "undo"` (each object the last AI edit changed, before and now), `words` (the
frame as rows, no picture) and `suggest` (the best viewpoints, as data). `list_scene` takes `near` (what is around a
point or an object) and `since` (only what changed after its last read). `create_objects` can leave a measurement for
you: the Measure tool's dimension lines and labels, seen by everyone.

### Joining a session from a link

Give Claude a session or invite link and ask it to join. Your tab shows **Join a session?**, naming the
session and who asks (*Claude (connector)*). **Cancel**, or 90 seconds with no answer, refuses. After **Join**
the app's usual questions still apply: leaving your current session, another signaling server, the host's
Approve, and what to do with work you have open. One question at a time: if another is open in the tab, Claude
is told to try later. A look-only connection cannot ask to join.

Claude only says it joined once the connection is really up. If the session cannot be reached, the host refuses
or you cancel, it tells you what happened, and **status** shows the last result and whether the host is still
deciding.

### Saving the scene

*"Save this"* is the same save as **Ctrl+S**: a new version, and **Version history** can bring back older ones.
In someone else's session it saves on the host. A viewer cannot save, a private scene cannot be saved this way,
and Claude cannot write over a different scene: if the name it picks is taken, it is told to choose another or
to ask you to open that scene first.

### Importing files

Claude can bring in a **3D model** with `create_shape` `import`: a glTF, GLB or OBJ it sends in parts, or
one at a public **https** address. It goes into your library first, and its named parts can be animated
([details](agent-geometry.md#import_shape-a-gltf-glb-or-obj-file)). Other files, and files on your computer, you drop
into the tab yourself; then ask Claude to place or change them.

### Scripts, spin and particles

- **Scripts** run every frame in a sandbox, on a view of their object, starting again from the base pose. Write
  the pose from the time, as in `object.rotation.y = base.rot[1] + elapsed * speed`. `elapsed` is seconds of the game
  round, the same for everyone inside a round; outside a round it counts from your own Play press. `time` is unchanged.
  Something like `+= 0.01` will not build up: the warning says why and points at `elapsed`. Errors from running
  scripts appear in **status**.
- **Animated objects:** on an object that is being animated, Claude reads and edits the pose you authored, and is
  told it is animated and where it is right now.
- **Physics in a group:** the simulation only runs objects at the top of the scene. If an object with physics is
  inside a group, Claude is told so and can move it out, or set physics on the group itself.
- **Particles** on a rotated parent: in world space, an emitter can follow the object (*a rocket's exhaust*) or
  keep world axes (*a fire that burns straight up*). Gravity is acceleration along world Y in m/s²: negative falls, positive rises.

## Pace: how fast an AI may show you things

*Since 1.93* When an AI opens panels, moves your view or opens code, it works at a pace you choose in
**Settings ▸ AI ▸ Showing you things**:

| Pace | What the AI gets |
|---|---|
| **Calm** | One action every 10 seconds |
| **Normal** (default) | A burst of 8, then one every 4 seconds |
| **Tour** | A burst of 8, then one a second |

**Camera moves** can be Slow, Normal or Instant (your system's reduce-motion setting always means Instant). Closing,
collapsing, **Back** and reading what is open are never counted. An AI can only slow itself down; only you raise the pace.
An AI can ask for **Tour** on screen (10 minutes, no "always"), and a chip shows the time left and **Stop**.

Several steps can go in one call and come back with **one Back**. **Back** undoes only that app's own step, and the line
names the app ("Claude Code opened Objects · Back"). An AI can also open a folder in your Explorer and pick a file there.

*Since 1.93* AI apps can answer your app's **Save changes?** question, close a code tab (never one with unsaved
changes) and lock what they work on, each after asking you once. You can unlock anything, and a lock ends when the agent
leaves. **Agent activity** has an **Undo** for one agent's steps at once.
An AI app sees only the title of another open dialog, except the app's own **Save changes?** question.
An AI app that turns on **Speak replies** is told, and tells you, that replies are read aloud by your chosen voice engine.

### AI lines in the session Chat

*Since 1.93* an AI app can post in the session Chat for you. The person who invited an agent answers first. A line your
AI app posts shows your name next to its own, so everyone can tell whose AI wrote it; it is as trusted as a line from
the person whose tab or agent sent it. If you say **No** when an invited agent asks to post, it is not asked again in
that session; a question you leave unanswered goes away after 10 minutes. The host or an admin can hide a person's AI
lines (**Users ▸ person ▸ Moderation ▸ Mute AI lines**); this only hides them on screen, and **Unmute** shows them again.

## Stop it

- Switching **AI building** off (or **Disconnect** next to the chip, or in **Settings ▸ AI ▸ Connected apps**) stops
  Claude at once, including a step it is in the middle of. Switch it on again to continue.
- **Revoke** in **Settings ▸ AI ▸ Connected apps** removes the connector's access to your account
  completely; the AI app (claude.ai) has to be approved again before it can work in any tab. **Disconnect
  everything** there does it for every connected app at once. You can also remove the connector in claude.ai's
  settings.

## Privacy and limits

- Nothing runs on our servers except a relay: Claude's request goes to your tab, your tab does the
  work, and the answer goes back. Your scene is never stored by the connector, and we do not log
  what Claude asks or what your tab answers, only counts (how many calls, how long they took).
- Pictures come from the theprototype canvas only, downscaled, and never while the tab is hidden.
- If the link to your tab drops for a moment, Claude's call carries on and answers once the link is back. If
  something can't run right now, such as a tool whose code failed to load, **status** tells Claude, usually with
  the fix: reload the tab.
- There is a fair-use limit on calls per minute. If Claude goes too fast it is told to wait a few
  seconds; ask again and it continues.

See also: [Build with an AI agent](build-with-an-agent.md) · [Assistant](assistant.md) ·
[Security](../security.md)
