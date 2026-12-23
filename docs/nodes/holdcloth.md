# Hold Cloth

*Since 2.6.* Lets a [cloth](../cloth-and-ropes.md) go and hangs it up again, or changes how much wind it catches. Wire its
output into the object that moves as cloth.

## Parameters

| Parameter | Default | Meaning |
|---|---|---|
| held | on | off = its pins let go and it falls; on again it hangs where it did. Can be wired. |
| wind | 1 | times the wind it catches by itself, 0 to 5. Can be wired. |

It is the same for everyone, also for someone who joins later.

## Practical example

A curtain that drops when you click a cord: wire [On Click](onclick.md) into a [Toggle](toggle.md), and the toggle into
**held**.
