'use strict';

function installWelcomeExchange(api){
  const $=id=>document.getElementById(id), dialog=$('welcome-exchange');
  const input=$('welcome-file'),fields=$('exchange-fields'),preview=$('exchange-preview');
  const status=$('exchange-status'),use=$('exchange-use'),copy=$('exchange-copy');
  const {serialize,decode,canvasCopy,maxBytes}=WelcomeExchange;
  const {palettes}=Welcome;
  let project,markup,dirty=false;
  function saveFile(template,draft){
    const name='welcome.ftwelcome',value=serialize(template,draft);
    if(window.studioWindow?.save)return window.studioWindow.save(name,value);
    if(window.app?.saveWelcome)return window.app.saveWelcome(name,value);
    const link=document.createElement('a');
    link.download=name;
    link.href=URL.createObjectURL(new Blob([value],{type:'application/octet-stream'}));
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);
    return true;
  }
  function save(){
    try{
      const {template,draft}=api.current();
      if(saveFile(template,draft))api.notice('Welcome file prepared. It can include hidden text and working images. Keep it private.');
    }catch(error){api.notice(error.message);}
  }
  function close(){
    if(dirty){
      api.confirm('Discard changes to this file?','Save a welcome file to keep your edits. Your local draft has not changed.','Discard',()=>dialog.close());
    }else dialog.close();
  }
  dialog.oncancel=e=>{e.preventDefault();close();};
  $('exchange-close').onclick=close;
  dialog.onclose=()=>{
    if(project?.palette)delete palettes[project.paletteId];
    project=null;dirty=false;markup='';
    preview.removeAttribute('srcdoc');fields.replaceChildren();
  };
  function render(){
    const {template,draft}=project;
    markup=Welcome.generate(template,draft);
    const size=Welcome.measure(markup),issue=Welcome.issues(draft,size);
    status.textContent=issue||size.bytes.toLocaleString('en-US')+' / 60,000 bytes';
    copy.disabled=!!issue;
    preview.srcdoc=api.previewHead(draft)+'body{margin:0;padding:12px}</style></head><body><div class="notify">'+
      Welcome.sampleNames(markup)+'</div></body></html>';
  }
  function update(){dirty=true;render();}
  function field(label,control){
    const wrapper=document.createElement('label');
    wrapper.append(label,control);fields.append(wrapper);
  }
  function text(data,key,label,row){
    const area=document.createElement('textarea');
    area.rows=['notes','body'].includes(key)?3:1;
    area.value=data[key];area.disabled=!!row?.locked;
    area.oninput=()=>{
      // Preserve styling outside the changed range, including links.
      if(row?.rich?.[key]){
        const before=data[key],after=area.value,runs=Welcome.pictureTextRuns(row,key,before);
        let start=0,end=0;
        while(start<before.length&&before[start]===after[start])start++;
        while(end<Math.min(before.length,after.length)-start&&before[before.length-end-1]===after[after.length-end-1])end++;
        const pieces=[];let pos=0,added=false;
        for(const run of runs){
          const next=pos+run.text.length;
          if(pos<start)pieces.push({...run,text:run.text.slice(0,start-pos)});
          if(!added&&next>=start){
            pieces.push({...run,text:after.slice(start,after.length-end)});added=true;
          }
          if(next>before.length-end)pieces.push({...run,text:run.text.slice(Math.max(0,before.length-end-pos))});
          pos=next;
        }
        row.rich[key]=Welcome.pictureRuns(pieces);
      }
      data[key]=area.value;update();
    };
    field(label,area);
  }
  function controls(){
    const {template,draft:d}=project;
    const select=document.createElement('select');
    for(const [key,colors] of Object.entries(palettes))select.add(new Option(colors[0],key));
    select.value=d.palette;
    select.onchange=()=>{Welcome.applyPalette(d,select.value);update();};
    field('Colour palette',select);
    if(d.picture){
      for(const r of Welcome.pictureRows(d)){
        const row=d.picture.rows[r.index],data=r.index===d.picture.active?d:row.data;
        const name=(row.name||'Layer '+(r.index+1))+(row.visible?'':' (hidden)')+(row.locked?' (locked)':'');
        if(['header','footer'].includes(row.kind))text(d,row.kind==='header'?'label':'footer',row.kind==='header'?'Header':'Footer',row);
        if(!['text','pair','stack'].includes(row.kind))continue;
        text(data,'title',name+' · Heading',row);text(data,'body',name+' · Text',row);
        if(row.kind!=='text'){
          text(data,'heading',name+' · Second heading',row);text(data,'notes',name+' · Second text',row);
        }
      }
    }else{
      const split=template.layout==='split';
      text(d,'label','Header');text(d,'title',split?'Left heading':'Title');text(d,'body',split?'Left text':'Message');
      if(split){text(d,'heading','Right heading');text(d,'notes','Right text');}
      else if(!d.noSections){
        const sections=[...(d.otherSections||[])];sections.splice(d.activeSection||0,0,d);
        sections.forEach((section,i)=>{
          text(section,'heading','Section '+(i+1)+' · Heading');
          text(section,'notes',template.id==='express'?'Departures':'Section '+(i+1)+' · Notes');
        });
      }
      text(d,'footer','Footer');
    }
  }
  function show(result){
    project=result;
    const {template,draft,palette}=project;
    if(palette){
      project.paletteId=draft.palette;
      palettes[draft.palette]=palette;
    }
    const owner=template.id==='picture'?'Designer':'Creator';
    const native=Welcome.templates.includes(template);
    $('exchange-title').textContent=owner==='Creator'?template.name+' · Creator':'Welcome Designer';
    $('exchange-hint').textContent='Edit a separate copy here. Save welcome keeps the original '+owner+' layout, including hidden content. '+
      (native?'Open in editor replaces the current '+template.name+' draft. You can undo it.':
       api.designer?'Make canvas copy converts text to layers. Spacing, special layouts and formatting can change.':'Open the saved file in Designer to move layers or edit pictures.');
    use.hidden=!native&&(!api.designer||!!draft.radioStreams);
    use.textContent=native?'Open in editor':'Make canvas copy';
    use.onclick=()=>{
      const apply=()=>{
        const design=native?draft:canvasCopy(template,draft);
        if(palette&&design.palette===project.paletteId){
          api.addPalette(project.paletteId,palette);
          project.palette=null;
        }
        dialog.close();
        api.apply(native?template:Welcome.templates[0],design);
      };
      if(native)apply();
      else api.confirm('Make a Designer copy?','The new layers replace your canvas draft. Save welcome first to keep any edits in the original Creator layout. You can undo the canvas change.','Make copy',apply);
    };
    controls();render();dialog.showModal();
    fields.scrollTop=0;
  }
  $('exchange-save').onclick=()=>{
    try{
      if(saveFile(project.template,project.draft)){
        dirty=false;status.textContent='Welcome file prepared for both editors.';
      }
    }catch(error){status.textContent=error.message;}
  };
  copy.onclick=async()=>{
    try{
      const bridge=window.app?.copyText?window.app:window.studioClipboard;
      if(bridge?.copyText){if(!bridge.copyText(markup))throw Error();}
      else await navigator.clipboard.writeText(markup);
      status.textContent='Room HTML copied.';
    }catch{status.textContent='Clipboard unavailable. Save the file and copy from its original editor.';}
  };
  input.onchange=async()=>{
    const file=input.files[0];input.value='';
    if(!file)return;
    try{
      if(file.size>maxBytes)throw Error('Choose a welcome file under 3 MB.');
      const result=decode(JSON.parse(await file.text()),api.cleanSvg);
      const url=result.draft.backgroundUrl?.trim();
      if(url&&!await new Promise(resolve=>api.confirm('Open a linked image?',
        'This will load an image from '+new URL(Welcome.imageUrl(url)).origin+'.','Open welcome',()=>resolve(true),()=>resolve(false))))return;
      show(result);
    }catch(error){
      if(project?.palette)delete palettes[project.paletteId];
      fields.replaceChildren();project=null;
      api.notice(error instanceof SyntaxError?'Choose a valid .ftwelcome project file.':error.message);
    }
  };
  const open=()=>input.click();
  document.querySelector('[data-welcome="open"]').onclick=open;
  document.querySelector('[data-welcome="save"]').onclick=save;
  return {open,save};
}
