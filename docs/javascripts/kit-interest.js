// The "Run your own cloud" page (self-host.md): the kit / support request form.
// Nothing is sent from the page: the button opens the visitor's own mail app (mailto:) with the
// subject and body built from the form. Does nothing on any other page.
(function () {
  var MAX_LEN = 1800; // the whole mailto: link, encoded
  var NOTE = '\n[Shortened to fit a link. Please send the rest in your next message.]';
  var CHOICES = {
    kit: { label: 'The cloud kit', subject: 'Kit request', line: 'Opens your mail app with the message ready; we email you once, when the kit is ready.' },
    kit_gateway: { label: 'The cloud + AI gateway kit', subject: 'Kit request (cloud + AI gateway)', line: 'Opens your mail app with the message ready; we email you once, when the kit is ready.' },
    support: { label: 'Technical support with my own setup', subject: 'Technical support request', line: 'Opens your mail app with the message ready; we reply by email, usually within a few working days.' },
    unsure: { label: 'Not sure yet', subject: 'Kit or support: not sure yet', line: 'Opens your mail app with the message ready; we reply by email with the options.' }
  };
  var WHO = { individual: 'An individual', school: 'A school', studio: 'A studio', company: 'A team at a company' };

  // state: { to, want, who, why } -> the mailto: link (subject + body encoded, at most MAX_LEN characters)
  function buildMailto(s) {
    var c = CHOICES[s.want] || CHOICES.kit;
    var head = 'Request: ' + c.label + '\nI am: ' + (WHO[s.who] || WHO.individual) + '\n\n';
    var why = String(s.why || '').replace(/\r\n?/g, '\n').trim();
    var base = 'mailto:' + s.to + '?subject=' + encodeURIComponent(c.subject) + '&body=';
    function link(text) { return base + encodeURIComponent(text); }
    var out = link(head + why);
    if (out.length <= MAX_LEN) return out;
    function prefix(n) { // never end on half of a surrogate pair
      var t = why.slice(0, n);
      return /[\ud800-\udbff]$/.test(t) ? t.slice(0, -1) : t;
    }
    var lo = 0, hi = why.length; // longest prefix of the description that fits with the note
    while (lo < hi) {
      var mid = Math.ceil((lo + hi) / 2);
      if (link(head + prefix(mid) + NOTE).length <= MAX_LEN) lo = mid; else hi = mid - 1;
    }
    return link(head + prefix(lo) + NOTE);
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { buildMailto: buildMailto, CHOICES: CHOICES, MAX_LEN: MAX_LEN };
  if (typeof document === 'undefined') return;
  var box = document.getElementById('kit-interest');
  if (!box) return;
  var form = document.getElementById('kit-form');
  var open = document.getElementById('kit-open');
  var want = document.getElementById('kit-want');
  var line = document.getElementById('kit-consent');
  var status = document.getElementById('kit-status');
  var to = box.getAttribute('data-mailto');

  function showLine() { line.textContent = (CHOICES[want.value] || CHOICES.kit).line; }
  function show(preset) {
    if (preset) { want.value = preset; showLine(); }
    form.hidden = false;
    open.setAttribute('aria-expanded', 'true');
  }
  open.addEventListener('click', function () {
    if (!form.hidden && !document.getElementById('kit-why').value) {
      form.hidden = true;
      open.setAttribute('aria-expanded', 'false');
      return;
    }
    show();
    document.getElementById('kit-who').focus();
  });
  document.getElementById('kit-support').addEventListener('click', function () {
    show('support');
    document.getElementById('kit-who').focus();
  });
  want.addEventListener('change', showLine);
  showLine();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var href = buildMailto({ to: to, want: want.value, who: document.getElementById('kit-who').value, why: document.getElementById('kit-why').value });
    status.textContent = 'Your mail app should open. If it did not, write to ' + to + '.';
    window.location.href = href;
  });
})();
