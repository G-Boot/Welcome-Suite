// Exercise the actual bundled pages with Support's browser stand-in, using a disposable profile.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {outputs} = require('../build.cjs');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

async function check(app, sample) {
  const byId = id => document.getElementById(id);
  const requireThat = (value, message) => { if (!value) throw Error(message); };
  try {
    const previous = window.app.loadState();
    await window.ftOpenRoomWelcome('room', sample);
    const text = 'Bienvenidos a la sala #musica';
    requireThat(window.ftReplacesOther('room', sample), 'Unrecognised HTML should have a replacement warning');
    if (app === 'creator') {
      requireThat(window.app.loadState() === previous, 'The room replaced a local draft');
      requireThat(byId('review-room').srcdoc.includes(text), 'Room preview lost the greeting');
      document.querySelector('#gallery .template').click();
      byId('body').value = text;
      byId('body').dispatchEvent(new Event('input', {bubbles:true}));
      byId('apply-room').click();
      requireThat(byId('welcome-review').open && !window.current, 'Room review was skipped');
      const accept = byId('review-accept');
      // Review enables Apply after the embedded artwork has decoded.
      for (let i = 0; accept.disabled && i < 100; i++) await new Promise(resolve => setTimeout(resolve, 25));
      accept.click();
      requireThat(window.current === byId('source').value, 'Applied HTML differs from the preview');
    } else {
      const state = JSON.parse(window.app.loadState()).workspaces[app];
      const draft = state.drafts[state.selected];
      requireThat(draft.picture.rows.some(row => row.kind === 'text'), 'Missing Designer text layer');
      byId('apply-room').click();
    }
    requireThat(window.current?.includes(text), 'Room export lost the greeting');
    requireThat(!window.current.includes('filetopia-welcome'), 'Editable data in the room export');
    requireThat(!window.ftReplacesOther('room', window.current), 'Applied design not recognised');
    document.body.dataset.check = 'passed';
  } catch (error) {
    document.body.dataset.check = 'failed: ' + error.message;
  }
}

for (const [app, file] of Object.entries(outputs)) {
  test(app + ' opens and applies a welcome through the client host', t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'welcome-browser-'));
    t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
    const sample = JSON.stringify(read('client/samples/plain.html')).replaceAll('<', '\\u003c');
    const scripts = [read('client/try-in-browser.js'), read('client/welcome-host.js'),
      '(' + check.toString() + ')(' + JSON.stringify(app) + ',' + sample + ');'];
    const html = read('dist/' + file).replace(/<\/body>(?=\s*<\/html>\s*$)/i, () =>
      scripts.map(js => '<script>' + js + '</script>').join('\n') + '</body>');
    const entry = path.join(dir, file);
    fs.writeFileSync(entry, html);
    const dom = execFileSync(process.env.CHROME_BIN || 'google-chrome', [
      '--headless', '--disable-background-networking', '--no-first-run',
      '--user-data-dir=' + path.join(dir, 'profile'), '--host-resolver-rules=MAP * ~NOTFOUND',
      '--virtual-time-budget=4000', '--dump-dom', pathToFileURL(entry).href
    ], {encoding:'utf8', timeout:30000, maxBuffer:16 * 1024 * 1024});
    assert.equal(dom.match(/<body\b[^>]*\bdata-check="([^"]+)"/i)?.[1], 'passed');
  });
}
