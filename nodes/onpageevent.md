# On Page Event

Pulses when the web page around an embedded copy of this scene fires this event (see [Embed API](https://docs.theprototype.app/embed-api.md)).

**Output:** event, plus `value` (what the page sent: a number or text)

## Parameters

| Parameter | Default | Where |
|---|---|---|
| name | buy | the event name; it must be listed as public in Publish > Settings > Embed |

Does nothing in the editor, or in an embed whose page is not on the allowed list.

## Practical example

Wire it into **Set Variant** with its value into `variant`: the page's colour buttons switch the product.
