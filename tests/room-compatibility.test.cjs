const {test} = require('node:test');
const assert = require('node:assert/strict');
const W = require('../src/creator/templates.js');
const find = id => W.templates.find(t => t.id === id);
const affected = ['cinema','clockwork','signal','ocean','express'];

test('Room lettering and shadows survive without filtered text styles across all palettes', () => {
  for (const id of affected) {
    const t = find(id);
    for (const key of Object.keys(W.palettes)) {
      const draft = W.newDraft(t);
      W.applyPalette(draft,key);
      const before = JSON.stringify(draft);
      for (const html of [W.generate(t,draft),W.generateChat(t,draft)]) {
        const tags = html.match(/<(?:div|span|td|table)\b[^>]*>/g).join(' ');
        assert.doesNotMatch(tags,/text-shadow:|letter-spacing:|text-transform:|font-variant:|TEXTSHADOWOFF/);
        if (id === 'cinema') assert.ok(html.includes('SCREENING NOTES'));
        if (id === 'clockwork') assert.ok(html.includes('>LOCKWORK</span>') && html.includes('>MPORIUM</span>'));
        if (id !== 'cinema') assert.match(tags,/TEXTSHADOW(?:LIGHT|DARK)/);
      }
      assert.equal(JSON.stringify(draft),before);
    }
  }
});

test('Light, Dark and Off apply through translucent panels and preserve field overrides', () => {
  for (const id of affected.filter(id => id !== 'signal')) {
    const t = find(id);
    for (const mode of ['off','light','dark']) {
      const draft = {...W.newDraft(t),textShadow:mode};
      const html = W.generate(t,draft);
      const classes = new Set(html.match(/TEXTSHADOW[A-Z]+/g));
      assert.deepEqual([...classes],mode === 'off' ? [] : ['TEXTSHADOW'+mode.toUpperCase()]);
    }
  }
  const city=find('signal');
  const html=W.generate(city,{...W.newDraft(city),headerShadow:'off',leftHeadingShadow:'light',leftShadow:'dark'});
  assert.ok(!html.includes('TEXTSHADOWOFF') && !html.includes('text-shadow:'));
  assert.ok(html.includes('<span class="TEXTSHADOWLIGHT">Welcome, $nick</span>'));
  assert.ok(html.includes('<span class="TEXTSHADOWDARK">You’re tuned to $channel.'));
});

test('Custom casing, placeholders, escaped copy and joining scripts stay intact', () => {
  for (const id of ['clockwork','cinema']) {
    const t=find(id);
    const draft={...W.newDraft(t),title:'MiXeD $nick',heading:'My $channel',body:'سلام'.repeat(35),footer:'<Hi> & bye'};
    const html=W.generate(t,draft).replaceAll('\u200b','');
    assert.ok(html.includes('MiXeD $nick') && html.includes('&lt;Hi&gt; &amp; bye'));
    if (id==='cinema') assert.ok(html.includes('My $channel'));
    assert.ok(W.generate(t,draft).includes(draft.body));
  }
});

test('Film Society reserves room for CSS formatting during cleaning', () => {
  const t=find('cinema'), draft=W.newDraft(t);
  const size=W.measure(W.generate(t,draft));
  assert.ok(size.cleaningReserve>0);
  assert.match(W.issues(draft,{...size,bytes:60000-size.cleaningReserve+1},t),/60,000/);
  assert.equal(W.issues(draft,{...size,bytes:60000-size.cleaningReserve},t),'');
});

test('Film Society gives scrolling ticket notes space while ordinary lists stay centred', () => {
  const t=find('cinema'), d=W.newDraft(t);
  const centred='display:table;max-width:100%;margin-left:auto;margin-right:auto';
  assert.ok(W.generate(t,{...d,notes:'First reel'}).includes(centred));
  for (const notes of ['$nick','$channel','I\n$nick\n$channel','مرحبا','N'.repeat(70)]) {
    assert.ok(!W.generate(t,{...d,notes}).includes(centred),notes);
  }
});

