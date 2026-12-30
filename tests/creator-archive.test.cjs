const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const {outputs} = require('../build.cjs');
const cards = require('../archive/creator-templates/selection.json');

test('Creator cards and optional artwork can be restored independently of Designer', t => {
  const root = path.resolve(__dirname, '..');
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'welcome-cards-'));
  t.after(() => fs.rmSync(cwd,{recursive:true,force:true}));
  for (const file of ['archive','src','build.cjs']) {
    fs.cpSync(path.join(root,file),path.join(cwd,file),{recursive:true});
  }
  const load = (app = 'shared') => {
    const file = path.join(cwd,'src',app,'templates.js');
    delete require.cache[file];
    return require(file);
  };
  const start = load();
  const original = start.templates.find(t => t.id === 'picture');
  const standard = start.templates.filter(t => t.id !== 'picture' && !Object.hasOwn(cards,t.id));
  assert.equal(standard.length,10);
  assert.equal(Object.keys(cards).length,11);
  const saved = start.newDraft(original);
  assert.equal(saved.backgroundArtwork,'sunset-neon-902');
  let large = start.templates.length === 22;
  let fullArt = start.archivedArtwork.size === 0;
  const cycle = ['creator-templates','optional-artwork','creator-templates','optional-artwork'];
  if (start.archivedArtwork.has('alpine')) cycle.push('creator-artwork');
  for (const library of cycle) {
    if (library === 'creator-templates') large = !large;
    else if (library === 'optional-artwork') fullArt = !fullArt;
    const restore = library === 'creator-templates' ? large : library === 'optional-artwork' && fullArt;
    execFileSync('sh',['archive/'+library+'/library.sh',restore?'restore':'shelve'],{cwd});
    const model = load();
    const creator = load('creator');
    assert.equal(creator.templates.length,large ? 28 : 17);
    assert.equal(creator.artworkGroups[0].options.length,library === 'creator-artwork' ? 20 : fullArt ? 70 : 28);
    assert.ok(!creator.templates.some(t => t.id === 'picture'));
    assert.equal(model.templates.length,large ? 22 : 11);
    assert.equal(model.artworkGroups[0].options.length,library === 'creator-artwork' ? 11 : fullArt ? 61 : 19);
    const designer = model.templates.find(t => t.id === 'picture');
    assert.deepEqual(model.newDraft(designer),saved);
    for (const render of ['generate','generateChat']) {
      assert.ok(model[render](designer,saved) === start[render](original,saved));
    }
    for (const [id,name] of Object.entries(cards)) {
      assert.equal(model.templates.find(t => t.id === id)?.name,large ? name : undefined);
      assert.equal(creator.templates.find(t => t.id === id)?.name,large ? name : undefined);
    }
  }
  for (const file of Object.values(outputs)) {
    const page = dir => fs.readFileSync(path.join(dir,'dist',file));
    assert.ok(page(cwd).equals(page(root)), file);
  }
});
