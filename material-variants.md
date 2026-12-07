# Material variants

An object, or a group, can keep several named looks: the same chair in red, teal and graphite. Switch them in the
editor, from a flow in Play, from the web page around an embed, or with your connected AI.

## Save looks

1. Select the object (or the group) and set up its first look: colours, presets, maps.
2. In the Inspector, **Variants**: type a name (for example `Red`) and press **Enter** or **Save**.
3. Change the look and save again under another name. Saving under a name that exists replaces that look.

A group keeps one look for every mesh inside it, so a two-tone product switches as one.

## Switch

- **Inspector**: press a variant's chip. It is one Undo step, and everyone in the session sees it.
- **Remove** a variant with the x on its chip; the look the object wears stays.
- **Flow**: the **Set Variant** node shows a variant when triggered (wire the object in through an Object Selector).
  It changes what this player sees, in Play or in an embed, and is not saved.
- **Embed**: see [Embed API](https://docs.theprototype.app/embed-api.md#switch-a-material-variant-from-the-page).

The **Product shot** starter scene has a knot with three variants to try.

## glTF

Exported glTF and GLB files carry the variants as `KHR_materials_variants`, which product viewers read. Importing a
file with that extension gives the object its variants.

## AI

Your connected AI can read the variant names, switch (`update_objects` with `variants`), save the current look
(`variants.save`) and remove one (`variants.remove`). No confirmation is needed: it is scene editing, and Undo takes it back.
