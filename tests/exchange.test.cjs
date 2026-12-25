const test=require('node:test');
const assert=require('node:assert/strict');
const Welcome=global.Welcome=require('../src/shared/templates.js');
const exchange=require('../src/shared/exchange.js');
const file=(template,draft)=>JSON.parse(exchange.serialize(template,draft));
const picture=Welcome.exchangeTemplate('picture');
const garden=Welcome.exchangeTemplate('garden');

test('native layouts keep identical room and chat HTML through exchange',()=>{
  for(const t of Welcome.templates){
    const d=Welcome.newDraft(t);
    d.body='A $nick <test> 🌿 in $channel';
    d.previousBackground={backgroundUrl:'https://private.invalid'};
    d.bodyTextColor='#abcd12';
    if(!d.picture&&t.layout!=='split'&&!d.noSections)d.otherSections=[{heading:'More',notes:'extra',notesAlign:'right'}];
    const input=file(t,d);
    assert.ok(!JSON.stringify(input).includes('private.invalid'));
    const {template,draft}=exchange.decode(input);
    assert.equal(template,t);
    for(const render of [Welcome.generate,Welcome.generateChat])assert.ok(render(t,d)===render(t,draft),t.id);
    if(!d.picture&&!d.radioStreams){
      const converted=exchange.canvasCopy(t,draft);
      assert.ok(Welcome.pictureRows(converted).some(row=>row.data?.body===d.body),t.id);
      assert.ok(Welcome.generate(picture,converted).length);
      assert.equal(converted.backgroundArtwork,Welcome.selectedArtwork(t,d));
    }
  }
});
test('rich runs, image, grouping, lock, photo and invisible rows survive both editors',()=>{
  const d=Welcome.newDraft(picture);
  d.backgroundArtwork='none';
  d.photo=Welcome.picturePhoto({master:'data:image/jpeg;base64,/9j/AAAA',image:'data:image/jpeg;base64,/9j/AAAA'});
  d.picture.rows[1].rich={body:[{bold:true,text:d.body}]};
  d.picture.rows.push({...Welcome.pictureRow('image','float'),image:'data:image/png;base64,iVBORw0KGgoAAAA=',locked:true,visible:false,group:'g1',top:30});
  const {draft}=exchange.decode(file(picture,d));
  assert.deepEqual(draft.picture,Welcome.pictureSettings(d.picture));
  assert.deepEqual(draft.photo,d.photo);
  assert.ok(Welcome.generate(picture,draft)===Welcome.generate(picture,d));
});
test('conflicting palette IDs are remapped without writing to the local workspace',()=>{
  const f=file(garden,Welcome.newDraft(garden));
  Welcome.palettes['custom-1']=['Test','#222222','#111111','#445566','#666666'];
  try{
    f.draft.palette='custom-1';f.palette=['Guest','#000000','#123456','#abcdef','#111111'];
    const result=exchange.decode(f);
    assert.equal(result.draft.palette,'custom-2');
    assert.equal(Welcome.palettes['custom-2'],undefined);
    assert.equal(Welcome.palettes['custom-1'][0],'Test');
  }finally{delete Welcome.palettes['custom-1'];}
});
test('reject unsupported versions, external code, malformed layers and unsafe image URLs',()=>{
  for(const modify of [f=>f.version=9,f=>f.template='unknown',f=>f.draft.palette='__proto__',
    f=>f.draft.backgroundUrl='javascript:alert(1)',f=>f.draft.picture.rows[1].kind='script',
    f=>f.draft.picture.rows.push({kind:'image',image:'data:text/html,bad'})]){
    const f=file(picture,Welcome.newDraft(picture));modify(f);
    assert.throws(()=>exchange.decode(f));
  }
  const f=file(picture,Welcome.newDraft(picture));
  f.draft.backgroundSvg='data:image/svg+xml;base64,'+Buffer.from('<svg><script/></svg>').toString('base64');
  assert.throws(()=>exchange.decode(f,()=>{throw Error('unsafe SVG')}),/unsafe SVG/);
});
