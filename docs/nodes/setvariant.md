# Set Variant

Shows one of an object's saved material variants (Inspector > Variants) when a pulse arrives.

**Output:** effect

## Inputs

| Input | Type | Meaning |
|---|---|---|
| trigger | event | the pulse that switches the look |
| object | object | the object holding the variants (wire an Object Selector) |
| variant | any | the variant name (else the node's `variant` parameter) |

## Parameters

| Parameter | Default | Where |
|---|---|---|
| variant | (empty) | a variant name, as listed in Inspector > Variants |

Only this player's view changes and nothing is saved: every player runs the same flow and sees the same trigger.

## Practical example

Three **On Click** buttons, each wired into its own **Set Variant** (`Red`, `Teal`, `Graphite`) with the product's
Object Selector: a colour picker for a product page.
