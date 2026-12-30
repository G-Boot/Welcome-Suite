'use strict';

// One working plate travels between all five tables. Selecting a place
// changes the inspector only. Save and Undo follow actual edits.
function installBBQ({draft,commit,host=()=>''}) {
  const get=id=>document.getElementById('bbq-'+id);
  const panel=get('settings');
  const {bbqOptions:options,bbqSettings:normalise,bbqPlate:plate,bbqChange:change}=Welcome;
  const read=()=>normalise(draft().bbq);
  const image=item=>'data:image/svg+xml;base64,'+btoa(Welcome.bbqThumbnail(item));
  let active=0,lastHost,opener=get('choose');
  const pressed=(button,yes)=>{
    button.setAttribute('aria-pressed',String(yes));
    button.tabIndex=yes?0:-1;
  };
  function keys(group,buttons,select=false) {
    // A WebView can report a keyCode without a key. Measure the actual
    // number of columns, including when the panel is narrower than usual.
    group.onkeydown=event=>{
      const i=buttons.indexOf(event.target);
      if(i<0 || event.altKey || event.ctrlKey || event.metaKey)return;
      const key=event.key || ({35:'End',36:'Home',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'})[event.keyCode];
      const columns=buttons.filter(b=>b.offsetTop===buttons[0].offsetTop).length;
      const step=columns===buttons.length?1:columns;
      const next={ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i+step,ArrowUp:i-step,Home:0,End:buttons.length-1}[key];
      if(!Number.isInteger(next))return;
      event.preventDefault();
      const target=buttons[(next+buttons.length)%buttons.length];
      if(target.disabled)return;
      if(select)target.click();
      buttons.forEach(b=>b.tabIndex=b===target?0:-1);
      target.focus();
    };
  }
  function button(parent,key,label,onclick,withImage=false) {
    const b=document.createElement('button');
    b.type='button';
    b.value=key;
    if(withImage){
      const thumb=document.createElement('img');
      thumb.alt='';
      b.append(thumb);
    }
    const text=document.createElement('span');
    text.textContent=label;
    b.append(text);
    b.onclick=onclick;
    parent.append(b);
    return b;
  }
  function save(settings) {
    draft().bbq=normalise(settings);
    show();
    commit();
  }
  const edit=patch=>save(change(read(),active,patch));
  for(const [key,label] of Object.entries(options.setting))get('setting').add(new Option(label,key));
  for(const input of panel.querySelectorAll('[name]'))input.onchange=()=>{
    save({...read(),[input.name]:input.type==='checkbox'?input.checked:input.value});
  };
  function strip(id,menu,action) {
    const controls=Object.entries(menu).map(([key,label])=>{
      const b=button(get(id),key,label,()=>action(key),id==='heat');
      b.dataset.tip=id==='heat'?'Show this food '+({fresh:'before cooking.',golden:'lightly browned.',charred:'with dark sear marks and smoke.',fire:'with a cartoon flame.'})[key]:
        key==='grill'?'Look straight down on your plate. Your food stays in place.':'See the whole setting with your plate on the barbecue.';
      return b;
    });
    keys(get(id),controls,true);
    return controls;
  }
  const views=strip('views',options.view,view=>save({...read(),view}));
  const levels=strip('heat',options.heat,heat=>edit({heat}));
  const places=Array.from({length:6},(_,index)=>{
    const place=button(get('places'),index+1,'',()=>{
      active=index;
      show();
    },true);
    const number=document.createElement('b'),info=document.createElement('small');
    number.textContent=index+1;
    place.append(number,info);
    return place;
  });
  keys(get('places'),places,true);
  function menu(open,focus=false,trigger){
    if(trigger)opener=trigger;
    get('silly').setAttribute('aria-expanded',String(open));
    get('menu-help').hidden=!open;
    get('choose').setAttribute('aria-expanded',String(open));
    get('choose').textContent=open?'Close food menu':'Choose food';
    get('food').hidden=!open;
    if(focus){
      if(open){
        const target=trigger===get('silly')?foods.find(b=>b.value==='pineapple'):
          get('food').querySelector('[aria-pressed=true]') || foods[0];
        for(const b of foods)b.tabIndex=b===target?0:-1;
        target.focus();
        target.scrollIntoView({block:'center'});
      }else opener.focus();
    }
  }
  const foods=Object.entries(options.food).filter(([key])=>key!=='empty').map(([food,label])=>{
    const b=button(get('food'),food,label,()=>{
      edit({food});
      menu(false,true);
    },true);
    b.firstElementChild.src=image({food,heat:'golden'});
    b.dataset.tip='Put '+label.toLowerCase()+' in the selected place.';
    return b;
  });
  keys(get('food'),foods);
  // The mobile breakpoint reflows both the page and the scrollable grid.
  window.addEventListener('resize',()=>{
    const target=document.activeElement;
    const grid=get('food');
    if(grid.hidden || !foods.includes(target))return;
    const item=target.getBoundingClientRect(),bounds=grid.getBoundingClientRect();
    // Leave room for WebView to finish laying out the preview above the menu.
    if(item.top<Math.max(0,bounds.top) || item.bottom>Math.min(innerHeight,bounds.bottom))
      target.scrollIntoView({block:'center'});
  });
  get('food').addEventListener('keydown',e=>{
    if(e.key==='Escape'||e.keyCode===27){e.preventDefault();menu(false,true);}
  });
  get('choose').onclick=()=>menu(get('food').hidden,true,get('choose'));
  get('silly').onclick=()=>menu(true,true,get('silly'));
  get('clear').onclick=()=>{
    edit({food:'empty'});
    get('choose').focus();
  };
  get('local').onclick=()=>{
    const s=read();
    save({...s,local:!s.local});
  };
  get('replace').onclick=()=>{
    const s=read();
    save({...s,slots:plate(s),local:false});
    places[active].focus();
  };
  function reset(){
    active=0;
    menu(false);
    save({});
  }
  get('reset').onclick=reset;
  function arrange() {
    // Match the row order of the overhead grill, including custom ratios
    // and the split welcome backdrop. A yard always has two rows.
    const d=draft(),ratio=d.wallpaperRatio?Welcome.wallpaperRatio(d):Welcome.welcomeRatio(d);
    get('places').classList.toggle('bbq-portrait',d.bbq?.view==='grill' && ratio>0 && ratio<.85);
  }
  function show(){
    if(lastHost!==host()){
      active=0;
      lastHost=host();
      menu(false);
    }
    arrange();
    const s=read(),items=plate(s),held=s.local && !!s.slots;
    const selected=items[active],empty=selected.food==='empty';
    if(get('setting').value!==s.setting)get('setting').value=s.setting;
    for(const b of views)pressed(b,b.value===s.view);
    get('yard').hidden=s.view!=='backyard'||!['australia','america'].includes(s.setting);
    for(const input of get('yard').querySelectorAll('input')){
      input.checked=s[input.name];
      input.parentNode.hidden=input.name==='cornhole'?s.setting!=='america':s.setting!=='australia';
    }
    get('spread').textContent=s.local?'Local spread':'My plate';
    get('local').hidden=!s.slots;
    get('local').textContent=s.local?'Show my plate':'Show local spread';
    get('protect').hidden=!held;
    get('actions').hidden=held;
    get('silly').hidden=held;
    get('help').textContent=held?'Your plate is saved while you look at the local spread.':'Choose a place, then pick the food and how well it’s cooked.';
    if(held)menu(false);
    for(const [i,b] of places.entries()){
      const {food,heat}=items[i],img=b.querySelector('img'),name=options.food[food],level=food==='empty'?'':options.heat[heat];
      pressed(b,i===active);
      if(img.dataset.item!==food+heat){
        img.dataset.item=food+heat;
        img.src=image(items[i]);
        b.querySelector('span').textContent=name;
        b.querySelector('small').textContent=level;
        b.setAttribute('aria-label','Place '+(i+1)+', '+name+(level?', '+level:''));
        b.dataset.tip='Select place '+(i+1)+' · '+name+(level?' · '+level:'');
      }
    }
    get('selected').textContent='Place '+(active+1)+' · '+options.food[selected.food];
    get('clear').hidden=empty||held;
    get('choose').hidden=held;
    get('heat').hidden=empty||held;
    for(const b of levels){
      pressed(b,b.value===selected.heat);
      const img=b.firstElementChild;
      if(!empty && img.dataset.food!==selected.food){
        img.dataset.food=selected.food;
        img.src=image({food:selected.food,heat:b.value});
      }
    }
    for(const b of foods)pressed(b,b.value===selected.food);
    if(empty)foods[0].tabIndex=0;
  }
  return {panel,show,arrange,reset};
}
