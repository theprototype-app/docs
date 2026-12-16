# Scale Note

A MIDI note from a scale degree (0 is the root), or the third, fifth or seventh of the chord built on that degree.

**Output:** number (a MIDI note)

## Inputs

| Input | Type | Meaning |
|---|---|---|
| degree | number | the scale step: 0 is the root, 7 in a seven-note scale is the root an octave up, -1 the step below |
| octave | number | octaves up (or down when negative) |

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| degree | 0 | the degree when nothing is wired |
| root | 60 | the root note (60 is middle C) |
| scale | major | major, minor, harmonicminor, dorian, mixolydian, pentatonic, minorpentatonic, blues, chromatic |
| chord tone | root | root, third, fifth or seventh of the chord built on the degree (in C major, degree 4 with fifth is D) |

## Practical example

A **Counter** counting On Beat pulses into `degree` walks up the scale one note per beat; wire the Scale Note into a Note Trigger's `note`.

!!! note
    Every peer evaluates its own copy of the graph from the same shared transport, so nothing about the beat or the notes is sent. See [Music Playground](https://docs.theprototype.app/music.md).
