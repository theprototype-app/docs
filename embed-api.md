# Talk to an embedded scene (Embed API)

The web page around an embedded scene can set its public values, fire its public events and hear both.

1. In the editor: Publish / Export > Settings > Embed. Add your page's address (for example
   `https://shop.example`, no path), then list the public events and values (comma separated).
   With no page listed, the embed only reports (the `tp-play` notices), as before.
2. In the flow: **On Page Event** (name) fires when the page sends that event; **Send to Page** (name)
   tells the page. A **Store Value** whose key is public is heard by the page whenever it changes.

Messages are `{ type: 'tp-embed', v: 1, op, ... }`. The page sends `hello`, `set-value` and `fire-event`;
the scene answers `ready`, `value`, `event` and `refused` (at most once a second). The scene accepts only
messages from a listed page, at most 20 at once then 10 a second, with a public name and a number or up to 200 characters of text.

```html
<iframe id="scene" src="https://theprototype.app/play?scene=YOUR_SCENE_URL" width="800" height="500"></iframe>
<button id="red">Red</button> <button id="buy">Buy</button> <span id="said"></span>
<script>
  const frame = document.getElementById('scene');
  const send = (msg) => frame.contentWindow.postMessage({ type: 'tp-embed', v: 1, ...msg }, 'https://theprototype.app');
  addEventListener('message', (e) => {
    if (e.origin !== 'https://theprototype.app' || e.data?.type !== 'tp-embed') return;
    if (e.data.op === 'ready') console.log('public:', e.data.events, e.data.values);
    if (e.data.op === 'value') document.getElementById('said').textContent = e.data.name + ' = ' + e.data.value;
    if (e.data.op === 'event') document.getElementById('said').textContent = 'scene says ' + e.data.name;
  });
  addEventListener('message', function onLoaded(e) {
    if (e.data?.type === 'tp-play' && e.data.event === 'loaded') { send({ op: 'hello' }); removeEventListener('message', onLoaded); }
  });
  document.getElementById('red').onclick = () => send({ op: 'set-value', name: 'colour', value: 'red' });
  document.getElementById('buy').onclick = () => send({ op: 'fire-event', name: 'buy', value: 1 });
</script>
```

AI: your connected AI can list the public events and values (update_objects on "scene", `embed.events` /
`embed.values`) and can PREPARE pages (`embed.prepareOrigins`); a page is allowed only after you press
Confirm in Publish > Settings.

## Switch a material variant from the page

Wire **On Page Event** (`colour`) into **Set Variant**, with the event's value into its `variant` input and an
Object Selector on the product into `object`. List `colour` as a public event. The page then picks the look:

```js
send({ op: 'fire-event', name: 'colour', value: 'Teal' });
```

See [Material variants](https://docs.theprototype.app/material-variants.md).
