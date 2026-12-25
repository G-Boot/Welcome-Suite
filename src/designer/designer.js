'use strict';
// Canvas and form view share one Welcome Designer draft. The canvas is built from the
// room renderer. Only the strings and checked style runs travel back to it.
function installVisualDesigner(api) {
  const $ = id=>document.getElementById(id);
  const el = name=>$('ps-'+name);
  const root=$('designer'), art=el('art'), work=el('work'), paper=el('paper'), box=el('box');
  if (/JavaFX/i.test(navigator.userAgent)) root.classList.add("ps-fx");
  const layerList=el('layers'), props=el('properties'), popup=el('popup'), tools=el('tools');
  const icons = {
    back:'M20 12H4m7-7-7 7 7 7',undo:'M9 4 3 10l6 6M3 10h11a6 6 0 0 1 6 6v3',redo:'M15 4l6 6-6 6m6-6H10a6 6 0 0 0-6 6v3',
    save:'M4 3h13l4 4v14H3V3zm3 0v6h9V3M7 21v-8h10v8',more:'M5 11v2m7-2v2m7-2v2',
    copy:'M8 8h12v13H8zM4 16V3h12',duplicate:'M8 8h13v13H8zM3 16V3h13M11 14.5h7m-3.5-3.5v7',
    clear:'M3 18h12M7 15 17 5l4 4L11 19H7l-4-4 5-5 6 6',left:'M3 5h18M3 10h12M3 15h18M3 20h9',
    right:'M3 5h18M9 10h12M3 15h18M12 20h9',center:'M3 5h18M6 10h12M3 15h18M7 20h10',
    justify:'M3 5h18M3 10h18M3 15h18M3 20h18',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
    numbers:'M10 6h11M10 17h11M3 5l2-1v5M3 15q3-3 3 0l-3 4h4',
    link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
    smile:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 9h.1M16 9h.1M8 15q4 5 8 0',
    layout:'M3 4h18v16H3zM3 10h18M13 10v10',text:'M4 8V4h16v4M12 4v16M8 20h8',
    panes:'M3 4h7v16H3zm11 0h7v16h-7z',stack:'M3 4h18v6H3zm0 10h18v6H3z',
    photo:'M3 4h18v16H3zM3 17l5-6 4 4 3-3 6 6M16 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
    landscape:'M3 4h18v16H3zM3 17l6-9 6 9M13 14l3-4 5 7',
    line:'M2 12h20',space:'M3 3h18M3 21h18M12 6v12M9 9l3-3 3 3M9 15l3 3 3-3',
    paste:'M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6M9 16h4',paint:'M3 3h15v6H3zM18 6h3v6h-9v4M10 16h4v5h-4z',
    up:'M12 21V3m-6 6 6-6 6 6',down:'M12 3v18m-6-6 6 6 6-6',group:'M3 3h6v6H3zm12 12h6v6h-6zM13 3h8v8M3 13v8h8',
    trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3',
    sliders:'M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4',layers:'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
    eye:'M2 12Q12-2 22 12 12 26 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',hidden:'M3 3l18 18M3 12Q6 7 8 7m4-2q6 0 10 7l-3 4M4 13q5 7 11 5',
    lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0M12 14v3'
  };
  const glyph = key=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
  root.querySelectorAll('[data-glyph]').forEach(button=>{
    button.insertAdjacentHTML('afterbegin',glyph(button.dataset.glyph));
    if (!button.textContent.trim()) button.setAttribute('aria-label',button.title);
  });
  const zones=Welcome.pictureZones;
  const zoneNames=['Before image','Over · top','Over · centre','Over · bottom','Over · free','After image'];
  const kinds={header:'Header',footer:'Footer',text:'Text',pair:'Two panes',stack:'Stacked panes',divider:'Divider',space:'Space',image:'Image'};
  const symbols={header:'text',footer:'text',text:'text',pair:'panes',stack:'stack',divider:'line',space:'space',image:'photo'};
  const names={label:'Header',title:'Heading',body:'Message',heading:'Right heading',notes:'Right message',footer:'Footer'};
  const sides={label:'header',title:'left',body:'left',heading:'right',notes:'right',footer:'footer'};
  const isTitle = key=>key==='heading'||key==='title';
  const isBar = row=>row.kind==='header'||row.kind==='footer';
  const hasText = row=>isBar(row)||['text','pair','stack'].includes(row.kind);
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const press=(node,on)=>node.setAttribute('aria-pressed',String(!!on));
  const draft=api.current;
  const rows=()=>draft().picture.rows;
  const ordered=()=>Welcome.pictureRows(draft());
  const dataAt=i=>i===draft().picture.active||isBar(rows()[i]) ? draft() : rows()[i].data;
  const row=()=>rows()[index];
  const data=()=>dataAt(index);
  const object=i=>art.querySelector('[data-object="'+i+'"]');
  const fieldNode=()=>object(index)?.querySelector('[data-field="'+key+'"]');
  const label=(r,i)=>r.name || (isBar(r) ? kinds[r.kind] : (r.data?.title||r.data?.body||'').trim().split('\n')[0].slice(0,36)) || kinds[r.kind];
  const firstKey=r=>({header:'label',footer:'footer',text:'body',pair:'body',stack:'body'})[r.kind] || '';
  const compact=matchMedia('(max-width:990px)');
  let index=1,key='body',picked=new Set([1]),mode='edit',panel='properties',zoom=1,width=0;
  let self=false,drag=null,range=null,pending=null,brush=null,composing=false,activeInsert=null;
  let toastTimer=null,fitFrame,sourceId=0,previewWidth=720;
  const open=()=>!root.hidden;
  const styleOf=(i,s)=>Welcome.elementFormat(api.template,dataAt(i),s);
  const noEdit=()=>mode!=='edit'||row()?.locked;
  function tip(text) {
    el('toast').textContent=text;
    el('toast').hidden=false;
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>el('toast').hidden=true,3500);
  }
  function button(text,click,title=text,icon) {
    const b=document.createElement('button');
    b.type='button';b.title=title;b.setAttribute('aria-label',title);
    if (icon) b.innerHTML=glyph(icon);
    if (text) b.append(document.createTextNode(text));
    b.onclick=click;
    return b;
  }
  function closePopup(){
    popup.hidden=el('menu').hidden=true;
    el('more').setAttribute('aria-expanded','false');
  }
  function pop(anchor,nodes,cls='') {
    closePopup();
    popup.className='ps-pop '+cls;
    popup.replaceChildren(...nodes);
    popup.hidden=false;
    const r=anchor.getBoundingClientRect();
    popup.style.left=clamp(r.left,10,innerWidth-popup.offsetWidth-10)+'px';
    popup.style.top=(r.bottom+popup.offsetHeight+12<innerHeight ? r.bottom+4 : Math.max(8,r.top-popup.offsetHeight-4))+'px';
  }
  function inspector(which,show=true) {
    panel=which;
    root.querySelectorAll('[data-panel]').forEach(b=>{
      const active=b.dataset.panel===which;
      press(b,active);
      el(b.dataset.panel).hidden=!active;
    });
    if(show) {
      root.classList.remove('ps-no-right');
      if(compact.matches)root.classList.add('ps-no-left');
      root.querySelector('.ps-scroll').scrollTop=0;
    }
    if (panel==='properties') properties();
    fit();
  }
  function sidebar(side) {
    root.classList.toggle('ps-no-'+side);
    if(compact.matches)root.classList.add(side==='left'?'ps-no-right':'ps-no-left');
    fit();
  }
  function dismissSides() {
    if(compact.matches)root.classList.add('ps-no-left','ps-no-right');
  }
  function fit() {
    cancelAnimationFrame(fitFrame);
    fitFrame=requestAnimationFrame(()=>{
      if(!open())return;
      const pad=parseFloat(getComputedStyle(work).paddingLeft);
      const natural=width||(mode==='preview'?previewWidth:Math.max(260,Math.min(1120,Math.floor(work.clientWidth-2*pad))));
      el('width').value=natural;
      el('scale').textContent=Math.round(zoom*100)+'%';
      root.querySelectorAll('[data-width]').forEach(b=>press(b,(+b.dataset.width||0)===width));
      paper.style.width=natural+'px';
      paper.style.transform='scale('+zoom+')';
      const room=el('room');
      room.style.width=natural+'px';
      if(mode==='preview'){
        const content=room.contentDocument?.getElementById('preview-content');
        if(content)room.style.height=Math.ceil(content.getBoundingClientRect().height+40)+'px';
      }
      room.style.transform='scale('+zoom+')';
      el('extents').style.width=natural*zoom+'px';
      el('extents').style.height=Math.ceil((mode==='preview'?room.offsetHeight:paper.offsetHeight)*zoom)+'px';
      selectionBox();
    });
  }
  function selectionBox() {
    const target=object(index);
    box.hidden=mode!=='edit'||!target||!!row()?.locked||!target.offsetHeight;
    if(box.hidden)return;
    const page=paper.getBoundingClientRect(),r=target.getBoundingClientRect();
    const parent=target.closest('[data-layer]');
    if(row().zone==='float'&&parent.scrollHeight>parent.clientHeight+1){
      el('tip').textContent='This free layer is taller than the space below it. Move it up or use a flowing position.';
    }
    Object.assign(box.style,{left:(r.left-page.left)/zoom+'px',top:(r.top-page.top)/zoom+'px',
      width:r.width/zoom+'px',height:r.height/zoom+'px'});
    for(const grip of box.querySelectorAll('.ps-handle'))grip.hidden=isBar(row())||row().kind==='space';
    const split=box.querySelector('[data-drag=split]');
    const cells=target.querySelectorAll('td');
    split.hidden=row().kind!=='pair'||cells.length!==2||cells[0].parentNode!==cells[1].parentNode;
    if(!split.hidden)split.style.left=(cells[0].getBoundingClientRect().right-r.left)/zoom+'px';
    el('clone').hidden=isBar(row());
  }
  new ResizeObserver(fit).observe(work);
  new ResizeObserver(fit).observe(art);
  el('room').onload=()=>{fit();el('room').contentDocument?.addEventListener('click',e=>e.preventDefault());};
  // The room fragment is compact. Keep the indentation and row numbers in CSS
  // so the text nodes still contain exactly the original export.
  const codeView=el('code');
  function highlightSource(html) {
    if(codeView.textContent===html)return;
    const fragment=document.createDocumentFragment();
    let depth=0;
    function token(parent,kind,text){
      const span=document.createElement('span');
      span.className='ps-'+kind;
      span.textContent=text;
      parent.append(span);
      return span;
    }
    function placeholders(parent,text){
      for(const part of text.split(/(\$(?:nick|channel)\b)/gi)){
        if(/^\$(?:nick|channel)$/i.test(part))token(parent,'token',part);
        else if(part)parent.append(part);
      }
    }
    for(const [part] of html.matchAll(/<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:"[^"]*"|'[^']*'|[^"'<>])*>|[^<]+|</gi)){
      const tag=part.match(/^<(\/?)([\w:-]+)/);
      if(tag?.[1])depth=Math.max(0,depth-1);
      const line=token(fragment,'line','');
      line.style.paddingLeft=Math.min(depth,10)*1.25+'em';
      if(part.startsWith('<!--'))token(line,'comment',part);
      else if(!tag)placeholders(line,part);
      else {
        token(line,'tag',tag[0]);
        for(const [piece] of part.slice(tag[0].length).matchAll(/"[^"]*"|'[^']*'|[\w:-]+|\s+|./g)){
          if(/^["']/.test(piece))placeholders(token(line,'value',''),piece);
          else if(/^\w/.test(piece))token(line,'attr',piece);
          else token(line,'tag',piece);
        }
        if(!tag[1]&&!/\/>$/.test(part)&&!/^(br|hr|img|wbr|col|input|source)$/i.test(tag[2]))depth++;
      }
    }
    codeView.replaceChildren(fragment);
  }
  function selectedCode(){
    const selection=window.getSelection();
    if(!selection.rangeCount||selection.isCollapsed)return '';
    const range=selection.getRangeAt(0);
    return codeView.contains(range.commonAncestorContainer)?range.toString():'';
  }
  document.addEventListener('copy',e=>{
    if(!open()||mode!=='html'||codeView.hidden||!e.clipboardData)return;
    const text=selectedCode();
    if(!text)return;
    e.clipboardData.setData('text/plain',text);
    e.preventDefault();
  });
  function paint() {
    if(mode==='edit'){
      art.innerHTML=Welcome.pictureWelcome(api.template,draft(),false,{index,key});
      art.querySelectorAll('[data-field]').forEach(f=>{
        f.setAttribute('aria-label',names[f.dataset.field]);
        f.spellcheck=true;
      });
      art.querySelectorAll('[data-object]').forEach(n=>n.classList.toggle('ps-chosen',picked.has(+n.dataset.object)));
    } else if (mode==='preview') el('room').srcdoc=$('frame').srcdoc;
    else highlightSource($('source').value);
    fit();
  }
  function view(next) {
    if(next!=='edit' && mode==='edit')previewWidth=Number(el('width').value)||720;
    mode=next;
    closePopup();
    root.querySelectorAll('[data-view]').forEach(b=>press(b,b.dataset.view===mode));
    paper.hidden=mode!=='edit';
    el('room').hidden=mode!=='preview';
    el('extents').hidden=mode==='html';
    codeView.hidden=mode!=='html';
    el('source').hidden=true;
    tools.hidden=mode!=='edit';
    range=null;pending=null;
    if(mode!=='edit')root.classList.add('ps-no-left','ps-no-right');
    else if(!compact.matches)root.classList.remove('ps-no-left','ps-no-right');
    work.scrollTop=0;
    refresh();
  }
  function status() {
    if(!open())return;
    const n=Welcome.measure($('source').value),err=$('issue').textContent;
    const num=v=>v.toLocaleString('en-US');
    const left=60000-Math.max(n.html,n.bytes);
    el('saved').textContent=$('draft-status').textContent;
    el('bytes').textContent=num(n.bytes)+' B';
    el('chars').textContent=num(n.html)+' / 60,000 units';
    el('budget').querySelector('meter').value=Math.max(n.bytes,n.html);
    el('problem').textContent=err || num(left)+' bytes of headroom';
    el('problem').classList.toggle('ps-error',!!err);
    el('copy').disabled=el('apply').disabled=!!err;
    el('apply').hidden=$('apply-room').hidden;
    el('apply').textContent=$('apply-room').textContent;
    el('undo').disabled=$('undo-template').disabled;
    el('redo').disabled=$('redo-template').disabled;
    el('tip').textContent=err || (mode==='edit' ? 'Click text to edit. Drag the move handle to reposition. Paste or drop an image.' :
      mode==='preview' ? 'Room preview with sample names. Your export keeps the placeholders.' : 'Use Copy HTML in Room Properties. Direct chat can remove artwork and reposition layers.');
    el('tip').classList.toggle('ps-error',!!err);
  }
  function refresh() {
    if(!open()||!draft())return;
    if(!row()||[...picked].some(i=>!rows()[i])){index=draft().picture.active;picked=new Set([index]);}
    if(!hasText(row())||!data()||typeof data()[key]!=='string')key=firstKey(row());
    paint();layers();properties();toolbar();status();
  }
  function sync() {
    if(!open()||self||!draft())return;
    range=pending=null;
    refresh();
  }
  function save(group='',structure=false) {
    self=true;
    try {api.commit(group,structure);}finally{self=false;}
    status();
  }
  function select(i,part,extend=false,canvas=false) {
    if(!rows()[i])return;
    const r=rows()[i],related=rows().map((other,j)=>r.group && other.group===r.group ? j : -1).filter(j=>j>=0);
    if(!extend)picked.clear();
    const remove=extend && picked.has(i) && picked.size>Math.max(1,related.length);
    for(const j of [i,...related])remove ? picked.delete(j):picked.add(j);
    index=remove ? [...picked][0] : i;
    key=remove ? firstKey(row()) : part||firstKey(row());
    range=pending=null;
    if(!canvas&&key&&!fieldNode())paint();
    inspector('properties',false);
    art.querySelectorAll('[data-object]').forEach(n=>n.classList.toggle('ps-chosen',picked.has(+n.dataset.object)));
    layers();toolbar();selectionBox();
    if(!canvas)object(index)?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  function arrange(items,active,selection=[active]) {
    const d=draft();
    items.sort((a,b)=>zones.indexOf(a.zone)-zones.indexOf(b.zone));
    Welcome.editPictureRows(d,items,active);
    index=items.indexOf(active);picked=new Set(selection.map(r=>items.indexOf(r)).filter(i=>i>=0));
    if(!picked.size)picked.add(index);
    key=firstKey(active);range=pending=null;
    save('',true);
    refresh();
  }
  function layers() {
    layerList.replaceChildren();
    const all=ordered();
    for(const [j,zone] of zones.entries()) {
      const add=button(zoneNames[j],()=>insertMenu(add,zone),'Insert '+zoneNames[j].toLowerCase());
      add.className='ps-zone';add.dataset.dest=zone;
      layerList.append(add);
      for(const item of all.filter(r=>r.zone===zone)) {
        const i=item.index,line=document.createElement('div');
        line.className='ps-layer'+(picked.has(i)?' ps-active':'')+(item.visible?'':' ps-hidden')+(item.group?' ps-grouped':'');
        line.dataset.index=i;
        const title=label(item,i),edit=button('',event=>{
          if(suppressClick)return;
          select(i,null,event.shiftKey||event.ctrlKey||event.metaKey);
          if(compact.matches)sidebar('left');
        },'Select '+title,symbols[item.kind]);
        const span=document.createElement('span');
        span.textContent=title;
        edit.append(span);
        edit.onpointerdown=e=>startDrag(e,'layer',i);
        const lock=button('',()=>{rows()[i].locked=!item.locked;save();refresh();},item.locked?'Unlock layer':'Lock layer',item.locked?'lock':'unlock');
        lock.classList.toggle('ps-dim',!item.locked);
        const eye=button('',()=>{rows()[i].visible=!item.visible;save();refresh();},item.visible?'Hide layer':'Show layer',item.visible?'eye':'hidden');
        line.append(edit,lock,eye);
        layerList.append(line);
      }
    }
    root.querySelectorAll('.ps-layer-actions [data-op]').forEach(b=>{
      b.disabled=noEdit()||(b.dataset.op==='group' && picked.size<2 && !row()?.group);
    });
  }
  function insertMenu(anchor,zone) {
    pop(anchor,['text','pair','stack','image','divider','space'].map(kind=>button(kinds[kind],()=>{
      closePopup();insert(kind,zone);
    },'Insert '+kinds[kind],symbols[kind])));
  }
  function insert(kind,zone,image,at) {
    if(mode!=='edit')view('edit');
    if(kind==='image'&&!image){activeInsert={zone,at};el('file').click();return;}
    const all=ordered(),i=all.findIndex(r=>r.index===index);
    const item=Welcome.pictureRow(kind,zone||row().zone);
    if(item.zone==='float')item.top=15;
    if(image)Object.assign(item,{image,width:45,name:'Embedded image'});
    if(hasText(item))item.data={title:kind==='text'?'':'Heading',body:'Type your message',heading:'Heading',notes:'Second message',
      leftPadding:10,rightPadding:10,leftSize:15,rightSize:15,leftHeadingSize:20,rightHeadingSize:20,
      leftAlign:'center',rightAlign:'center',leftVisible:true,rightVisible:true,leftTextVisible:true,rightTextVisible:true,
      leftTransparency:10,rightTransparency:10,adaptPaneLayout:false,leftPercent:50};
    const pos=at!=null?at:zone?all.length:i+1;
    all.splice(pos,0,item);
    arrange(all,item);
    dismissSides();
    object(index)?.scrollIntoView({block:'nearest'});
    if(hasText(item))focusField(0,data()[key].length);
  }
  function action(op) {
    if(mode!=='edit')view('edit');
    const all=ordered(),sel=all.filter(r=>picked.has(r.index)),current=all.find(r=>r.index===index);
    if(!current||sel.some(r=>r.locked))return tip('Unlock the selected layers first.');
    if(op==='group'){
      const group=sel.every(r=>r.group===current.group)&&current.group?null:'g'+Date.now().toString(36);
      for(const item of sel)item.group=group;
      arrange(all,current,sel);
      return;
    }
    if(op==='delete'||op==='duplicate'){
      if(sel.some(isBar))return tip('The header and footer can be hidden with the eye control.');
      if(op==='delete'){
        const next=all.filter(r=>!sel.includes(r));
        return arrange(next,next[Math.min(all.indexOf(current),next.length-1)]);
      }
      const copies=structuredClone(sel);
      const group='g'+Date.now().toString(36);
      for(const copy of copies){copy.name=label(copy)+' copy';if(copy.group)copy.group=group;}
      all.splice(all.indexOf(sel[sel.length-1])+1,0,...copies);
      return arrange(all,copies[0],copies);
    }
    const up=op==='up',edge=up?sel[0]:sel[sel.length-1],other=all[all.indexOf(edge)+(up?-1:1)];
    if(!other)return;
    const remaining=all.filter(r=>!sel.includes(r));
    if(sel.every(r=>r.zone===edge.zone))sel.forEach(r=>r.zone=other.zone);
    remaining.splice(remaining.indexOf(other)+(up?0:1),0,...sel);
    arrange(remaining,current,sel);
  }
  function properties() {
    if(!row()||panel!=='properties')return;
    props.replaceChildren();
    const r=row(),d=data(),pair=['pair','stack'].includes(r.kind);
    const heading=(text,cls='ps-subhead')=>{
      const h=document.createElement('div');h.className=cls;h.textContent=text;props.append(h);
    };
    const group=(...buttons)=>{
      const div=document.createElement('div');div.className='ps-buttons';div.append(...buttons);props.append(div);
    };
    const field=(label,type,value,change,opts={})=>{
      const c=document.createElement('label'),cap=document.createElement('span');
      cap.textContent=label;c.className='ps-field';c.append(cap);
      const control=document.createElement(type==='select'?'select':'input');
      if(type==='range'&&label==='Width')control.onchange=properties;
      const output=document.createElement('output');
      if(type==='select'){
        for(const option of opts.values)control.add(new Option(...(Array.isArray(option)?option:[option,option])));
      }else control.type=type;
      for(const k of ['min','max','step','maxLength'])if(opts[k]!=null)control[k]=opts[k];
      control.setAttribute('aria-label',label);
      if(type==='checkbox')control.checked=!!value;else control.value=value??'';
      c.append(control);
      if(type==='range'){output.value=control.value+(opts.unit||'');c.append(output);}
      control[type==='select'||type==='checkbox'?'onchange':'oninput']=()=>{
        const val=type==='checkbox'?control.checked:type==='range'?control.valueAsNumber:control.value;
        output.value=val+(opts.unit||'');
        change(val);
        save(type==='range'||type==='text'?'property-'+label:'');
        paint();layers();toolbar();
        if(opts.rebuild)properties();
      };
      props.append(c);
      return control;
    };
    const slider=(title,value,min,max,set,unit='px',step=1)=>field(title,'range',value,set,{min,max,step,unit});
    const choice=(title,value,values,change,rebuild=false)=>field(title,'select',value,change,{values,rebuild});
    const setRow=(name,value)=>{
      for(const i of picked)if(!rows()[i].locked)rows()[i][name]=value;
    };
    heading(picked.size>1?picked.size+' layers selected':kinds[r.kind],'ps-prop-head');
    if(r.locked||!r.visible||[...picked].some(i=>rows()[i].locked)){
      group(button(!r.visible?'Show layer':'Unlock selection',()=>{
        for(const i of picked)if(!r.visible)rows()[i].visible=true;else rows()[i].locked=false;
        save();refresh();
      }));
      return;
    }
    field('Layer name','text',r.name||'',v=>r.name=v,{maxLength:60}).placeholder=kinds[r.kind];
    choice('Position',r.zone,zoneNames.map((z,i)=>[z,zones[i]]),v=>{
      setRow('zone',v);
      if(v==='float')for(const j of picked)rows()[j].top??=15;
    },true);
    if(r.zone==='float'){
      slider('From top',r.top??15,0,95,v=>setRow('top',v),'%');
      const help=document.createElement('small');
      help.textContent='Drag freely over the picture. The lowest free layer in the list appears in front. Check the narrow room for clipping.';
      props.append(help);
    }
    if(!isBar(r)&&r.kind!=='space'){
      const min=r.kind==='image'?5:40;
      slider('Width',r.width,min,100,v=>{
        for(const i of picked){const item=rows()[i];item.width=clamp(v,item.kind==='image'?5:40,100);delete item.offset;}
      },'%',5);
      const align=['left','center','right'].map((pos,i)=>{
        const b=button(['Left','Centre','Right'][i],()=>{
          setRow('placement',pos);
          for(const j of picked)delete rows()[j].offset;
          save();refresh();
        });
        press(b,r.placement===pos&&r.offset==null);return b;
      });
      group(...align);
      if(r.width<100)slider('Horizontal',r.offset??(r.placement==='left'?0:r.placement==='right'?100-r.width:Math.round((100-r.width)/2)),0,100-r.width,v=>setRow('offset',v),'%');
    }
    slider('Space above',r.gap,0,320,v=>setRow('gap',v));
    if(!isBar(r)){
      slider('Overlap',r.overlap||0,0,240,v=>setRow('overlap',v));
      if(!['divider','space'].includes(r.kind))slider('Corners',r.corner||0,0,60,v=>setRow('corner',v));
    }
    if(r.kind==='image'){
      group(button('Replace',()=>{activeInsert={replace:index};el('file').click();}),button('Copy image',()=>copyImage(r.image)));
      group(button('Use as backdrop',()=>importImage(fileFromData(r.image),{background:true})));
      heading(Math.ceil(r.image.length/1000)+' KB embedded');
    }
    if(r.kind==='space')slider('Height',r.space,1,160,v=>r.space=v);
    if(r.kind==='divider'){
      choice('Line',r.line,['solid','double','dashed','dotted'],v=>r.line=v);
      choice('Colour',r.colour,['accent','ink','panel','background'],v=>r.colour=v);
      slider('Thickness',r.thickness,1,8,v=>r.thickness=v);
    }
    if(hasText(r)){
      if(!isBar(r)){
        choice('Layout',r.kind,[['One block','text'],['Side by side','pair'],['Stacked','stack']],v=>{
          r.kind=v;if(v==='text')key='body';
        },true);
        if(pair){
          slider('Pane gap',r.gutter,0,32,v=>r.gutter=v);
          if(r.kind==='pair'){
            field('Adaptive panes','checkbox',d.adaptPaneLayout!==false,v=>d.adaptPaneLayout=v,{rebuild:true});
            if(d.adaptPaneLayout===false)slider('Left width',d.leftPercent??50,10,90,v=>d.leftPercent=v,'%');
          }
          group(button('Swap sides',()=>{
            const items=ordered(),item=items.find(x=>x.index===index);
            Welcome.editPictureRows(draft(),items,item);
            index=items.indexOf(item);picked=new Set([index]);
            $('picture-swap').click();
            refresh();
          }));
        }
      }
      heading('Typography');
      const keys=isBar(r)?[firstKey(r)]:pair?['title','body','heading','notes']:['title','body'];
      if(!keys.includes(key))key=firstKey(r);
      group(...keys.map(k=>{
        const b=button(names[k],()=>{
          key=k;range=pending=null;paint();properties();toolbar();focusField(0,data()[key].length);
        });
        press(b,key===k);return b;
      }));
      const side=sides[key],fmt=styleOf(index,side);
      const setPane=(suffix,v)=>{
        for(const j of picked){
          const item=rows()[j];
          if(!hasText(item))continue;
          const target=isBar(item)?item.kind:item.kind==='text'?'left':side==='right'?'right':'left';
          dataAt(j)[target+suffix]=v;
        }
      };
      const color=(name,suffix)=>field(name,'color',Welcome.paneColor(api.template,{...draft(),...d},side,suffix),v=>setPane(suffix,v));
      const title=isTitle(key);
      choice('Typeface',r.font,Welcome.pictureFonts,v=>setRow('font',v));
      slider('Font size',title?d[side+'HeadingSize']||20:fmt.size,10,title||isBar(r)?36:24,v=>setPane(title?'HeadingSize':'Size',v));
      color('Text colour',title?'HeadingColor':'TextColor');
      choice('Shadow',d[side+(title?'HeadingShadow':'Shadow')]||'inherit',['inherit','auto','dark','light','off'],v=>setPane(title?'HeadingShadow':'Shadow',v));
      slider('Line height',r.leading||14,10,24,v=>setRow('leading',v),' / 10');
      slider('Indent',r.indent||0,0,32,v=>setRow('indent',v));
      heading(isBar(r)?'Bar style':pair?side+' pane':'Block style');
      if(isBar(r)){
        slider('Bar width',fmt.width,40,100,v=>setPane('Width',v),'%',5);
        choice('Bar alignment',fmt.position,['left','center','right'],v=>setPane('Position',v));
      }
      field('Show text','checkbox',d[side+'TextVisible']!==false,v=>setPane('TextVisible',v));
      if(!isBar(r)){
        field('Show heading','checkbox',d[side+'HeadingVisible']!==false,v=>setPane('HeadingVisible',v));
        field('Show message','checkbox',d[side+'BodyVisible']!==false,v=>setPane('BodyVisible',v));
      }
      slider('Padding',fmt.padding??12,0,32,v=>setPane('Padding',v));
      color('Fill','BackgroundColor');
      slider('Transparency',d[side+'Transparency']||0,0,100,v=>setPane('Transparency',v),'%',10);
      slider('Fade',d[side+'Fade']||0,0,100,v=>setPane('Fade',v),'%',5);
      choice('Fade direction',d[side+'Direction']||'auto',['auto','top','bottom','left','right','centre'],v=>setPane('Direction',v));
      const border='border'+side[0].toUpperCase()+side.slice(1)+(isBar(r)?'':'Pane');
      field('Border','checkbox',d[border],v=>d[border]=v,{rebuild:true});
      if(d[border]){
        color('Border colour','BorderColor');
        slider('Border width',fmt.borderWidth,1,8,v=>setPane('BorderWidth',v));
        choice('Border style',fmt.borderStyle,['solid','dashed','dotted','double'],v=>setPane('BorderStyle',v));
      }
    }
    if(!isBar(r)){
      heading('Reusable blocks');
      group(button('Save block',saveBlock),button('My blocks',e=>savedBlocks(e.currentTarget)));
    }
  }

  // Selections are offsets in the unexpanded source. Text fragments are
  // split only at the two selection boundaries, then merged on write.
  function runs() {return Welcome.pictureTextRuns(row(),key,data()[key]);}
  function slice(list,a,b=Infinity) {
    let start=0;
    const out=[];
    for(const r of list) {
      const end=start+r.text.length;
      if(end>a&&start<b)out.push({...r,text:r.text.slice(Math.max(0,a-start),b-start)});
      start=end;
    }
    return out;
  }
  function readSelection() {
    const node=fieldNode(),s=getSelection();
    if(!node||!s.rangeCount||!node.contains(s.anchorNode)||!node.contains(s.focusNode))return;
    const r=s.getRangeAt(0),part=document.createRange();
    part.selectNodeContents(node);
    part.setEnd(r.startContainer,r.startOffset);
    const a=part.toString().length;
    const next={a,b:a+r.toString().length};
    if(range&&(range.a!==next.a||range.b!==next.b))pending=null;
    range=next;
  }
  function focusField(a,b=a) {
    const f=fieldNode();
    if(!f||noEdit())return;
    f.focus({preventScroll:true});
    const walker=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    function point(n){
      for(const node of nodes){
        if(n<=node.length)return [node,n];n-=node.length;
      }
      return nodes.length?[nodes[nodes.length-1],nodes[nodes.length-1].length]:[f,0];
    }
    const s=getSelection(),r=document.createRange();
    r.setStart(...point(a));r.setEnd(...point(b));s.removeAllRanges();s.addRange(r);
    range={a,b};toolbar();
  }
  function currentStyle(){
    if(!key||!row())return {};
    const pos=range ? range.a+(range.a===range.b&&range.a? -1:0) : 0;
    return pending || Welcome.pictureStyle(slice(runs(),pos,pos+1)[0]);
  }
  function toolbar(){
    const enable=key&&!noEdit()&&!!fieldNode();
    for(const c of tools.querySelectorAll('button,input,select'))c.disabled=!enable;
    if(!enable)return;
    const mark=currentStyle(),side=sides[key],d=data(),fmt=styleOf(index,side);
    for(const b of tools.querySelectorAll('[data-mark]'))press(b,mark[b.dataset.mark]??(b.dataset.mark==='bold'&&isTitle(key)));
    for(const b of tools.querySelectorAll('[data-align]'))press(b,b.dataset.align===(isTitle(key)&&d[side+'HeadingAlign']||fmt.align));
    el('font').value=mark.font||row().font;
    el('size').value=mark.size||(isTitle(key)?d[side+'HeadingSize']||Math.round(fmt.size*1.3):fmt.size);
    el('ink').value=mark.color||Welcome.paneColor(api.template,{...draft(),...d},side,isTitle(key)?'HeadingColor':'TextColor');
    el('marker').value=mark.highlight||'#f4be53';
    for(const id of ['ink','marker'])el(id).parentNode.style.setProperty('--swatch',el(id).value);
    press(tools.querySelector('[data-cmd=copyStyle]'),brush);
  }
  function write(list,a,b,group='',repaint=true) {
    const value=Welcome.pictureRuns(list);
    data()[key]=value.map(r=>r.text).join('');
    const r=row();
    r.rich??={};
    if(value.some(item=>Object.keys(item).length>1))r.rich[key]=value;
    else delete r.rich[key];
    if(repaint){
      const f=fieldNode();
      if(f)f.innerHTML=Welcome.pictureInline(value,true,0,14,Welcome.welcomePalette(draft())[2]);
      focusField(a,b);
    }
    range={a,b};
    save(group);
    layers();toolbar();fit();
  }
  function replaceText(text,style=currentStyle(),group='') {
    if(!key||noEdit())return;
    const list=runs(),{a,b}=range||{a:data()[key].length,b:data()[key].length};
    const insert=Array.isArray(text)?text:[{...style,text}];
    const pos=a+insert.reduce((n,r)=>n+r.text.length,0);
    write([...slice(list,0,a),...insert,...slice(list,b)],pos,pos,group);
  }
  function format(patch,clear=false) {
    if(!key||noEdit())return;
    const {a,b}=range||{a:0,b:data()[key].length};
    if(a===b){
      pending=clear?{}:Welcome.pictureStyle({...currentStyle(),...patch});
      focusField(a);toolbar();return;
    }
    pending=null;
    const list=runs();
    const changed=slice(list,a,b).map(r=>clear?{text:r.text}:{...r,...patch});
    write([...slice(list,0,a),...changed,...slice(list,b)],a,b);
  }
  function toggle(mark) {
    const on=currentStyle()[mark]??(mark==='bold'&&isTitle(key));
    format({[mark]:!on});
  }
  function lineList(numbered) {
    const value=data()[key];
    const a=value.lastIndexOf('\n',(range?.a||0)-1)+1;
    const end=value.indexOf('\n',range?.b??value.length),b=end<0?value.length:end;
    const lines=value.slice(a,b).split('\n'),list=runs(),result=[];
    const pattern=numbered?/^\d+\. /:/^• /;
    const remove=lines.every(s=>pattern.test(s));
    let pos=a;
    lines.forEach((text,i)=>{
      const prefix=text.match(/^(?:\d+\. |• )/)?.[0].length||0;
      if(!remove)result.push({text:numbered?(i+1)+'. ':'• '});
      result.push(...slice(list,pos+prefix,pos+text.length));
      if(i<lines.length-1)result.push({text:'\n'});
      pos+=text.length+1;
    });
    write([...slice(list,0,a),...result,...slice(list,b)],a,a+result.reduce((n,r)=>n+r.text.length,0));
  }
  function link(anchor) {
    const form=document.createElement('form'),href=document.createElement('input'),title=document.createElement('input');
    title.type='text';title.placeholder='Link text';title.setAttribute('aria-label','Link text');
    if(range&&range.a===range.b&&currentStyle().href){
      const link=currentStyle().href;
      let pos=0;
      for(const r of runs()){
        const end=pos+r.text.length;
        if(r.href===link&&pos<=range.b&&end>=range.a)range={a:Math.min(pos,range.a),b:Math.max(end,range.b)};
        pos=end;
      }
    }
    const selected=range&&range.b>range.a;
    title.value=selected?data()[key].slice(range.a,range.b):'';
    href.type='url';href.required=true;href.placeholder='https://…';href.setAttribute('aria-label','Link URL');
    href.value=currentStyle().href||'';
    const submit=button('Apply link',null);submit.type='submit';
    const remove=button('Remove link',()=>{closePopup();format({href:null});});
    form.append(title,href,submit,remove);
    form.onsubmit=e=>{
      e.preventDefault();
      const url=Welcome.httpUrl(href.value);
      if(!url||url.length>2048)return tip('Use a direct HTTP or HTTPS address.');
      closePopup();
      if(selected&&title.value===data()[key].slice(range.a,range.b))format({href:url});
      else replaceText(title.value||url,{...currentStyle(),href:url,underline:true});
    };
    pop(anchor,[form]);href.focus();
  }
  function command(cmd,buttonNode) {
    if(!key||noEdit())return;
    switch(cmd) {
      case 'clear':return format({},true);
      case 'nick':case 'channel':return replaceText('$'+cmd);
      case 'link':return link(buttonNode);
      case 'bullets':case 'numbers':return lineList(cmd==='numbers');
      case 'copyStyle':
        if(brush){const style=brush;brush=null;format(style);}
        else {brush=currentStyle();tip('Select other text and click the brush again to apply.');}
        toolbar();return;
      case 'symbols':return pop(buttonNode,Array.from('★☆✓♥♡✦●►→←•☀☕♫♬⚓☁☺✿⚡✨🌙🌊📷🎧🎶🎉💬😀😎👍').map(char=>button(char,()=>{closePopup();replaceText(char);})), 'ps-symbols');
    }
  }
  tools.onmousedown=e=>{readSelection();if(e.target.closest('button'))e.preventDefault();};
  tools.onclick=e=>{
    const b=e.target.closest('button');
    if(!b||noEdit()||!key)return;
    if(b.dataset.mark)toggle(b.dataset.mark);
    if(b.dataset.cmd)command(b.dataset.cmd,b);
    if(b.dataset.align){
      const name=sides[key]+(isTitle(key)?'HeadingAlign':'Align');
      data()[name]=b.dataset.align;
      save();paint();toolbar();if(range)focusField(range.a,range.b);
    }
  };
  for(const [id,prop] of [['font','font'],['size','size'],['ink','color'],['marker','highlight']]) {
    el(id).onchange=()=>format({[prop]:id==='size'?clamp(+el(id).value,8,64):el(id).value});
  }
  function editable(target){return target?.closest?.('[data-field]');}
  function editTarget(f) {
    const i=+f.closest('[data-object]').dataset.object;
    if(index!==i||key!==f.dataset.field)select(i,f.dataset.field,false,true);
    else if(panel==='photo')inspector('properties',false);
  }
  art.addEventListener('focusin',e=>{
    const node=editable(e.target);
    if(node){editTarget(node);readSelection();toolbar();}
  });
  document.addEventListener('selectionchange',()=>{
    if(!open()||composing||!art.contains(document.activeElement))return;
    readSelection();toolbar();
  });
  art.addEventListener('beforeinput',e=>{
    if(!editable(e.target)||composing||e.isComposing)return;
    if(noEdit()){e.preventDefault();return;}
    readSelection();
    if(['insertParagraph','insertLineBreak'].includes(e.inputType)){
      e.preventDefault();replaceText('\n');return;
    }
    if(e.inputType==='insertText'&&e.data!=null&&e.cancelable){
      e.preventDefault();replaceText(e.data,currentStyle(),'type-'+index+key);return;
    }
    if(/^format/.test(e.inputType)||/^insertFrom/.test(e.inputType))e.preventDefault();
  });
  // Diff the plain text so an edit in either interface keeps styling on
  // untouched words. Never copy markup from a contenteditable element.
  function changeRange(before,after) {
    let a=0,end=before.length,next=after.length;
    while(a<end&&a<next&&before[a]===after[a])a++;
    while(end>a&&next>a&&before[end-1]===after[next-1]){end--;next--;}
    if(a&&/[\uDC00-\uDFFF]/.test(before[a]||''))a--;
    if(end<before.length&&/[\uDC00-\uDFFF]/.test(before[end])){end++;next++;}
    return {a,end,next};
  }
  function editPlain(field,after) {
    const d=draft(),before=d[field];
    const bar=field==='label'?'header':field==='footer'?'footer':null;
    const r=bar?rows().find(item=>item.kind===bar):rows()[d.picture.active];
    if(!r?.rich?.[field]||before===after)return;
    const {a,end,next}=changeRange(before,after);
    const list=Welcome.pictureTextRuns(r,field,before);
    const inside=a>0&&end<before.length;
    const mark=inside?Welcome.pictureStyle(slice(list,a,a+1)[0]):{};
    const updated=Welcome.pictureRuns([...slice(list,0,a),{...mark,text:after.slice(a,next)},...slice(list,end)]);
    if(updated.some(item=>Object.keys(item).length>1))r.rich[field]=updated;
    else delete r.rich[field];
  }
  // WebKit and IME composition can commit text without a cancellable beforeinput.
  function reconcile(f) {
    if(!f||noEdit())return;
    editTarget(f);
    const before=data()[key],after=f.textContent;
    if(before===after)return;
    const {a,end,next}=changeRange(before,after);
    const styles=currentStyle(),list=runs();
    readSelection();
    const pos=range?.b??next;
    write([...slice(list,0,a),{...styles,text:after.slice(a,next)},...slice(list,end)],pos,pos,'type-'+index+key);
  }
  art.addEventListener('input',e=>{if(!composing&&!e.isComposing)reconcile(editable(e.target));});
  art.addEventListener('compositionstart',()=>{composing=true;});
  art.addEventListener('compositionend',e=>{composing=false;reconcile(editable(e.target));});
  art.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault();});
  art.addEventListener('dblclick',e=>{
    if(editable(e.target))return;
    const item=e.target.closest('[data-object]');
    if(item&&rows()[item.dataset.object].kind==='image'&&!row().locked){
      activeInsert={replace:+item.dataset.object};el('file').click();
    }else if(e.target.closest('[data-wall]'))background();
  });
  let suppressClick=false;
  function zoneAt(x,y) {
    const wall=art.querySelector('[data-wall]')?.getBoundingClientRect();
    if(!wall)return y<art.getBoundingClientRect().top+art.clientHeight*zoom/2?'before':'after';
    if(y<wall.top)return 'before';
    if(y>wall.bottom)return 'after';
    const fraction=(y-wall.top)/wall.height;
    return fraction<.33?'top':fraction>.67?'bottom':'middle';
  }
  function dropPoint(x,y,excluding=new Set()){
    const target=document.elementFromPoint(x,y);
    const entry=target?.closest('.ps-layer');
    const dest=target?.closest('[data-dest]')?.dataset.dest;
    const list=ordered().filter(i=>!excluding.has(i.index));
    if(entry){
      const i=+entry.dataset.index,r=entry.getBoundingClientRect();
      const position=list.findIndex(item=>item.index===i);
      return {zone:rows()[i].zone,pos:position<0?list.length:position+(y>r.top+r.height/2?1:0)};
    }
    const zone=dest||zoneAt(x,y);
    const pos=list.findIndex(r=>{
      if(r.zone!==zone)return zones.indexOf(r.zone)>zones.indexOf(zone);
      const bounds=object(r.index)?.getBoundingClientRect();
      return bounds&&y<bounds.top+bounds.height/2;
    });
    return {zone,pos:pos===-1?list.length:pos};
  }
  function startDrag(e,type,i) {
    if(e.button!==0||mode!=='edit'||rows()[i]?.locked||e.shiftKey||e.metaKey||e.ctrlKey)return;
    const target=object(i),item=rows()[i];
    if(!target&&type!=='layer')return;
    suppressClick=false;
    const rect=target?.getBoundingClientRect(),track=target?.closest('[data-layer]').getBoundingClientRect();
    drag={type,i,x:e.clientX,y:e.clientY,rect,track,item,initial:structuredClone(item),split:dataAt(i)?.leftPercent,
      adaptive:dataAt(i)?.adaptPaneLayout,selected:picked.has(i)?new Set(picked):new Set([i]),moved:false};
    if(type!=='layer')e.preventDefault();
  }
  art.onpointerdown=e=>{
    if(mode!=='edit'||e.button!==0)return;
    dismissSides();
    const layer=e.target.closest('[data-layer]'),f=editable(e.target);
    if(!layer){
      const wall=e.target.closest('[data-wall]');
      if(wall&&draft().photo){
        const p=draft().photo;
        drag={type:'pan',x:e.clientX,y:e.clientY,px:p.x,py:p.y,rect:wall.getBoundingClientRect(),moved:false};
      }else if(wall)inspector('photo',false);
      return;
    }
    const i=+layer.dataset.layer;
    if(f&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){
      editTarget(f);return;
    }
    if(f&&i===index&&e.shiftKey)return;
    select(i,null,e.shiftKey||e.ctrlKey||e.metaKey,true);
    if(!f)startDrag(e,'move',i);
  };
  box.addEventListener('pointerdown',e=>{
    const grip=e.target.closest('[data-drag]');
    if(grip)startDrag(e,grip.dataset.drag,index);
  });
  function dragMove(e) {
    if(!drag)return;
    const d=drag,x=e.clientX,y=e.clientY,dx=x-d.x,dy=y-d.y;
    if(!d.moved&&Math.hypot(dx,dy)<4)return;
    e.preventDefault();
    d.moved=true;
    if(d.type==='pan'){
      if(!draft().photo)return;
      const p=draft().photo;
      const width=d.rect.width,height=d.rect.width/Welcome.wallpaperRatio(draft());
      const scale=Math.max(width/draft().backgroundImageWidth,height/draft().backgroundImageHeight)*p.zoom/100;
      const update=(axis,delta,limit,start)=>{
        if(limit>1)p[axis]=clamp(Math.round(start-delta*100/limit),0,100);
      };
      update('x',dx,draft().backgroundImageWidth*scale-width,d.px);
      update('y',dy,draft().backgroundImageHeight*scale-height,d.py);
      api.photo.refreshCrop();
      paint();return;
    }
    const r=d.item;
    if(d.type==='move'&&d.initial.zone==='float'&&d.rect){
      const wall=art.querySelector('[data-wall]')?.getBoundingClientRect();
      if(wall){
        let xpos=(d.rect.left+dx-wall.left)*100/wall.width;
        let ypos=(d.rect.top+dy-wall.top)*100/wall.height;
        const w=100-r.width,h=Math.max(0,100-d.rect.height*100/wall.height);
        if(el('snap').checked&&!e.altKey){
          for(const f of [0,.5,1]){
            if(Math.abs(xpos-w*f)<2)xpos=w*f;
            if(Math.abs(ypos-h*f)<2)ypos=h*f;
          }
        }
        r.offset=clamp(Math.round(xpos),0,w);
        r.top=clamp(Math.round(ypos),0,Math.min(95,Math.round(h)));
        el('tip').textContent='Left '+r.offset+'% · Top '+r.top+'%';
        paint();return;
      }
    }
    if(d.type==='layer'||d.type==='move'){
      d.dest=dropPoint(x,y,d.selected);
      const bounds=paper.getBoundingClientRect();
      const line=el('guide-line');line.hidden=false;
      line.style.top=clamp((y-bounds.top)/zoom,0,paper.offsetHeight)+'px';
      const vertical=d.type==='layer'||!d.rect||Math.abs(dy)>Math.max(14,Math.abs(dx)*.35);
      if(!vertical)d.dest=null;
      el('tip').textContent=d.dest?'Move to '+zoneNames[zones.indexOf(d.dest.zone)]:'Move horizontally';
      if(d.type==='move'&&!isBar(r)&&d.rect&&r.width<100){
        const ref=d.track;
        let offset=(d.rect.left+dx-ref.left)*100/ref.width;
        const max=100-r.width;
        const snap=[0,max/2,max].find(t=>Math.abs(t-offset)<2.5);
        if(el('snap').checked&&snap!=null&&!e.altKey)offset=snap;
        r.offset=clamp(Math.round(offset),0,max);
        const verticalGuide=el('guide-x');
        verticalGuide.hidden=offset!==snap;
        verticalGuide.style.left=(ref.left-bounds.left+ref.width*(r.offset+(snap===max/2?r.width/2:snap===max?r.width:0))/100)/zoom+'px';
      }
      if(d.type==='move'&&d.rect){
        const obj=object(d.i);
        if(obj){obj.style.transform='translate('+(dx/zoom)+'px,'+(dy/zoom)+'px)';obj.style.opacity='.7';}
        selectionBox();
      }
      return;
    }
    if(d.type==='split'){
      const source=dataAt(d.i);
      source.adaptPaneLayout=false;
      source.leftPercent=clamp(Math.round((x-d.rect.left)*100/d.rect.width),10,90);
    }else{
      const sign=d.type==='e'?1:-1;
      r.width=clamp(Math.round((d.initial.width+sign*dx/d.track.width*100)/5)*5,r.kind==='image'?5:40,100);
      r.offset=clamp(Math.round((d.rect.left-d.track.left)*100/d.track.width+(sign<0?d.initial.width-r.width:0)),0,100-r.width);
    }
    paint();
  }
  function endDrag(cancel=false) {
    if(!drag)return;
    const d=drag;drag=null;
    el('guide-line').hidden=el('guide-x').hidden=true;
    if(!d.moved)return;
    suppressClick=true;
    setTimeout(()=>suppressClick=false,80);
    if(d.type==='pan'){
      if(cancel)Object.assign(draft().photo,{x:d.px,y:d.py});
      api.photo.refreshCrop();save('background-pan');refresh();return;
    }
    if(cancel){
      rows()[d.i]=d.initial;
      if(d.type==='split')Object.assign(dataAt(d.i),{leftPercent:d.split,adaptPaneLayout:d.adaptive});
      refresh();return;
    }
    if(d.dest){
      const list=ordered(),items=list.filter(r=>d.selected.has(r.index)),rest=list.filter(r=>!d.selected.has(r.index));
      if(items.some(x=>x.locked)){rows()[d.i]=d.initial;refresh();return;}
      for(const item of items){item.zone=d.dest.zone;if(item.zone==='float')item.top??=15;}
      rest.splice(d.dest.pos,0,...items);
      arrange(rest,items.find(x=>x.index===d.i),items);
    }else{save();refresh();}
  }
  document.addEventListener('pointermove',dragMove);
  document.addEventListener('pointerup',()=>endDrag());
  document.addEventListener('pointercancel',()=>endDrag(true));
  window.addEventListener('blur',()=>endDrag(true));
  art.addEventListener('dragstart',e=>e.preventDefault());

  // Browser paste and the JavaFX paste hook share image decoding, size
  // limits and history. Never insert HTML from a clipboard into the editor.
  function fileFromData(value){
    const match=/^data:image\/(png|jpeg|webp);base64,([a-zA-Z0-9+/]+={0,2})$/i.exec(value);
    if(!match||value.length>36000000)throw Error('Paste a JPEG, PNG or WebP image up to 26 MB.');
    const bytes=Uint8Array.from(atob(match[2]),c=>c.charCodeAt(0));
    return new File([bytes],'Clipboard.'+match[1],{type:'image/'+match[1].toLowerCase()});
  }
  function background() {
    inspector('photo');
    if(draft().photo)root.querySelector('[data-source="photo"]').click();
  }
  async function importImage(file,where={}) {
    if(!file)return;
    if(where.background){
      background();
      root.querySelector('[data-source="photo"]').click();
      await api.photo.importPhoto(file);
      return;
    }
    const d=draft(),id=++sourceId;
    tip('Preparing image…');
    try {
      const image=await api.photo.embed(file);
      if(!open()||id!==sourceId||d!==draft())return;
      if(where.replace!=null){
        const r=rows()[where.replace];
        if(!r||r.kind!=='image'||r.locked)return;
        r.image=image;
        save();refresh();
      }else insert('image',where.zone,image,where.at);
      tip('Image embedded · '+(image.length/1000).toFixed(1)+' KB encoded');
    }catch(e){tip(e.message||'Unable to read the image.');}
  }
  function imageFromTransfer(t){
    const image=Array.from(t?.files||[]).find(f=>f.type.startsWith('image/')) ||
      Array.from(t?.items||[]).find(i=>i.kind==='file'&&i.type.startsWith('image/'))?.getAsFile();
    if(image)return image;
    const html=t?.getData('text/html')||'';
    const match=html.match(/<img\b[^>]*?\bsrc\s*=\s*["'](data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+)["']/i);
    if(match)return fileFromData(match[1]);
    const value=t?.getData('text/plain')?.trim()||'';
    if(/^data:image\/(?:png|jpeg|webp);base64,/i.test(value))return fileFromData(value);
    return null;
  }
  // A template's content stays inert. Import only text, simple marks and
  // checked web links. Never adopt pasted elements, classes or stylesheets.
  function fromClipboard(html) {
    if(!html||html.length>400000)return [];
    const inert=document.createElement('template');
    inert.innerHTML=html;
    const output=[];
    const color=value=>{
      const rgb=/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.exec(value);
      return rgb?'#'+rgb.slice(1).map(v=>Number(v).toString(16).padStart(2,'0')).join(''):Welcome.textColor(value,null);
    };
    const newline=()=>{
      if(output.length&&!output[output.length-1].text.endsWith('\n'))output.push({text:'\n'});
    };
    let visited=0;
    function walk(node,parent,depth) {
      if(++visited>8000||depth>48)throw Error('Paste a shorter selection.');
      if(node.nodeType===Node.TEXT_NODE){
        if(node.data)output.push({...parent,text:node.data});
        return;
      }
      if(node.nodeType!==Node.ELEMENT_NODE||node.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
      const tag=node.tagName,style=node.style;
      if(/^(SCRIPT|STYLE|IFRAME|AUDIO|VIDEO|EMBED|OBJECT|NOSCRIPT|TEMPLATE|FORM|IMG|INPUT|BUTTON|SELECT|TEXTAREA|HEAD)$/.test(tag)||node.hidden)return;
      if(tag==='BR'){output.push({text:'\n'});return;}
      const block=/^(P|DIV|LI|TR|H[1-6]|BLOCKQUOTE)$/.test(tag);
      if(block)newline();
      const mark={...parent};
      if(/^(STRONG|B|H[1-6])$/.test(tag)||style.fontWeight==='bold'||+style.fontWeight>=600)mark.bold=true;
      if(/^(EM|I)$/.test(tag)||style.fontStyle==='italic')mark.italic=true;
      const decoration=style.textDecorationLine||style.textDecoration||'';
      if(tag==='U'||decoration.includes('underline'))mark.underline=true;
      if(/^(S|STRIKE|DEL)$/.test(tag)||decoration.includes('line-through'))mark.strike=true;
      if(tag==='A'&&Welcome.httpUrl(node.getAttribute('href')))mark.href=node.getAttribute('href');
      if(color(style.color))mark.color=color(style.color);
      if(color(style.backgroundColor))mark.highlight=color(style.backgroundColor);
      if(/^\d+px$/.test(style.fontSize))mark.size=clamp(parseInt(style.fontSize),8,64);
      if(Welcome.pictureFonts.includes(style.fontFamily.toLowerCase()))mark.font=style.fontFamily.toLowerCase();
      if(tag==='LI')output.push({text:'• '});
      for(const child of node.childNodes)walk(child,mark,depth+1);
      if(block)newline();
    }
    for(const node of inert.content.childNodes)walk(node,{},0);
    if(output[output.length-1]?.text==='\n')output.pop();
    return Welcome.pictureRuns(output);
  }
  function canPaste(){
    return open()&&mode==='edit'&&!document.querySelector('dialog[open]')&&
      !document.activeElement?.matches('input[type=text],input[type=url],input[type=number],textarea');
  }
  function destination(){return {background:panel==='photo'};}
  window.ftCanPasteImage=canPaste;
  window.ftPasteImage=value=>{
    if(!canPaste())return false;
    try {importImage(fileFromData(value),destination());return true;}
    catch(e){tip(e.message);return false;}
  };
  async function pasteButton(bg){
    if(mode!=='edit')view('edit');
    if(bg)background();else inspector('properties',false);
    try{
      if(typeof window.studioClipboard?.pasteImage==='function' && window.studioClipboard.pasteImage())return;
      if(navigator.clipboard?.read){
        for(const item of await navigator.clipboard.read()){
          const type=item.types.find(t=>/^image\/(png|jpeg|webp)$/.test(t));
          if(type){const blob=await item.getType(type);return importImage(blob,destination());}
        }
      }
    }catch{/* The next trusted paste remains available. */}
    tip('Press Ctrl+V to paste '+(bg?'a background.':'an image layer.'));
    art.tabIndex=-1;art.focus({preventScroll:true});
  }
  async function copyImage(src){
    try{
      if(typeof window.studioClipboard?.copyImage==='function'&&window.studioClipboard.copyImage(src))return tip('Image copied.');
      const img=new Image();img.src=src;await img.decode();
      const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
      c.getContext('2d').drawImage(img,0,0);
      const png=new Promise(resolve=>c.toBlob(resolve,'image/png'));
      await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);tip('Image copied.');
    }catch{tip('Clipboard unavailable. Use Duplicate to make another layer.');}
  }
  document.addEventListener('paste',event=>{
    if(!open()||mode!=='edit'||document.querySelector('dialog[open]'))return;
    if(event.target.closest?.('input,textarea,select'))return;
    let image=null;
    try{image=imageFromTransfer(event.clipboardData);}catch(err){event.preventDefault();tip(err.message);return;}
    if(image){
      event.preventDefault();event.stopImmediatePropagation();
      importImage(image,destination());return;
    }
    if(!editable(event.target))return;
    event.preventDefault();
    const value=event.clipboardData?.getData('text/plain')||'';
    readSelection();
    let formatted=[];
    try{formatted=fromClipboard(event.clipboardData?.getData('text/html'));}catch{/* Plain text remains available. */}
    if(formatted.length){replaceText(formatted);return;}
    if(!value){tip('Use Paste image or select an image file.');return;}
    replaceText(value.replace(/\r\n?/g,'\n'));
  },true);
  el('file').onchange=()=>{const file=el('file').files[0];el('file').value='';importImage(file,activeInsert||{});activeInsert=null;};
  work.ondragover=e=>{e.preventDefault();work.classList.add('ps-drop');};
  work.ondragleave=e=>{if(!work.contains(e.relatedTarget))work.classList.remove('ps-drop');};
  work.ondrop=e=>{
    e.preventDefault();work.classList.remove('ps-drop');
    const file=e.dataTransfer.files[0];
    if(!file)return;
    const at=dropPoint(e.clientX,e.clientY);
    importImage(file,{zone:at.zone,at:at.pos,background:e.altKey||panel==='photo'});
  };
  // Saved blocks are independent of the welcome. Keep their contents local.
  function saveBlock(){
    const saved=api.blocks();
    const r=ordered().find(item=>item.index===index);
    if(isBar(r))return;
    const entry=structuredClone(r);
    delete entry.group;delete entry.index;delete entry.locked;
    saved.unshift(entry);saved.splice(24);
    api.persist();
    tip('Saved to My blocks on this device.');
  }
  function savedBlocks(anchor){
    const saved=api.blocks();
    if(!saved.length)return tip('Use Save block to keep a reusable copy.');
    const items=saved.map((item,i)=>{
      const line=document.createElement('div');line.style.display='flex';
      const add=button(label(item),()=>{
        closePopup();
        if(mode!=='edit')view('edit');
        const all=ordered(),copy=structuredClone(item);
        copy.zone=row().zone;
        all.splice(all.findIndex(x=>x.index===index)+1,0,copy);
        arrange(all,copy);
      });
      add.style.whiteSpace='normal';
      const del=button('',()=>{saved.splice(i,1);api.persist();closePopup();if(saved.length)savedBlocks(anchor);},'Forget block','trash');
      del.style.width='32px';
      line.append(add,del);return line;
    });
    pop(anchor,items);
  }
  function project(){
    const value=DesignerProject.serialize(draft());
    if(window.studioWindow?.save){
      if(window.studioWindow.save('welcome-designer.json',value))tip('Editable project saved.');
      return;
    }
    const link=document.createElement('a');
    link.download='welcome-designer.json';
    link.href=URL.createObjectURL(new Blob([value],{type:'application/json'}));
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1600);
    tip('Project includes your editable photo and hidden blocks. Keep it private.');
  }
  el('project').onchange=async()=>{
    const file=el('project').files[0];el('project').value='';
    if(!file)return;
    try{
      if(file.size>3000000)throw Error('This project is larger than 3 MB.');
      const result=JSON.parse(await file.text());
      if(!open())return;
      if(!await api.loadProject(result))return;
      index=draft().picture.active;picked=new Set([index]);key=firstKey(row());
      refresh();tip('Project opened. Use Undo to return to your previous design.');
    }catch(err){tip(err instanceof SyntaxError?'Invalid project file.':err.message);}
  };
  function history(redo) {
    const field=art.contains(document.activeElement)?key:null,oldIndex=index,pos=range?.a;
    const count=rows().length,kind=row().kind;
    $(redo?'redo-template':'undo-template').click();
    const same=count===rows().length&&kind===rows()[oldIndex]?.kind;
    index=same?oldIndex:draft().picture.active;
    picked=new Set([index]);
    key=same&&field&&hasText(row())&&typeof data()[field]==='string'?field:firstKey(row());
    refresh();
    if(same&&field&&key)focusField(Math.min(pos??0,data()[key].length));
  }
  function execute(name){
    closePopup();
    const actions={default:'save-template-default',restore:'reset-template',original:'restore-original',rendered:'copy-rendered',download:'download'};
    if(actions[name]){
      if($(actions[name]).disabled)return tip(name==='restore'?'Save a default first.':'Check the welcome size and text.');
      $(actions[name]).click();status();return;
    }
    if(name==='blocks')savedBlocks(el('more'));
    if(name==='exchange-open')api.openWelcome();
    if(name==='exchange-save')api.saveWelcome();
    if(name==='project')project();
    if(name==='open')el('project').click();
    if(name==='focus'){
      const hide=!root.classList.contains('ps-no-left')||!root.classList.contains('ps-no-right');
      for(const side of ['left','right'])root.classList.toggle('ps-no-'+side,hide);
      fit();
    }
    if(name==='fullscreen'){
      if(window.studioWindow?.toggleFullscreen){window.studioWindow.toggleFullscreen();return;}
      const task=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
      if(task)task.catch(()=>tip('Use the window’s fullscreen command.'));
      else tip('Use the window’s fullscreen command.');
    }
    if(name==='help'){
      pop(el('more'),['Click a heading or message to type. Select a phrase to format it. Use Ctrl+B, I, U or K for bold, italic, underline or a link.',
        'Drag the move handle or a layer name to change position. Use Over · free to place a layer anywhere on the picture. Drag the side handles for width and the middle handle for pane balance.',
        'Shift-click layer names for a selection. Group them to move them together. Press Ctrl+D to duplicate.',
        'Paste an image with Ctrl+V. Select Backdrop first to change the background, or hold Alt when dropping an image.',
        'Zoom the backdrop, then drag the picture to reframe it. Room shows the clean welcome with sample names.',
        'Ctrl+Z and Ctrl+Y undo and redo. Ctrl+S saves '+(window.app?'your default.':'an editable project.')+' Escape closes tools.',
        'Use Copy HTML in Room Properties. Direct chat can remove artwork and reposition layers.'].map(t=>{const p=document.createElement('p');p.textContent=t;return p;}));
    }
  }
  function shortcut(e){
    if(!open()||e.isComposing||document.querySelector('dialog[open]'))return;
    const code=(e.key||String.fromCharCode(e.keyCode)).toLowerCase(),ctrl=e.ctrlKey||e.metaKey;
    if(code==='escape'||e.keyCode===27){
      if(drag)endDrag(true);
      else if(!popup.hidden||!el('menu').hidden)closePopup();
      else if(compact.matches)dismissSides();
      else if(editable(e.target))e.target.blur();
      else if(mode!=='edit')view('edit');
      else {root.classList.remove('ps-no-left','ps-no-right');fit();}
      e.preventDefault();return;
    }
    if(e.target.closest?.('input,textarea,select'))return;
    if(ctrl&&!e.altKey){
      if(editable(e.target))readSelection();
      if(mode==='html'&&!codeView.hidden){
        if(code==='a'||e.keyCode===65){
          e.preventDefault();
          window.getSelection().selectAllChildren(codeView);
          return;
        }
        if((code==='c'||e.keyCode===67)&&window.studioClipboard?.copyText){
          const text=selectedCode();
          if(text&&window.studioClipboard.copyText(text))e.preventDefault();
          return;
        }
      }
      if(code==='z'||code==='y'){e.preventDefault();history(code==='y'||e.shiftKey);return;}
      if(code==='s'){e.preventDefault();if(window.app)execute('default');else project();return;}
      if(mode==='edit'&&code==='d'){e.preventDefault();action('duplicate');return;}
      if(mode==='edit'&&key&&!noEdit()){
        if(code==='k'){e.preventDefault();link(tools.querySelector('[data-cmd=link]'));return;}
        if(['b','i','u'].includes(code)){e.preventDefault();toggle({b:'bold',i:'italic',u:'underline'}[code]);return;}
      }
    }
    if(mode!=='edit')return;
    if(editable(e.target)){
      if(e.keyCode===13&&!ctrl){e.preventDefault();readSelection();replaceText('\n');}
    }else if(code==='delete'||e.keyCode===46){e.preventDefault();action('delete');}
  }
  document.addEventListener('keydown',shortcut,true);
  root.addEventListener('pointerdown',e=>{
    if(!e.target.closest('.ps-pop,#ps-more'))closePopup();
    if(e.target.closest('.ps-center')&&!e.target.closest('.ps-ruler'))dismissSides();
  },true);
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.view)view(b.dataset.view);
    if(b.dataset.action)execute(b.dataset.action);
    if(b.dataset.addPs)insert(b.dataset.addPs);
    if(b.dataset.op)action(b.dataset.op);
    if(b.dataset.panel)inspector(b.dataset.panel);
    if(b.dataset.width){width=+b.dataset.width||0;if(!width)previewWidth=Math.max(260,work.clientWidth-60);fit();}
  });
  el('more').onclick=()=>{
    const show=el('menu').hidden;
    closePopup();el('menu').hidden=!show;
    el('more').setAttribute('aria-expanded',String(show));
  };
  el('width').onchange=()=>{width=clamp(Math.round(+el('width').value||720),240,2400);fit();};
  el('less').onclick=()=>{zoom=Math.max(.3,zoom-.1);fit();};
  el('more-zoom').onclick=()=>{zoom=Math.min(2.5,zoom+.1);fit();};
  el('scale').onclick=()=>{zoom=1;fit();};
  el('undo').onclick=()=>history(false);
  el('redo').onclick=()=>history(true);
  el('save').onclick=()=>execute('default');
  el('copy').onclick=()=>$('copy').click();
  el('apply').onclick=()=>$('apply-room').click();
  el('background').onclick=background;
  el('paste').onclick=()=>pasteButton(false);
  el('bg-paste').onclick=()=>pasteButton(true);
  el('layouts').onclick=()=>inspector('style');
  el('left-toggle').onclick=()=>sidebar('left');
  el('right-toggle').onclick=()=>sidebar('right');
  el('insert').onclick=()=>insertMenu(el('insert'),null);
  el('extents').append(el('room'));
  new MutationObserver(()=>{if(open()&&!$('feedback').hidden&&$('feedback').textContent)tip($('feedback').textContent);})
    .observe($('feedback'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  new MutationObserver(status).observe($('draft-status'),{childList:true});
  const relocated=[];
  function host(parent,element) {
    const marker=document.createComment('Welcome Designer');
    element.before(marker);relocated.push([marker,element]);parent.append(element);
  }
  function launch(){
    if(open()||!draft())return;
    index=draft().picture.active;picked=new Set([index]);key=firstKey(row());
    document.body.classList.add('ps-open');
    host(el('photo'),$('background-settings'));
    host(el('photo'),$('split-settings'));
    host(el('style'),$('palettes').closest('fieldset'));
    host(el('style'),$('welcome-background'));
    for(const buttonNode of [...$('picture-presets').children])host(el('recipes'),buttonNode);
    host(el('global'),$('picture-inset').closest('.picture-grid'));
    document.querySelector('.shell').inert=true;
    root.hidden=false;
    if(compact.matches)dismissSides();
    view('edit');inspector('properties',false);
    el('back').focus({preventScroll:true});
  }
  function close(){
    if(!open())return;
    endDrag(true);closePopup();sourceId++;
    for(const [marker,item] of relocated.splice(0))marker.replaceWith(item);
    root.hidden=true;document.body.classList.remove('ps-open');
    document.querySelector('.shell').inert=false;
    const list=ordered();
    Welcome.editPictureRows(draft(),list,list.find(r=>r.index===index));
    api.close();
    art.replaceChildren();el('room').srcdoc='';el('source').value='';codeView.replaceChildren();
    $('start-designer').scrollIntoView({block:'center'});
    $('start-designer').focus({preventScroll:true});
  }
  el('back').onclick=close;
  $('start-designer').onclick=launch;
  compact.addEventListener('change',()=>{if(open()){if(compact.matches)dismissSides();else root.classList.remove('ps-no-left','ps-no-right');fit();}});
  function projectOpened(){
    range=pending=brush=null;
    index=draft().picture.active;picked=new Set([index]);key=firstKey(row());
    if(!open())launch();
    else {view('edit');inspector('properties',false);}
    tip('Welcome opened. Use Undo to return to your previous design.');
  }
  function selectSource(){
    // Preserve the native plain-text selection if clipboard permission fails.
    view('html');
    codeView.hidden=true;
    const source=el('source');
    source.value=$('source').value;
    source.hidden=false;
    return source;
  }
  return {launch,open,projectOpened,sync,status,tip,close,background,selectSource,editPlain};
}
