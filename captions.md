# Captions and subtitles

Subtitles on Timeline sequences, captions made from speech, and live captions in voice chat. For captions of
*sounds* in a game, see [Accessibility](https://docs.theprototype.app/accessibility.md#captions).

## Caption tracks in the Timeline

- **Add track ▸ Captions** adds a subtitle track to a sequence. Each cue has its **text** (up to three lines,
  Shift+Enter for a new line) and an optional **speaker**, shown as "Ana: Hello".
- Subtitles show for **everyone** while the sequence plays or while anyone scrubs it, in the editor too: at the
  bottom of the screen, on a phone above the touch controls, and in a headset on the caption strip low in your view.
  Mute the track to hide them.
- The Accessibility **Captions** switch is separate: it shows captions of sounds in a game.

## Import, export and captions from speech

Sequence menu (⋯) ▸ **Captions**:

- **Import .srt / .vtt…** puts the cues on a new caption track named after the file (on a caption track's own menu:
  into that track). WebVTT `<v Name>` voices become speakers.
- **Export .vtt** / **Export .srt** writes every unmuted caption track of the sequence, in time order.
- **Caption the speech in audio clips** turns the speech in the selected audio clips (or all of them) into timed cues
  on an "Auto captions" track; one undo removes it. It uses the **caption engine**:
    - the **Captions module** (Modules ▸ Captions) runs on this device: English, nothing is uploaded;
    - otherwise your speech-to-text server from Settings ▸ AI ▸ Voice typing (OpenAI whisper-1, Groq
      whisper-large-v3, or a self-hosted whisper.cpp / faster-whisper). Other languages go here.

Choose in **Settings ▸ Accessibility ▸ Captions from speech** (Auto, On this device or Server) and set the spoken
language there.

## Burned-in captions on recordings

The Record dialog's **Burn in captions** (on by default) paints the subtitles on screen into the video.

## The Captions module (in the browser)

*New in the gallery with 2.2.* Install **Captions** from Modules. On install it downloads the speech runtime
(transformers.js 4 and ONNX Runtime Web, about 29 MB, about 7 MB over the wire) and the Moonshine tiny English model
(about 32 MB) once; both stay cached in the browser. The card's menu has **Download the speech model now** and
**Switch model (tiny ⇄ base)** (base: about 67 MB, more accurate). Moonshine's English models are MIT licensed; the
runtime is shared with other in-browser AI modules (one cached copy).

## Live captions in voice chat

Settings ▸ Accessibility ▸ **Live captions in voice chat**:

- **Let others caption my voice** is off by default. While it is on, what you say in voice chat is turned into text
  and shown to the session under your avatar and at the bottom of the screen, and a **CC** mark shows beside your
  name in the people list and on your avatar's label. Turning it off stops it at once. Nobody's voice is captioned
  without their own switch.
- **Show live captions**: whether you see them.
- **Transcribe for the session**: one device does the work for everyone, so a headset or a phone needs no model.
  **Auto** (a desktop with the Captions module; audio stays on that device), **On** (also with your speech-to-text
  server; voices are sent to it), **Off**. When several devices volunteer, one is chosen automatically; the row says
  which one.
