# Arpeggio

Plays a chord's notes in turn, one per step of the shared transport (or a wired step): up, down, up and down, or a seeded shuffle.

**Output:** number (a MIDI note)

## Inputs

| Input | Type | Meaning |
|---|---|---|
| step | number | which note of the pattern; leave it unwired to step with the transport |

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| root | 60 | the chord's root note |
| chord | major | major, minor, maj7, min7, dom7, sus4, dim, aug |
| order | up | up, down, updown (top and bottom notes once) or random (a seeded shuffle, new each cycle) |
| octaves | 1 | how many octaves the pattern spans |
| step | 1/8 | how long each note lasts when stepping with the transport |

## Practical example

**On Beat** (every 0.5 beats) into a Note Trigger's `trigger`, and **Arpeggio** (min7, updown, 2 octaves, step 1/8) into its `note`: a rolling arpeggio, the same notes on every peer. The Note Trigger reads the Arpeggio at the beat it plays, so each note matches its beat.

!!! note
    Every peer evaluates its own copy of the graph from the same shared transport, so nothing about the beat or the notes is sent. See [Music Playground](https://docs.theprototype.app/music.md).
