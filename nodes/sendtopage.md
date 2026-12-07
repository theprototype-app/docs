# Send to Page

Tells the web page around an embedded copy of this scene: sends this event name and the value when a pulse arrives
(see [Embed API](https://docs.theprototype.app/embed-api.md)).

**Output:** effect

## Inputs

| Input | Type | Meaning |
|---|---|---|
| trigger | event | the pulse that sends |
| value | any | a number or words for the page |

## Parameters

| Parameter | Default | Where |
|---|---|---|
| name | added | the event name; it must be listed as public in Publish > Settings > Embed |

## Practical example

When the player puts the product in the basket (an **On Click**), **Send to Page** `added` lets the shop page update its cart.
