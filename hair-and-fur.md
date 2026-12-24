# Hair, fur and grass

*Since 2.7.* Long hair that swings, a coat on an animal, a meadow round your feet. All three are in the
[Inspector](https://docs.theprototype.app/interface.md) under **Material**, move in the scene's [wind](https://docs.theprototype.app/weather.md) and get dark and heavy when wet.

## Hair

**Hair look** is for hair that is already modelled: **Natural**, **Silky**, **Coarse**, **Fine and soft** or **Doll**. It adds
two highlights, strands, and light coming through at the edges. It needs a Standard or Physical material.

**Long hair** grows real strands on any object: **Short**, **Bob**, **Long**, **Curly** or **Spiky**.

| Control | What it does |
|---|---|
| **Length**, **Thickness**, **Curl**, **Volume** | The cut |
| **Hold** | How much it keeps its shape instead of hanging |
| **Grows down to** | How far down the head it grows |
| **Moves in the wind** | How much it sways: 0 keeps it still (new in 2.8) |
| **Combed** | **Down**, **Back** or **Parted** |
| **Hair colour** | Its own colour, or the object's |
| **Clumps when wet** | How much soaked hair draws together into locks |

Long hair costs a known amount. A screen grows it on its biggest few objects: six on a computer, two on a phone, none on a
headset yet. The others keep the hair look.

## Fur

Pick **Short coat**, **Thick fur**, **Long and shaggy**, **Plush toy** or **Rug** under **Fur and grass**. It works on an
object, an imported model or a group. An animal made of many parts gets one coat, and its eyes and claws stay bare.

| Control | What it does |
|---|---|
| **Length**, **Thickness** | The coat. Fur length is a share of the object's longest side, so a bigger copy has longer fur. |
| **Lies flat**, **Combed** | Which way the hairs lie, and how flat |
| **Tufts**, **Messy**, **Hair variation** | How even it is |
| **Moves in the wind** | How much it sways |
| **Fur colour**, **Tip colour** | One colour at the root, another at the tips |

**By body part** (*new in 2.8*): an animal with bones has the choice **Length and direction ▸ By body part**. The coat is
worked out from its bones, short on the face and the legs, long on the neck and the tail, each part combed its own way. A
slider for each part then changes its length on its own; a mane starts at 0.

A model can bring its own coat in a `_FUR` vertex attribute: the first three numbers are the way the hair lies, the fourth
its length from 0 to 1.

## Grass

**Lawn** and **Tall grass** cover a ground of any size, on hills too. The blades stand round wherever you are.
**Height in metres** sets how tall they are.

**Add ▸ Effects** has a **Fur ball** and **Tall grass** to try.

## What each device draws

| Device | Fur and grass |
|---|---|
| Computer | The full coat |
| Phone | A simpler coat |
| Headset | A painted coat |

A device goes one step down when its frames are slow. Reduced motion keeps the coat still. Hanging cloth and ropes get the
painted coat only. Hair and fur show in the [Cinematic view](https://docs.theprototype.app/cinematic-view.md) and in scene pictures, but not in a
path-traced [photo](https://docs.theprototype.app/photo-mode.md).

## With an AI

A [connected AI](https://docs.theprototype.app/ai/build-with-an-agent.md) can set all of it: "give the dog a short brown coat and put it in tall grass".
These are fields of `update_objects`:

| Field | Values |
|---|---|
| `object.fur` | `short`, `fox` (Thick fur), `long`, `plush`, `rug`, `lawn`, `meadow` (Tall grass) or `none` |
| `object.furLength` | Grass: metres. Fur: a share of the object's longest side. |
| `object.furDensity`, `furLie`, `furClump`, `furMessy`, `furVariation`, `furShine`, `furSway` | 0 to 1 |
| `object.furComb`, `furColor`, `furTip` | Which way it lies (`out` is forward), and the two colours |
| `object.furFace`, `furEars`, `furNeck`, `furBack`, `furBelly`, `furLegs`, `furTail`, `furMane` | 0 to 2: the length of one body part, for an animal with bones (new in 2.8) |
| `object.hair` | `natural`, `silky`, `coarse`, `fine`, `doll` or `none` |
| `object.hairStyle` | `short`, `bob`, `long`, `curly`, `spiky` or `none`: grows real strands |
| `object.hairLength`, `hairCurl`, `hairHold`, `hairVolume`, `hairColor` | The cut and its colour. Length is in heights of the object. |
| `object.hairSway` | 0 to 1: how much long hair moves in the wind (new in 2.8) |

!!! tip "Put fur on the animal's group"
    Then all its parts share one coat. Keep horns and noses outside that group.
