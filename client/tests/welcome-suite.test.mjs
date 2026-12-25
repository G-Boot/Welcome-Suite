import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInContext } from 'node:vm';
import { JSDOM } from 'jsdom';
import { WEB } from './harness.mjs';

const open = [];
afterEach(() => open.splice(0).forEach((w) => w.close()));

/** Opens a page of the client that has classic scripts, inline or not, and gives it the Java bridge. */
function page(name, app) {
  const read = (file) => readFileSync(resolve(WEB, name, file), 'utf8');
  const dom = new JSDOM(read(name + '.html'), { runScripts: 'outside-only', pretendToBeVisual: true, url: 'https://studio.invalid/' }), w = dom.window;
  const run = (code) => runInContext(code, dom.getInternalVMContext());  // unlike eval, shares const between scripts
  open.push(w);
  w.ResizeObserver = class { observe() {} disconnect() {} unobserve() {} };
  Object.assign(w, { structuredClone, TextEncoder, TextDecoder, matchMedia: () => ({ matches: false, addEventListener() {} }) });
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLElement.prototype.scrollTo = () => {};
  w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  w.HTMLDialogElement.prototype.close = function () { this.open = false; this.onclose?.(); };
  w.document.execCommand = () => false;
  run([...w.document.querySelectorAll('script')].map((s) => (s.src ? read(s.getAttribute('src')) : s.textContent)).join('\n;'));
  w.app = app;
  w.ftBridgeReady();
  w.ftConfigure({ room: 'Sample', roomTheme: 'fxPro' });
  if (name !== 'welcome-studio') run(readFileSync(resolve(WEB, 'shared/welcome-host.js'), 'utf8'));
  return Object.assign(w, { run });
}

function host(state = '', rooms = '') {
  const app = { loadState: () => state, saveState: (json) => { state = json; return true; }, loadRooms: () => rooms, saveRooms: (json) => { rooms = json; return true; }, welcomeNotRead: vi.fn(), applyWelcome: vi.fn(() => ''), saveWelcome: vi.fn(() => true) };
  return app;
}

const get = (w, id) => w.document.getElementById(id);
const type = (w, id, value) => {
  get(w, id).value = value;
  get(w, id).dispatchEvent(new w.Event('input', { bubbles: true }));
};
function choose(w, text) {
  const input = get(w, 'welcome-file');
  Object.defineProperty(input, 'files', { configurable: true, value: [{ size: text.length, text: async () => text }] });
  return input.onchange();
}
const save = (w, app) => {
  w.document.querySelector('[data-welcome=save]').click();
  return app.saveWelcome.mock.lastCall;
};

describe('Welcome Creator and Welcome Designer', () => {
  it('exchange a welcome through saveWelcome, and apply only its HTML to the room', async () => {
    const creatorApp = host(), designerApp = host();
    const creator = page('welcome-creator', creatorApp), designer = page('welcome-designer', designerApp);
    type(creator, 'body', 'Hola $nick 🌿');
    const [name, file] = save(creator, creatorApp);
    expect(name).toBe('welcome.ftwelcome');
    expect(JSON.parse(file)).toMatchObject({ format: 'filetopia-welcome', version: 1, draft: { body: 'Hola $nick 🌿' } });

    await choose(designer, file);
    expect(get(designer, 'welcome-exchange').open).toBe(true);
    get(designer, 'exchange-save').click();
    expect(designerApp.saveWelcome.mock.lastCall[1]).toBe(file);

    await choose(creator, save(designer, designerApp)[1]);
    expect(get(creator, 'exchange-title').textContent).toBe('Welcome Designer');

    get(creator, 'apply-room').click();
    const [html] = creatorApp.applyWelcome.mock.lastCall;
    expect(html).toContain('Hola $nick 🌿');
    expect(html).not.toContain('filetopia-welcome');
  });

  it('refuse what is not a welcome', async () => {
    const w = page('welcome-designer', host());
    for (const text of ['<script>', '{}', '{"format":"filetopia-welcome","version":2}']) {
      await choose(w, text);
      expect(get(w, 'welcome-exchange').open).toBe(false);
    }
  });

  it('Creator starts from the drafts of Welcome Studio and keeps them in the file it saves', () => {
    let studio = '';
    const old = page('welcome-studio', { loadState: () => '', saveState: (json) => { studio = json; return true; } });
    [...old.document.querySelectorAll('#gallery .template')].find((t) => t.textContent.includes('Garden Gate')).click();
    type(old, 'body', 'De antes');
    const app = host(studio);
    const w = page('welcome-creator', app);
    expect(get(w, 'body').value).toBe('De antes');
    type(w, 'body', 'De ahora');
    const saved = JSON.parse(app.loadState());
    expect(saved.workspaces.creator.drafts.garden.body).toBe('De ahora');
    expect(saved.drafts.garden.body).toBe('De antes');
    expect(saved.workspaces.designer).toBeUndefined();
  });
});

