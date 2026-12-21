# Upgrade from 2.4 to 2.5

2.5 converts nothing and removes nothing: your scenes, projects, modules and settings open as they are. A few things
behave differently, mostly for people who run agents or write tools around the app. This page lists each one. For
everything that is new, see [What's new](https://docs.theprototype.app/whats-new.md).

## Who needs to do something

| You | What to do |
|---|---|
| Build in the app, alone or with others | Reload once. Ask everyone in your session to reload too (see [Sessions](#sessions)). |
| Talk to a connected AI (claude.ai, voice) | Nothing. The AI reads the new tool fields by itself. |
| Run `@theprototype/agent` (Claude Code and other agents) | Update the package; check scripts around `watch` (see [The agent package](#the-agent-package)). |
| Keep prompts or skills for agents | Update the [agent skills](https://github.com/theprototype-app/agent-skills); see [AI answers](#ai-answers). |
| Host people you do not know | Look at the new [My files in a scene](https://docs.theprototype.app/connection.md#my-files-in-a-scene) setting. |
| Wrote a module | Nothing. Two optional new calls: see [Modules](#modules). |

## Sessions

Reload once after the update. The fixes for a short connection drop and for a host that reloads
([When the connection drops](https://docs.theprototype.app/connection.md#when-the-connection-drops)) work when both sides run 2.5, so ask the
people in your session to reload as well.

## Your scenes and settings

- Nothing to convert: a 2.4 scene or project opens in 2.5 as it is.
- **VR edit limits**: a device that still held the old defaults (2500 triangles, 800 vertices) moves to the new ones
  (5000 and 1600). A limit you picked yourself in **Settings ▸ VR** stays.
- **My files in a scene** starts on **Any the scene uses**, which is how 2.4 worked. Nothing changes until you pick
  the other choice.
- **The restore point** now keeps an earlier copy beside the newest one, and the Storage panel lists it as **Earlier
  restore point**. It takes some extra browser storage; you can remove it there.

## The agent package

- **`watch inbox` and `watch file` no longer end when the bridge stops.** They wait for it to start again (up to 30
  minutes), print a `reconnected` line and go on. A script that relied on the watch ending with the bridge should add
  `--once`.
- After `reconnected`, or a new `connect`, an agent that works in a team should read its team note again; the answer
  to `connect` says so.

## AI answers

These change what an agent or a prompt may see. Nothing old was renamed.

- **A risky task asks the person every time.** A task one AI app hands an agent that reads as removing or undoing
  work, or as changing the person's screen, is shown to the person, who answers **This time** or **No**. An earlier
  **Always**, the invite's task switch and **Allow everything** do not skip it. An agent should report a No, not retry.
- **Text relayed from a person's AI app** arrives with `relayed: "from <person>, via their AI app"`.
- **`update_objects`** names the fields it did not use in `ignored`; when no row applies, the error carries each row's
  fields as well as the words.
- **`scene` restore** stops and says the scene needs saving first when the scene on screen has unsaved work it cannot
  keep as a version (a private scene, a scene opened from a file, a guest). In 2.4 it loaded over it.
- **`scene` save** on the host is refused, with the reason, when the host's page holds no objects while the asking
  page does.
- New, optional fields: `import_asset {replace}`, `show say {target}` answering a `taskId`, `status {delegated}`,
  `update_objects {busy}` and `{spread}`, `scene {action: "open", file: true}`, `animate_parts {action: "motion"}`,
  `set_look {action: "paint"}` and guide marks of kind `path`. See [Use theprototype from claude.ai](https://docs.theprototype.app/ai/claude-connector.md).
- A boolean may ask the person once to load the official Mesh booleans module; the answer says which engine cut.

## Modules

Nothing breaks. New and optional:

- `api.registerObjectControls` puts sliders, toggles, buttons and drag handles for an object in **Inspector ▸ Model**.
- `api.registerBooleanBackend` supplies the cut for the Boolean tool.

See [Module SDK: New in 2.5](https://docs.theprototype.app/module-sdk.md#new-in-25). The Parametric modelling module 1.3.0 uses the first one for its
step cards and handles.
