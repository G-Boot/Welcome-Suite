'use strict';

// Mandala Maker 2 controls.
// Keep inspector selection outside the draft and never rebuild a live input.
function installMandala2({draft,commit,showRange,icon}) {
  const panel=document.getElementById('mandala2-settings');
  const get=name=>document.getElementById('mandala2-'+name);
  const {mandala2Options:options,mandala2Settings:normalise}=Welcome;
  let active=0, thumbnailKey;
  const read=()=>normalise(draft().mandala2);
  const save=settings=>{
    draft().mandala2=normalise(settings);
    show();
    commit();
  };
  function paint(colour) {
    const settings=read();
    settings.layers[active].colour=colour;
    return settings;
  }
  const studies=Object.entries(options.preset).map(([id,name])=>{
    const button=document.createElement('button'),thumb=document.createElement('img');
    button.type='button';
    button.dataset.preset=id;
    button.dataset.tip='Start from '+name+'. Replace the design and locks, keeping text, welcome palette and layout.';
    thumb.alt='';
    button.append(thumb,name);
    button.onclick=()=>save({preset:id});
    get('studies').append(button);
    return {id,button,thumb};
  });
  const tabs=options.layers.map((label,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.dataset.layer=i;
    button.onclick=()=>{active=i;show();};
    button.innerHTML='<span></span><b></b><span></span>';
    button.children[1].textContent=label;
    get('tabs').append(button);
    const wrap=document.createElement('label'),lock=document.createElement('input');
    lock.type='checkbox';
    lock.id='mandala2-pattern-'+i;
    lock.dataset.tip='Keep the '+label+' petal settings when you shuffle.';
    lock.onchange=()=>{
      const settings=read();
      settings.layers[i].locked=lock.checked;
      save(settings);
    };
    wrap.append(lock,' '+label);
    get('pattern-locks').append(wrap);
    return {button,lock,label};
  });
  function range(target,key,label,min,max,unit,tip) {
    const row=document.createElement('div'),id='mandala2-'+key;
    row.className='pane-range';
    row.innerHTML='<label for="'+id+'">'+label+' <output for="'+id+'"></output></label>'+
      '<input type="range" id="'+id+'" name="'+key+'">';
    const slider=row.querySelector('input');
    Object.assign(slider,{min,max});
    Object.assign(slider.dataset,{unit,tip});
    get(target).append(row);
  }
  range('transforms','rotation','Rotation',0,359,'°','Rotate all layers together.');
  range('transforms','scale','Size',55,100,'%','Fit more or less of the frame.');
  range('transforms','twist','Twist',-40,40,'°','Bend the petals to the left or right. Zero keeps them straight.');
  range('transforms','weight','Line weight',1,5,'','Adjust the engraved outlines.');
  range('transforms','light','Glow',0,100,'%','Set the strength of the light around the jewels.');
  range('adjust','count','Petals',5,16,'','Set the number of petals on this layer.');
  range('adjust','angle','Rotation',-45,45,'°','Turn this layer independently.');
  range('adjust','width','Width',55,155,'%','Widen the petals until their edges overlap, or leave space between them.');
  range('adjust','reach','Reach',78,110,'%','Move the tips towards or away from the centre.');
  const controls=Array.from(panel.querySelectorAll('[name]'));
  const scope=(input,settings)=>get('petals').contains(input) ? settings.layers[active] : settings;
  for (const control of controls) {
    const key=control.name;
    if (control.options) for (const [value,title] of Object.entries(options[key])) control.add(new Option(title,value));
    const change=()=>{
      const settings=read();
      scope(control,settings)[key]=control.type==='range' ? control.valueAsNumber :
        control.type==='checkbox' ? control.checked : control.value;
      save(settings);
    };
    if (control.type==='range'||control.type==='color') control.oninput=change;
    else control.onchange=change;
  }
  get('automatic').onclick=()=>save(paint(null));
  get('reset-layer').onclick=()=>{
    const settings=read();
    const original=normalise({preset:settings.preset}).layers[active];
    settings.layers[active]={...original,locked:settings.layers[active].locked};
    save(settings);
  };
  get('align').onclick=()=>{
    const settings=read(),row=settings.layers[active];
    row.angle+=Math.round(180/row.count)*(row.angle>0?-1:1);
    save(settings);
  };
  const shuffle=document.getElementById('shuffle-mandala2');
  shuffle.onclick=()=>save(Welcome.shuffleMandala2(read()));
  document.getElementById('reset-mandala2').onclick=()=>save(normalise());
  function show() {
    const current=draft(), settings=read();
    const [,bg,accent,,pane]=Welcome.welcomePalette(current);
    const {inks}=Welcome.mandala2Colours(bg,accent,settings);
    for (const {id,button,thumb} of studies) {
      if (thumbnailKey!==bg+accent) thumb.src=Welcome.artworkSource('mandala2',bg,accent,pane,false,false,{preset:id});
      button.setAttribute('aria-pressed',String(id===settings.preset));
    }
    thumbnailKey=bg+accent;
    tabs.forEach(({button,lock,label},i)=>{
      const {count,visible,locked,motif}=settings.layers[i];
      lock.checked=locked;
      button.setAttribute('aria-pressed',String(active===i));
      button.children[0].style.backgroundColor=inks[i];
      button.children[2].innerHTML=(visible?count:'Hidden')+(locked?icon('locked'):'');
      const description=label+' · '+options.motif[motif]+' · '+count+' petals'+(visible?'':' · hidden')+(locked?' · locked':'');
      button.setAttribute('aria-label',description);
      button.dataset.tip='Edit '+description;
    });
    for (const control of controls) {
      const value=scope(control,settings)[control.name];
      if (control.type==='checkbox') control.checked=value;
      else if (control.type==='range') showRange(control,value);
      else if (control.type==='color') control.value=inks[active];
      else control.value=value;
    }
    get('automatic').disabled=!settings.layers[active].colour;
    const locks=[settings.lockColours,settings.lockShape,settings.lockScene,...settings.layers.map(r=>r.locked)].filter(Boolean).length;
    get('lock-count').textContent=locks+' of 7';
    shuffle.disabled=settings.lockColours&&settings.lockShape&&settings.lockScene&&settings.layers.every(r=>r.locked||!r.visible);
    const row=settings.layers[active];
    get('status').textContent=options.preset[settings.preset]+' · '+options.layers[active]+
      (row.visible?' · '+options.motif[row.motif]+' × '+row.count:' · Hidden layer')+
      (shuffle.disabled?' · Unlock a setting to shuffle.':'');
  }
  return {panel,show,paint};
}
