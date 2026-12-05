// The "Run your own cloud" page (self-host.md): the interest form. Does nothing on any other page.
// The page keeps nothing: the form posts to the site's own cloud (POST /community/api/kit-interest),
// which checks Cloudflare Turnstile and stores the answer. Turnstile's script loads only once the
// form is opened. The line under the form follows the "You want" choice, and that exact line is
// sent (and stored) with the answer.
(function () {
  var box = document.getElementById('kit-interest');
  if (!box) return;
  var LINES = {
    kit: 'We email you once, when the kit is ready.',
    kit_gateway: 'We email you once, when the kit is ready.',
    support: 'We reply by email about your setup, usually within a few working days.',
    unsure: 'We email you once with the options, when the kit is ready.'
  };
  var ERRORS = {
    bad_email: 'Please check the email address.',
    too_long: 'The reason is too long: 1000 characters at most.',
    too_many: 'Too many sends from here. Please try again in an hour.',
    check_failed: 'The spam check did not pass. Please try again.'
  };
  var form = document.getElementById('kit-form');
  var open = document.getElementById('kit-open');
  var want = document.getElementById('kit-want');
  var line = document.getElementById('kit-consent');
  var status = document.getElementById('kit-status');
  var send = document.getElementById('kit-send');
  var endpoint = box.getAttribute('data-endpoint');
  var sitekey = box.getAttribute('data-sitekey') || '';
  var version = box.getAttribute('data-consent-version');
  var token = '';
  var widget = null;

  function showLine() {
    line.textContent = LINES[want.value] || LINES.kit;
  }
  function say(text, bad) {
    status.textContent = text;
    status.classList.toggle('kit-bad', !!bad);
  }

  function loadCheck() {
    if (widget !== null || !sitekey) return;
    widget = 'loading';
    window.kitTurnstileReady = function () {
      widget = window.turnstile.render('#kit-check', {
        sitekey: sitekey,
        action: 'kit-interest',
        appearance: 'interaction-only',
        callback: function (t) { token = t; },
        'expired-callback': function () { token = ''; },
        'error-callback': function () { token = ''; }
      });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=kitTurnstileReady';
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }

  function show(preset) {
    if (preset) {
      want.value = preset;
      showLine();
    }
    form.hidden = false;
    open.setAttribute('aria-expanded', 'true');
    if (!sitekey) {
      say('The form opens soon. Please check back in a few days.', true);
      send.disabled = true;
      return;
    }
    loadCheck();
  }

  open.addEventListener('click', function () {
    if (!form.hidden && !document.getElementById('kit-email').value) {
      form.hidden = true;
      open.setAttribute('aria-expanded', 'false');
      return;
    }
    show();
    document.getElementById('kit-email').focus();
  });
  document.getElementById('kit-support').addEventListener('click', function () {
    show('support');
    document.getElementById('kit-email').focus();
  });
  want.addEventListener('change', showLine);
  showLine();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('kit-email');
    if (!email.value.trim() || !email.checkValidity()) {
      say(ERRORS.bad_email, true);
      email.focus();
      return;
    }
    if (!token) {
      say('One moment: the spam check is still running. Press Send again in a few seconds.', true);
      return;
    }
    send.disabled = true;
    say('Sending...');
    var body = {
      email: email.value.trim(),
      who: document.getElementById('kit-who').value,
      want: want.value,
      why: document.getElementById('kit-why').value,
      consent: line.textContent,
      consentVersion: version,
      token: token
    };
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), credentials: 'omit' })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok === true, error: j.error }; });
      })
      .catch(function () { return { ok: false }; })
      .then(function (res) {
        if (res.ok) {
          form.querySelectorAll('input, select, textarea, button').forEach(function (el) { el.disabled = true; });
          say('Thank you, we have your answer. ' + line.textContent);
          return;
        }
        send.disabled = false;
        token = '';
        if (window.turnstile && widget && widget !== 'loading') window.turnstile.reset(widget);
        say(ERRORS[res.error] || 'Something went wrong. Please try again later.', true);
      });
  });
})();
