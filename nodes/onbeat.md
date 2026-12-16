# On Beat

Pulses on the shared music transport: every N beats or bars, shifted by an offset in beats. Every peer gets the same beats, and a wired Note Trigger plays exactly on the beat.

**Output:** event

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| every | 1 | how many beats (or bars) between pulses |
| unit | beats | `beats` or `bars` (a bar is 4 beats) |
| offset | 0 | shift in beats: 1.5 with every 1 bar pulses on the "and" of beat 2 |

It pulses only while the transport plays. A tempo change carries on from the beat it was on; no beat plays twice.

## Practical example

**On Beat** (every 1 beat) into the `trigger` of a **Note Trigger** on a drum machine (note 36): a kick on every beat for every player. Because the Note Trigger sees the next beat coming, it hands the note to the audio clock just before the beat, so the kick lands on the beat to the sample instead of a frame late.

!!! note
    Every peer evaluates its own copy of the graph from the same shared transport, so nothing about the beat or the notes is sent. See [Music Playground](https://docs.theprototype.app/music.md).
