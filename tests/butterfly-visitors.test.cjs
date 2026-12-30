'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const w=global.Welcome=require('../src/creator/templates.js');
const exchange=require('../src/creator/exchange.js');
const t=w.exchangeTemplate('butterfly'), original=w.newDraft(t);
const others={bees:true,bird:true,fireflies:true};
const enlarged={flightSize:200,birdSize:200,beeSize:200,fireflySize:200};
const sizes=Object.keys(enlarged);
const scene=butterfly=>({...original,butterfly});
const render=b=>w.composeWelcome(t,scene(b));
const draw=html=>[...html.matchAll(/data:image\/svg\+xml;base64,([a-zA-Z0-9+/=]+)/g)]
  .map(([,data])=>atob(data)).find(s=>s.includes('id="sky"'));
const random=seed=>()=> (seed=seed*48271%2147483647)/2147483647;
function plates(html) {
  const svg=draw(html);
  const shapes={'-72 -72 144 144':'wing','-44 -40 88 80':'bee','-81 -65 162 114':'bird','-100 -100 200 200':'light'};
  const result=[];
  for (const [,left,top,width,height,box] of svg.matchAll(/<svg x="([\d.-]+)%" y="([\d.-]+)%" width="([\d.]+)%" height="([\d.]+)%" viewBox="([^"]+)"/g)) {
    if (shapes[box]) result.push({kind:shapes[box],x:+left,y:+top,w:+width,h:+height});
  }
  return result;
}
test('100% keeps the fixed and previously shuffled exports, including hidden options',()=>{
  for (const b of [{},{placement:25925907},{...others,species:'luna',flight:'cloud',placement:22}]){
    const expected=render(b);
    for (const n of [100,99,201,105.5,113,NaN,{},'200','"><script>']){
      const values=Object.fromEntries(sizes.map(k=>[k,n]));
      assert.deepEqual(render({...b,...values}),expected);
    }
  }
  assert.equal(render().count,7);
  assert.deepEqual(render({flight:'solo',...enlarged}),render({flight:'solo'}));
  assert.deepEqual(render({beeSize:200,birdSize:200,fireflySize:200}),render());
  assert.deepEqual(w.randomiseButterflies({flight:'solo'}),w.butterflySettings({flight:'solo'}));
});
test('each kind grows independently and the scene remains static',()=>{
  for (const [size,kind,b,normal] of [
    ['flightSize','wing',{visitors:'admiral',flight:'n1'},32],
    ['birdSize','bird',{bird:true,flight:'solo'},19],
    ['beeSize','bee',{bees:true,flight:'solo'},8],
    ['fireflySize','light',{fireflies:true,flight:'solo'},8]
  ]) {
    const d=scene({...b,[size]:200}),room=w.generate(t,d);
    const boxes=plates(room);
    assert.ok(boxes.length && boxes.every(p=>p.kind===kind && p.w>normal),kind);
    assert.ok(Math.max(...boxes.map(p=>p.w))>=normal*1.95,kind);
    assert.equal(room,w.generate(t,d));
    assert.equal(draw(room),draw(w.generateChat(t,d)));
    assert.doesNotMatch(draw(room),/<(?:use|style|pattern|image|script|foreignObject|animate|filter|mask|clipPath)\b|href=|\son\w+=|NaN|undefined/);
    assert.doesNotMatch(room,/Shuffle Visitors|As many as fit|Say Hello to My Little Friends/);
  }
});
test('the playful maximum keeps its key and a numerical count',()=>{
  const {options,value}=w.butterflyFlightMenu('max',7);
  assert.equal(value,'max');
  assert.equal(Object.fromEntries(options).max,'Say Hello to My Little Friends');
  const v=render({flight:'max'});
  assert.equal(v.count,v.capacity);
  assert.doesNotMatch(v.html,/Say Hello to My Little Friends/);
});
test('a hummingbird alone beside a centrepiece visibly changes even on the same bank',()=>{
  const b=w.butterflySettings({species:'luna',flight:'solo',bird:true,placement:2,visitorLayout:2,birdSize:115});
  const numbers=[0,.11];
  const shuffled=w.randomiseButterflies(b,()=>numbers.shift());
  assert.notEqual(render(b).html,render(shuffled).html);
  for (let n=100;n<=200;n+=5) for(let i=0;i<19;i++){
    const current={...b,birdSize:n};
    const next=w.randomiseButterflies(current,()=>i/19);
    assert.ok(Math.abs(next.birdSize-n)>=15);
    assert.notEqual(plates(render(current).html)[0].w,plates(render(next).html)[0].w);
  }
});
test('shuffle changes only visible sizes and placement, including optional visitors alone',()=>{
  const rng=random(9988);
  for (const flight of ['solo','n1','drift','max']) for (let flags=0;flags<=7;flags++) {
    if (flight==='solo' && !flags) continue;
    const b=w.butterflySettings({...enlarged,flight,visitors:'moon',species:'kite',rotation:83,
      colour:'rose',light:'night',left:'daisy',right:'poppy',valley:'lake',pollen:false,
      bird:!!(flags&1),bees:!!(flags&2),fireflies:!!(flags&4)});
    const next=w.randomiseButterflies(b,rng);
    for (const key of Object.keys(b)) if(!sizes.includes(key)) assert.equal(next[key],b[key],key);
    for (const [key,on] of Object.entries({flightSize:flight!=='solo',birdSize:b.bird,beeSize:b.bees,fireflySize:b.fireflies}))
      assert.equal(next[key]!==b[key],on,key);
    assert.ok(next.placement && next.visitorLayout===2);
    assert.deepEqual(w.butterflySettings(next),next);
    const d=scene(next),loaded=exchange.decode(JSON.parse(exchange.serialize(t,d))).draft;
    assert.deepEqual(loaded.butterfly,next);
    const a=render(b),v=render(next);
    assert.equal(v.count,a.count);
    assert.equal(v.capacity,a.capacity);
    assert.notEqual(v.html,a.html);
    assert.equal(v.html,w.generate(t,loaded));
    assert.equal(draw(v.html),draw(w.generateChat(t,loaded)));
  }
});
test('busy seeded flights protect the reserved centre, sun, other visitors and both export budgets',()=>{
  const rng=random(104729);
  for (const species of Object.keys(w.butterflyOptions.species)) {
    for (const visitors of Object.keys(w.butterflyOptions.visitors)) {
      const b={...others,species,visitors,flight:'max',rotation:-57,light:'aurora'};
      const old=render(b);
      const resized={...w.randomiseButterflies(b,rng),...enlarged};
      const v=render(resized),all=plates(v.html);
      assert.equal(v.count,old.count);
      assert.equal(v.capacity,old.capacity);
      const key=Object.keys(w.flightCounts).find(k=>w.flightCounts[k]===v.count);
      assert.equal(render({...resized,flight:key}).html,v.html);
      assert.deepEqual(['wing','bee','bird','light'].map(k=>all.filter(a=>a.kind===k).length),[v.count,2,1,8]);
      const bird=all.find(a=>a.kind==='bird');
      const obstacles=[bird];
      if (species!=='none') {
        obstacles.push({x:18,y:3,w:64,h:76});
        // The inner edge above the centrepiece baseline contains only
        // the high wing. The inward-facing bill stays below the plate.
        assert.ok(bird.y+bird.h*42/114>79 && (bird.x+bird.w*90/162<18 || bird.x+bird.w*72/162>82));
      }
      const disks=[{x:14,y:22.5,r:6.4}];
      for (const p of all) {
        assert.ok(p.x>=0 && p.y>=0 && p.x+p.w<=100 && p.y+p.h<=100);
        if (p===bird) continue;
        const x=p.x+p.w/2,y=p.y+p.h/2,r=p.w/2;
        assert.ok(p.h*.68<=p.w*(p.kind==='bee'?80/88:1)+1e-9);
        for (const box of obstacles) assert.ok(Math.hypot(Math.max(box.x-x,x-box.x-box.w,0),
          .68*Math.max(box.y-y,y-box.y-box.h,0))>r,'blocked visitor');
        for (const other of disks) assert.ok(Math.hypot(x-other.x,.68*(y-other.y))>r+other.r,'visitor collision');
        disks.push({x,y,r});
      }
      for (const text of [v.html,w.generateChat(t,scene(resized))]) {
        assert.ok(text.length<=58500 && Buffer.byteLength(text)<=58500);
      }
    }
  }
});
test('requested count returns after text stress and the new settings follow Jewel Wings alone',()=>{
  const b={...others,...enlarged,flight:'n21',visitors:'morpho',species:'emerald',rotation:-57,placement:25925907,visitorLayout:2};
  const result=render(b);
  assert.equal(result.count,21);
  const shorter=w.composeWelcome(t,{...scene(b),body:'日'.repeat(3500)});
  assert.ok(shorter.count<result.count && shorter.count>0);
  assert.equal(b.flight,'n21');
  assert.deepEqual(render(b),result);
  for (const id of ['signal','ocean']) {
    const host=w.exchangeTemplate(id),draft=w.newDraft(host);
    assert.equal(w.generate(host,draft),w.generate(host,{...draft,butterfly:b}));
    const backdrop={...draft,backgroundArtwork:'wings-vale',butterfly:b};
    const a=w.generate(host,backdrop);
    assert.ok(draw(a));
    assert.notEqual(a,w.generate(host,{...backdrop,butterfly:{...b,visitorLayout:undefined,placement:undefined}}));
    assert.equal(draw(a),draw(w.generateChat(host,backdrop)));
  }
});
