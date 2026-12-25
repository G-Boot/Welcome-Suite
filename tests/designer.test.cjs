const test=require('node:test');
const assert=require('node:assert/strict');
const w=require('../src/shared/templates.js');
const template=w.templates.find(t=>t.id==='picture');
const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
test('rich runs stay plain data and room tokens are atomic across marks',()=>{
  const d=w.newDraft(template);
  d.picture.rows[1].rich={title:[{text:'Welcome, $ni',italic:true},{text:'ck',color:'#efefef'}]};
  const html=w.generate(template,d);
  assert.match(html,/font-style:italic/);
  assert.equal(html.match(/\$nick/g).length,1);
  assert.match(w.generateChat(template,d),/Welcome, Guest/);
  assert.doesNotMatch(html,/contenteditable|data-layer|data-field|ps-art/);
  d.title='Changed in another view';
  assert.doesNotMatch(w.generate(template,d),/font-style:italic/);
});
test('only validated inline styles and safe destinations reach output',()=>{
  const html=w.pictureInline([{text:'<b> untrusted',color:'red;display:none',font:'url(bad)',size:120,href:'javascript:bad()'},
    {text:' hello',href:'https://example.org/?a=1&b=2',size:18,underline:true,highlight:'#ababab'}],false,300);
  assert.match(html,/&lt;b&gt;/);
  assert.match(html,/href="https:\/\/example.org\/\?a=1&amp;b=2"/);
  assert.match(html,/font-size:18px/);
  assert.doesNotMatch(html,/<b>|javascript:|url\(|display:none|120px/);
  assert.equal(w.pictureImage('data:image/png;base64,iVBORw0KGgo" onload="x'), '');
  assert.equal(w.pictureImage('data:image/svg+xml;base64,iVBORw0KGgoAAAA'), '');
});
test('free images are isolated from their backdrop, move with layers and survive reloading',()=>{
  const d=w.newDraft(template);
  const all=w.pictureRows(d);
  const layer={...w.pictureRow('image','float'),top:28,offset:22,width:35,group:'g1',image:png};
  all.push(layer);w.editPictureRows(d,all,layer);
  const html=w.generate(template,d);
  assert.ok(html.indexOf('top:28%')<html.indexOf(png));
  assert.ok(html.indexOf(png)<html.indexOf('$channel'));
  assert.equal(html.split(png).length,2);
  assert.match(html,/margin-left:22%/);
  assert.doesNotMatch(html,/data-object|data-zone|contenteditable/);
  assert.equal(w.generate(template,JSON.parse(JSON.stringify(d))),html);
  assert.equal(w.issues(d,w.measure(html)),'');
  d.picture.rows.at(-1).visible=false;
  assert.ok(!w.generate(template,d).includes(png));
  assert.ok(w.generate(template,d).includes('data:image/svg+xml'));
});
test('free text, outside text and multiple image blocks count toward the final message limit',()=>{
  const d=w.newDraft(template);
  const image={...w.pictureRow('image','top'),image:'data:image/jpeg;base64,/9j/'+'A'.repeat(18000)};
  d.picture.rows.push(image,{...image,zone:'before'});
  assert.match(w.issues(d,w.measure(w.generate(template,d))),/60,000/);
  d.picture.rows.pop();
  assert.equal(w.issues(d,w.measure(w.generate(template,d))),'');
  d.picture.rows.at(-1).image='data:text/html,invalid';
  assert.match(w.issues(d,w.measure(w.generate(template,d))),/unreadable/);
});
