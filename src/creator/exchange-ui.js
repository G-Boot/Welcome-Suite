'use strict';

function installWelcomeExchange(api){
  const $=id=>document.getElementById(id), dialog=$('welcome-exchange');
  const input=$('welcome-file'),fields=$('exchange-fields'),preview=$('exchange-preview');
  const status=$('exchange-status'),use=$('exchange-use'),copy=$('exchange-copy');
  const {serialize,decode,maxBytes,positionWarning}=WelcomeExchange;
  const {palettes}=Welcome;
  let project,markup,dirty=false,sequence=0;
  let saved,current,group,undo=[],redo=[];
  let revision=0;
  function history(){
    dirty=current!==saved;
    $('exchange-undo').disabled=!undo.length;
    $('exchange-redo').disabled=!redo.length;
  }
  function step(from,to){
    if(!project||!from.length)return;
    to.push(current);current=from.pop();group=null;
    project.draft=JSON.parse(current);
    controls();history();render();
  }
  $('exchange-undo').onclick=()=>step(undo,redo);
  $('exchange-redo').onclick=()=>step(redo,undo);
  dialog.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.altKey||e.isComposing||!(e.metaKey||e.ctrlKey)||!project)return;
    const key=(e.key&&e.key!=='Unidentified'?e.key:String.fromCharCode(e.keyCode)).toLowerCase();
    if(!['s','y','z'].includes(key))return;
    e.preventDefault();
    $(key==='s'?'exchange-save':key==='y'||e.shiftKey?'exchange-redo':'exchange-undo').click();
  });
  dialog.addEventListener('change',()=>{group=null;});
  dialog.addEventListener('focusout',()=>{group=null;});
  function writeFile(name,value){
    if(window.studioWindow?.save)return window.studioWindow.save(name,value);
    if(window.app?.saveWelcome)return window.app.saveWelcome(name,value);
    const link=document.createElement('a');
    link.download=name;
    link.href=URL.createObjectURL(new Blob([value],{type:'application/octet-stream'}));
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);
    // A browser can start a download but cannot confirm that it reached disk.
    return 'download';
  }
  function saveFile(template,draft){
    return writeFile('welcome.ftwelcome',serialize(template,draft));
  }
  function save(){
    try{
      const {template,draft}=api.current();
      if(saveFile(template,draft))api.notice(['Welcome file prepared. It can include hidden text and working images. Keep it private.',
        positionWarning(draft)].filter(Boolean).join(' '));
    }catch(error){api.notice(error.message);}
  }
  function close(){
    if(dirty){
      api.confirm('Discard changes to this copy?',
        'Save a welcome file to keep your edits. Your local draft has not changed.','Discard',()=>dialog.close());
    }else dialog.close();
  }
  dialog.oncancel=e=>{e.preventDefault();close();};
  $('exchange-close').onclick=close;
  // The close event is queued. A second project can arrive before it fires.
  dialog.onclose=()=>{if(!dialog.open)dispose();};
  function dispose(){
    $('exchange-compatibility').hidden=true;
    if(project?.palette)delete palettes[project.paletteId];
    use.onclick=null;
    $('exchange-width').onchange=null;
    preview.style.width='';
    undo=[];redo=[];group=current=saved=null;
    project=null;dirty=false;markup='';
    preview.removeAttribute('srcdoc');fields.replaceChildren();
  }
  function render(){
    const {template,draft}=project;
    revision++;
    markup=Welcome.generate(template,draft);
    const size=Welcome.measure(markup);
    const issue=Welcome.issues(draft,size,template);
    status.textContent=issue||size.bytes.toLocaleString('en-US')+' / 60,000 bytes'+(dirty?' · Unsaved changes':'');
    const warning=positionWarning(draft),compatibility=$('exchange-compatibility');
    compatibility.hidden=!warning;
    compatibility.textContent=warning?warning+' Keep the original file and reopen your edits in this version of Templates.':'';
    copy.disabled=!!issue;
    preview.srcdoc=api.previewHead(draft)+'body{margin:0;padding:0}</style></head><body id="content"><div class="notify">'+
      Welcome.sampleNames(markup)+'</div></body></html>';
  }
  function update(control,target){
    const next=JSON.stringify(project.draft);
    if(current===next)return;
    const now=performance.now();
    if(!control||group?.control!==control||group.target!==target||control.type!=='range'&&now-group.time>850){
      undo.push(current);
      if(undo.length>60)undo.shift();
    }
    group=control?{control,target,time:now}:null;
    redo.length=0;
    current=next;history();render();
  }
  function field(label,control){
    const wrapper=document.createElement('label');
    if(control.dataset.field)wrapper.dataset.field=control.dataset.field;
    wrapper.append(label,control);fields.append(wrapper);
  }
  function text(data,key,label){
    const area=document.createElement('textarea');
    area.dataset.field=key;
    area.rows=['notes','body'].includes(key)?3:1;
    area.value=data[key];
    area.oninput=()=>{
      data[key]=area.value;update(area);
    };
    field(label,area);
  }
  function controls(){
    fields.replaceChildren();
    const {template,draft:d}=project;
    const select=document.createElement('select');
    for(const [key,colors] of Object.entries(palettes))select.add(new Option(colors[0],key));
    select.value=d.palette;
    select.id='exchange-palette';
    select.onchange=()=>{
      const signalDefault=template.id==='signal'?Welcome.newDraft(template):undefined;
      Welcome.applyPalette(d,select.value,palettes[d.palette][3],{signalDefault});
      update();
    };
    field('Colour palette',select);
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
  function show(result){
    if(project)dispose();
    project=result;
    const {template,draft,palette}=project;
    const version=WelcomeReview.version();
    if(palette){
      project.paletteId=draft.palette;
      palettes[draft.palette]=palette;
    }
    const unchanged=api.watchDraft(template);
    saved=current=JSON.stringify(draft);
    history();
    $('exchange-title').textContent=template.name+' · Templates';
    $('exchange-hint').textContent='Edit a separate copy here. Save welcome keeps the original scene layout, including hidden content. Open in editor replaces the current '+template.name+' draft. You can undo it.';
    use.onclick=()=>{
      if(project!==result||!dialog.open)return;
      if(version!==WelcomeReview.version()||!unchanged()){
        status.textContent='The room or draft changed. Save a copy and reopen the file to continue.';
        return;
      }
      if(palette&&project.draft.palette===project.paletteId){
        api.addPalette(project.paletteId,palette);
        project.palette=null;
      }
      dialog.close();
      // Imported wording belongs to the author even if it matches the coastal example.
      Welcome.editPostcardNote(template,project.draft);
      api.apply(template,project.draft);
    };
    controls();
    const width=$('exchange-width');
    width.value='';
    width.onchange=()=>{preview.style.width=width.value?width.value+'px':'';};
    render();
    dialog.showModal();
    $('exchange-inspector').scrollTop=0;
    $('exchange-scroll').scrollLeft=0;
  }
  function allowImage(url){
    return new Promise(resolve=>api.confirm('Open a linked image?',
      'This will load an image from '+new URL(Welcome.imageUrl(url)).origin+'.','Open welcome',()=>resolve(true),()=>resolve(false)));
  }
  const fileStatus=$('room-file-status');
  WelcomeReview.onChange(()=>{
    fileStatus.hidden=true;
    sequence++;
    if(dialog.open)dialog.close();
    dispose();
  });
  $('exchange-save').onclick=()=>{
    try{
      if(saveFile(project.template,project.draft)){
        saved=current;group=null;history();status.textContent='Welcome file prepared.';
      }
    }catch(error){status.textContent=error.message;}
  };
  async function copyText(html,message){
    const owner=project,expected=revision;
    try{
      const bridge=window.app?.copyText?window.app:window.studioClipboard;
      if(bridge?.copyText){if(!bridge.copyText(html))throw Error();}
      else await navigator.clipboard.writeText(html);
    }catch{message='Clipboard unavailable. Save the file and copy from its original editor.';}
    if(project===owner&&expected===revision)status.textContent=message;
  }
  copy.onclick=()=>copyText(markup,'Room HTML copied.');
  input.onchange=async()=>{
    fileStatus.hidden=true;
    const file=input.files[0];input.value='';
    const request=++sequence,version=WelcomeReview.version();
    const stale=()=>request!==sequence||version!==WelcomeReview.version();
    if(!file||(file instanceof File&&!await WelcomeReview.accepts(input,file))||stale())return;
    try{
      if(file.size>maxBytes)throw Error('Choose a welcome file under 3 MB.');
      const value=await file.text();
      if(stale()||dialog.open)return;
      if(project)dispose();
      // Both supported readers deliver a plain in-memory project. A chosen
      // file, including a desktop file dialog selection, is a real File.
      // Keep the usual Open / Use sequence. Without source evidence, the
      // only safe result is the local draft with an explicit file choice.
      if(!(file instanceof File)&&!WelcomeReview.original.accepts?.(value)){
        use.onclick=()=>{dialog.close();if(!WelcomeReview.original.source?.())WelcomeReview.unverified();};
        dialog.showModal();
        return;
      }
      if(new TextEncoder().encode(value).length>maxBytes)throw Error('Choose a welcome file under 3 MB.');
      const result=decode(JSON.parse(value),api.cleanSvg);
      const url=result.draft.backgroundUrl?.trim();
      if(url&&!await allowImage(url))return;
      if(!stale()&&!dialog.open)show(result);
    }catch(error){
      if(stale()||dialog.open)return;
      dispose();
      const message=error instanceof SyntaxError?'Choose a valid .ftwelcome project file.':error.message;
      if($('room-start').hidden)api.notice(message);
      else{fileStatus.textContent=message;fileStatus.hidden=false;}
    }
  };
  const open=()=>input.click();
  $('room-open').onclick=open;
  document.querySelector('[data-welcome="open"]').onclick=open;
  document.querySelector('[data-welcome="save"]').onclick=save;
  return {open,save};
}
