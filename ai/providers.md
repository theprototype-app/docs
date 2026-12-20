# AI Providers

The assistant needs a model to talk to. You supply one: a hosted provider like Grok or
Gemini, or your own self-hosted endpoint. Configure it once in **Settings ▸ AI**.

Most providers speak the **OpenAI chat-completions** dialect. **Anthropic (Claude)** has its own preset, which
talks to the Anthropic API (*since 1.97*).

## Adding a provider

1. Open **Settings ▸ AI** and click **Add chat provider**.
2. Pick a preset; it fills in the base URL and a default model:

    | Preset | Base URL | Notes |
    |---|---|---|
    | **Grok (x.ai)** | `https://api.x.ai/v1` | Needs an x.ai API key. |
    | **Gemini (Google)** | `https://generativelanguage.googleapis.com/v1beta/openai` | Google AI Studio key; OpenAI-compatibility layer. |
    | **Anthropic (Claude)** | `https://api.anthropic.com/v1` | A key from the Anthropic console. *Since 1.97*, [see below](#anthropic-claude). |
    | **OpenAI** | `https://api.openai.com/v1` | Needs an OpenAI API key. |
    | **OpenRouter** | `https://openrouter.ai/api/v1` | Needs an OpenRouter key. |
    | **Ollama** | `http://localhost:11434/v1` | A server on this computer; usually no key. |
    | **LM Studio** | `http://localhost:1234/v1` | A server on this computer; usually no key. |
    | **llama.cpp** | `http://localhost:8080/v1` | A server on this computer; usually no key. |
    | **vLLM** | `http://localhost:8000/v1` | A server on this computer; usually no key. |
    | **Custom** | *(you fill it in)* | Any other OpenAI-compatible server, on another computer or port. |

    *Since 2.3.0* the form has presets for OpenAI, OpenRouter, Ollama, LM Studio, llama.cpp and vLLM. OpenAI, OpenRouter and the four local presets have no default model: pick one from the list the server gives.
    Under the key field, **Get a key** opens the hosted provider's own page for making one.

3. Paste your **API key / bearer token**, adjust the **model id** if needed, and **Save**.
4. Use **Test connection** to confirm the endpoint and key work before you rely on them. It answers within about 10 s
   and says what is wrong (see Troubleshooting below).
5. Select the provider (the radio button) to make it active.

**Signed in on theprototype.app?** The cloud plugin may add a **hosted** provider row for you, with no key, URL or model to
type. It is experimental and appears only while the hosted hardware is reachable. A provider you configured yourself
always stays the selected one; the hosted row sits beside it for you to switch to.

You can keep several providers side by side (for example Grok plus two self-hosted boxes)
and switch the active one from the assistant window or Settings.

## Find local servers

*Since 2.3.0.* In the provider form, press **Find local servers** to look for Ollama, LM Studio, llama.cpp and vLLM on this computer,
at their default ports (11434, 1234, 8080 and 8000). Nothing is checked until you press it, no key or cookie is sent,
and **Use** fills in the form for a server it found; nothing is saved until you **Save**. Your browser may ask to allow
local network access. A server that answers but blocks this site is listed too: change its
[allowed-origins setting](#self-hosted-vllm-endpoints), then look again.

## Anthropic (Claude)

*Since 1.97.* Pick **Anthropic (Claude)**, paste a key from the Anthropic console and choose a model. The list comes
from your account; Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable 5.2 are offered before it loads. Replies stream,
the model's thinking shows in the status row, scene tools work, and errors read in plain words (a rejected key, no
access to a model, a retired model, a rate limit with its wait, a busy service that is tried again, a request that is
too large). There is no Temperature field for this provider.

!!! warning "The key is used from your browser"
    The app has no server of its own in between: your browser calls the Anthropic API directly, which Anthropic allows
    only with an explicit browser-access setting that the app sends. Anyone who can use this browser profile can read
    and use the key ([where keys are stored](#where-keys-are-stored)), so use a key of its own with a spending limit.

![The Add chat provider form with the preset Anthropic (Claude): name, base URL, API key and model fields.](https://docs.theprototype.app/img/ai-providers/anthropic-form.webp)
*Figure: Settings ▸ AI ▸ Add chat provider, with the Anthropic (Claude) preset.*
**Thinking.** The provider's **Thinking** setting maps to each model's own control:

| Setting | What the model does |
|---|---|
| **Default** | Thinks as much as the model does on its own |
| **Off** | No thinking where the model allows it; on a model that always thinks, the lowest effort |
| **Low / Medium / High** | That effort. On an older model without effort levels, a thinking budget of about 2,000, 8,000 or 16,000 tokens |

## Tool list: short or full

*Since 1.97.* The assistant tells the model which tools it can use, and that list takes tokens on every turn. To free
tiers, small providers and self-hosted servers it now sends a **short** list (about a tenth of the size) and looks up
any other tool when it needs it, so a first message fits a free tier. Anthropic, OpenAI, x.ai and Google get the
**full** list, and so do their paid models on OpenRouter. Change it per provider in **Settings ▸ AI ▸** your provider
**▸ Tool list**: **Automatic**, **Short** or **Full**. The row's text says which list Automatic picks for that address.

What Short costs: when the model needs a tool that is not on the short list, it looks it up first, so a rare tool
takes one extra step. If a capable model on a large plan keeps looking tools up, set it to **Full**. On a free tier, keep **Short**: the full list is around 78k
tokens a first message, more than many free limits allow per minute. See also
[Local & small models](https://docs.theprototype.app/ai/local-models.md#tool-list-short-by-default).

## Self-hosted / vLLM endpoints

Use a local preset, or point **Custom** at your server's OpenAI-compatible base (the URL that ends in
`/v1`), set the model id to whatever your server serves, and add a bearer token if it
requires one. An address typed without `https://`, or pasted with `/chat/completions` on the end, is fixed up for
you. **Will call …** under the field shows the exact address the app will use.

!!! warning "Allow browser origins (CORS)"
    The app runs entirely in your browser and calls the endpoint directly, with no
    backend proxy. A self-hosted server must therefore send permissive CORS headers, or
    the browser blocks the request. For vLLM, start it with:

    ```
    vllm serve <model> --allowed-origins '["*"]'
    ```

    Ollama: set `OLLAMA_ORIGINS=https://theprototype.app`. LM Studio: turn on **Enable CORS** in its server
    settings. Other servers have an equivalent allowed-origins setting. **Test connection** tells a server that
    answers without allowing this site (CORS) apart from one it cannot reach at all.

## Where keys are stored

!!! danger "Keys are stored unencrypted"
    API keys live in this browser's **local storage**, in plain text (the same place as
    every other setting). They never leave your device except in the requests you make to
    the provider you configured. Anyone with access to this browser profile can read them,
    and **Reset settings** erases them. Prefer scoped or throwaway keys, and don't enter a
    production key on a shared machine.

## Troubleshooting

| Message | Meaning |
|---|---|
| **Invalid API key or unauthorized** | Wrong or expired key (HTTP 401/403). |
| **Rate limited** | Too many requests / quota exhausted (HTTP 429). |
| **Endpoint not found** | The base URL is wrong (HTTP 404). Check the `/v1` path. |
| **The server answered, but does not allow this site (CORS)** | The server is up but blocks the browser. See the CORS note above (the message names the setting for vLLM / Ollama / LM Studio). |
| **Could not reach …** | Wrong address or port, the server is down, or (self-signed HTTPS) the browser does not trust its certificate yet. Open `<base URL>/models` in a new tab, accept it, then test again. |
| **The browser blocks an http:// address on this https page** | Use `https://`, or `http://127.0.0.1` for a server on this computer. |
| **No answer … within 10 s** | The server is slow or unreachable. |
| **Key rejected** | The provider refused the key (also Google's `API_KEY_INVALID`). |
| **Unknown model** | Use an id from the model list. On vLLM it is the `--served-model-name` value. |
| **The server is not set up for tool calls** | Start vLLM with `--enable-auto-tool-choice --tool-call-parser <parser>` (Qwen3: `qwen3_xml`; many others: `hermes`). |
| **The conversation is longer than the model's context** | Start a new chat, or raise `--max-model-len` on the server. |
| **Provider server error** | The provider returned a 5xx. Try again later. |
