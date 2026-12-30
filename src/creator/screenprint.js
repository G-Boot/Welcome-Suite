'use strict';

// A hand-cut catalogue border belongs to the picker alone. The actual
// print inside is always the same standalone SVG that the renderer exports.
function printCardBorder(index,paper,marked,ink='#171719') {
  const cuts=[
    ['M14 33Q54 13 100 11L148 11Q178 12 237 28L248 96L225 99Q224 169 228 236Q131 247 29 239L31 93L9 88Z',
      'M96 11Q106 31 129 29Q149 29 154 11M105 11Q122 31 146 12M31 93L30 66M226 100L225 77'],
    ['M23 24L95 12Q121 16 151 9L234 31L248 84L223 95L230 238L159 235L30 242L32 102L9 91Z',
      'M102 14Q116 40 150 12M107 13Q122 30 145 13M29 69L32 102M228 61L223 95M45 232L97 230'],
    ['M14 37Q44 24 83 17L107 11L156 12L238 23L244 97L223 93L225 236Q180 243 133 239L29 236L30 89L9 92Z',
      'M105 12Q113 30 129 27L154 12M112 12Q126 30 146 12M22 39L60 27M30 87L33 75M223 93L224 60'],
    ['M20 20Q74 18 101 10L154 14Q193 14 231 27L248 86L225 100L230 233Q177 243 110 238L31 241L32 94L8 84Z',
      'M97 12Q122 39 159 15M106 12Q116 28 152 15M32 93L29 74M225 100L225 68M239 85L230 56'],
    ['M17 32L96 15L111 11L145 11L172 17L232 25L248 93L226 96Q221 153 228 238L38 242L29 237L32 101L10 91Z',
      'M105 13Q109 26 127 27Q144 28 149 13M110 11Q127 29 143 12M29 66L32 101M226 97L228 80M46 233L65 234'],
    ['M21 26L98 10L160 14Q194 8 241 31L245 91L223 103L227 232L167 241L32 237L30 92L8 85Z',
      'M96 12Q109 32 129 29L161 14M105 12Q120 34 154 14M34 61L30 92M223 103L225 62M191 19L227 30'],
    ['M21 32Q63 13 110 12L146 11Q180 18 238 26L247 103L224 95L229 238L28 237Q34 161 31 93L10 98Z',
      'M99 14Q122 39 155 13M107 13Q123 29 149 13M31 92L28 68M224 94L229 74M206 229L218 228']
  ];
  const [shape,marks]=cuts[index];
  const path=(d,fill,stroke,width)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 252" preserveAspectRatio="none" stroke-linejoin="round" stroke-linecap="round">'+
    path(shape,paper,marked?'#eb5b2a':'#faf3dc',marked?14:10)+
    path(shape,paper,'#171719',index%2?6.4:5.8)+path(marks,'none',ink,3.8)+'</svg>';
  return 'url("data:image/svg+xml;base64,'+btoa(svg)+'")';
}


