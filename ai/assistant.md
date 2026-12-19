# AI Assistant

Build and rearrange the scene by describing what you want. The assistant turns a prompt
into real objects (primitives, lights and groups), placed, colored and named for you.
Everything it does is a normal edit: it **replicates live to everyone in the session** and
**undoes as a single step**.

!!! note "You bring the model"
    The assistant talks to an AI provider you configure (Grok, Gemini, or any
    OpenAI-compatible / self-hosted endpoint). Nothing is sent anywhere until you add a
    provider and a key in **Settings ▸ AI**. See [AI Providers](https://docs.theprototype.app/ai/providers.md).

!!! tip "Pictures"
    Attach a picture with **+** and ask about it, or ask the assistant to make it a 3D model. Which models
    can see pictures, and the limits: [Give the AI pictures and shaders](https://docs.theprototype.app/ai/pictures-and-shaders.md).

## Turning it on

1. Open **Settings ▸ AI** and press **Add chat provider** (Grok, Gemini or a custom endpoint).
2. Switch its row on with **Enable**, and press **Test** to check it answers.

Once enabled, there are a few ways to reach it.

### The quick prompt bar

Press <kbd>`</kbd> (backtick, top-left of most keyboards) to pop up a prompt bar at the
bottom of the viewport. Type a request, press <kbd>Enter</kbd>, and the Chat window
opens on its **Assistant** tab so you can watch it work. Press <kbd>`</kbd> again or <kbd>Esc</kbd> to dismiss the
bar. It stays hidden until you summon it, so it never gets in the way.

### The Assistant tab of the Chat window

*Since 1.65* the assistant is not a window of its own: it is the **Assistant** tab of the one **Chat** window, beside
**Session** (the people in this session). The window floats, docks in a sidebar or the bottom dock, and on a phone
opens as one sheet. It keeps the conversation, so you can refine across turns: "make them taller", "now paint the
front one blue". Use **Stop** to cancel a run in progress.

The clock button opens **History**: your own provider's chats kept on this device and AI agent chats saved in the
scene, next to the session chats. Your own provider's chats stay on this device (they are never sent to the session)
and come back after a reload. Each chat in History has a [menu](https://docs.theprototype.app/ai/chat.md#history-a-menu-on-every-chat) (rename, continue,
save to the Explorer, download, delete). See [Chat and the AI assistant](https://docs.theprototype.app/menus-and-panels.md#chat-and-the-ai-assistant).

While it works, and when something goes wrong, see [the assistant chat](https://docs.theprototype.app/ai/chat.md).

### The bottom-left button

Once the assistant is enabled and a provider is set, a round **AI assistant** button (a sparkles icon) appears at the
bottom-left of the viewport (just below the **＋** add button). Click it to open the Chat window on its **Assistant**
tab, the same tab the quick prompt bar opens into. If the window is on **Session**, the button switches to
**Assistant**; if **Assistant** is already showing, it closes the window.

### In VR

Radial menu ▸ **Tools ▸ AI** opens the same conversation on a panel in the headset, where you can type or hold a button
and talk. See [The AI assistant in VR](https://docs.theprototype.app/vr.md#the-ai-assistant-in-vr).

## Voice typing

Talk to the assistant instead of typing. Set up a speech-to-text provider in **Settings ▸ AI ▸ Voice typing**
(search *voice*, *whisper* or *dictation*):

| Setting | Default | Notes |
|---|---|---|
| **Provider** | OpenAI | **OpenAI** (`whisper-1`), **Groq** (`whisper-large-v3`), or **Self-hosted** (any OpenAI-compatible `/audio/transcriptions` server, such as faster-whisper) |
| **Base URL / API key / Model** | from the preset | OpenAI and Groq need a key; a self-hosted server only its URL |
| **Language hint** | blank (detect) | for example `en` |
| **Test connection** | — | sends half a second of silence; *Connected* means the server accepted it |

![The voice typing settings set to Groq: the Voice typing provider with OpenAI, Groq and Self-hosted and a Ready badge, then the voice typing server's Base URL and API key. 1: the provider. 2: the API key.](https://docs.theprototype.app/img/ai-assistant/voice-typing-settings.webp)
*Figure: The Voice typing settings, set to Groq.*

1. The **provider**: OpenAI, Groq or Self-hosted; the badge says **Ready** once it has what it needs.
2. The **API key** for that provider; it stays on this device. Further down, **Test connection** sends half a second of silence.

The **Assistant** tab then has a **mic** button next to **Send**: click to listen, click again to stop. The words land in
the input, so you can fix them before sending. (In VR they are sent as soon as you let go.)

![The AI assistant window: two of your messages and the assistant's answer, the provider picker, the input Ask the assistant…, the mic button and Send. 1: the mic button.](https://docs.theprototype.app/img/ai-assistant/assistant-mic.webp)
*Figure: The assistant window with the mic button next to Send.*

1. The **mic**: click to listen, click again to stop; the words land in the input for you to fix before **Send**.

- The voice key is stored on this device only, like the AI provider key ([Where keys are stored](https://docs.theprototype.app/ai/providers.md#where-keys-are-stored)).
- If voice chat is on, the assistant uses the same microphone without opening a second one, and voice chat keeps
  working.
- Voice needs a browser that can record audio and microphone permission. A recording stops itself after 60 seconds.

## Spoken replies

*Since 1.93* The assistant can read its replies aloud. Press the **speaker** button in the AI window (or in the VR AI
panel), or switch **Speak replies** on in **Settings ▸ AI ▸ Voice**. It starts at the first complete sentence of a
reply, so you do not wait for the end. **Esc**, the mic, **Stop**, a new message, the switch or a hidden tab cuts it
off at once.

- **Engine.** You choose: the browser's own voice (default), OpenAI, or your own OpenAI-style speech server.
  A browser voice may be backed by a cloud service; that is your browser's choice, not the app's.
- **Voice per language.** English and Russian each have their own voice. A language with no voice stays silent and shows
  a hint, never the wrong voice.
- **What is spoken.** The assistant's replies, and a connected agent's reply or question addressed to you.
- A connected AI app can switch **Speak replies** on or off for this device once you have said **Always / This time**;
  the engine, address and key are yours alone.

### Hands-free

*Since 1.94* Press **Hands-free** in the AI window: it listens, answers aloud and listens again. While the assistant
speaks the microphone is ignored; **Esc**, a click on the *Speaking* line or **Stop** cuts the voice. With headphones
you can interrupt by talking (**Settings ▸ AI ▸ Voice ▸ I am wearing headphones**); the app turns that off itself if
the assistant starts hearing its own voice.

- Needs [voice typing](#voice-typing) and a speech server (OpenAI or your own).
- It turns itself off after 5 minutes of silence, when the tab is hidden or the AI window closes, and never starts by
  itself. A connected AI app cannot switch hands-free or the headphones setting.
- Not yet: interrupting by voice on speakers.
- *Since 2.3.1* a question from a [connected AI app](https://docs.theprototype.app/ai/claude-connector.md#see-and-undo-what-it-did) is read aloud, and
  saying "yes" or "no" (the whole phrase) answers a one-time choice. **Always** and **Allow everything** stay a tap.

**In VR** (*2.2*). The VR AI panel has its own **Hands-free** button in its header: it listens, answers aloud and
listens again, as in the AI window. In VR the talk button stops the voice while the assistant speaks; it never turns
hands-free on or off. Closing the panel or leaving VR ends it.

**Phones** (*2.2*). Hands-free is not on iPhone and iPad yet: Safari can make the reply quiet or move it to the
earpiece while the microphone is open, so the button is hidden there. On Android, Bluetooth headphones switch to call
quality while hands-free listens.

**On your home network** (*1.97*). A voice or AI server on your local network works in the installed app on Android:
the browser asks for permission to reach devices on your network, where before it failed with *Could not reach*. Allow
it. The server still has to be reachable from the phone and allow the site
([self-hosted endpoints](https://docs.theprototype.app/ai/providers.md#self-hosted-vllm-endpoints)).

Also since 1.97:

- With no assistant to talk to (the assistant off, no provider and no connected agent), Hands-free does not start and
  says what is missing.
- A spoken message that could not be sent shows **Not sent** with the reason.

## What you can ask for

The assistant works with the building blocks the app already has:

- **Create** primitives (box, sphere, cylinder, cone, capsule, torus, plane, and the
  building-block shapes like wedge/stairs/arch) and lights, with positions, rotations,
  scales, colors and names.
- **Arrange**: grids, rows, rings, stacks. It knows the ground is the `y=0` plane and
  seats objects on it.
- **Modify** existing objects: move, recolor, rescale, change material, rename, hide.
- **Group** objects together, or clear the scene when you want to start over.
- **Your files, screen and scenes** (*1.81*): read and write the text files in your Explorer, open a panel, move
  your view or open code at a line (it asks first), and open another scene. See
  [Your files, your screen and your scenes](https://docs.theprototype.app/ai/your-files-and-screen.md).

Good prompts are concrete: *"a small campfire: a ring of 6 grey rocks around an orange
cone flame"* works better than *"make something cozy"*.

## Behaviors and physics

**Things the assistant builds stay put when you press Play** (*1.44*), unless you ask for physics, like *"make it fall"*,
*"give it a mass of 5 kg"*. And as a **viewer** the assistant can read the scene and answer questions, but it tells
you it cannot change anything instead of pretending to.

The assistant can also wire up **flow-node behavior**, the same nodes you'd drag into
the node editor. Ask for motion and it adds the node to the right object's graph: *"make
the crate spin"*, *"the drone should patrol between the towers"*, *"create a moving
spider"* (body + legs from primitives, grouped, patrolling with bouncing legs). Follow-ups
work too: *"make the spider faster"* edits the existing node instead of stacking a new
one. Everything replicates and undoes like any other edit.

**Game rules as code.** For anything bigger than a node or two (rules, waves, scoring, reach limits) the assistant can
write a [behaviour](https://docs.theprototype.app/behaviours.md) instead: a small JavaScript file it creates (*"make a behaviour that counts the
stars lit and ends the round at 24"*) or edits later by name. Before anything is applied the source is checked by the
same determinism lint you get when you write one yourself (no `Math.random`, no clock, no DOM, no timers, no loop without
an exit); if it fails, the errors go back to the model with line numbers and it tries again, so nothing broken reaches the
scene.

The assistant reads your graphs as the same [compact text](https://docs.theprototype.app/node-system.md#flow-code-the-graph-as-text) Flow Code shows,
which is several times shorter than JSON, and can add nodes by writing that text.

**Physics** (bodies, welds/hinges with motors, and starting the simulation) is a
per-provider opt-in: the **Physics tools (advanced)** checkbox in the provider's form (**Settings ▸ AI**, **Set up**).
It's off by default because multi-step physics is hard for small local models; see
[Local & Small Models](https://docs.theprototype.app/ai/local-models.md) for what the checkbox gates, model-size guidance
and recommended vLLM flags. With it enabled, the assistant may **start the simulation
itself** after a physics build. Note: undo does not stop a running simulation. Stop or
reset it first, then one undo reverts the whole prompt.

## How edits behave

- **Replicated.** Every object the assistant creates or changes appears for all connected
  peers, exactly as if you had made the edit by hand.
- **One undo per prompt.** A whole prompt, even one that creates a dozen objects across
  several steps, collapses into a single <kbd>Ctrl</kbd>+<kbd>Z</kbd>. Redo restores it.
  The window shows an "Applied N actions" note when a prompt finishes.
- **Respects locks.** Objects another person currently has selected are skipped rather
  than fought over.

## Limits (for now)

- Its scene-building composes the **existing** primitives and lights. With a mesh provider
  configured it can also kick off a custom-model generation (see [3D Generation](https://docs.theprototype.app/ai/generation.md)),
  but it does not paint textures from a prompt.
- Behavior nodes it creates come from the built-in catalog (plus validated path points and
  script code); Object Flow composition and sound nodes stay editor-only.
- Results depend on the model you point it at; smaller models place things more crudely.
  See [Local & Small Models](https://docs.theprototype.app/ai/local-models.md) for sizing guidance.

## Troubleshooting

| Symptom | Fix |
|---|---|
| <kbd>`</kbd> shows a toast about Settings | Enable the assistant and add a provider first. |
| "Invalid API key" | Re-check the key in **Settings ▸ AI**, **Set up**. |
| "Network or CORS error" | A self-hosted endpoint must allow browser origins (see [Providers](https://docs.theprototype.app/ai/providers.md)). |
| Objects look wrong / oversized | Ask a follow-up ("half the size", "move it to the origin"). It edits in place. |