test('City Lights with Stained Glass grows beyond the room ratio when panes wrap', () => {
  const city = find('signal');
  for (const key of ['kingfisher','peacock']) {
    const draft = {...W.newDraft(city),backgroundArtwork:'stained',backgroundTransparency:0,
      stained:W.stainedPreset(key),wallpaperRatio:'21:9',body:'Welcome, $nick! '.repeat(20)};
    const room = W.generate(city,draft);
    // The spacer sets a minimum height. The panes must participate in the same row.
    const frame = room.slice(0,room.indexOf('Welcome,'));
    assert.ok(frame.includes('padding-bottom:42.857143%">&nbsp;</td>'));
    assert.ok(frame.includes('right:100%;width:200%'));
    assert.ok(!room.includes('padding-bottom:92px'));
    assert.ok(!W.generateChat(city,draft).includes('right:100%;width:200%'));
  }
});

test('High Octane keeps short inside lettering and its shadow above the driver’s eyes', () => {
  const scene = find('screenprint');
  for (const inks of ['carbon','house']) for (const view of ['full','reverse']) {
    const draft = W.newDraft(scene);
    draft.screenprint = W.screenprintSettings({design:'motor',driver:true,scene:view,inks,
      name:'I',nameSize:56,placement:'inside',lettering:'auto',keyline:'double'});
    const room = W.generate(scene,draft);
    const svg = Buffer.from(room.match(/data:image\/svg\+xml;base64,([^"]+)/)[1],'base64').toString();
    const headline = svg.split('id="print-name"')[1];
    const [,dy,stroke,path] = headline.match(/translate\(-7 (\d+)\)"><path [^>]*stroke-width="(\d+)"[^>]* d="([^"]+)"/);
    const ys = path.match(/-?\d+/g).filter((_,i) => i%2);
    // The headline is lifted 164 units. The higher eye starts at
    // driver origin -139 + centre 58 - radius 51 - outline 4.
    assert.ok(Math.max(...ys) + Number(dy) + stroke/2 - 164 < -136, inks+' '+view);
  }
});

test('Clockwork can wrap its factory small capitals inside the side plaque', () => {
  const t = find('clockwork');
  const draft = {...W.newDraft(t),welcomeWidth:95,frameRatio:'custom',customFrameWidth:720,customFrameHeight:405,
    body:'Welcome, $nick. Come in and join us for an evening of games. '.repeat(3),footer:'Good luck in $channel!'};
  const title = 'C<span style="font-size:22px">LOCK\u200bWORK</span> E<span style="font-size:22px">MPORIUM</span>';
  for (const face of ['original','roman','railway','celestial']) {
    const variant = {...draft,clockwork:{face,hour:'11',minute:'59',finish:'copper'}};
    assert.ok(W.generate(t,variant).includes(title),face);
  }
  for (const patch of [{welcomeWidth:90},{welcomeWidth:100},{frameRatio:'9:16'}]) {
    assert.ok(W.generate(t,{...draft,...patch}).includes(title.replace('\u200b','')));
  }
  assert.ok(W.generate(t,{...draft,title:'Clockwork Club'}).includes('Clockwork Club'));
});

test('Long Arabic and Syriac words stay joined in narrow welcome fields', () => {
  for (const id of ['signal','ocean','express','autumn','aurora']) {
    const t = find(id);
    for (const word of ['مرحَباً'.repeat(12),'ܫܠܡܐ'.repeat(18)]) {
      const draft = {...W.newDraft(t),body:word,notes:word,title:word};
      for (const html of [W.generate(t,draft),W.generateChat(t,draft)]) {
        assert.ok(html.includes(word),id);
        assert.doesNotMatch(html,/[\p{sc=Arabic}\p{sc=Syriac}]\u200b[\p{sc=Arabic}\p{sc=Syriac}]/u,id);
      }
    }
  }
});
