'use strict';
// The normal editor owns the draft, history, preview and file export. This
// controller only switches the active fields and prepares local image data.
function installDesignerControls({current,icon,commit,refresh,source,palette,selectBlock}) {
  const $ = id => document.getElementById(id);
  const types = {image:'Embedded image',header:'Header',footer:'Footer',text:'Text',pair:'Two panes',stack:'Stacked panes',space:'Space',divider:'Divider'};
  const positions = ['Before image','Over · top','Over · centre','Over · bottom','Over · free','After image'];
  const copy = kind => ['text','pair','stack'].includes(kind);
  const bar = kind => ['header','footer'].includes(kind);
  const activeRow = d => d.picture.rows[d.picture.active];
  const entries = d => Welcome.pictureRows(d);
  const setPressed = (button,on) => button.setAttribute('aria-pressed',String(on));
  function range(input,value,suffix=' px') {
    input.value = value;
    const output = input.parentNode.querySelector('output');
    output.value = value+suffix;
    input.setAttribute('aria-valuetext',output.value);
  }
  const nameOf = (row,d) => row.name || (row.kind === 'header' ? d.label : row.kind === 'footer' ? d.footer :
    row.data?.title || row.data?.body || row.data?.heading || row.data?.notes || '').trim().split(/\r?\n/)[0] || types[row.kind];
  function focusRow(selector='.picture-label') {
    $('picture-list').querySelector('.selected '+selector)?.focus({preventScroll:true});
  }
  function arrange(rows,row,focus,selection=false) {
    const d = current();
    Welcome.editPictureRows(d,rows,row);
    refresh(selection);
    if (focus) focusRow(focus);
  }
  function rowList(d) {
    const rows = entries(d);
    const list = $('picture-list');
    list.replaceChildren();
    for (const [i,row] of rows.entries()) {
      const selected = row.index === d.picture.active;
      // Capture only the index. The active fields are live until the click.
      const change = fn => {
        const updated = entries(d);
        fn(updated,updated[i]);
      };
      const item = document.createElement('div');
      item.className = 'picture-item'+(selected ? ' selected' : '');
      item.dataset.row = row.index;
      function action(label,html,run) {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label',label);
        button.title = label;
        button.innerHTML = html;
        button.onclick = run;
        item.append(button);
        return button;
      }
      const button = action('Edit block '+(i+1),'<strong></strong><small></small>',()=>{
        if (!selected) change((items,item)=>arrange(items,item,'.picture-label',true));
      });
      button.className = 'picture-label';
      button.setAttribute('aria-current',String(selected));
      button.querySelector('small').textContent = types[row.kind]+(row.visible ? '' : ' · Hidden');
      const menu = document.createElement('select');
      menu.className = 'editor-select';
      menu.setAttribute('aria-label','Block '+(i+1)+' position');
      Welcome.pictureZones.forEach((zone,j)=>menu.add(new Option(positions[j],zone)));
      menu.value = row.zone;
      menu.onchange = () => change((items,item)=>{
        item.zone = menu.value;
        if(item.zone==='float')item.top??=15;
        arrange(items,item,'select');
      });
      item.append(menu);
      for (const step of [-1,1]) {
        const neighbour = rows[i+step];
        const arrow = action('Move block '+(i+1)+(step<0 ? ' up' : ' down'),step<0 ? '↑' : '↓',()=>{
          change((items,item)=>{
            item.zone = neighbour.zone;
            [items[i],items[i+step]] = [items[i+step],item];
            arrange(items,item);
          });
          const moved = list.querySelector('.selected .'+arrow.className);
          if (moved.disabled) focusRow();
          else moved.focus({preventScroll:true});
        });
        arrow.disabled = !neighbour;
        arrow.className = step < 0 ? 'picture-up' : 'picture-down';
      }
      const eye = action('Show block '+(i+1),icon(row.visible ? 'eye' : 'eyeOff'),()=>{
        change((items,item)=>{
          item.visible = !item.visible;
          arrange(items,item,'.picture-eye');
        });
      });
      eye.className = 'picture-eye';
      eye.title = (row.visible ? 'Hide' : 'Show')+' this block without losing its settings';
      setPressed(eye,row.visible);
      list.append(item);
    }
    updateNames(d);
  }

  function updateNames(d) {
    const rows = entries(d);
    [...$('picture-list').children].forEach((item,i)=>{
      const row = rows[i];
      const name = nameOf(row,d);
      const button = item.firstChild;
      button.querySelector('strong').textContent = name;
      button.setAttribute('aria-label','Edit '+types[row.kind]+' '+(i+1)+' · '+name);
      button.title = name;
    });
    $('picture-visibility').textContent = activeRow(d).visible ? '' : 'This block is hidden. Use its eye button to include it in the welcome.';
  }

  function newRow(kind,zone) {
    const row = Welcome.pictureRow(kind,zone);
    if (copy(kind)) {
      row.data = {title:'',body:'',heading:'',notes:'',leftVisible:true,rightVisible:true,
        leftTextVisible:true,rightTextVisible:true,adaptPaneLayout:false,leftPercent:50,sizesLocked:true,leftFade:0,rightFade:0,
        leftSize:14,rightSize:14,leftHeadingSize:19,rightHeadingSize:19,
        leftTransparency:10,rightTransparency:10,leftPadding:12,rightPadding:12};
    }
    return row;
  }
  for (const button of $('picture-add').children) button.onclick = () => {
    const d = current(), rows = entries(d);
    const index = rows.findIndex(r=>r.index === d.picture.active);
    const row = newRow(button.dataset.add,rows[index].zone);
    rows.splice(index+1,0,row);
    arrange(rows,row);
    if (copy(row.kind)) $('title').focus();
    else $('picture-'+(row.kind === 'space' ? 'space' : 'line')).focus();
  };
  $('picture-duplicate').onclick = () => {
    const d = current(), rows = entries(d);
    const i = rows.findIndex(r=>r.index === d.picture.active);
    const row = structuredClone(rows[i]);
    row.name = (nameOf(row,d).slice(0,52)+' copy');
    rows.splice(i+1,0,row);
    arrange(rows,row,'.picture-label');
  };
  $('picture-remove').onclick = () => {
    const d = current(), rows = entries(d);
    const index = rows.findIndex(r=>r.index === d.picture.active);
    if (bar(rows[index].kind)) return;
    rows.splice(index,1);
    arrange(rows,rows[Math.min(index,rows.length-1)],'.picture-label');
  };
  let originalName;
  $('picture-rename').onclick = () => {
    const field = $('picture-name-field');
    field.hidden = !field.hidden;
    if (!field.hidden) {
      originalName = $('picture-name').value;
      $('picture-name').focus();
      $('picture-name').select();
    }
  };
  $('picture-name').onkeydown = event => {
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      if (event.key === 'Escape') {
        $('picture-name').value = originalName;
        $('picture-name').dispatchEvent(new Event('input'));
      }
      $('picture-name-field').hidden = true;
      $('picture-rename').focus();
    }
  };
  $('picture-swap').onclick = () => {
    const d = current();
    const pair = (a,b) => {
      const value = d[a];
      if (d[b] === undefined) delete d[a]; else d[a] = d[b];
      if (value === undefined) delete d[b]; else d[b] = value;
    };
    const suffixes = new Set(Object.keys(d).filter(k=>/^(left|right)[A-Z]/.test(k)).map(k=>k.replace(/^(left|right)/,'')));
    suffixes.delete('Percent');
    for (const key of suffixes) pair('left'+key,'right'+key);
    pair('borderLeftPane','borderRightPane');
    pair('title','heading');
    pair('body','notes');
    const rich=activeRow(d).rich;
    if (rich) {
      [rich.title,rich.heading]=[rich.heading,rich.title];
      [rich.body,rich.notes]=[rich.notes,rich.body];
    }
    d.leftPercent = 100-Welcome.paneWidth(d.leftPercent);
    refresh();
  };

  // These recipes move the first content block and bars. The other rows,
  // colours, copy and image remain untouched. Undo restores the entire edit.
  const recipes = [
    ['Caption','before','bottom','after','text',100,'center',0,'M4 3h32M4 27h32M4 20h32v3H4z'],
    ['Spotlight','before','middle','after','text',70,'center',12,'M4 3h32M4 27h32M9 12h22v6H9z'],
    ['Side panel','top','middle','after','text',50,'left',12,'M4 3h32M4 27h32M4 9h14v12H4z'],
    ['Two panes','before','bottom','after','pair',100,'center',10,'M4 3h32M4 27h32M5 15h13v7H5zM22 15h13v7H22z'],
    ['Photo first','before','after','after','pair',100,'center',0,'M4 3h32M4 22h14v5H4zM22 22h14v5H22z'],
    ['Full bleed','top','middle','bottom','text',100,'center',12,'M6 6h28M6 24h28M8 13h24v4H8z']
  ];
  for (const [label,head,zone,foot,kind,width,placement,inset,path] of recipes) {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<svg viewBox="0 0 40 30" aria-hidden="true"><rect x="2" y="'+(head==='top'?2:6)+'" width="36" height="'+
      (zone==='after'?13:head==='top' ? foot==='bottom'?26:21:18)+'" rx="1.5"/><path d="'+path+'"/></svg><span>'+label+'</span>';
    button.title = 'Apply '+label+' layout. Undo to restore the previous layout.';
    button.onclick = () => {
      const d = current(), rows = entries(d);
      const header = rows.find(r=>r.kind === 'header'), footer = rows.find(r=>r.kind === 'footer');
      header.zone = head;
      footer.zone = foot;
      const block = rows.find(r=>copy(r.kind)) || newRow(kind,zone);
      Object.assign(block,{zone,kind,width,placement,visible:true,gap:0});
      delete block.offset;
      delete block.overlap;
      d.picture.inset = inset;
      const paired = kind === 'pair';
      if ([19,28].includes(block.data.leftHeadingSize)) block.data.leftHeadingSize = paired ? 19 : 28;
      if ([17,22].includes(block.data.rightHeadingSize)) block.data.rightHeadingSize = paired ? 17 : 22;
      Object.assign(block.data,{leftAlign:placement,rightAlign:'center',leftVisible:true,rightVisible:true,
        leftTransparency:10,rightTransparency:10,leftPadding:paired ? 8 : inset ? 12 : 16,rightPadding:paired ? 8 : inset ? 12 : 16});
      const others = rows.filter(r=>r!==header && r!==footer && r!==block);
      arrange([header,block,...others,footer],block);
    };
    $('picture-presets').append(button);
  }
  const controls = ['name','width','placement','font','kind','gutter','gap','space','line','colour','thickness','inset','clearance'];
  function setControl(key,value) {
    const input = $('picture-'+key);
    if (input.type === 'range') range(input,value,key === 'width' ? '%' : ' px');
    else input.value = value;
  }
  for (const key of controls) {
    const input = $('picture-'+key);
    input[input.tagName === 'SELECT' ? 'onchange' : 'oninput'] = () => {
      const d = current();
      const target = ['inset','clearance'].includes(key) ? d.picture : activeRow(d);
      target[key] = input.type === 'range' ? input.valueAsNumber : input.value;
      if (key === 'width'||key==='placement') delete target.offset;
      if (key === 'kind') return refresh();
      if (key === 'width') $('picture-placement').disabled = target.width === 100;
      setControl(key,target[key]);
      commit();
    };
  }
  function showLayout(d,tokens) {
    $('start-designer').hidden = false;
    $('picture-composer').hidden = $('jump-blocks').hidden = false;
    const row = activeRow(d);
    const kind = row?.kind;
    $('block-panes').querySelector('.pane-auto label').lastChild.textContent = row?.kind === 'stack' ? ' Stack panes' : ' Auto-size panes';
    $('adapt-pane-layout').disabled = kind === 'stack';
    if (row?.kind === 'stack') $('adapt-pane-layout').checked = true;
    const one = kind === 'text';
    for (const area of ['header','footer']) $('block-'+area).hidden = kind !== area;
    const panes = $('block-panes');
    panes.classList.toggle('one-block',one);
    panes.querySelector('.pane-title strong').textContent = one ? 'Text block' : 'Left pane';
    panes.querySelector('.control-group-heading span').textContent = one ? 'Text block' : 'Pane layout';
    $('left-format-trigger').lastChild.textContent = one ? ' Format block' : ' Format left';
    panes.hidden = !copy(kind);
    $('pane-layout').prepend($('pane-copy'));
    if (one) {
      $('title-label').textContent = 'Heading';
      $('body-label').textContent = 'Message';
    }
    if (bar(kind)) $('block-'+kind).append(tokens);
    selectBlock(kind === 'header' ? 'label' : kind === 'footer' ? 'footer' : 'body');
    rowList(d);
    $('picture-name-field').hidden = true;
    $('picture-remove').disabled = $('picture-duplicate').disabled = bar(kind);
    $('picture-swap').hidden = !['pair','stack'].includes(kind);
    $('picture-width').min=kind==='image'?5:40;
    $('picture-placement').disabled = row.width === 100;
    for (const key of controls) {
      setControl(key,['inset','clearance'].includes(key) ? d.picture[key] : row[key]);
      if (['inset','name','clearance'].includes(key)) continue;
      const visible = key === 'kind' ? copy(kind) : key === 'font' ? copy(kind)||bar(kind) :
        key === 'gutter' ? !one && copy(kind) : key === 'space' ? kind === 'space' :
        ['line','colour','thickness'].includes(key) ? kind === 'divider' :
        key === 'gap' ? kind !== 'space' : !bar(kind) && kind !== 'space';
      $('picture-'+key).parentElement.hidden = !visible;
    }
  }
  $('jump-blocks').onclick = () => {
    $('picture-composer').scrollIntoView({block:'start'});
    $('picture-presets').firstElementChild.focus({preventScroll:true});
  };

  // A reduced local master makes cropping reversible, including after reload.
  // Only the current crop is encoded in the export. Resize before dropping
  // JPEG quality too far, since the room limit includes Base64 and formatting.
  let master,request=0,tab='photo',lastSource,waitingCrop;
  const buttons = document.querySelectorAll('[data-source]');
  const photoDefaults = {zoom:100,x:50,y:50,effect:'original',rotation:0,flip:false};
  function canvas(width,height) {
    const c = document.createElement('canvas');
    c.width = Math.max(1,Math.round(width));
    c.height = Math.max(1,Math.round(height));
    return c;
  }
  function compress(c,limit) {
    for (;;) {
      for (const quality of [.91,.81,.69,.57]) {
        const result = c.toDataURL('image/jpeg',quality);
        if (result.length <= limit && result.startsWith('data:image/jpeg;base64,/9j/')) return result;
      }
      if (Math.max(c.width,c.height)<64) throw Error('This photo could not be compressed. Try another image.');
      const smaller = canvas(c.width*.8,c.height*.8);
      smaller.getContext('2d').drawImage(c,0,0,smaller.width,smaller.height);
      c = smaller;
    }
  }
  async function decode(src) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  }
  function dimensions(d) {
    const p = d.photo;
    const sideways = p.rotation%180 !== 0;
    d.backgroundImageWidth = sideways ? p.height : p.width;
    d.backgroundImageHeight = sideways ? p.width : p.height;
    d.backgroundImageSource = '';
  }
  function crop(d) {
    const p = d.photo;
    const sideways = p.rotation%180 !== 0;
    const w = sideways ? master.height : master.width, h = sideways ? master.width : master.height;
    const ratio = Welcome.wallpaperRatio(d);
    const width = Math.min(w,h*ratio)*100/p.zoom, height = width/ratio;
    const scale = Math.min(1,1280/Math.max(width,height));
    const c = canvas(width*scale,height*scale);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.scale(c.width/width,c.height/height);
    ctx.translate(w/2-(w-width)*(p.flip ? 100-p.x : p.x)/100,h/2-(h-height)*p.y/100);
    if (p.flip) ctx.scale(-1,1);
    ctx.rotate(p.rotation*Math.PI/180);
    ctx.filter = {original:'none',vivid:'saturate(1.5) contrast(1.08)',mono:'grayscale(1)',sepia:'sepia(.88)',
      warm:'sepia(.32) saturate(1.3)',cool:'hue-rotate(20deg) saturate(1.12)'}[p.effect];
    ctx.drawImage(master,-master.width/2,-master.height/2);
    p.image = compress(c,Math.floor(p.budget*4000/3));
  }
  function showCrop(d) {
    const p = d.photo;
    for (const key of ['zoom','x','y']) range($('photo-'+key),p[key],'%');
    $('photo-budget').value = p.budget;
    $('photo-effect').value = p.effect;
    setPressed($('photo-flip'),p.flip);
    const ratio = Welcome.wallpaperRatio(d);
    $('photo-x').disabled = p.zoom === 100 && d.backgroundImageWidth <= d.backgroundImageHeight*ratio+.5;
    $('photo-y').disabled = p.zoom === 100 && d.backgroundImageWidth >= d.backgroundImageHeight*ratio-.5;
    $('photo-drop').querySelector('span').textContent = 'Replace photo';
  }
  function describe(d) {
    const p = d.photo;
    const art = $('background-artwork').selectedOptions[0];
    const label = p ? p.name+' · '+(p.image.length/1000).toFixed(1)+' KB encoded' :
      d.backgroundUrl.trim() ? 'Linked image' : d.backgroundSvg ? d.backgroundSvgName || 'Embedded SVG' :
      d.backgroundArtwork !== 'none' ? art?.textContent : '';
    $('picture-current').textContent = label || 'No image · using the welcome colour';
    $('picture-clear').hidden = !label;
    $('backgroundTransparency-control').hidden = !label;
  }
  function showSource(d) {
    for (const button of buttons) setPressed(button,button.dataset.source===tab);
    $('picture-upload').hidden = tab!=='photo';
    $('background-artwork-control').hidden = tab!=='art';
    $('svg-import-control').hidden = tab!=='svg';
    $('background-url-control').hidden = tab!=='url';
    $('picture-cover').hidden = tab!=='url';
    $('picture-cover-on').checked = d.pictureCover === true;
    $('picture-focus').hidden = !d.pictureCover;
    $('background-mode-control').hidden = tab!=='url' || d.pictureCover === true;
    for (const [axis,key] of [['x','focusX'],['y','focusY']]) {
      const value = d[key];
      range($('picture-focus-'+axis),Number.isInteger(value)&&value>=0&&value<=100 ? value : 50,'%');
    }
    describe(d);
  }
  function showPhoto(d) {
    $('picture-source').hidden = false;
    $('picture-cover').hidden = true;
    const kind = d.photo ? 'photo' : d.backgroundSvg ? 'svg' : d.backgroundUrl.trim() ? 'url' : 'art';
    if (lastSource !== kind && !(tab==='url' && document.activeElement===$('background-url'))) {
      tab = kind === 'art' && (!lastSource || d.backgroundArtwork === 'none') ? 'photo' : kind;
    }
    lastSource = kind;
    $('photo-status').textContent = '';
    $('photo-tools').hidden = !d.photo;
    $('photo-drop').querySelector('span').textContent = 'Choose a photo';
    if (d.photo) {
      showCrop(d);
      if (master?.src !== d.photo.master) {
        const p = d.photo;
        const id = ++request;
        $('photo-tools').hidden = true;
        decode(p.master).then(img=>{
          if (id!==request || current()?.photo!==p) return;
          master=img;
          $('photo-tools').hidden = false;
          // A ratio edit can arrive before a restored master finishes decoding.
          if (waitingCrop === p) {
            waitingCrop = null;
            changePhoto({});
          } else showCrop(d);
        }).catch(()=>{
          if (id === request) $('photo-status').textContent = 'Cannot open the editable photo. Replace it to change the crop.';
        });
      }
    }
    showSource(d);
  }
  async function readBitmap(file) {
      if (file.size>27000000) throw Error('Choose a photo smaller than 27 MB.');
      if (!['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error('Choose a JPEG, PNG or WebP file. Use SVG file for vector artwork.');
      const bytes = new Uint8Array(await file.slice(0,12).arrayBuffer());
      if (!(bytes[0]===255 && bytes[1]===216 && bytes[2]===255 ||
        bytes[0]===137 && bytes[1]===80 && bytes[2]===78 && bytes[3]===71 ||
        String.fromCharCode(...bytes.slice(0,4))==='RIFF' && String.fromCharCode(...bytes.slice(8))==='WEBP')) throw Error('This file does not look like a photo.');
      try {return await createImageBitmap(file);} catch {
        const url=URL.createObjectURL(file);
        try{return await decode(url);}finally{URL.revokeObjectURL(url);}
      }
  }
  async function embed(file) {
    const bitmap=await readBitmap(file);
    const scale=Math.min(1,900/Math.max(bitmap.width,bitmap.height));
    const c=canvas(bitmap.width*scale,bitmap.height*scale);
    const ctx=c.getContext('2d');
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(bitmap,0,0,c.width,c.height);
    bitmap.close?.();
    const budget=15000;
    // Preserve alpha in logos and illustrations. Avoid silently flattening
    // a transparent image against black if a smaller PNG will fit.
    const pixels=ctx.getImageData(0,0,c.width,c.height).data;
    const transparent=pixels.some((v,i)=>i%4===3 && v<255);
    if(transparent||file.type==='image/png'){
      let small=c;
      for(;;){
        const png=small.toDataURL('image/png');
        if (png.length<=budget && Welcome.pictureImage(png))return png;
        if(!transparent)break;
        if(Math.max(small.width,small.height)<40)throw Error('This image could not be compressed.');
        small=canvas(small.width*.76,small.height*.76);
        small.getContext('2d').drawImage(c,0,0,small.width,small.height);
      }
    }
    return compress(c,budget);
  }
  function refreshCrop() {
    const d=current();
    if(!d?.photo || master?.src!==d.photo.master)return;
    crop(d);showCrop(d);describe(d);
  }
  async function importPhoto(file) {
    const d = current();
    if (!d || !file) return;
    const id = ++request;
    $('photo-status').textContent = 'Preparing your photo…';
    try {
      const bitmap = await readBitmap(file);
      const {width,height} = bitmap;
      const scale = Math.min(1,2000/Math.max(width,height));
      const c = canvas(width*scale,height*scale);
      const ctx = c.getContext('2d');
      ctx.fillStyle = Welcome.welcomePalette(d)[1];
      ctx.fillRect(0,0,c.width,c.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(bitmap,0,0,c.width,c.height);
      bitmap.close?.();
      const data = compress(c,420000);
      const image = await decode(data);
      if (request!==id || d!==current()) return;
      master=image;
      const photo = {...photoDefaults,master:data,name:(file.name || 'Photo').slice(0,160),width:c.width,height:c.height,budget:26};
      const next = {...d,photo};
      dimensions(next);
      crop(next);
      source({photo});
    } catch(error) {
      if (id===request && d===current()) $('photo-status').textContent = error.name === 'Error' ? error.message : 'Unable to read this image. Try another JPEG, PNG or WebP.';
    }
  }
  $('photo-drop').onclick = () => $('photo-file').click();
  $('photo-file').onchange = event => {
    importPhoto(event.target.files[0]);
    event.target.value = '';
  };
  const drop = $('photo-drop');
  drop.ondragover = event => {event.preventDefault();drop.classList.add('dragging');};
  drop.ondragleave = () => drop.classList.remove('dragging');
  drop.ondrop = event => {
    event.preventDefault();
    drop.classList.remove('dragging');
    importPhoto(event.dataTransfer.files[0]);
  };
  document.addEventListener('paste',event=>{
    if (!$('designer').hidden || !current() || !event.clipboardData?.files.length) return;
    event.preventDefault();
    tab = 'photo';
    showSource(current());
    importPhoto(event.clipboardData.files[0]);
  });
  for (const button of buttons) button.onclick = () => {
    tab = button.dataset.source;
    $('photo-status').textContent = '';
    showSource(current());
  };
  $('picture-clear').onclick = () => source({});
  $('picture-cover-on').onchange = event => {
    const d = current();
    d.pictureCover = event.target.checked;
    showSource(d);
    commit();
  };
  for (const [axis,key] of [['x','focusX'],['y','focusY']]) {
    $('picture-focus-'+axis).oninput = event => {
      current()[key] = event.target.valueAsNumber;
      range(event.target,current()[key],'%');
      commit();
    };
  }
  function changePhoto(patch) {
    const d = current();
    if (!d?.photo) return;
    if (master?.src!==d.photo.master) { waitingCrop=d.photo; return; }
    Object.assign(d.photo,patch);
    dimensions(d);
    crop(d);
    showCrop(d);
    describe(d);
    commit();
  }
  for (const key of ['x','y','zoom']) $('photo-'+key).oninput = event => changePhoto({[key]:event.target.valueAsNumber});
  $('photo-budget').onchange = event => changePhoto({budget:Number(event.target.value)});
  $('photo-effect').onchange = event => changePhoto({effect:event.target.value});
  $('photo-rotate').onclick = () => changePhoto({rotation:(current().photo.rotation+90)%360});
  $('photo-flip').onclick = () => changePhoto({flip:!current().photo.flip});
  $('photo-reset').onclick = () => changePhoto(photoDefaults);
  $('photo-palette').onclick = async () => {
    const p = current()?.photo;
    if (!p) return;
    const c = canvas(40,40), ctx = c.getContext('2d');
    const img = await decode(p.image);
    if (current()?.photo !== p) return;
    ctx.drawImage(img,0,0,40,40);
    const data = ctx.getImageData(0,0,40,40).data;
    // Average the shadows for a background and the more colourful highlights
    // for an accent. Keep each swatch editable in the normal palette dialog.
    const pixels = Array.from({length:1600},(_,i)=>Array.from(data.slice(i*4,i*4+3)));
    const light = ([r,g,b]) => .3*r+.6*g+.1*b;
    const vivid = p => Math.max(...p)-Math.min(...p)+.65*light(p);
    const swatch = (score,scale,offset) => {
      const top = pixels.sort((a,b)=>score(b)-score(a)).slice(0,200);
      return '#'+[0,1,2].map(k=>Math.round(offset+scale*top.reduce((n,p)=>n+p[k],0)/top.length).toString(16).padStart(2,'0')).join('');
    };
    palette([swatch(p=>-light(p),.19,10),swatch(vivid,.48,132),swatch(light,.1,229),swatch(vivid,.19,30)]);
  };
  // Navigation lives only on the sandboxed preview, never in the export.
  function linkPreview(container,d) {
    const fields = Welcome.pictureFields(d);
    const walker = container.ownerDocument.createTreeWalker(container,NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) {
      const node = walker.currentNode, el = node.parentElement.closest('div');
      if (!node.data.trim() || seen.has(el)) continue;
      seen.add(el);
      const field = fields[seen.size-1];
      if (!field) break;
      el.classList.add('picture-editable');
      el.title = 'Edit '+field.label;
      el.onclick = () => {
        if (current() !== d || !container.ownerDocument.getSelection().isCollapsed) return;
        const rows = entries(d);
        const row = rows.find(r=>r.index===field.section);
        if (!row) return;
        if (row.index !== d.picture.active) arrange(rows,row,null,true);
        $(field.key).focus();
      };
    }
  }
  return {showLayout,showPhoto,updateNames,dimensions,linkPreview,importPhoto,embed,refreshCrop,recrop:()=>changePhoto({}),
    cancel:()=>{request++;waitingCrop=null;}};
}
