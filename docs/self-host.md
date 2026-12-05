# Run your own cloud

The editor is free and runs without any server. The optional cloud adds accounts, saves, shared links and the AI
connector. You can run all of it on your own machines.

## What it takes

A Linux server or a Cloudflare account, PocketBase for accounts and saves, object storage for files, and about a day
of setup if you know Terraform.

```sh
git clone https://github.com/theprototype-app/core.git
```

To build and serve the editor itself, see [Running a local build](connection.md#running-a-local-build); for the
security headers a self-hosted copy should send, see [Security & Self-hosting](security.md#self-hosting).

## Get it ready-made

<div class="kit-cta" id="kit-interest" data-endpoint="https://theprototype.app/community/api/kit-interest" data-sitekey="" data-consent-version="kit-v5">
<p class="kit-ask">Want a full kit (cloud source, gateway, setup scripts, IaC layers, install guide) or simply technical support? Contact us here.</p>
<div class="kit-btns">
<button class="md-button md-button--primary" type="button" id="kit-open" aria-expanded="false" aria-controls="kit-form">I want the kit</button>
<button class="md-button" type="button" id="kit-support" aria-controls="kit-form">I need technical support</button>
</div>
<form class="kit-form" id="kit-form" hidden novalidate aria-label="Kit and support interest" data-readable="email, who you are (an individual, a school, a studio or a team at a company), what you want (the cloud kit, the cloud + AI gateway kit, technical support with your own setup, or not sure yet) and why you need it; a person sends it">
<div class="kit-row"><label for="kit-email">Email</label><input id="kit-email" name="email" type="email" autocomplete="email" maxlength="254" placeholder="name@example.com" required></div>
<div class="kit-two">
<div class="kit-row"><label for="kit-who">You are</label><select id="kit-who" name="who"><option value="individual">An individual</option><option value="school">A school</option><option value="studio">A studio</option><option value="company">A team at a company</option></select></div>
<div class="kit-row"><label for="kit-want">You want</label><select id="kit-want" name="want"><option value="kit">The cloud kit</option><option value="kit_gateway">The cloud + AI gateway kit</option><option value="support">Technical support with my own setup</option><option value="unsure">Not sure yet</option></select></div>
</div>
<div class="kit-row"><label for="kit-why">Why do you need it?</label><textarea id="kit-why" name="why" rows="3" maxlength="1000" placeholder="for example: our school cannot use a hosted service, or: we run it ourselves and are stuck on the AI gateway setup"></textarea></div>
<p class="kit-fine" id="kit-consent" aria-live="polite">We email you once, when the kit is ready.</p>
<div class="kit-check" id="kit-check"></div>
<div class="kit-btns"><button class="md-button md-button--primary" type="submit" id="kit-send">Send</button></div>
<p class="kit-status" id="kit-status" role="status" aria-live="polite"></p>
</form>
<noscript><p class="kit-fine">The form needs JavaScript.</p></noscript>
</div>
