'use strict';

// The caller supplies a preview of an unsaved colour. Only Apply dispatches
// events to the real editor control, keeping drag events out of draft history.
function installColourPicker({memory,save,preview,artwork,onOpen}) {
  const el = name => document.getElementById('cp-' + name);
  const dialog = document.getElementById('colour-picker');
  if (!dialog?.showModal) return; // Leave the native or JavaFX handler in charge.
  const plane = el('plane'), hue = el('hue'), hex = el('hex');
  const channels = ['r','g','b'].map(el);
  const fav = el('favourite'), sample = el('sample'), canvas = el('art');
  let target, original, current, saturation, value, source, timer;
  let sampleX, sampleY, pixels, loading;
  const clamp = n => Math.min(1,Math.max(0,n));
  const encode = rgb => '#' + rgb.map(n => n.toString(16).padStart(2,'0')).join('');
  const decode = colour => colour.slice(1).match(/../g).map(n => parseInt(n,16));

  function message(text) {
    el('message').textContent = text;
    el('message').hidden = !text;
  }
  function shelf(id, colours, empty) {
    const row = el(id);
    row.replaceChildren();
    if (!colours.length) {
      const hint = document.createElement('small');
      hint.textContent = empty;
      row.append(hint);
    }
    for (const colour of colours) {
      const button = document.createElement('button');
      button.title = colour.toUpperCase();
      button.setAttribute('aria-label','Use ' + button.title);
      button.style.backgroundColor = colour;
      button.onclick = () => select(colour);
      row.append(button);
    }
  }
  function updateFavourite() {
    const saved = memory.favourites.includes(current);
    fav.setAttribute('aria-pressed',String(saved));
    fav.title = saved ? 'Remove from favourites' : 'Add to favourites';
  }
  fav.onclick = () => {
    const list = memory.favourites;
    if (list.includes(current)) list.splice(list.indexOf(current),1);
    else if (list.length < 8) list.unshift(current);
    else return message('Eight favourites saved. Select one and click its star to remove it.');
    message('');
    shelf('saved',list,'Use the star to save a colour.');
    updateFavourite();
    save();
  };

  function display(colour,editing) {
    current = colour;
    el('apply').disabled = fav.disabled = false;
    for (const input of [hex,...channels]) input.removeAttribute('aria-invalid');
    if (editing !== hex) hex.value = colour.toUpperCase();
    decode(colour).forEach((n,i) => { if (editing !== channels[i]) channels[i].value = n; });
    el('after').firstElementChild.style.backgroundColor = colour;
    const tone = 'hsl(' + hue.value + ',100%,50%)';
    plane.style.backgroundColor = tone;
    hue.style.setProperty('--hue',tone);
    plane.firstElementChild.style.left = saturation*100 + '%';
    plane.firstElementChild.style.top = (1-value)*100 + '%';
    el('values').textContent = 'Saturation ' + Math.round(saturation*100) + '%, brightness ' + Math.round(value*100) + '%';
    updateFavourite();
    message('');
    if (dialog.open && !timer) timer = setTimeout(() => {
      timer = null;
      preview(target,current);
    },65);
  }
  function select(colour,editing) {
    sampling(false);
    const [r,g,b] = decode(colour);
    const max = Math.max(r,g,b), delta = max - Math.min(r,g,b);
    // Greys have no hue. Keep the user's hue for the next drag.
    if (delta) {
      const sector = max === r ? (g-b)/delta : max === g ? 2+(b-r)/delta : 4+(r-g)/delta;
      hue.value = Math.round(sector*60 + 360)%360;
    }
    saturation = max ? delta/max : 0;
    value = max/255;
    display(colour,editing);
  }
  function mix() {
    const h = hue.valueAsNumber/60;
    const rgb = [5,3,1].map(offset => {
      const k = (offset+h)%6;
      return Math.round(255*value*(1-saturation*clamp(Math.min(k,4-k))));
    });
    display(encode(rgb));
  }
  hue.oninput = mix;
  function invalid(input,text) {
    input.setAttribute('aria-invalid','true');
    el('apply').disabled = fav.disabled = true;
    message(text);
  }
  hex.oninput = () => {
    const code = hex.value.trim().replace(/^#/,'');
    if (/^[0-9a-f]{6}$/i.test(code)) select('#'+code.toLowerCase(),hex);
    else invalid(hex,'Enter six hex digits, for example #27A981.');
  };
  for (const input of channels) input.oninput = () => {
    const bad = channels.find(field => !/^\d{1,3}$/.test(field.value) || Number(field.value)>255);
    if (bad) invalid(bad,'Enter a number from 0 to 255 for each channel.');
    else select(encode(channels.map(field => Number(field.value))),input);
  };

  function point(event) {
    const box = plane.getBoundingClientRect();
    saturation = clamp((event.clientX-box.left)/box.width);
    value = 1-clamp((event.clientY-box.top)/box.height);
    mix();
  }
  plane.onpointerdown = event => {
    if (event.button !== 0) return;
    plane.focus({preventScroll:true});
    plane.setPointerCapture(event.pointerId);
    point(event);
  };
  // A busy WebView can coalesce moves. Include the release coordinates.
  plane.onpointermove = plane.onpointerup = event => {
    if (plane.hasPointerCapture(event.pointerId)) point(event);
  };
  const arrows = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  plane.onkeydown = event => {
    if (!Object.hasOwn(arrows,event.key)) return;
    event.preventDefault();
    const [dx,dy] = arrows[event.key], step = event.shiftKey ? .1 : .01;
    saturation = clamp(saturation+dx*step);
    value = clamp(value-dy*step);
    mix();
  };

  // Sample only the local embedded illustration. Never fetch remote wallpaper
  // or insert imported SVG markup into the editor document.
  function sampling(active) {
    loading = null;
    sample.setAttribute('aria-pressed',String(active));
    canvas.hidden = !active;
    plane.hidden = hue.hidden = active;
    if (!active) pixels = null;
    message(active ? 'Click artwork, or use arrow keys and Enter.' : '');
  }
  function cursor() {
    const ctx = canvas.getContext('2d');
    ctx.putImageData(pixels,0,0);
    ctx.beginPath();
    ctx.arc(sampleX,sampleY,10,0,Math.PI*2);
    ctx.lineWidth = 5; ctx.strokeStyle = '#111'; ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
  }
  sample.onclick = () => {
    if (!canvas.hidden) return sampling(false);
    const image = new Image();
    loading = image;
    image.onload = () => {
      if (!dialog.open || loading !== image) return;
      try {
        canvas.width = 640;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        pixels = ctx.getImageData(0,0,canvas.width,canvas.height);
      } catch { return message('This WebView cannot sample this artwork. Choose a swatch instead.'); }
      sampleX = canvas.width/2;
      sampleY = canvas.height/2;
      sampling(true);
      cursor();
      canvas.focus();
    };
    image.onerror = () => {
      if (loading === image) message('Artwork unavailable for sampling.');
    };
    image.src = source;
  };
  function pickPixel() {
    const i = (sampleY*canvas.width+sampleX)*4;
    if (!pixels.data[i+3]) return message('That part is transparent. Choose another point.');
    select(encode(Array.from(pixels.data.slice(i,i+3))));
    sample.focus();
  }
  canvas.onclick = event => {
    const box = canvas.getBoundingClientRect();
    sampleX = Math.round(clamp((event.clientX-box.left)/box.width)*(canvas.width-1));
    sampleY = Math.round(clamp((event.clientY-box.top)/box.height)*(canvas.height-1));
    pickPixel();
  };
  canvas.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      pickPixel();
    } else if (Object.hasOwn(arrows,event.key)) {
      event.preventDefault();
      const [dx,dy] = arrows[event.key], step = event.shiftKey ? 10 : 1;
      sampleX = Math.max(0,Math.min(canvas.width-1,sampleX+dx*step));
      sampleY = Math.max(0,Math.min(canvas.height-1,sampleY+dy*step));
      cursor();
    }
  };

  function finish(apply) {
    clearTimeout(timer);
    timer = null;
    sampling(false);
    dialog.close();
    if (apply && current !== original) {
      memory.recent = [current,...memory.recent.filter(c => c !== current)].slice(0,8);
      target.value = current;
      target.dispatchEvent(new Event('input',{bubbles:true}));
      target.dispatchEvent(new Event('change',{bubbles:true}));
      // Brush and custom palette inputs do not save a welcome on input.
      if (target.id === 'glass-brush' || target.id.startsWith('custom-')) save();
    } else preview(target,null);
    target.focus({preventScroll:true});
    target = source = null;
  }
  el('apply').onclick = () => finish(true);
  el('cancel').onclick = el('close').onclick = () => finish(false);
  el('before').onclick = () => select(original);
  el('native').onclick = () => {
    try {
      const picked = window.app.pickColor(current);
      if (typeof picked === 'string' && /^#[0-9a-f]{6}$/i.test(picked)) select(picked.toLowerCase());
    } catch { message('The system picker is unavailable. Use the controls above.'); }
  };
  dialog.oncancel = event => { event.preventDefault(); finish(false); };
  dialog.onkeydown = event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (canvas.hidden) finish(false);
      else { sampling(false); sample.focus(); }
    } else if (event.key === 'Enter' && event.target.matches('input')) {
      event.preventDefault();
      el('apply').click();
    }
  };
  dialog.onclick = event => event.stopPropagation();
  // Capture before the desktop bridge's bubbling native picker handler.
  document.addEventListener('click',event => {
    const input = event.target.closest('input[type="color"]');
    if (!input || input.disabled || dialog.open || !/^#[0-9a-f]{6}$/i.test(input.value)) return;
    target = input;
    original = input.value.toLowerCase();
    source = artwork();
    el('title').textContent = input.getAttribute('aria-label') || input.labels?.[0]?.textContent.trim() || 'Choose colour';
    el('before').firstElementChild.style.backgroundColor = original;
    el('native').hidden = typeof window.app?.pickColor !== 'function';
    sample.hidden = !source;
    shelf('saved',memory.favourites,'Use the star to save a colour.');
    shelf('recent',memory.recent,'Applied colours appear here.');
    hue.value = 0;
    select(original);
    onOpen?.(input);
    try { dialog.showModal(); } catch { target = null; return; }
    event.preventDefault();
    event.stopPropagation();
    dialog.scrollTop = 0;
    hex.select();
  },true);
}
