# Euclidean Rhythm

A Euclidean rhythm on the shared transport: k hits spread as evenly as possible over n steps, turned by a rotation (3 of 8 is x..x..x.).

**Output:** event

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| hits | 3 | how many pulses in the pattern |
| steps | 8 | pattern length in steps |
| rotation | 0 | turns the pattern left by this many steps |
| step | 1/16 | step length: 1/16, 1/8, beat, 1/2 or bar |

Some patterns to try: 3 of 8 (tresillo), 5 of 8 (cinquillo), 2 of 5, 4 of 9, 7 of 16. The first step of every pattern lines up with beat 1 of the transport.

## Practical example

Three Euclidean Rhythm nodes (4 of 16 on the kick, 3 of 8 rotated 2 on the snare, 7 of 16 on a hat) into three Note Triggers make a groove that stays in time on every peer.

!!! note
    Every peer evaluates its own copy of the graph from the same shared transport, so nothing about the beat or the notes is sent. See [Music Playground](https://docs.theprototype.app/music.md).