// A print is a full SVG at the size the grid gives it. Count rendered
// columns so vertical arrows also work in the editor's narrow side panel.
function bindScreenprintGrid(grid,toggle,count) {
  // Firefox adds scroll containers to the tab sequence. Use just the
  // selected print as the entry point, with arrow keys within the group.
  grid.tabIndex=-1;
  const buttons=[...grid.children];
  const selected=()=>buttons.find(button=>button.getAttribute('aria-pressed')==='true');
  function reveal(button){
    if(!button || !grid.clientHeight)return;
    const box=grid.getBoundingClientRect(), tile=button.getBoundingClientRect();
    const above=tile.top-box.top-7, below=tile.bottom-box.top-grid.clientHeight+7;
    if(above<0)grid.scrollTop+=Math.floor(above);
    else if(below>0)grid.scrollTop+=Math.ceil(below);
  }
  function columns(){
    const top=buttons[0].offsetTop;
    return buttons.filter(button=>Math.abs(button.offsetTop-top)<3).length;
  }
  function layout(){
    if(!grid.clientWidth)return;
    const count=String(columns());
    if(grid.dataset.columns!==count)grid.dataset.columns=count;
    // WebView can ignore a button's aspect ratio and collapse its
    // percentage spacer. Use the real track width after the scrollbar.
    if(toggle.checked){
      const height=Math.max(155,Math.round(buttons[0].offsetWidth/1.03))+'px';
      if(grid.style.getPropertyValue('--print-card-height')!==height)
        grid.style.setProperty('--print-card-height',height);
    }
    reveal(selected());
  }
  let active,cardPaper,cardInk;
  function sync(paper,ink){
    grid.style.setProperty('--print-ink',ink);
    // Keep the outer key dark. Inside the shape, the folds and neckline
    // need the same contrast with custom paper as the printed label.
    if(cardPaper!==paper||cardInk!==ink){
      cardPaper=paper;cardInk=ink;
      buttons.forEach((button,i)=>{
        button.style.setProperty('--card-border',printCardBorder(i,paper,false,ink));
        button.style.setProperty('--card-marked',printCardBorder(i,paper,true,ink));
      });
    }
    if(!active)queueLayout();
    const next=selected();
    for(const b of buttons)b.tabIndex=b===next?0:-1;
    if(active!==next && next){
      active=next;
      count.textContent=next.textContent+' · '+(buttons.indexOf(next)+1)+' of '+buttons.length;
      reveal(next);
    }
  }
  grid.addEventListener('focusin',event=>reveal(event.target.closest('button')));
  grid.onkeydown=event=>{
    const index=buttons.indexOf(event.target);
    if(index<0 || event.altKey || event.ctrlKey || event.metaKey)return;
    const key=event.key || ({35:'End',36:'Home',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'})[event.keyCode];
    const n=buttons.length, step=columns();
    const next={ArrowLeft:(index+n-1)%n,ArrowRight:(index+1)%n,Home:0,End:n-1,
      ArrowUp:Math.max(0,index-step),ArrowDown:Math.min(n-1,index+step)}[key];
    if(!Number.isInteger(next))return;
    event.preventDefault();
    const button=buttons[next];
    button.focus();button.click();reveal(button);
  };
  toggle.onchange=()=>{
    grid.classList.toggle('overlap-prints',toggle.checked);
    layout();
  };
  toggle.onchange();
  // Moving between one column and a row changes the margins and the
  // grid's own height. Apply those changes outside the observer callback.
  let pending=false;
  function queueLayout(){
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{pending=false;layout();});
  }
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(queueLayout).observe(grid);
  else window.addEventListener('resize',queueLayout);
  return sync;
}

// One set of print controls for a Creator scene and either editor's backdrop.
// Keep the swatches and thumbnails in sync without replacing a focused control.
function installScreenprint({draft,own,commit,showRange}) {
  const get=id=>document.getElementById('screenprint-'+id);
  const panel=get('settings');
  const {screenprintSettings:normalise,screenprintOptions:options}=Welcome;
  const read=()=>normalise(draft().screenprint);
  function change(patch,continuous=false){
    if(panel.hidden)return;
    draft().screenprint=normalise({...read(),...patch});
    show(continuous);
    commit();
  }
  const cards=Object.entries(options.design).map(([key,label])=>{
    const button=document.createElement('button'),image=document.createElement('img');
    button.type='button';
    button.dataset.print=key;
    button.dataset.tip='Choose '+label+'. Keep your lettering, ink settings and greeting.';
    button.onclick=()=>change({design:key});
    image.alt='';
    const text=document.createElement('b');
    text.textContent=label;
    button.append(image,text);
    get('studies').append(button);
    return {key,button,image};
  });
  const syncGrid=bindScreenprintGrid(get('studies'),get('overlap'),get('choice'));
  const fields=panel.querySelectorAll('[name]');
  const help=get('copy-hint'),copyHelp=help.textContent;
  for(const input of fields){
    const key=input.name;
    if(input.type==='select-one'){
      for(const [value,label] of Object.entries(options[key]))input.add(new Option(label,value));
    }
    function edit(){
      const value=input.type==='checkbox'?input.checked:input.type==='range'?input.valueAsNumber:input.value;
      if(input.pattern && !(new RegExp('^(?:'+input.pattern+')$')).test(value)){
        input.value=read()[key];
        help.hidden=false;
        help.textContent=key==='year'?'Use up to four digits.':copyHelp+' Your last caption is unchanged.';
        return;
      }
      help.textContent=copyHelp;
      change({[key]:value},input.type==='range'||input.type==='text');
    }
    if(input.type==='select-one'||input.type==='checkbox')input.onchange=edit;
    else input.oninput=edit;
  }
  get('arch').onclick=()=>change({lettering:'auto',placement:'inside',inks:'carbon',nameSize:50});
  get('auto').onclick=()=>change({hot:'',cool:''});
  get('live').onclick=()=>{change({name:''});get('name').focus();};
  const reset=()=>{
    draft().screenprint=Welcome.resetScreenprint(read());
    show();commit();
  };
  document.getElementById('reset-screenprint').onclick=reset;
  let swatchKey,queued=0;
  function show(continuous=false){
    const s=read();
    const [,bg,accent]=Welcome.welcomePalette(draft());
    const {r,c,label,bg:paper}=Welcome.screenprintInks(bg,accent,s);
    const proof=Welcome.screenprintProof(s);
    const sample={...s,design:undefined,name:proof.drawn?s.name:''};
    const palette=JSON.stringify([bg,accent,sample]);
    for(const {key,button} of cards)button.setAttribute('aria-pressed',String(key===s.design));
    // A drag can deliver several sizes before the next paint. Generate
    // the seven previews once for the last value users can actually see.
    function thumbnails(){
      queued=0;
      if(panel.hidden||swatchKey===palette)return;
      for(const {key,image} of cards)image.src='data:image/svg+xml;base64,'+btoa(
        Welcome.screenprintArtwork(bg,accent,{...sample,design:key}));
      swatchKey=palette;
    }
    if(queued)cancelAnimationFrame(queued);
    if(continuous)queued=requestAnimationFrame(thumbnails);
    else thumbnails();
    syncGrid(paper,label);
    for(const input of fields){
      const value=input.name==='hot'?r:input.name==='cool'?c:s[input.name];
      if(input.type==='checkbox')input.checked=value;
      else if(input.type==='range')showRange(input,value);
      else if(input.value!==value)input.value=value;
      // Also show the ink on WebViews that leave native colour wells blank.
      if(input.name==='hot'||input.name==='cool')input.style.backgroundColor=value;
    }
    get('driver-field').hidden=s.design!=='motor';
    const warm=get('hot');
    warm.disabled=warm.hidden=s.inks==='carbon';
    warm.labels[0].hidden=warm.hidden;
    // Big Talk uses the cool swatch for the key ink or drawn lettering only.
    const cool=get('cool');
    const coolLettering=proof.drawn && (proof.lettering==='transfer' ||
      (proof.lettering==='bloom' && s.ornaments && s.placement!=='inside'));
    cool.disabled=cool.hidden=s.design==='pop' && s.inks!=='carbon' && s.inks!=='press' && !coolLettering;
    cool.labels[0].hidden=cool.hidden;
    get('year-field').hidden=!(s.design==='gig'||s.design==='club' && s.scene!=='spot');
    get('caption-field').style.gridColumn=get('year-field').hidden?'1 / -1':'';
    get('caption').placeholder=Welcome.screenprintProof({design:s.design}).caption;
    get('caption').disabled=get('caption-field').hidden=!s.showCaption;
    help.hidden=!s.showCaption;
    get('year-field').style.gridColumn=s.showCaption?'':'1 / -1';
    get('auto').disabled=!(s.hot||s.cool);
    get('live').hidden=!own();
    get('live').disabled=!s.name;
    get('name').placeholder=own()?'$channel':'Optional fixed name';
    get('nameSize').disabled=!own()&&!proof.drawn;
    const hidden=Welcome.backgroundTransparency(Welcome.exchangeTemplate('screenprint'),draft())===100;
    const info=!own()&&!proof.drawn ? 'Backdrops carry short drawn names. Put live or longer names in the welcome text.' :
      hidden && own() ? 'The name stays in room text while the print is hidden.' :
      !s.name && s.design==='motor' && s.placement==='inside' && s.lettering==='auto' ?
        'The live room name stays above the car. Type a short name to arch the letters around it.' :
      proof.drawn && s.placement==='inside' ? 'The name fits the picture. Chat keeps its original spelling.' :
      proof.drawn ? 'Drawn capitals in the print. Room text keeps the spelling for chat.' :
      /\$(channel|nick)/i.test(proof.name) ? 'Filetopia fills in the live name. Enter up to 18 letters A–Z and digits for drawn capitals.' :
      'Room text keeps the full name and its original case.';
    if(get('status').textContent!==info)get('status').textContent=info;
  }
  return {panel,show,reset};
}
