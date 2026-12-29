// Switch archives in a temporary source tree and validate both apps before publishing locally.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const root = path.dirname(__dirname);
const [group,action] = process.argv.slice(2);
const sets = ['creator-artwork','creator-templates','optional-artwork'];
if (!sets.includes(group) || !['restore','shelve'].includes(action)) {
  console.error('Use sh archive/<group>/library.sh restore|shelve');
  process.exit(2);
}
const original = require('../src/creator/templates.js');
const designer = require('../src/shared/templates.js');
const included = {
  'creator-artwork': !original.archivedArtwork.has('alpine'),
  'creator-templates': original.templates.some(t => t.id === 'orbit'),
  'optional-artwork': !original.archivedArtwork.has('desert')
};
const restore = action === 'restore';
if (included[group] === restore) {
  console.log('Already in the requested state.');
  process.exit(0);
}
// The old cards use these backgrounds. The original 42 share their drawing helpers.
const base = 'creator-artwork';
if (group === base && !restore && (included['creator-templates'] || included['optional-artwork'])) {
  console.error('Shelve the Creator templates and optional artwork first. They depend on this artwork library.');
  process.exit(1);
}
const changes = restore && group !== base && !included[base] ? [base,group] : [group];
const trial = fs.mkdtempSync(path.join(os.tmpdir(),'welcome-switch-'));
try {
  for (const item of ['src','build.cjs']) fs.cpSync(path.join(root,item),path.join(trial,item),{recursive:true});
  const files = new Set(['dist/index.html','dist/welcome-designer.html']);
  for (const name of changes) {
    const patch = fs.readFileSync(path.join(__dirname,name,'restore.patch'),'utf8');
    execFileSync('patch',['--force','--fuzz=0',restore?'--forward':'--reverse','-p0'],{input:patch,cwd:trial});
    for (const [,file] of patch.matchAll(/^\+\+\+ (src\/[\w./-]+)$/gm)) files.add(file);
    included[name] = restore;
  }
  const model = require(path.join(trial,'src/creator/templates.js'));
  const nextDesigner = require(path.join(trial,'src/shared/templates.js'));
  const cards = model.templates.filter(t => t.id !== 'picture');
  const ids = model.artworkGroups.flatMap(g => g.options.map(o => o.id));
  const selection = name => require('./'+name+'/selection.json');
  const archivedCards = selection('creator-templates');
  assert.equal(cards.length,included['creator-templates'] ? 28 : 17);
  for (const [id,name] of Object.entries(archivedCards)) {
    assert.equal(cards.find(t => t.id === id)?.name, included['creator-templates'] ? name : undefined);
  }
  for (const name of [base,'optional-artwork']) {
    for (const id of Object.keys(selection(name))) {
      assert.equal(ids.includes(id),included[name],id);
      assert.equal(model.archivedArtwork.has(id),!included[name],id);
    }
  }
  assert.equal(new Set(ids).size,ids.length);
  for (const id of ids) assert.ok(model.artworkSource(id,'#142530','#93d7f4','#29414e'),id);
  // Both catalogues must survive archive changes without altering a retained welcome.
  for (const [before,after] of [[original,model],[designer,nextDesigner]]) {
    for (const t of before.templates) {
      const kept = after.templates.find(u => u.id === t.id);
      if (!kept && Object.hasOwn(archivedCards,t.id)) continue;
      assert.deepEqual(after.newDraft(kept),before.newDraft(t));
      for (const render of ['generate','generateChat']) {
        assert.ok(after[render](kept,after.newDraft(kept)) === before[render](t,before.newDraft(t)),t.id);
      }
    }
  }
  execFileSync(process.execPath,['build.cjs'],{cwd:trial});
  fs.mkdirSync(path.join(root,'dist'),{recursive:true});
  for (const file of files) fs.copyFileSync(path.join(trial,file),path.join(root,file));
  console.log('Rebuilt both apps with '+cards.length+' cards and '+ids.length+' illustrations in Welcome Templates.');
} finally {
  fs.rmSync(trial,{recursive:true,force:true});
}
