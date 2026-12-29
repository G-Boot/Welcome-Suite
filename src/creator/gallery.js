'use strict';

// Only Templates has a paged library. The shared form owns the selected draft.
function installCreatorGallery({current,select,defaultDraft,previewDocumentHead,icon}) {
  const {templates,generate} = Welcome;
  const $ = id => document.getElementById(id);
  $('template-count').textContent = templates.length;
  $('prev').dataset.tip = 'Show the previous group of templates without changing your draft.';
  $('next').dataset.tip = 'Show the next group of templates without changing your draft.';

  // Move gallery cards independently of the artwork picker and saved template IDs.
  const galleryTemplates = templates.slice();
  function moveGalleryCard(id,position) {
    const from = galleryTemplates.findIndex(t => t.id === id);
    if (from < 0) return;
    const [card] = galleryTemplates.splice(from,1);
    galleryTemplates.splice(position-1,0,card);
  }
  // Keep both generations together on the second page, independent of
  // the optional archive and the order in the shared artwork picker.
  moveGalleryCard('stained',5);
  moveGalleryCard('glass',6);
  moveGalleryCard('mandala',7);
  moveGalleryCard('mandala2',8);
  moveGalleryCard('cinema',9);
  moveGalleryCard('ocean',10);
  let page = 0;

  function fitThumbnail(cover) {
    const frame = cover.firstElementChild;
    const welcome = frame.contentDocument?.querySelector('.notify');
    if (!welcome) return;
    frame.height = welcome.offsetHeight;
    // Fill the card edge to edge and keep the opening visible on tall welcomes.
    const bounds = cover.getBoundingClientRect();
    // A saved welcome can be narrower than the room and centred within it.
    const width = welcome.firstElementChild?.getBoundingClientRect().width || frame.offsetWidth;
    const scale = bounds.width / width;
    const offset = Math.max(0, (frame.offsetHeight * scale - bounds.height) / 2);
    frame.style.transform = 'translateY(' + offset + 'px) scale(' + scale + ')';
  }

  const thumbnailSizer = new ResizeObserver(entries => {
    for (const {target} of entries) fitThumbnail(target);
  });

  function showThumbnail(cover, template) {
    const draft = defaultDraft(template);
    cover.style.backgroundColor = Welcome.welcomePalette(draft)[1];
    const frame = document.createElement('iframe');
    frame.sandbox = 'allow-same-origin';
    frame.inert = true;
    frame.width = 680;
    // Let the card's palette colour show through the scaled bottom edge.
    if (template.id === 'garden') frame.style.clipPath = 'inset(0 0 3px)';
    // Chromium samples the iframe canvas at the fractional thumbnail edge.
    const matchCanvas = template.id === 'butterfly' || template.id === 'autumn' || template.id === 'aurora';
    if (matchCanvas) frame.style.backgroundColor = cover.style.backgroundColor;
    frame.onload = () => fitThumbnail(cover);
    frame.srcdoc = previewDocumentHead(draft,roomStyles.rooms.fxPro) +
      'body{margin:0;padding:0;background:transparent;overflow:hidden}' +
      (matchCanvas ? 'html,body{background:' + cover.style.backgroundColor + '}' : '') +
      '.notify{display:flow-root;margin:0;padding:0;border:0;background:none}</style>' +
      '</head><body><div class="notify">' + Welcome.sampleNames(generate(template,draft)) + '</div></body></html>';
    cover.append(frame);
    thumbnailSizer.observe(cover);
  }

  function refresh(focusId) {
    const list = $('gallery');
    thumbnailSizer.disconnect();
    list.replaceChildren();
    const start = page * 4;
    const last = Math.min(start+4,templates.length);
    $('range').textContent = (start+1 === last ? last : (start+1) + '–' + last) + ' of ' + templates.length;
    $('prev').disabled = page === 0;
    $('next').disabled = start + 4 >= templates.length;
    for (const t of galleryTemplates.slice(start,start+4)) {
      const card = document.createElement('button');
      const active = !starting() && t.id === current().id;
      card.className = 'template';
      card.dataset.tip = 'Open ' + t.name + '. Each template keeps its own draft when you switch.';
      card.setAttribute('aria-pressed',String(active));
      card.setAttribute('aria-label',t.name + ', ' + t.type);
      card.innerHTML = '<span class="thumbnail" aria-hidden="true"></span><span class="card-caption"><b>' + t.name + '</b><small>' + t.type + '</small></span>' +
        (active ? '<span class="check">' + icon('check') + '</span>' : '');
      list.append(card);
      card.addEventListener('click',() => {
        select(t);
        refresh(t.id);
      });
      showThumbnail(card.querySelector('.thumbnail'),t);
      if (focusId === t.id) card.focus();
    }
  }

  $('prev').onclick = () => { page--; refresh(); };
  $('next').onclick = () => { page++; refresh(); };

  function showCurrent() {
    page = Math.floor(galleryTemplates.indexOf(current()) / 4);
    refresh();
  }
  // Filetopia can configure a window before supplying the room HTML, or
  // without supplying it at all. Never present the previous draft as that room.
  const start=$('room-start'),frame=$('review-room');
  const starting=()=>!start.hidden;
  let roomSource;
  WelcomeReview.original.source=()=>roomSource;
  function leave(){
    start.hidden=true;
    document.body.classList.remove('room-starting');
    if(frame.srcdoc)frame.srcdoc='';
    $('room-notice').hidden=true;
  }
  $('resume-draft').onclick=()=>{leave();showCurrent();};
  function configure(name){
    roomSource=undefined;
    leave();
    if(!name&&typeof window.app?.applyWelcome!=='function')return;
    start.hidden=false;
    document.body.classList.add('room-starting');
    frame.hidden=true;
    $('room-heading').textContent=name?'#'+name:'New room';
    $('resume-draft').textContent='Resume local draft · '+current().name;
    $('room-guidance').textContent='Choose a template to start fresh or open a welcome file. Check Room Properties if the current welcome is unavailable.';
    if(page||$('gallery').querySelector('[aria-pressed=true]')){page=0;refresh();}
    window.scrollTo(0,0);
  }
  Object.defineProperty(window,'ftOpenRoomWelcome',{configurable:true,set(open){
    Object.defineProperty(window,'ftOpenRoomWelcome',{configurable:true,writable:true,value:(key,html)=>{
      if(typeof html==='string'){
        roomSource=html;
        const tree=document.createElement('template');
        tree.innerHTML=html;
        const empty=!tree.content.textContent.replace(/[\s\u200b]+/g,'')&&!/<img\b|background-image/i.test(html);
        frame.hidden=empty;
        if(empty){
          if(frame.srcdoc)frame.srcdoc='';
          $('room-guidance').textContent='This room has no welcome yet. Choose a template above or open a welcome file.';
        }else{
          const result=WelcomeReview.pane('room','Current welcome',html);
          $('room-guidance').textContent='Current welcome. Open its .ftwelcome file to edit the original template, or choose a template above to start fresh.'+
            (result.external?' Linked images are hidden.':'');
        }
      }
      return open(key,html);
    }});
  }});
  return {refresh,showCurrent,configure,leave,starting,applied:html=>{roomSource=html;}};
}
