const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const vm = require('node:vm');
const {render,outputs} = require('../build.cjs');
const path = require('node:path');
const workspaceState = require('../src/shared/workspace-state.js');
const {templates} = require('../src/creator/templates.js');
const creator = workspaceState('creator'), designer = workspaceState('designer');

for (const [app, file] of Object.entries(outputs)) {
  test(app + ' builds with only its own source and the shared folder', t => {
    const root = path.resolve(__dirname, '..');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'welcome-build-'));
    t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
    for (const item of ['build.cjs', 'src/shared', 'src/' + app]) {
      fs.cpSync(path.join(root, item), path.join(dir, item), {recursive:true});
    }
    execFileSync(process.execPath, ['build.cjs', app], {cwd:dir});
    assert.deepEqual(fs.readdirSync(path.join(dir, 'dist')), [file]);
    const isolated = fs.readFileSync(path.join(dir, 'dist', file), 'utf8');
    assert.ok(isolated === render(app), app + ' changed when built independently');
  });
}

test('the two portable files expose only their own application, with shared artwork available', () => {
  const read = name => fs.readFileSync(path.resolve(__dirname, '..', name), 'utf8');
  const load = (file, app) => {
    const html = read('dist/' + file);
    assert.equal(outputs[app],file);
    assert.ok(render(app)===html,app+' needs rebuilding');
    assert.doesNotMatch(html,/<!-- (?:app:|include |\/app )/);
    assert.match(html, new RegExp('data-app="' + app + '"'));
    assert.doesNotMatch(html, /<script src=|<link rel="stylesheet"|Picture Studio|id="open-picture"/);
    const model = read(app === 'creator' ? 'src/creator/templates.js' : 'src/shared/templates.js');
    assert.ok(html.includes(model));
    const context = {TextEncoder,document:{documentElement:{dataset:{app}}}};
    const studio = vm.runInNewContext(model+';Welcome', context);
    return {html, studio};
  };
  const a = load('index.html','creator');
  const b = load('welcome-designer.html','designer');
  assert.match(a.html, /id="gallery"/);
  assert.ok(a.html.includes(read('src/creator/gallery.js')));
  assert.ok(!b.html.includes(read('src/creator/gallery.js')));
  assert.ok(b.html.includes(read('src/designer/project.js')));
  assert.ok(!a.html.includes(read('src/designer/project.js')));
  assert.doesNotMatch(a.html, /id="designer"|id="picture-composer"|id="photo-file"|function installVisualDesigner/);
  assert.match(b.html, /id="designer"/);
  assert.doesNotMatch(b.html, /id="gallery"|id="template-count"/);
  assert.deepEqual(Array.from(a.studio.templates, t=>t.id), templates.filter(t=>t.id!=='picture').map(t=>t.id));
  assert.deepEqual(Array.from(b.studio.templates,t=>t.id), ['picture']);
  assert.equal(b.studio.templates[0].name,'Welcome Designer');
  assert.doesNotMatch(a.html, /Open in Canvas|Welcome Canvas|designer-backup|open-designer|canvas-view|installCanvasView|canvasCopy|part-panel/);
  assert.match(a.html, /<title>Welcome Scenes · Filetopia FX<\/title>/);
  const artwork = model => model.artworkGroups.flatMap(group => group.options.map(o => o.id));
  for (const id of artwork(b.studio)) assert.ok(artwork(a.studio).includes(id), id);
});

test('Welcome Scenes gallery order and saved scene IDs', () => {
  const model = require('../src/creator/templates.js');
  const order = ['signal','garden','ocean','postcard','express','butterfly','cafe','lantern',
    'autumn','bbq','aurora','enchanted','cinema','clockwork','stained','screenprint','mandala2'];
  const archived = require('../archive/creator-templates/selection.json');
  assert.deepEqual(model.templates.filter(t => !Object.hasOwn(archived,t.id)).map(t => t.id),order);
  for (const [id,name] of Object.entries({postcard:'Postcards',mandala2:'Mandala',screenprint:'Screenprint'})) {
    assert.equal(model.exchangeTemplate(id).name,name);
  }
  assert.equal(model.postcardOptions.destination.beach,'Palm Cove');
});

test('Scenes reopens each scene with its own renderer and rejects freeform projects', () => {
  const model = require('../src/creator/templates.js');
  const script = fs.readFileSync(path.resolve(__dirname, '../src/creator/exchange.js'), 'utf8');
  const files = vm.runInNewContext(script + ';WelcomeExchange', {Welcome:model, TextEncoder});
  for (const template of model.templates) {
    const draft = model.newDraft(template);
    draft.body = 'Good evening, $nick. Welcome to $channel.';
    draft.footerVisible = false;
    draft.previousBackground = {backgroundUrl:'https://private.invalid/'};
    const saved = files.serialize(template,draft);
    assert.ok(!saved.includes('private.invalid'));
    const opened = files.decode(JSON.parse(saved));
    assert.equal(opened.template,template);
    assert.equal(opened.draft.footerVisible,false);
    for (const render of [model.generate,model.generateChat]) {
      assert.ok(render(template,opened.draft) === render(template,draft),template.name);
    }
  }
  assert.throws(() => files.decode({format:'filetopia-welcome',version:1,template:'picture'}), /Freeform/);
});

test('each app reads the previous combined store until it has saved its own draft', () => {
  const data = new Map([['filetopia-welcome-studio-v1', 'original']]);
  const storage = { getItem:key=>data.get(key), setItem:(key,value)=>data.set(key,value) };
  assert.equal(creator.read(storage),'original');
  creator.write({selected:'garden'}, null, storage);
  assert.equal(designer.read(storage),'original');
  designer.write({selected:'picture'}, null, storage);
  assert.equal(JSON.parse(creator.read(storage)).selected,'garden');
  assert.equal(JSON.parse(designer.read(storage)).selected,'picture');
  assert.equal(data.get('filetopia-welcome-studio-v1'),'original');
});

test('two open desktop views with one bridge keep their latest independent changes', () => {
  let data = JSON.stringify({drafts:{picture:{body:'old'}}});
  const bridge = {loadState:()=>data,saveState:s=>{data=s;return true;}};
  creator.write({drafts:{garden:{body:'garden'}}},bridge);
  assert.equal(JSON.parse(designer.fromHost(bridge)).drafts.picture.body,'old');
  designer.write({drafts:{picture:{body:'canvas'}}},bridge);
  creator.write({drafts:{garden:{body:'garden 2'}}},bridge);
  assert.deepEqual(JSON.parse(designer.fromHost(bridge)).drafts,{picture:{body:'canvas'}});
  assert.deepEqual(JSON.parse(creator.fromHost(bridge)).drafts,{garden:{body:'garden 2'}});
});
