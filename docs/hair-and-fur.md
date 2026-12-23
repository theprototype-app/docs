# Hair, fur and grass

*Since 2.7.* Long hair that swings, a coat on an animal, a meadow round your feet. All three are in the
[Inspector](interface.md) under **Material**, move in the scene's [wind](weather.md) and get dark and heavy when wet.

## Hair

**Hair look** is for hair that is already modelled: **Natural**, **Silky**, **Coarse**, **Fine and soft** or **Doll**. It adds
two highlights, strands, and light coming through at the edges. It needs a Standard or Physical material.

**Long hair** grows real strands on any object: **Short**, **Bob**, **Long**, **Curly** or **Spiky**.

| Control | What it does |
|---|---|
| **Length**, **Thickness**, **Curl**, **Volume** | The cut |
| **Hold** | How much it keeps its shape instead of hanging |
| **Grows down to** | How far down the head it grows |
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
| **Length**, **Thickness** | The coat |
| **Lies flat**, **Combed** | Which way the hairs lie, and how flat |
| **Tufts**, **Messy**, **Hair variation** | How even it is |
| **Moves in the wind** | How much it sways |
| **Fur colour**, **Tip colour** | One colour at the root, another at the tips |

A model can bring its own coat in a `_FUR` vertex attribute: the first three numbers are the way the hair lies, the fourth
its length from 0 to 1.

## Grass

**Lawn** and **Tall grass** cover a ground of any size, on hills too. The blades stand round wherever you are.

**Add ▸ Effects** has a **Fur ball** and **Tall grass** to try.

## What each device draws

| Device | Fur and grass |
|---|---|
| Computer | The full coat |
| Phone | A simpler coat |
| Headset | A painted coat |

A device goes one step down when its frames are slow. Reduced motion keeps the coat still. Hanging cloth and ropes get the
painted coat only. Hair and fur show in the [Cinematic view](cinematic-view.md) and in scene pictures, but not in a
path-traced [photo](photo-mode.md).

## With an AI

A [connected AI](ai/build-with-an-agent.md) can set all of it: "give the dog a short brown coat and put it in tall grass".
