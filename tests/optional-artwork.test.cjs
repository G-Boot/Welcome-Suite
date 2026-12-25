const {test} = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const optional = Object.keys(require('../archive/optional-artwork/selection.json'));

test('shelving optional images is reversible and preserves every factory welcome', t => {
  const root = path.resolve(__dirname, '..');
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'welcome-library-'));
  t.after(() => fs.rmSync(cwd, {recursive:true,force:true}));
  for (const item of ['build.cjs','src','archive']) {
    fs.cpSync(path.join(root,item),path.join(cwd,item),{recursive:true});
  }
  const change = mode => execFileSync('sh',['archive/optional-artwork/library.sh',mode],{cwd});
  const load = () => {
    const file = path.join(cwd,'src/shared/templates.js');
    delete require.cache[file];
    return require(file);
  };
  const start = fs.readFileSync(path.join(cwd,'src/shared/templates.js'),'utf8');
  const compactStart = load().archivedArtwork.has('alpine');
  const changeEight = mode => execFileSync('sh',['archive/creator-artwork/library.sh',mode],{cwd});
  if (compactStart) changeEight('restore');
  const current = load();
  const compact = current.archivedArtwork.size > 0;
  const first = compact ? 'restore' : 'shelve';
  const second = compact ? 'shelve' : 'restore';
  change(first);
  const other = load();
  const [small,full] = compact ? [current,other] : [other,current];
  const options = model => model.artworkGroups.flatMap(g => g.options);
  assert.equal(optional.length,42);
  assert.deepEqual([...small.archivedArtwork],optional);
  assert.equal(options(small).length,19);
  assert.deepEqual(options(small),options(full).filter(o => !optional.includes(o.id)));
  for (const {id} of options(full)) {
    const args = [id,'#142530','#93d7f4','#29414e'];
    const original = full.artworkSource(...args);
    assert.ok(original,id);
    assert.ok(small.artworkSource(...args) === (optional.includes(id) ? '' : original),id);
  }
  for (const template of full.templates) {
    const retained = small.templates.find(t => t.id === template.id);
    const draft = full.newDraft(template);
    assert.deepEqual(small.newDraft(retained),draft);
    for (const render of ['generate','generateChat']) {
      assert.ok(small[render](retained,draft) === full[render](template,draft),template.id + ' ' + render);
    }
  }
  change(second);
  if (compactStart) changeEight('shelve');
  assert.ok(fs.readFileSync(path.join(cwd,'src/shared/templates.js'),'utf8') === start);
  for (const page of ['index.html','welcome-designer.html']) {
    assert.ok(fs.readFileSync(path.join(root,'dist',page)).equals(fs.readFileSync(path.join(cwd,'dist',page))),page);
  }
});

test('the eight archived drawings and their controls can be restored without the older cards', t => {
  const root = path.resolve(__dirname, '..');
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(),'welcome-eight-'));
  t.after(() => fs.rmSync(cwd,{recursive:true,force:true}));
  for (const item of ['build.cjs','src','archive']) {
    fs.cpSync(path.join(root,item),path.join(cwd,item),{recursive:true});
  }
  const switchSet = (name,mode) => execFileSync('sh',['archive/'+name+'/library.sh',mode],{cwd});
  const load = () => {
    const file = path.join(cwd,'src/shared/templates.js');
    delete require.cache[file];
    return require(file);
  };
  switchSet('creator-templates','shelve');
  switchSet('optional-artwork','shelve');
  switchSet('creator-artwork','restore');
  const restored = load();
  const ids = Object.keys(require('../archive/creator-artwork/selection.json'));
  assert.equal(ids.length,8);
  switchSet('creator-artwork','shelve');
  const compact = load();
  const kept = compact.artworkGroups[0].options.map(o => o.id);
  assert.equal(kept.length,11);
  assert.deepEqual(new Set(kept),new Set(compact.templates.map(t => compact.selectedArtwork(t,compact.newDraft(t)))));
  assert.ok(kept.includes('sunset-neon-902'));
  for (const id of [...kept,...ids]) {
    for (const legacy of [false,true]) {
      const args = [id,'#142530','#93d7f4','#29414e',legacy];
      const svg = restored.artworkSource(...args);
      assert.ok(svg,id);
      assert.ok(compact.artworkSource(...args) === (ids.includes(id) ? '' : svg),id);
    }
  }
  for (const file of ['index.html','welcome-designer.html']) {
    const html = fs.readFileSync(path.join(cwd,'dist',file),'utf8');
    assert.ok(!/id="equalizer"|function (ringedGiant|airwaves|templateScene|softArtwork)\(/.test(html));
  }
  switchSet('creator-artwork','restore');
  assert.deepEqual(load().artworkGroups,restored.artworkGroups);
  assert.equal(load().templates.length,11);
});
