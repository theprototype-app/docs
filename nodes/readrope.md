# Read Rope

*Since 2.6.* Says how taut a [rope, cable or chain](https://docs.theprototype.app/cloth-and-ropes.md) is.

## Inputs

| Handle | Type | Meaning |
|---|---|---|
| rope | object | which rope; without it, the object whose graph this is |

## Outputs

| Handle | Type | Meaning |
|---|---|---|
| (main) | number | 0 = its ends are together, 1 = pulled straight |
| span | number | metres between its ends |
| length | number | its length in metres |

## Practical example

A bell that rings when the rope is pulled: compare the main output with 0.98 and wire the result into a sound.