const OWN = '<p align="center"><font color="#ff0000" size="5"><b>Hola $nick</b></font></p><p>Normas en <a href="https://example.org/a">la web</a>.<br>Gracias &amp; saludos</p>'
  + '<ul><li>Uno</li><li>Dos</li></ul><script>alert(1)</script><img src="file:///x/emoticons/smile.gif" alt=":)">';
const draft = (app, name = 'designer', id = 'picture') => JSON.parse(app.loadState()).workspaces[name].drafts[id];
const texts = (d) => [d.body, ...d.picture.rows.flatMap((row) => [row.data?.title, row.data?.body, row.data?.notes])].filter(Boolean).join('\n');

describe('The welcome that the room has', () => {
  it('opens in Designer with its text, formats and links', async () => {
    const app = host(), w = page('welcome-designer', app);
    await w.ftOpenRoomWelcome('probe', OWN);
    const d = draft(app), html = get(w, 'source').value;
    expect(texts(d)).toContain('Hola $nick');
    expect(texts(d)).toContain('Normas en la web.\nGracias & saludos\n\n• Uno\n• Dos\n:)');
    expect(texts(d)).not.toMatch(/alert|PHOTO CLUB|caught your eye/);
    expect(html).toMatch(/font-weight:bold[^>]*>Hola \$nick/);
    expect(html).toContain('#ff0000');
    expect(html).toContain('text-align:center');
    expect(html).toContain('href="https://example.org/a"');
    expect(app.welcomeNotRead).not.toHaveBeenCalled();
  });

  it('opens in Creator as the text of the template, without the example', async () => {
    const app = host(), w = page('welcome-creator', app);
    await w.ftOpenRoomWelcome('probe', OWN);
    expect(get(w, 'body').value).toMatch(/^Hola \$nick\nNormas en la web\./);
    expect(get(w, 'title').value).toBe('');
    expect(get(w, 'source').value).toContain('Normas en');
  });

  it.each(['welcome-creator', 'welcome-designer'])('is the design again if %s made it, for each room', async (name) => {
    const app = host(), w = page(name, app), body = () => draft(app, name.slice(8), name.endsWith('designer') ? 'picture' : 'garden').body;
    await w.ftOpenRoomWelcome('a', '');
    await w.ftOpenRoomWelcome('b', '<div>De B</div>');
    const made = get(w, 'source').value;
    w.ftWelcomeApplied('b', made);
    await w.ftOpenRoomWelcome('a', '<div>De A</div>');
    expect(body()).toBe('De A');
    await w.ftOpenRoomWelcome('b', made.replaceAll(';', '; '));  // the editor writes it its own way
    expect(body()).toBe('De B');
    expect(get(w, 'source').value).toBe(made);
  });

  it('stays as the user left it while the room has the same', async () => {
    const app = host(), w = page('welcome-creator', app);
    await w.ftOpenRoomWelcome('a', '<div>De A</div>');
    type(w, 'body', 'A medias');
    await w.ftOpenRoomWelcome('a', '<div>De A</div>');
    expect(get(w, 'body').value).toBe('A medias');
    await w.ftOpenRoomWelcome('b', '<div>De B</div>');
    await w.ftOpenRoomWelcome('a', '<div>De A</div>');
    expect(get(w, 'body').value).toBe('A medias');
  });

  it('is replaced without asking only if it is a design', async () => {
    const w = page('welcome-designer', host());
    expect(w.ftReplacesOther('a', OWN)).toBe(true);
    expect(w.ftReplacesOther('a', '')).toBe(false);
    expect(w.ftReplacesOther('a', get(w, 'source').value)).toBe(false);
  });

  it('keeps the text and the backdrop of the templates in Designer', async () => {
    const creator = page('welcome-creator', host()), app = host(), w = page('welcome-designer', app);
    const plain = (html) => new w.DOMParser().parseFromString(html, 'text/html').body.textContent.replace(/[\s\u200b]/g, '');
    for (const html of creator.run('Welcome.templates.map((t) => Welcome.generate(t, Welcome.newDraft(t)))')) {
      const { file, dropped } = await w.ftWelcomeReader.layers(html);
      // Only the drawings of a few templates, which jsdom cannot decode.
      expect(dropped).toBe(w.ftWelcomeReader.read(html).pieces.filter((piece) => piece.kind === 'image').length);
      expect(plain(w.run('Welcome').generate(w.run('Welcome').templates[0], file.draft))).toBe(plain(html));
      expect(file.draft.backgroundSvg).toMatch(/^data:image\/svg/);
    }
  });
});
