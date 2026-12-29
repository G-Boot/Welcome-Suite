'use strict';

// Editor only. Read the finished preview without modifying the welcome or its
// clipboard clone. Each result belongs to a colour target, including markers.
const WelcomeContrast = (() => {
  const rgb = css => css.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)/)?.slice(1).map(Number);
  const hex = channels => '#' + channels.map(v => Math.round(v).toString(16).padStart(2,'0')).join('');
  const light = colour => Welcome.luminance(colour) + .05;
  const ratio = (a,b) => Math.max(a/b,b/a);
  const blend = (base,fill,alpha) => base.map((v,i) => v + alpha * (fill[i]-v));

  // Relative luminance is the sum of three independent channel contributions.
  // Reuse the Studio's transfer function without parsing a hex string per pixel.
  const channels = [0,1,2].map(index => Array.from({length:256},(_,value) => {
    const colour = [0,0,0];
    colour[index] = value;
    return Welcome.luminance(hex(colour));
  }));
  const pixelLight = ([r,g,b]) => .05 + channels[0][Math.round(r)] +
    channels[1][Math.round(g)] + channels[2][Math.round(b)];

  function measure(ink, backgrounds, size, estimate = false) {
    const goal = size >= 24 ? 3 : 4.5;
    const foreground = light(ink);
    // Use the lower tenth of the samples, so one stray pixel doesn't drive
    // the advice. A uniform surface has just one exact colour pair.
    const index = Math.floor((backgrounds.length - 1) / 10);
    const score = colour => backgrounds.map(bg => ratio(colour,bg)).sort((a,b) => a-b)[index];
    const value = score(foreground);
    const low = value < goal;
    let advice = '';
    if (low) {
      const black = score(.05), white = score(1.05);
      advice = Math.max(black,white) < goal ? 'Try light text on a solid dark fill.'
        : black > white ? 'Try darker text (#000000).' : 'Try lighter text (#FFFFFF).';
    }
    // Never round a borderline failure up to a displayed pass.
    const number = value.toFixed(2);
    const reading = (low && Number(number) >= goal ? '<' : '') + number + ':1';
    return {value,goal,low,estimate,reading,advice};
  }

  function palette(bg,accent,ink,panel) {
    return [
      {label:'Accent on background',...measure(accent,[light(bg)],14)},
      {label:'Text on panel',...measure(ink,[light(panel)],14)},
      {label:'Text on background',...measure(ink,[light(bg)],14)}
    ];
  }

  // The exported blocks follow reading order. Use the visible fields in that
  // order rather than matching strings (names expand and copy can repeat).
  function fieldOrder(template,draft) {
    const fields = [];
    if (template.id === 'picture') return Welcome.pictureFields(draft);
    const split = template.layout === 'split';
    const add = (area,key,label,item = draft,section) => {
      if (item[area+'Visible'] === false || item[area+'TextVisible'] === false || !item[key].trim()) return;
      const panel = area === 'title' && !Welcome.detachedTitle(draft) ? 'header' : area;
      fields.push({area,label,section,panel,target:'TextColor'});
    };
    const header = () => {
      // These layouts add a visible prompt even for a whitespace-only label.
      if ((template.layout === 'console' || (template.id === 'radio' && draft.airwaves)) &&
          draft.label && !draft.label.trim() && draft.headerVisible !== false && draft.headerTextVisible !== false) {
        fields.push({skip:true});
      } else add('header','label','Header label');
    };
    const footer = () => add('footer','footer','Footer');
    if (split) {
      header();
      for (const [side,name,title,body] of [['left','Left','title','body'],['right','Right','heading','notes']]) {
        if (draft[side+'Visible'] === false || draft[side+'TextVisible'] === false) continue;
        if (draft[side+'HeadingVisible'] !== false && draft[title].trim()) {
          fields.push({area:side,label:name+' pane heading',target:'HeadingColor'});
        }
        if (draft[side+'BodyVisible'] !== false) add(side,body,name+' pane text');
      }
      footer();
      return fields;
    }
    const sections = Welcome.sectionsOf(draft);
    for (const key of Welcome.blockOrder(draft,sections.length)) {
      if (key === 'header') {
        header();
        if (template.id!=='cafe' || !Welcome.cafeLettering(draft)) add('title','title','Welcome title');
      } else if (key === 'body') add('body','body','Welcome message');
      else if (key === 'footer') footer();
      else if (typeof key === 'number') {
        const item = sections[key];
        add('section','heading','Section heading',item,key);
        if (item.notesVisible === false || item.notesTextVisible === false) continue;
        const ticket = template.layout === 'timetable';
        const fill = Welcome.fillKey(template,'notes');
        const transparency = Welcome.paneTransparency(item[fill] ?? (fill === 'notesTransparency' ? 0 : 100));
        const sharesPanel = item.sectionVisible !== false && (transparency || Welcome.paneFade(item.notesFade));
        const marker = ticket ? 'Departure times' : template.markerName ||
          (template.id === 'radio' && draft.airwaves ? 'Music notes' : 'List numbers');
        for (const line of item.notes.split(/\r\n?|\n/)) {
          if (!line.trim()) continue;
          const featured = ticket && /^\*\s+\S/.test(line.trim());
          fields.push({area:'notes',section:key,marker,featured,
            panel:!featured && sharesPanel ? 'section' : 'notes',
            label:featured ? 'Highlighted text' : ticket ? 'Departures' : 'Room notes',
            target:featured ? 'HighlightTextColor' : 'TextColor'});
        }
      }
    }
    return fields;
  }

  const scenes = new WeakMap();
  function dimensions(rect) {
    const scale = Math.min(1,640 / Math.max(rect.width,rect.height));
    return [Math.max(1,Math.round(rect.width * scale)),Math.max(1,Math.round(rect.height * scale))];
  }

  // Firefox can draw a percentage-sized SVG into a 300 × 150 viewport and
  // stretch that bitmap to the canvas. Give the Studio's responsive scene
  // an explicit viewport for sampling only. Skip imports, wallpaper and
  // picture rows that don't have any text in front of them.
  function prepareScene(content,draft) {
    if (draft.backgroundSvg || draft.backgroundUrl?.trim()) return;
    const image = content.querySelector('.notify img[width="208"][src^="data:image/svg+xml;base64,"]');
    if (!image?.naturalWidth || !image.parentElement.textContent.trim()) return;
    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const [w,h] = dimensions(rect);
    const cached = scenes.get(image);
    if (cached?.w === w && cached.h === h) return cached.loading;
    const svg = atob(image.src.split(',')[1]);
    const size = 'width="100%" height="100%"';
    if (!svg.slice(0,svg.indexOf('>')).includes(size)) return;
    const copy = new Image();
    const scene = {w,h,copy};
    scenes.set(image,scene);
    scene.loading = new Promise(resolve => {
      copy.onload = copy.onerror = () => {
        scene.loading = null;
        resolve();
      };
      copy.src = 'data:image/svg+xml;base64,' + btoa(svg.replace(size,'width="'+w+'" height="'+h+'"'));
    });
    return scene.loading;
  }

  // Never draw a remote image or fetch a resource for a contrast check.
  function sampleImage(image) {
    if (!image.complete || !image.naturalWidth || !image.src.startsWith('data:image/svg+xml;base64,')) return null;
    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const canvas = document.createElement('canvas');
    const [w,h] = dimensions(rect);
    canvas.width = w;
    canvas.height = h;
    const scene = scenes.get(image);
    if (scene && (!scene.copy.naturalWidth || scene.w !== w || scene.h !== h)) return null;
    let data;
    try {
      const ctx = canvas.getContext('2d');
      ctx.drawImage(scene?.copy || image,0,0,w,h);
      data = ctx.getImageData(0,0,w,h).data;
    } catch {
      // Some hosts restrict canvas readback. Fall back to visual review.
      return null;
    }
    return (base,x,y,opacity) => {
      const col = Math.floor((x-rect.left) * w/rect.width);
      const row = Math.floor((y-rect.top) * h/rect.height);
      if (col < 0 || col >= w || row < 0 || row >= h) return base;
      const i = (row*w+col)*4;
      return blend(base,data.subarray(i,i+3),opacity*data[i+3]/255);
    };
  }

  function samples(node,base,layers) {
    if (!layers.length) return [light(hex(base))];
    for (const layer of layers) {
      if (layer.image && layer.sample === undefined) layer.sample = sampleImage(layer.image);
      if (!layer.fill && !layer.sample) return [];
    }
    const range = node.ownerDocument.createRange();
    range.selectNodeContents(node);
    const boxes = range.getClientRects();
    const values = [];
    for (let i = 0; i < boxes.length; i += Math.ceil(boxes.length/12)) {
      const box = boxes[i];
      if (!box.width || !box.height) continue;
      // Sample about every two CSS pixels. A sparse fixed grid can land on
      // several lights in a skyline and misrepresent an otherwise dark band.
      const columns = Math.min(64,Math.ceil(box.width/2));
      const rows = Math.min(10,Math.ceil(box.height/2));
      for (let row = 0; row < rows; row++) {
        const y = box.top + box.height * (row+.5)/rows;
        for (let col = 0; col < columns; col++) {
          const x = box.left + box.width * (col+.5)/columns;
          let colour = base;
          for (const layer of layers) {
            colour = layer.fill ? blend(colour,layer.fill,layer.opacity) : layer.sample(colour,x,y,layer.opacity);
          }
          values.push(pixelLight(colour));
        }
      }
    }
    return values;
  }

  // Rank failures by distance from their text-size target. Prefer a request
  // for visual review to an apparently good reading on an unknown surface.
  const rank = result => result.value == null ? 1 : result.value / result.goal;
  const compare = (a,b) => rank(a) - rank(b);

  function inspect(content,template,draft) {
    const fields = fieldOrder(template,draft);
    const pictureParents = new WeakMap();
    const results = new Map();
    const view = content.ownerDocument.defaultView;
    let index = 0;
    function visit(el,base,layers,usesBackground) {
      // An opaque panel replaces everything beneath it, including artwork.
      if (el.style.backgroundColor) {
        base = rgb(el.style.backgroundColor);
        layers = [];
        // Poster rows and the ticket repeat the welcome background in a
        // separate cell above or below the picture.
        usesBackground = el === root || (el.tagName === 'TD' && Boolean(el.style.fontFamily));
      }
      if (el.style.backgroundImage) layers = layers.concat({});
      let field, style;
      for (const child of el.childNodes) {
        if (child.nodeType === Node.ELEMENT_NODE) {
          if (child.classList.contains('POSITIONABSOLUTE')) {
            const fill = rgb(child.style.backgroundColor);
            const image = child.tagName === 'IMG' ? child : child.querySelector(':scope > img');
            const opacity = Number(view.getComputedStyle(child).opacity);
            if (fill || image || child.style.backgroundImage) {
              if (fill && !layers.length) base = blend(base,fill,opacity);
              else layers = layers.concat({image,fill,opacity});
              continue;
            }
          }
          visit(child,base,layers,usesBackground);
        } else if (child.nodeType === Node.TEXT_NODE) {
          const text = child.data.trim();
          if (!text) continue;
          // A marker precedes its entry. Multiple lines separated by <br>
          // belong to one parent and consume only one field in the order.
          if (!field) {
            if (template.id==='picture') {
              // Inline links and marks share their logical editable field.
              const parent=el.closest('div');
              if (!pictureParents.has(parent)) pictureParents.set(parent,fields[index++]);
              field=pictureParents.get(parent);
            } else if (el.closest('a')) field = {area:'streams',label:'Stream links'};
            else if (el.tagName === 'B' || el.style.cssFloat === 'left') {
              const entry = fields[index];
              if (!entry?.marker) continue;
              field = {...entry,target:'MarkerColor',label:entry.featured ? 'Highlighted times' : entry.marker};
            } else field = fields[index++];
            if (!field || field.skip) continue;
            style = view.getComputedStyle(el);
          }
          const ink = rgb(style.color);
          if (!base || !ink) continue;
          const values = samples(child,base,layers);
          const result = {...field,usesBackground,sample:text.replace(/\u200b/g,''),
            ...(values.length ? measure(hex(ink),values,parseFloat(style.fontSize),layers.length > 0)
              : {advice:'Check the image in the preview or use a solid fill.'})};
          const key = [field.area,field.section,field.label].join('/');
          if (!results.has(key) || compare(result,results.get(key)) < 0) results.set(key,result);
        }
      }
    }
    const root = content.querySelector('.notify > div');
    if (root) visit(root,null,[],true);
    return [...results.values()].sort(compare);
  }

  return {inspect,palette,prepareScene};
})();
