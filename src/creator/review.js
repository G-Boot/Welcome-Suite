'use strict';

// All state here belongs to this window. A rendered project reconstructed by
// a room reader is not evidence of its identity, even if the greeting matches.
const WelcomeReview = (() => {
  const $=id=>document.getElementById(id);
  const dialog=$('welcome-review'), notice=$('room-notice');
  const accept=$('review-accept');
  let revision=0, opening, review=0;
  const original={};
  const listeners=[];
  // The desktop chooser has a single destination field. A cancelled dialog
  // need not send an event, and two reads can complete in either order.
  let pending=0,attempt=0,earlier=0,choice,repeat;
  document.addEventListener('click',event=>{
    if(!event.target.matches?.('input[type=file]'))return;
    pending++;
    choice={input:event.target,version:revision,id:++attempt};
  },true);
  document.addEventListener('cancel',event=>{
    if(event.target!==choice?.input||!pending)return;
    pending--;
    if(!pending){earlier=0;repeat=null;}
  },true);
  async function accepts(input,file){
    if(!pending)return true;
    pending--;
    const request=choice;
    const current=request.input===input&&request.version===revision;
    if(!earlier&&current)return true;
    const previous=repeat;
    const candidate={request,file,count:1};
    const outstanding=earlier;
    repeat=pending&&current?candidate:null;
    if(!pending)earlier=0;
    // A cancelled chooser can stay outstanding forever. Only count matching
    // selections on distinct clicks, and require more than the total number
    // of possible earlier deliveries. Even identical old reads cannot suffice.
    if(current&&previous&&previous.request.input===input&&previous.request.id!==request.id&&
        previous.file?.name===file?.name&&previous.file?.size===file?.size&&file){
      try{
        const step=65536;
        let equal=true;
        for(let i=0;i<file.size&&equal;i+=step){
          const bytes=new Uint8Array(await file.slice(i,i+step).arrayBuffer());
          const prior=new Uint8Array(await previous.file.slice(i,i+step).arrayBuffer());
          if(request!==choice||request.version!==revision)return false;
          equal=bytes.every((v,j)=>v===prior[j]);
        }
        if(equal){
          candidate.count=previous.count+1;
          if(candidate.count>outstanding){
            repeat=null;
            return true;
          }
        }
      }catch{/* Keep an unreadable or ambiguous file out of the draft. */}
    }
    notice.hidden=false;
    $('room-message').textContent='The room changed while choosing a file. Your draft is unchanged. Choose the same file again to confirm.'+
      (earlier>1?' There are several unresolved choices. Reopen the editor for a fresh start.':'');
    return false;
  }
  function invalidate(){
    revision++;
    earlier=pending;repeat=null;
    if(dialog.open)dialog.close();
  }
  function start(room,html){
    invalidate();
    opening=room?html:null;
    notice.hidden=!room;
    $('room-message').textContent='Local draft. Open the matching welcome file to edit the template. Check the current room in Room Properties.';
    for(const handler of listeners)handler();
  }
  function unverified(){
    opening=$('source').value;
    notice.hidden=false;
    $('room-message').textContent='Room unchanged. Only a suggested project reached the editor. It may belong to another welcome. Your own draft is still here.';
  }
  // Only ever preview an inert copy. Never inject arbitrary room markup into
  // the page. Exclude links, active content and network loads from comparisons.
  function pane(key,title,html,excerpt){
    const tree=document.createElement('template');
    if(excerpt!==undefined){
      const pre=document.createElement('pre');
      pre.style.cssText='margin:10px;white-space:pre-wrap;overflow-wrap:anywhere';
      pre.textContent=excerpt;
      tree.content.append(pre);
    }else tree.innerHTML=html||'';
    let external=false;
    for(const el of tree.content.querySelectorAll('*')){
      if(el.namespaceURI!=='http://www.w3.org/1999/xhtml'||
          !/^(div|span|p|font|b|i|u|s|em|strong|small|big|strike|sub|sup|center|a|br|wbr|hr|img|table|thead|tbody|tfoot|tr|th|td|caption|col|colgroup|ul|ol|li|h1|h2|h3|h4|h5|h6|pre|code|blockquote)$/.test(el.localName)){
        el.remove();continue;
      }
      for(const {name,value} of Array.from(el.attributes)){
        if(/^(class|id|style|title|alt|width|height|align|valign|border|color|bgcolor|face|size|cellpadding|cellspacing|colspan|rowspan)$/.test(name)){
          if(name==='style'&&/url\s*\(/i.test(value))external=true;
          continue;
        }
        if(name==='src'&&el.localName==='img'){
          if(/^data:image\/(png|gif|jpe?g|webp|svg\+xml);base64,/i.test(value))continue;
          external=true;
          // Filetopia emoticons are file: images. Keep their text in the comparison.
          el.replaceWith(el.getAttribute('alt')||el.getAttribute('title')||'');
          break;
        }
        el.removeAttribute(name);
      }
    }
    const images=Array.from(tree.content.querySelectorAll('img'),el=>el.getAttribute('src'));
    const bytes=excerpt!==undefined?new TextEncoder().encode(html).length:Welcome.measure(html||'').bytes;
    $('review-'+key+'-label').textContent=title+(html==null?' · unavailable':
      ' · '+bytes.toLocaleString('en-US')+' bytes'+(excerpt!==undefined?'':' · '+images.length+' image'+(images.length===1?'':'s')));
    const frame=$('review-'+key),theme=roomStyles.rooms[$('theme').value]||roomStyles.rooms.fxPro;
    frame.srcdoc='<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; base-uri \'none\'">'+
      '<style>body{background:white}'+theme.css+roomStyles.global+'body{margin:0}</style></head><body id="content"><div class="notify">'+
      (html==null?'Check the current welcome in Room Properties.':excerpt!==undefined?tree.innerHTML:Welcome.sampleNames(tree.innerHTML))+'</div></body></html>';
    return {images,external};
  }
  function compare({before,after,from='Current room',to='Proposed welcome',action,warning='',issue='',source=false,commit}){
    const id=++review,version=revision;
    // Pending template code is untrusted text, even when it looks like the
    // template. Show the first difference without parsing it as HTML.
    let start=0;
    if(source)while(start<before.length&&before[start]===after[start])start++;
    const excerpt=text=>source?(start>100?'…':'')+text.slice(Math.max(0,start-100),start+600)+
      (text.length>start+600?'…':''):undefined;
    const a=pane('before',from,before,excerpt(before)),b=pane('after',to,after,excerpt(after));
    const remaining=[...b.images];
    let missing=0;
    for(const src of a.images){
      const index=remaining.indexOf(src);
      if(index<0)missing++;
      else remaining.splice(index,1);
    }
    // The current room can link pictures or use emoticons. That must not stop
    // its owner from replacing it. Only the proposed welcome can be blocked.
    const blocked=b.external;
    const note=$('review-note');
    note.textContent=[warning,missing?missing+' original image(s) changed or missing. Check the artwork and placement.':'',
      a.external?'Linked images in the current room are hidden.':'',
      blocked?'Linked images are hidden. Keep the original and use a private file.':'',issue].filter(Boolean).join(' ');
    accept.textContent=action;
    const images=new Set(b.images);
    accept.disabled=!!issue||blocked||images.size>0;
    if(!issue&&!blocked&&images.size){
      // Only embedded data survived pane(). Never fetch an external source,
      // or allow a late decode to enable a different comparison.
      Promise.all(Array.from(images,async src=>{
        if(!src)throw Error();
        const image=new Image();
        image.src=src;
        await image.decode();
      })).then(()=>{
        if(dialog.open&&id===review&&version===revision)accept.disabled=false;
      },()=>{
        if(dialog.open&&id===review&&version===revision)
          note.textContent+=' An image could not be displayed. Keep the original and check the image.';
      });
    }
    accept.onclick=()=>{
      if(!dialog.open||id!==review||version!==revision||accept.disabled)return;
      dialog.close();commit();
    };
    dialog.showModal();
    $('review-cancel').focus();
  }
  $('review-cancel').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    accept.onclick=null;
    for(const key of ['before','after'])$('review-'+key).removeAttribute('srcdoc');
  });
  return {original,start,unverified,compare,accepts,pane,onChange:handler=>listeners.push(handler),version:()=>revision,
    unchanged:html=>opening!==null&&html===opening,applied:html=>{opening=html;notice.hidden=true;}};
})();
