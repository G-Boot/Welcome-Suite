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
      requireThat(byId('review-before').srcdoc.includes(':wave:') && !byId('review-before').srcdoc.includes('file:'), 'Emoticon text is missing');
      const accept = byId('review-accept');
      // Review enables Apply after the embedded artwork has decoded.
      for (let i = 0; accept.disabled && i < 100; i++) await new Promise(resolve => setTimeout(resolve, 25));
      accept.click();
      requireThat(window.current === byId('source').value, 'Applied HTML differs from the preview');
      byId('view-html').click();
      await Promise.resolve();
      const code = byId('scene-code');
      requireThat(code.querySelector('.tag') && code.textContent === window.current,
        'Formatted HTML differs from the applied source');
      const [collapse, expand] = document.querySelectorAll('.fold-tools button');
      const imageLine = code.querySelector('.encoded').parentElement;
      const imageHeight = imageLine.offsetHeight;
      const lineNumber = imageLine.dataset.number;
      imageLine.querySelector('button').click();
      requireThat(imageLine.offsetHeight < imageHeight, 'Embedded image stayed expanded');
      const root = code.firstElementChild.querySelector('button');
      root.click();
      requireThat(!imageLine.offsetHeight, 'Closing the outer tag left its content visible');
      root.click();
      requireThat(imageLine.offsetHeight && imageLine.offsetHeight < imageHeight &&
        imageLine.dataset.number === lineNumber, 'Reopening a tag lost the nested fold or line number');
      collapse.click();
      requireThat(!imageLine.offsetHeight, 'Collapse all left the image visible');
      const selection = window.getSelection();
      selection.selectAllChildren(code);
      const clipboardData = new DataTransfer();
      code.dispatchEvent(new ClipboardEvent('copy', {clipboardData, cancelable:true}));
      requireThat(clipboardData.getData('text/plain') === window.current,
        'Copying formatted lines changed the welcome');
      selection.removeAllRanges();
      expand.click();
      requireThat(!code.querySelector('[hidden], [aria-expanded="false"]') &&
        imageLine.offsetHeight === imageHeight, 'Expand all failed to restore the full source');
      byId('view-preview').click();
    } else {
      const state = JSON.parse(window.app.loadState()).workspaces[app];
      const draft = state.drafts[state.selected];
      requireThat(draft.picture.rows.some(row => row.kind === 'text'), 'Missing Designer text layer');
      byId('apply-room').click();
    }
    requireThat(window.current?.includes(text), 'Room export lost the greeting');
    requireThat(!window.current.includes('filetopia-welcome'), 'Editable data in the room export');
    requireThat(!window.ftReplacesOther('room', window.current), 'Applied design not recognised');
    if (app === 'creator') {
      const stored = () => JSON.parse(window.app.loadState()).workspaces.creator;
      const id = stored().selected;
      const previousDraft = JSON.stringify(stored().drafts[id]);
      window.ftConfigure({room:'second', roomTheme:'fxPro'});
      await window.ftOpenRoomWelcome('second', '');
      document.querySelector('#gallery .template').click();
      const confirmApply = async beforeConfirm => {
        byId('apply-room').click();
        const accept = byId('review-accept');
        for (let i=0; accept.disabled && i<100; i++) await new Promise(resolve => setTimeout(resolve,25));
        requireThat(byId('welcome-review').open && !accept.disabled, 'Fresh card review unavailable');
        beforeConfirm?.();
        accept.click();
      };
      let live = '', sent = false;
      window.app.currentWelcome = () => live;
      window.app.applyWelcome = () => { sent = true; return ''; };
      await confirmApply(() => { live = 'Changed while reviewing'; });
      requireThat(!sent && byId('feedback').textContent.includes('Nothing was applied'), 'Sent stale review');
      requireThat(JSON.stringify(stored().drafts[id]) === previousDraft, 'Stale review replaced the draft');
      live = '';
      window.app.applyWelcome = () => 'Declined';
      await confirmApply();
      requireThat(byId('feedback').textContent === 'Declined', 'Refusal was not reported');
      requireThat(JSON.stringify(stored().drafts[id]) === previousDraft, 'Refused Apply replaced the draft');
      window.app.applyWelcome = () => '';
      await confirmApply();
      requireThat(JSON.stringify(stored().drafts[id]) !== previousDraft, 'Accepted card was not saved');
      byId('undo-template').click();
      requireThat(JSON.stringify(stored().drafts[id]) === previousDraft, 'Undo did not restore the draft');
      // JavaFX WebView can send only a legacy key code for Ctrl+Z and Ctrl+Y.
      const shortcut = (target, keyCode, key = '', options = {}) => byId(target).dispatchEvent(
        new KeyboardEvent('keydown', {bubbles:true, cancelable:true, ctrlKey:true, keyCode, key, ...options}));
      requireThat(shortcut('title', 90, '', {isComposing:true}) && shortcut('body', 89, '', {altKey:true}) &&
        shortcut('source', 89) && shortcut('preview-width', 90) && shortcut('welcome-hex', 90),
        'WebView shortcut intercepted composition or a non-message field');
      requireThat(shortcut('theme', 89, 'x'), 'Key code overrode a named key');
      requireThat(!shortcut('theme', 89) && JSON.stringify(stored().drafts[id]) !== previousDraft,
        'WebView Ctrl+Y did not redo');
      requireThat(!shortcut('theme', 90, 'Unidentified') && JSON.stringify(stored().drafts[id]) === previousDraft,
        'WebView Ctrl+Z did not undo');
      // Resume an edited draft without touching another field. Even an
      // empty string is a supplied room welcome, unlike a missing source.
      window.ftConfigure({room:'third', roomTheme:'fxPro'});
      await window.ftOpenRoomWelcome('third', '');
      byId('resume-draft').click();
      const resumed = byId('source').value;
      requireThat(resumed.includes(text), 'Edited draft did not resume');
      let count = 0;
      window.app.applyWelcome = html => { count++; live = html; return ''; };
      await confirmApply();
      requireThat(count === 1 && live === resumed, 'Resumed edit did not apply');
      byId('apply-room').click();
      requireThat(!byId('welcome-review').open && count === 1 &&
        byId('feedback').textContent.includes('No changes to apply'), 'Unchanged draft offered again');
      delete window.app.currentWelcome;
      window.ftConfigure({room:'legacy', roomTheme:'fxPro'});
      byId('resume-draft').click();
      byId('apply-room').click();
      requireThat(!byId('welcome-review').open && count === 1 &&
        byId('feedback').textContent.includes('No changes to apply'), 'Missing room source lost its fallback');
      // The sandbox prevents inspecting the image inside the frame. Ensure
      // the next room cannot inherit the previous hidden browsing context.
      const stained = Welcome.templates.find(t => t.id === 'stained');
      const saved = window.app.loadState();
      let lastWindow;
      for (const preset of ['peacock', 'kingfisher', 'peacock']) {
        const draft = {...Welcome.newDraft(stained), stained:Welcome.stainedPreset(preset)};
        const html = Welcome.generate(stained, draft);
        window.ftConfigure({room:preset, roomTheme:'fxPro'});
        await window.ftOpenRoomWelcome(preset, html);
        const frame = byId('review-room');
        requireThat(frame.getAttribute('sandbox') === '' && frame.referrerPolicy === 'no-referrer',
          'Room preview lost isolation');
        requireThat(frame.contentWindow && frame.contentWindow !== lastWindow && frame.offsetHeight,
          'Room preview reused a hidden browsing context');
        requireThat(WelcomeReview.original.source() === html && frame.srcdoc.includes(html.match(/data:image[^"]+/)[0]),
          'Room preview lost the supplied artwork');
        lastWindow = frame.contentWindow;
        byId('resume-draft').click();
        requireThat(window.app.loadState() === saved && count === 1, 'Room switch changed the draft or applied a welcome');
      }

      const vale = () => document.querySelector('.template[aria-label^="Butterfly Vale,"]');
      while (!byId('prev').disabled) byId('prev').click();
      while (!vale() && !byId('next').disabled) byId('next').click();
      vale().click();
      byId('body').value = 'Keep this field note';
      byId('body').dispatchEvent(new Event('input', {bubbles:true}));
      const draft = () => stored().drafts.butterfly;
      const original = JSON.stringify(draft());
      const bees = byId('butterfly-bees');
      const initial = bees.checked;
      bees.click();
      const edited = JSON.stringify(draft());
      requireThat(draft().butterfly.bees !== initial, 'Bees change was not saved');
      byId('reset-options').click();
      const reset = byId('reset-illustration');
      requireThat(reset.offsetWidth && !reset.disabled, 'Butterfly illustration reset unavailable');
      reset.click();
      requireThat(bees.checked === initial && JSON.stringify(draft()) === original,
        'Butterfly reset failed to restore only the illustration');
      byId('undo-template').click();
      requireThat(bees.checked !== initial && JSON.stringify(draft()) === edited, 'Butterfly reset undo failed');
      byId('redo-template').click();
      requireThat(JSON.stringify(draft()) === original, 'Butterfly reset redo failed');

      for (const field of ['title', 'body']) {
        const input = byId(field), before = input.value;
        input.focus();
        for (const letter of 'xy') {
          input.value += letter;
          input.dispatchEvent(new InputEvent('input', {bubbles:true, inputType:'insertText', data:letter}));
        }
        const after = byId('source').value;
        for (const shiftKey of [false, true]) {
          requireThat(!shortcut(field, 90) && input.value === before && draft()[field] === before &&
            !byId('redo-template').disabled, field + ' typing did not undo as one edit');
          requireThat(!shortcut(field, shiftKey ? 90 : 89, 'Unidentified', {shiftKey}) &&
            document.activeElement === input && input.value === before + 'xy' && draft()[field] === input.value &&
            input.selectionStart === input.value.length && byId('source').value === after &&
            byId('redo-template').disabled, field + ' WebView redo failed');
        }
      }

      {
        // Simulate WebView completing an older navigation after rapid menu edits.
        Object.defineProperty(navigator, 'userAgent', {value:'JavaFX/27', configurable:true});
        while (!byId('prev').disabled) byId('prev').click();
        const woods = () => document.querySelector('.template[aria-label^="Autumn Woods,"]');
        while (!woods() && !byId('next').disabled) byId('next').click();
        woods().click();
        const preview = byId('frame'), fox = byId('autumn-fox');
        const coat = byId('autumn-coat'), scarf = byId('autumn-scarf');
        const setWoods = (input, value) => {
          input.value = value;
          input.dispatchEvent(new Event('change', {bubbles:true}));
        };
        setWoods(fox, 'watch');
        setWoods(coat, 'silver');
        setWoods(scarf, 'red');
        setWoods(fox, 'none');
        requireThat(coat.closest('.field').hidden && scarf.closest('.field').hidden &&
          coat.disabled && scarf.disabled, 'Open clearing still shows fox controls');
        const clearing = byId('source').value;
        setWoods(byId('autumn-fall'), 'many');
        requireThat(byId('source').value !== clearing, 'Falling leaves unavailable in open clearing');
        setWoods(fox, 'curl');
        requireThat(!coat.closest('.field').hidden && !coat.disabled && scarf.closest('.field').hidden &&
          scarf.disabled, 'Curled fox should show only the coat');
        setWoods(fox, 'watch');
        requireThat(!scarf.closest('.field').hidden && !scarf.disabled &&
          coat.value === 'silver' && scarf.value === 'red', 'Fox choices lost after open clearing');
        const earlier = preview.srcdoc;
        for (const index of [1, 2]) {
          fox.selectedIndex = index;
          fox.dispatchEvent(new Event('change', {bubbles:true}));
        }
        const source = byId('source').value, state = window.app.loadState();
        requireThat(stored().drafts.autumn.autumn.fox === fox.value, 'Fox choice was not saved immediately');
        preview.srcdoc = earlier;
        await new Promise(resolve => setTimeout(resolve, 800));
        const image = preview.contentDocument.querySelector('img');
        requireThat(image?.complete && source.includes(image.src), 'Autumn preview kept an earlier fox');
        requireThat(window.app.loadState() === state && byId('source').value === source, 'Preview recovery changed the draft');
        const title = byId('title'), beforeTyping = preview.srcdoc;
        for (const value of ['Quick', 'Quick edit']) {
          title.value = value;
          title.dispatchEvent(new Event('input', {bubbles:true}));
        }
        const typedState = window.app.loadState(), typedSource = byId('source').value;
        preview.srcdoc = beforeTyping;
        await new Promise(resolve => setTimeout(resolve, 800));
        requireThat(preview.contentDocument.body.textContent.includes('Quick edit') &&
          !byId('copy-rendered').disabled, 'Typing left an earlier preview');
        requireThat(window.app.loadState() === typedState && byId('source').value === typedSource,
          'Typing recovery changed the draft or source');
        // Rounded overflow clipping on the tall editor stalls native menu
        // repaints and typing in JavaFX. Check the override stays scoped.
        const forest = () => document.querySelector('.template[aria-label^="Enchanted Forest,"]');
        forest().click();
        const editor = document.querySelector('.editor');
        requireThat(getComputedStyle(editor).overflow === 'visible', 'Forest menus still use the slow rounded clip');
        const caps = byId('enchanted-caps');
        const beforeCaps = preview.srcdoc;
        caps.value = 'iris';
        caps.dispatchEvent(new Event('change', {bubbles:true}));
        requireThat(caps.selectedOptions[0].textContent === 'Blue iris' &&
          stored().drafts.enchanted.enchanted.caps === 'iris', 'Forest menu and draft disagree');
        const forestSource = byId('source').value, forestState = window.app.loadState();
        preview.srcdoc = beforeCaps;
        await new Promise(resolve => setTimeout(resolve, 800));
        const forestImage = preview.contentDocument.querySelector('img');
        requireThat(forestImage?.complete && forestSource.includes(forestImage.src) &&
          !byId('copy-rendered').disabled, 'Forest preview kept the earlier cap colour');
        requireThat(window.app.loadState() === forestState && byId('source').value === forestSource,
          'Forest preview recovery changed the draft or source');
        for (const name of ['Autumn Woods', 'City Lights', 'Screenprint', 'Aurora Skies']) {
          while (!byId('prev').disabled) byId('prev').click();
          const card = () => document.querySelector('.template[aria-label^="' + name + ',"]');
          while (!card() && !byId('next').disabled) byId('next').click();
          card().click();
          if (name === 'City Lights') {
            const mini = byId('pane-preview'), oldMini = mini.srcdoc;
            title.value = 'City test';
            title.dispatchEvent(new Event('input', {bubbles:true}));
            mini.srcdoc = oldMini;
            await new Promise(resolve => setTimeout(resolve, 750));
            requireThat(mini.contentDocument.body.textContent.includes('City test') &&
              preview.contentDocument.body.textContent.includes('City test'), 'City mini preview kept the earlier title');
          }
          const expected = name === 'Aurora Skies' ? 'hidden' : 'visible';
          requireThat(getComputedStyle(editor).overflow === expected, 'Unexpected editor clipping for ' + name);
        }
      }

      function openScene(name) {
        while (!byId('prev').disabled) byId('prev').click();
        const card = () => document.querySelector('.template[aria-label^="' + name + ',"]');
        while (!card() && !byId('next').disabled) byId('next').click();
        card().click();
      }
      function setControl(id, value) {
        const input = byId(id);
        if (input.type === 'checkbox') input.checked = value;
        else input.value = value;
        const event = ['select-one', 'checkbox'].includes(input.type) ? 'change' : 'input';
        input.dispatchEvent(new Event(event, {bubbles:true}));
      }
      function checkDependent(parent, on, off, id, value) {
        const input = byId(id), label = input.labels[0];
        setControl(parent, on);
        setControl(id, value);
        const source = byId('source').value;
        setControl(parent, off);
        requireThat(input.disabled && !input.offsetWidth && !label.offsetWidth, id + ' still visible');
        setControl(parent, on);
        requireThat(!input.disabled && input.offsetWidth && label.offsetWidth &&
          input.value === String(value) && byId('source').value === source, id + ' was not restored');
      }
      openScene('Butterfly Vale');
      checkDependent('butterfly-species', 'monarch', 'none', 'butterfly-colour', 'rose');
      checkDependent('butterfly-species', 'monarch', 'none', 'butterfly-rotation', 40);
      checkDependent('butterfly-flight', 'pair', 'solo', 'butterfly-visitor-type', 'warm');
      openScene('Lantern Festival');
      checkDependent('lantern-floats', true, false, 'lantern-density', 'few');
      openScene('Aurora Skies');
      checkDependent('aurora-intensity', 'bright', 'off', 'aurora-colour', 'violet');
      openScene('Screenprint');
      checkDependent('screenprint-showCaption', true, false, 'screenprint-caption', 'HELLO');
      checkDependent('screenprint-inks', 'house', 'carbon', 'screenprint-hot', '#113399');
      setControl('screenprint-showCaption', false);
      setControl('screenprint-inks', 'carbon');
      requireThat(!byId('screenprint-copy-hint').offsetWidth && byId('screenprint-cool').offsetWidth &&
        !byId('screenprint-cool').disabled, 'Screenprint left a caption hint or hid the active ink');
      const print = design => document.querySelector('#screenprint-studies [data-print="' + design + '"]').click();
      const cool = byId('screenprint-cool');
      function checkCool(visible) {
        requireThat(Boolean(cool.offsetWidth) === visible && Boolean(cool.labels[0].offsetWidth) === visible &&
          cool.disabled === !visible, 'Unexpected Big Talk cool ink visibility');
      }
      setControl('screenprint-inks', 'house');
      setControl('screenprint-cool', '#112266');
      print('pop');
      checkCool(false);
      for (const inks of ['carbon', 'press']) {
        setControl('screenprint-inks', inks);
        checkCool(true);
      }
      setControl('screenprint-inks', 'house');
      setControl('screenprint-lettering', 'transfer');
      checkCool(false);
      setControl('screenprint-name', 'CLUB');
      checkCool(true);
      setControl('screenprint-lettering', 'bloom');
      checkCool(true);
      setControl('screenprint-placement', 'inside');
      checkCool(false);
      setControl('screenprint-placement', 'below');
      checkCool(true);
      setControl('screenprint-ornaments', false);
      checkCool(false);
      print('surf');
      checkCool(true);
      requireThat(cool.value === '#112266', 'Switching prints lost the custom cool ink');
    }
    document.body.dataset.check = 'passed';
  } catch (error) {
    document.body.dataset.check = 'failed: ' + error.message;
  }
}

function checkPage(dir, entry) {
  const dom = execFileSync(process.env.CHROME_BIN || 'google-chrome', [
    '--headless', '--disable-background-networking', '--no-first-run',
    '--user-data-dir=' + path.join(dir, 'profile'), '--host-resolver-rules=MAP * ~NOTFOUND',
    '--virtual-time-budget=4000', '--dump-dom', pathToFileURL(entry).href
  ], {encoding:'utf8', timeout:30000, maxBuffer:16 * 1024 * 1024});
  assert.equal(dom.match(/<body\b[^>]*\bdata-check="([^"]+)"/i)?.[1], 'passed');
}

for (const [app, file] of Object.entries(outputs)) {
  test(app + ' opens and applies a welcome through the client host', t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'welcome-browser-'));
    t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
    // An emoticon and a linked picture in the current room must not disable Apply.
    const sample = JSON.stringify(read('client/samples/plain.html') + '<img src="file:/emoticons/wave.gif" title=":wave:"><img src="https://example.invalid/a.png">').replaceAll('<', '\\u003c');
    const scripts = [read('client/try-in-browser.js'), read('client/welcome-host.js'),
      '(' + check.toString() + ')(' + JSON.stringify(app) + ',' + sample + ');'];
    const html = read('dist/' + file).replace(/<\/body>(?=\s*<\/html>\s*$)/i, () =>
      scripts.map(js => '<script>' + js + '</script>').join('\n') + '</body>');
    const entry = path.join(dir, file);
    fs.writeFileSync(entry, html);
    checkPage(dir, entry);
  });
}

