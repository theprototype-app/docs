// node tools/kit-mailto-test.js : checks the self-host form's mailto: link (subject, body, encoding, length cap)
const assert = require('assert');
const { buildMailto, MAX_LEN } = require('../docs/javascripts/kit-interest.js');
let pass = 0, fail = 0;
function check(name, fn) { try { fn(); pass++; console.log('PASS ' + name); } catch (e) { fail++; console.log('FAIL ' + name + ': ' + e.message); } }
const parse = (h) => { const u = new URL(h); return { to: u.pathname, subject: u.searchParams.get('subject'), body: u.searchParams.get('body') }; };
const to = 'someone@example.com';
const subjects = { kit: 'Kit request', kit_gateway: 'Kit request (cloud + AI gateway)', support: 'Technical support request', unsure: 'Kit or support: not sure yet' };
for (const want of Object.keys(subjects)) {
  check('subject ' + want, () => {
    const r = parse(buildMailto({ to, want, who: 'school', why: 'we need it' }));
    assert.strictEqual(r.to, to); assert.strictEqual(r.subject, subjects[want]);
    assert.ok(r.body.startsWith('Request: ')); assert.ok(r.body.includes('I am: A school')); assert.ok(r.body.endsWith('we need it'));
  });
}
check('choice named in body', () => assert.ok(parse(buildMailto({ to, want: 'support', who: 'studio', why: 'x' })).body.includes('Technical support with my own setup')));
check('encoding round-trips', () => {
  const why = 'a&b=c?d#e %20 +plus\nline2 éü 😀';
  const h = buildMailto({ to, want: 'kit', who: 'company', why });
  assert.ok(!/[ \n&#](?=.*)/.test(h.split('?')[1].replace(/&body=/, '').replace(/^subject=[^&]*/, '')));
  assert.ok(parse(h).body.endsWith(why));
});
check('empty description', () => assert.ok(parse(buildMailto({ to, want: 'kit', who: 'individual', why: '' })).body.includes('Request:')));
check('length cap, ascii', () => {
  const h = buildMailto({ to, want: 'kit', who: 'individual', why: 'word '.repeat(400) });
  assert.ok(h.length <= MAX_LEN, h.length); assert.ok(parse(h).body.includes('[Shortened'));
});
check('length cap, worst-case encoding', () => {
  const h = buildMailto({ to, want: 'kit_gateway', who: 'company', why: '😀\n&'.repeat(400) });
  assert.ok(h.length <= MAX_LEN, h.length); assert.ok(parse(h).body.includes('[Shortened'));
  assert.doesNotThrow(() => decodeURIComponent(h.split('&body=')[1]));
});
check('short text is not trimmed', () => assert.ok(!parse(buildMailto({ to, want: 'kit', who: 'individual', why: 'short' })).body.includes('Shortened')));
console.log(`${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
