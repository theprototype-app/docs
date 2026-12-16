# Random in Key

A random note of a scale, one per step of the shared transport. The seed is part of the node, so every player hears the same notes.

**Output:** number (a MIDI note)

## Inputs

| Input | Type | Meaning |
|---|---|---|
| step | number | which note of the sequence; leave it unwired to step with the transport |
| seed | number | the sequence to play; a different seed is a different melody |

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| root | 60 | the lowest note |
| scale | minorpentatonic | the scale the notes come from |
| octaves | 1 | how many octaves up from the root it may pick |
| seed | 1 | the seed when nothing is wired |
| step | beat | how long each note lasts when stepping with the transport |

The note is a function of the seed and the step only, never of a local random, so every player hears the same melody, and the same seed plays the same melody again next time.

## Practical example

**On Beat** (every beat) into a Note Trigger's `trigger` and **Random in Key** (seed 11) into its `note`: a generative bass line that every player hears the same way.

!!! note
    Every peer evaluates its own copy of the graph from the same shared transport, so nothing about the beat or the notes is sent. See [Music Playground](https://docs.theprototype.app/music.md).