test('Backyard BBQ keeps the focused food visible across the mobile breakpoint', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'welcome-grill-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  const entry = path.join(dir, 'grill.html');
  const page = JSON.stringify(read('dist/index.html')).replaceAll('<', '\\u003c');
  fs.writeFileSync(entry, `<!doctype html><body><iframe width="720" height="1140"></iframe>
    <script>
      const frame = document.querySelector('iframe');
      frame.onload = () => {
        const d = frame.contentDocument, byId = id => d.getElementById(id);
        const card = () => d.querySelector('.template[aria-label^="Backyard BBQ,"]');
        while (!card() && !byId('next').disabled) byId('next').click();
        card().click();
        byId('bbq-views').querySelector('[value=grill]').click();
        byId('bbq-silly').click();
        const menu = byId('bbq-food'), item = menu.querySelector('[value=pineapple]');
        for (const width of [720, 721, 960, 720]) {
          frame.width = width;
          // Virtual time can advance before Chrome delivers the native resize.
          if (frame.contentWindow.innerWidth !== width) throw Error('Unexpected frame width');
          frame.contentWindow.dispatchEvent(new Event('resize'));
          const box = item.getBoundingClientRect(), grid = menu.getBoundingClientRect();
          if (d.activeElement !== item || !box.height ||
              box.top < Math.max(0, grid.top) - 1 ||
              box.bottom > Math.min(frame.contentWindow.innerHeight, grid.bottom) + 1) {
            document.body.dataset.check = 'Lost pineapple at ' + width;
            return;
          }
        }
        document.body.dataset.check = 'passed';
      };
      frame.srcdoc = ${page};
    </script>`);
  checkPage(dir, entry);
});
