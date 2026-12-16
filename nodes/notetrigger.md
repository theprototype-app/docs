# Note Trigger

Plays a note on the connected audio device when a pulse arrives - a drum pad, a sampler pad, a synth key. Snap moves the note to the next beat or step of the shared transport.

**Output:** effect

## Inputs

| Input | Type | Meaning |
|---|---|---|
| trigger | event | the pulse that plays the note |
| note | number | the note number (60 = middle C; a drum machine's pad n is 36 + n) |
| velocity | number | 0..1 |

## Parameters

| Parameter | Default | Where |
|---|---|---|
| note | 60 | default note |
| velocity | 0.9 | default velocity |
| snap to beat | off | off, 1/16, 1/8, beat or bar: a pulse waits for the next grid point of the transport, so a played note lands in time |

A pulse from an **On Beat** or **Euclidean Rhythm** node is handed to the audio clock just ahead of the beat, so it starts on the beat to the sample. A wired `note` or `velocity` is read at the moment the note plays.

## Practical example

An **On Impact** sensor on a crate into **Note Trigger** (note 36) on a drum machine: every time the crate lands, the kick fires - on every peer, from the same replicated pulse, once per pulse.

!!! note
    Every peer evaluates its own copy of the graph from the same shared transport and the same replicated pulses, so nothing about the music is sent per frame. See [Music Playground](https://docs.theprototype.app/music.md).
