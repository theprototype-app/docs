# The assistant chat

*Since 1.97.* What the **Assistant** tab shows while the model works, when something fails, and what you can do with a
message. To set the assistant up, see [AI Assistant](https://docs.theprototype.app/ai/assistant.md) and [Providers](https://docs.theprototype.app/ai/providers.md).

## While it waits

A running clock shows what the assistant is waiting for: the request is sent, the model is thinking, a tool is running,
or it is waiting to try again after a rate limit. It also says up front when it would give up.

A limit never cuts a model off mid-thought: it counts **silence** only, 3 minutes by default. Change it per provider in
**Settings ▸ AI ▸** your provider **▸ Stop after silence** (0 waits for ever).

After 30 seconds with nothing at all you can press **Keep waiting**, **Stop** or **Switch model**.

**Stop keeps what arrived:** the part of the reply you already have and the finished tool calls stay, with a line saying
what was kept.

## Errors in plain words

A provider's error reads as a sentence. For example:

- *Too large for Groq on_demand tier: this request is 8,421 tokens, your limit is 7,000 tokens/min*
- a rate limit, with how long to wait and how many tries were made
- a retired model, with **Choose a model**
- a busy provider, or an empty reply

If a request is too large for a free tier, check the [tool list](https://docs.theprototype.app/ai/providers.md#tool-list-short-or-full) setting.

## Actions on a message

Hover a message (or tap it) for a small row of buttons.

| On | Buttons |
|---|---|
| Every message | **Copy**, **Details**, **Raw** |
| A message you sent | **Resend**, **Edit & resend**: your words go back into the box, and Send replaces that message and everything after it |
| A reply | **Retry**, **Retry with another model** |

![The assistant window with a message and its reply, and under the reply a small row of buttons: Copy, Details, Raw, Retry and Retry with another model.](https://docs.theprototype.app/img/ai-chat/message-actions.webp)
*Figure: Click or hover a reply for its actions.*
## Details

For a **message you sent**: its words and characters, the tokens sent with an estimate by part (system, tools, history,
scene, your message, pictures), the model, the server address and the thinking setting.

For a **reply**: tokens out and thinking tokens, time to the first token, total time, tokens per second, each tool call
with its result and time, retries, why it stopped, and the cost when the provider reports one.

**Copy details** is inside the panel.

## Raw

**Raw** shows the request as plain JSON, with keys removed, pictures reduced to their size and the tool descriptions
folded. On a reply it shows the provider's raw answer or error. **Copy raw** copies it. Raw JSON is kept for this
session only; it is never part of a saved chat.

## A summary line under each exchange

Turn on **Settings ▸ AI ▸ Always show details line** to print a short line under each exchange, for example
*78.4k in / 312 out · 12 s · 3 tools*.

## Thinking level

Each chat provider has a **Thinking** setting: **Default**, **Off**, **Low**, **Medium** or **High** (Gemini also takes a
token budget). More thinking is slower and uses more tokens. **Default** sends nothing; a model without the setting may
refuse another value. For Claude models see [Anthropic (Claude)](https://docs.theprototype.app/ai/providers.md#anthropic-claude).

A connected AI can change the thinking level and the details line for you, after asking you first.
