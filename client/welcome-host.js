// What the client adds to Welcome Creator and Welcome Designer, whose pages are kept as delivered.
// WelcomeSuiteWindow.java runs this in the page once window.app is there. It
//  - gives the page the names it expects for its host, and sends its file fields to the dialogs of the client;
//  - opens the welcome that the room has now: the design it was made with if it is known, or else what
//    can be read from its HTML. Designer gets layers, and Creator the text in the template in use.
'use strict';
(() => {
  /* global Welcome, WelcomeExchange */
  const w = /** @type {any} */ (window);
  const designer = !!document.getElementById('ps-project');
  const LIMIT = 60000, ROOMS = 12;

  for (const name of ['studioWindow', 'studioClipboard']) Object.defineProperty(w, name, { get: () => w.app });

  // ---------------------------------------------------------------- file fields

  /** @type {any} */
  let field = null;
  // WebKit has no DataTransfer.items here, so a field cannot be filled in as in a browser.
  const fill = (input, file) => Object.defineProperty(input, 'files', { configurable: true, value: [file] });
  document.addEventListener('click', (event) => {
    const input = /** @type {any} */ (event.target);
    if (!input.matches?.('input[type=file]') || !w.app) return;
    event.preventDefault();
    field = input;
    w.app.chooseFile(input.accept);
  }, true);
  w.ftFileChosen = (name, type, base64) => {
    const raw = atob(base64), bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    fill(field, new File([bytes], name, { type }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // ---------------------------------------------------------------- reading HTML

  const parse = (html) => new DOMParser().parseFromString(html || '', 'text/html');  // runs and loads nothing
  const BLOCKS = /^(address|article|aside|blockquote|center|dd|div|dl|dt|figure|footer|h[1-6]|header|li|main|nav|ol|p|pre|section|table|tbody|td|tfoot|th|thead|tr|ul)$/;
  const HEADINGS = { h1: 28, h2: 24, h3: 20, h4: 18, h5: 16, h6: 14 };
  const FONT_SIZES = [0, 10, 13, 16, 18, 24, 32, 48];
  const within = (value, min, max) => Math.min(max, Math.max(min, Math.round(value)));

  function color(value) {
    if (!value) return '';
    const rgb = /^rgba?\((\d+), *(\d+), *(\d+)(?:, *([\d.]+))?\)$/.exec(value);
    if (rgb) return rgb[4] === '0' ? '' : '#' + rgb.slice(1, 4).map((n) => (+n).toString(16).padStart(2, '0')).join('');
    if (/^#[\da-f]{6}$/i.test(value)) return value.toLowerCase();
    if (value === 'transparent' || value === 'inherit' || value === 'initial') return '';
    const canvas = document.createElement('canvas').getContext?.('2d');  // names
    if (!canvas) return '';
    canvas.fillStyle = '#010203';
    canvas.fillStyle = value;
    return /^#[\da-f]{6}$/.test(String(canvas.fillStyle)) && canvas.fillStyle !== '#010203' ? String(canvas.fillStyle) : '';
  }
  const px = (value) => {
    const size = /^([\d.]+)(px|pt)$/.exec(value || '');
    return size ? Math.round(+size[1] * (size[2] === 'pt' ? 4 / 3 : 1)) : 0;
  };
  const percent = (value) => (/%$/.test(value || '') ? parseFloat(value) : NaN);
  function font(value) {
    const name = (value || '').toLowerCase();
    return /georgia/.test(name) ? 'georgia' : /mono|courier|consol/.test(name) ? 'monospace' : /verdana|tahoma/.test(name) ? 'verdana'
      : /arial|helvetica|sans/.test(name) ? 'arial' : /times|serif/.test(name) ? 'serif' : '';
  }
  const is = (el, name) => el.classList.contains(name);
  const opacity = (el) => {
    const level = /\bOPACITY(\d)\b/.exec(el.className);
    return level ? 100 - 10 * +level[1] : 0;
  };
  /** A plain box behind some text, or one that fades out, which is a drawing. */
  function shade(el) {
    if (!is(el, 'POSITIONABSOLUTE') || el.textContent.trim()) return null;
    const flat = color(el.style.backgroundColor), svg = /^data:image\/svg\+xml;base64,(.+)$/.exec(el.getAttribute('src') || '');
    if (flat) return { color: flat, transparency: opacity(el) };
    if (!svg || svg[1].length > 2000) return null;
    try {
      const drawing = atob(svg[1]), fade = /stop-color="(#[\da-f]{6})"/i.exec(drawing), level = /url\(#\w+\)" opacity="([\d.]+)"/.exec(drawing);
      return fade && level ? { color: fade[1].toLowerCase(), transparency: within(100 - 100 * +level[1], 0, 100) } : null;
    } catch {
      return null;
    }
  }

  /** The height of an element for each 100 of width, from a copy without pictures, links or code. */
  function height(el) {
    const box = document.createElement('div'), copy = document.createElement('div');
    box.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:480px;visibility:hidden');
    copy.setAttribute('style', 'all:initial;display:block;font:14px sans-serif');
    let measured = copy;
    (function add(from, to) {
      for (const node of from.childNodes) {
        if (node.nodeType === 3) to.append(node.data);
        if (node.nodeType !== 1 || !/^(div|span|p|br|hr|b|i|u|s|a|center|font|table|tbody|thead|tr|td|th|ul|ol|li|h[1-6])$/.test(node.localName)) continue;
        const made = document.createElement(node.localName);
        for (const name of ['style', 'width', 'height', 'cellspacing', 'cellpadding', 'align', 'size', 'colspan']) if (node.hasAttribute(name)) made.setAttribute(name, node.getAttribute(name));
        made.style.backgroundImage = 'none';
        if (is(node, 'POSITIONRELATIVE')) made.style.position = 'relative';
        if (is(node, 'POSITIONABSOLUTE')) made.style.position = 'absolute';
        if (node === el) measured = made;
        to.append(made);
        add(node, made);
      }
    })(el.ownerDocument.body, copy);
    (box.attachShadow?.({ mode: 'open' }) || box).append(copy);
    document.body.append(box);
    const ratio = 100 * measured.offsetHeight / measured.offsetWidth;
    box.remove();
    return ratio || 0;
  }

  const text = (html) => parse(html).body.textContent.replace(/[\s\u200b]+/g, '');

  /** The same for two copies of a welcome that only differ in how the HTML is written. */
  function fingerprint(html) {
    const parts = [text(html)];
    for (const el of parse(html).body.querySelectorAll('*')) {
      const s = el.style;
      parts.push([color(s.color), color(s.backgroundColor), px(s.fontSize), s.textAlign, el.getAttribute('src') || '', el.getAttribute('href') || ''].join('|'));
    }
    let a = 0xdeadbeef, b = 0x41c6ce57;
    const all = parts.filter((part) => part !== '||0|||').join('\n');
    for (let i = 0; i < all.length; i++) {
      a = Math.imul(a ^ all.charCodeAt(i), 2654435761);
      b = Math.imul(b ^ all.charCodeAt(i), 1597334677);
    }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36) + all.length.toString(36);
  }

  const empty = (html) => !text(html) && !/<img\b|background-image/i.test(html || '');

  /** True for what Welcome Studio, Creator and Designer write. */
  function designed(html) {
    const root = parse(html).body.querySelector('[class*="POSITIONRELATIVE"]');
    for (let el = root; el; el = el.parentElement) if (color(el.style.backgroundColor)) return true;
    return false;
  }

  /**
   * The pieces of a welcome in reading order: text with its format, pictures and lines, each with
   * the place it has over the backdrop. Pure: pictures are converted later.
   */
  function read(html) {
    const body = parse(html).body;
    body.querySelectorAll('script,style,title,template,noscript').forEach((el) => el.remove());
    const out = { background: '', ink: '', backdrop: null, pieces: [], dropped: 0 };

    let frame = null;
    for (const el of body.querySelectorAll('*')) {
      const url = /url\(["']?(.*?)["']?\)/.exec(el.style.backgroundImage || '');
      const cover = el.localName === 'img' && is(el, 'POSITIONABSOLUTE') && percent(el.style.width) === 100 && !shade(el);
      if (!url && !cover) continue;
      out.backdrop = { src: url ? url[1] : el.getAttribute('src') || '', transparency: opacity(el), cover: el.style.backgroundSize === 'cover', ratio: 0 };
      frame = url && !is(el, 'POSITIONABSOLUTE') ? el : el.parentElement;
      if (el !== frame) el.remove();
      out.backdrop.ratio = height(frame);
      break;
    }
    // The colours of the whole welcome are those of the elements around everything else.
    let root = body;
    while (root.children.length === 1 && !root.children[0].matches('a,b,span,font,i,u') && root.textContent.trim() === root.children[0].textContent.trim() && root.children[0] !== frame) {
      root = root.children[0];
      out.background = color(root.style.backgroundColor) || color(root.getAttribute('bgcolor')) || out.background;
      out.ink = color(root.style.color) || out.ink;
    }
    if (frame) {
      out.background ||= color(frame.style.backgroundColor);
      out.ink ||= color(frame.style.color);
    }

    /** @type {any} */
    let current = null;
    const pending = { breaks: 0, space: false, joined: false };
    const place = (s) => ({ zone: s.zone, top: s.top, width: s.width, surface: s.surface, padding: s.padding, align: s.align, cell: s.cell });
    function write(value, s) {
      if (pending.joined && current) {
        pending.breaks = 0;
        pending.space = true;
      }
      const fresh = !current || (!pending.joined && ['zone', 'top', 'surface', 'align', 'cell'].some((key) => current[key] !== s[key]));
      const last = current?.runs.at(-1), marked = (run) => run.href || run.underline || run.strike || run.highlight;
      if (fresh) {
        current = { kind: 'text', runs: [], ...place(s) };
        out.pieces.push(current);
      } else if (pending.breaks) value = '\n'.repeat(Math.min(3, pending.breaks)) + value;
      else if (pending.space && marked(s) && !marked(last)) last.text += ' ';
      else if (pending.space) value = ' ' + value;
      Object.assign(pending, { breaks: 0, space: false, joined: false });
      const run = { text: value };
      for (const key of ['bold', 'italic', 'underline', 'strike', 'color', 'highlight', 'font', 'size', 'href']) if (s[key]) run[key] = s[key];
      current.runs.push(run);
    }
    const add = (piece, s) => {
      out.pieces.push({ ...piece, ...place(s) });
      current = null;
      Object.assign(pending, { breaks: 0, space: false, joined: false });
    };
    const breaks = (count) => { pending.breaks = Math.max(pending.breaks, count); };

    const label = (el) => el.textContent.trim() && el.textContent.trim().length <= 24 && !el.querySelector('br,table,img');
    let after = false, low = false;
    function walk(node, s) {
      if (node.nodeType === 3) {
        const raw = node.data.replace(/\u200b/g, '');
        if (s.pre) {
          raw.split('\n').forEach((line, i) => {
            if (i) pending.breaks++;
            if (line) write(line, s);
          });
          return;
        }
        const value = raw.replace(/[ \t\r\n\f]+/g, ' ').replace(/\u00a0/g, ' ');
        if (!value.trim()) {
          if (value) pending.space = true;
          return;
        }
        if (value[0] === ' ') pending.space = true;
        write(value.trim(), s);
        if (value.at(-1) === ' ') pending.space = true;
        return;
      }
      if (node.nodeType !== 1) return;
      const el = node, name = el.localName, css = el.style, t = { ...s };
      if (css.display === 'none') return;
      if (name === 'br') {
        pending.breaks++;
        return;
      }
      const drawn = parseInt(css.borderTopWidth) > 0;
      if (name === 'hr' || (drawn && name === 'div' && !el.textContent.trim() && !el.children.length)) {
        const line = ['double', 'dotted', 'dashed'].includes(css.borderTopStyle) ? css.borderTopStyle : 'solid';
        return add({ kind: 'divider', line, thickness: within(parseInt(css.borderTopWidth) || 1, 1, 8) }, s);
      }
      if (name === 'img') {
        const src = el.getAttribute('src') || '', label = el.getAttribute('alt') || el.getAttribute('title') || '';
        const size = percent(css.width) || percent(el.getAttribute('width')) || (px(css.width) || parseInt(el.getAttribute('width')) || 0) / 4.8;
        // Emoticons go with the text, which cannot have pictures.
        if (label && (/emoticon/i.test(src) || !/^data:/.test(src))) return write(label, s);
        if (!/^data:image\//i.test(src)) return void out.dropped++;
        return add({ kind: 'image', src, size: size * s.width / 100 }, s);
      }

      const block = BLOCKS.test(name);
      if (HEADINGS[name]) Object.assign(t, { size: HEADINGS[name], bold: true });
      if (/^(b|strong|th)$/.test(name)) t.bold = true;
      if (/^(i|em)$/.test(name)) t.italic = true;
      if (/^(u|ins)$/.test(name)) t.underline = true;
      if (/^(s|strike|del)$/.test(name)) t.strike = true;
      if (/^(code|tt|kbd|pre)$/.test(name)) t.font = 'monospace';
      if (name === 'pre' || /^pre/.test(css.whiteSpace)) t.pre = true;
      if (name === 'center') t.align = 'center';
      if (name === 'a') t.href = Welcome.httpUrl(el.getAttribute('href') || '');
      if (name === 'font') {
        t.size = FONT_SIZES[+el.getAttribute('size')] || t.size;
        t.color = color(el.getAttribute('color')) || t.color;
        t.font = font(el.getAttribute('face')) || t.font;
      }
      t.color = color(css.color) || t.color;
      t.size = px(css.fontSize) ? within(px(css.fontSize), 8, 64) : t.size;
      t.font = font(css.fontFamily) || t.font;
      if (css.fontWeight) t.bold = /bold/.test(css.fontWeight) || +css.fontWeight >= 600;
      if (css.fontStyle) t.italic = /italic|oblique/.test(css.fontStyle);
      const line = css.textDecorationLine || css.textDecoration || '';
      if (/underline/.test(line)) t.underline = name !== 'a';
      if (/line-through/.test(line)) t.strike = true;
      const align = css.textAlign || el.getAttribute('align');
      if (['left', 'center', 'right', 'justify'].includes(align)) t.align = align;
      if (is(el, 'POSITIONABSOLUTE') && el.textContent.trim() && !Number.isNaN(percent(css.top))) {
        t.zone = 'float';
        t.top = within(percent(css.top), 0, 95);
      }
      if (name === 'td' && s.framed) {
        if (css.verticalAlign === 'bottom') t.zone = 'bottom';
        else if (css.verticalAlign === 'middle' && t.zone !== 'bottom') t.zone = 'middle';
      }
      if (name === 'div' && percent(css.width) > 5 && percent(css.width) < 100) t.width = s.width * percent(css.width) / 100;
      if (low && t.framed && t.zone === 'top') t.zone = 'bottom';
      const fillColor = color(css.backgroundColor) || color(el.getAttribute('bgcolor'));
      if (fillColor && !block) t.highlight = fillColor;
      else if (fillColor && !(el.contains(root) && el !== body) && el !== frame) t.surface = { color: fillColor, transparency: 0 };
      const behind = [...el.children].find(shade);
      if (behind) t.surface = shade(behind);
      const padding = px(css.paddingLeft || css.padding?.split(' ')[1] || css.padding);
      if (padding) t.padding = within(padding, 0, 32);

      if (el === frame) {
        t.framed = true;
        t.zone = 'top';
      } else if (after && s.zone === 'before') t.zone = 'after';
      const columns = name === 'tr' && el.children.length === 2 && !el.querySelector('img,table')
        && [...el.children].every((cell) => cell.textContent.trim()) && (!label(el.children[0]) || [...el.children].some((cell) => color(cell.style.backgroundColor) || color(cell.getAttribute('bgcolor'))));
      // Parts that the welcome sets apart are layers of their own.
      if (block && !s.cell && !pending.joined && px(css.marginTop) >= 10) current = null;
      if (block) breaks(name === 'p' && current ? 2 : 1);
      if (name === 'li') write('•', { ...t, href: '' });
      if (name === 'li') pending.space = true;
      if (name === 'li') pending.breaks = 0;
      [...el.childNodes].forEach((child, i) => {
        if (child === behind) return;
        walk(child, columns && child.nodeType === 1 ? { ...t, cell: [...el.children].indexOf(child) + 1 } : t);
      });
      if (block) breaks(name === 'p' ? 2 : 1);
      if (el === frame) after = true;
      if (name === 'td' && s.framed && css.height === '100%' && el.closest('tr').nextElementSibling) low = true;
      // The number or the hour of a line stays in it.
      if (label(el) && (css.cssFloat === 'left' || (name === 'td' && !s.cell && el.nextElementSibling))) pending.joined = true;
    }
    for (const child of [...body.childNodes]) walk(child, { zone: frame ? 'before' : 'bottom', top: 0, width: 100, align: 'left', surface: null, padding: 0, cell: 0 });
    return out;
  }

  /** The most used value of a run, by the length of its text. */
  function usual(runs, key, otherwise) {
    const count = new Map();
    for (const run of runs) if (run[key]) count.set(run[key], (count.get(run[key]) || 0) + run.text.length);
    return [...count].sort((a, b) => b[1] - a[1])[0]?.[0] ?? otherwise;
  }

  /** Any picture as the kinds that a welcome can have. Null if it cannot be read. */
  async function picture(src, type, longest) {
    if (type === 'image/png' && Welcome.pictureImage(src)) return { src };
    const image = new Image();
    try {
      image.src = src;
      await image.decode();
      const scale = Math.min(1, longest / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, image.naturalWidth * scale);
      canvas.height = Math.max(1, image.naturalHeight * scale);
      const size = { width: Math.round(canvas.width), height: Math.round(canvas.height) };
      if (type === 'image/jpeg' && /^data:image\/jpe?g/i.test(src)) return { src: src.replace(/^data:image\/jpg/i, 'data:image/jpeg'), ...size };
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      const made = canvas.toDataURL(type, 0.8);
      return made.startsWith('data:' + type) && made.length < LIMIT ? { src: made, ...size } : null;
    } catch {
      return null;
    }
  }

  /** A design for Designer with the layers of any welcome. */
  async function layers(html) {
    const template = Welcome.exchangeTemplate('picture'), found = read(html), draft = Welcome.newDraft(template);
    let dropped = found.dropped;
    Object.assign(draft, { label: '', footer: '', backgroundArtwork: 'none', backgroundUrl: '', backgroundSvg: '', backgroundTransparency: 0 });
    const ink = found.ink || usual(found.pieces.flatMap((piece) => piece.runs || []), 'color', '');
    const mostly = found.ink || usual(found.pieces.flatMap((piece) => (piece.runs || []).map((run) => ({ ...run, color: run.color || ' ' }))), 'color', '').trim();
    // Without a background, the colour of the text says if it was made for a light or a dark room.
    draft.welcomeBackground = found.background || (ink ? (Welcome.luminance(ink) > 0.4 ? '#1d1f24' : '#ffffff') : '#ffffff');
    const light = Welcome.luminance(draft.welcomeBackground) > 0.4;
    const plain = mostly || (light ? '#1d1f24' : '#f2f2f2');

    const back = found.backdrop;
    if (back) {
      const url = Welcome.imageUrl(back.src);
      if (Welcome.svgImageSource(back.src)) Object.assign(draft, { backgroundSvg: back.src, backgroundSvgName: 'welcome.svg' });
      else if (url) Object.assign(draft, { backgroundUrl: url, pictureCover: back.cover });
      else {
        const photo = /^data:image\//i.test(back.src) && await picture(back.src, 'image/jpeg', 900);
        if (photo) draft.photo = Welcome.picturePhoto({ master: photo.src, image: photo.src, width: photo.width, height: photo.height, name: 'Photo' });
        if (!draft.photo) {
          delete draft.photo;
          dropped++;
        }
      }
      draft.backgroundTransparency = back.transparency;
      if (back.ratio) Object.assign(draft, { wallpaperRatio: 'custom', customWallpaperWidth: 1600, customWallpaperHeight: within(16 * back.ratio, 1, 20000) });
    }

    const rows = [{ ...Welcome.pictureRow('header', 'before'), visible: false }];
    const side = (piece, which) => {
      const size = within(usual(piece.runs, 'size', 14), 10, 24), base = usual(piece.runs, 'color', plain);
      const runs = piece.runs.map((run) => {
        const copy = { ...run };
        if (copy.size === size) delete copy.size;
        if (copy.color === base) delete copy.color;
        else if (!copy.color && copy.href) copy.color = light ? '#0b57d0' : '#8ab4f8';
        else if (!copy.color && base !== plain) copy.color = plain;
        return copy;
      });
      const data = { ['border' + (which === 'left' ? 'Left' : 'Right') + 'Pane']: false };
      const surface = piece.surface;
      for (const [key, value] of Object.entries({
        TextColor: base, HeadingColor: base, Size: size, Align: piece.align, Padding: piece.padding || 8, Visible: true, TextVisible: true,
        BackgroundColor: surface?.color || draft.welcomeBackground, Transparency: surface ? surface.transparency : 100, Shadow: 'off'
      })) data[which + key] = value;
      return { data, runs, copy: runs.map((run) => run.text).join('') };
    };
    for (let i = 0; i < found.pieces.length; i++) {
      const piece = found.pieces[i], next = found.pieces[i + 1];
      const row = Welcome.pictureRow(piece.kind, back ? piece.zone : 'bottom');
      if (row.zone === 'float') row.top = piece.top;
      if (piece.kind === 'text') {
        const left = side(piece, 'left');
        Object.assign(row, { data: { title: '', heading: '', notes: '', ...left.data, body: left.copy }, rich: { body: left.runs } });
        if (piece.cell === 1 && next?.cell === 2) {
          const right = side(next, 'right');
          Object.assign(row, { kind: 'pair' });
          Object.assign(row.data, right.data, { notes: right.copy, adaptPaneLayout: false, leftPercent: 50 });
          row.rich.notes = right.runs;
          i++;
        }
        const width = 5 * Math.round(piece.width / 5);
        if (width >= 40 && width < 100) row.width = width;
      } else if (piece.kind === 'image') {
        const image = await picture(piece.src, /^data:image\/jpe?g/i.test(piece.src) ? 'image/jpeg' : 'image/png', 900);
        if (!image || !Welcome.pictureImage(image.src)) {
          dropped++;
          continue;
        }
        Object.assign(row, { image: image.src, width: within(piece.size || (image.width || 480) / 4.8, 5, 100), placement: piece.align === 'right' ? 'right' : piece.align === 'center' ? 'center' : 'left' });
      } else Object.assign(row, { line: piece.line, thickness: piece.thickness });
      rows.push(row);
    }
    if (rows.length === 1) rows.push({ ...Welcome.pictureRow('text', 'bottom'), data: { title: '', body: '', heading: '', notes: '' } });
    rows.push({ ...Welcome.pictureRow('footer', 'after'), visible: false });
    draft.picture = { inset: 0, clearance: 0 };
    Welcome.editPictureRows(draft, rows, rows.find((row) => row.data) || rows[1]);
    return { file: JSON.parse(WelcomeExchange.serialize(template, draft)), dropped };
  }

  // ---------------------------------------------------------------- the welcome of the room

  const json = (value) => {
    try {
      return JSON.parse(String(value || '{}')) || {};
    } catch {
      return {};
    }
  };
  function workspace() {
    const state = json(w.app.loadState());
    return state.workspaces?.[designer ? 'designer' : 'creator'] ?? state;
  }
  /** The design in the editor, as the file that the page saves. */
  function design() {
    const saved = workspace(), id = designer ? 'picture' : saved.selected || Welcome.templates[0].id;
    const template = Welcome.templates.find((t) => t.id === id), draft = saved.drafts?.[id];
    return template && draft ? pack(template, draft, saved.customPalettes) : null;
  }
  function pack(template, draft, palettes) {
    const { previousBackground, ...rest } = draft;
    const palette = Welcome.palettes[draft.palette] || palettes?.[draft.palette];
    return palette ? { format: 'filetopia-welcome', version: 1, template: template.id, draft: rest, palette: /^custom-/.test(draft.palette) ? palette : undefined } : null;
  }
  /** Opens a design in the page as one more change, which Undo takes back. */
  async function open(file) {
    if (!file || document.querySelector('dialog[open]')) return false;
    const input = /** @type {any} */ (document.getElementById('welcome-file'));
    const content = JSON.stringify(file);
    fill(input, { name: 'welcome', size: content.length, text: async () => content });
    await input.onchange();
    if (!(/** @type {any} */ (document.getElementById('welcome-exchange')).open)) return false;
    document.getElementById('exchange-use')?.click();
    return true;
  }

  /** The text of a welcome in the template in use, with nothing of its example. */
  function filled(html) {
    const saved = workspace();
    const template = Welcome.templates.find((t) => t.id === saved.selected) || Welcome.templates[0];
    const draft = structuredClone(saved.drafts?.[template.id] || Welcome.newDraft(template));
    for (const key of ['label', 'title', 'body', 'heading', 'notes', 'footer']) draft[key] = '';
    delete draft.otherSections;
    draft.activeSection = 0;
    const parts = read(html).pieces.filter((piece) => piece.kind === 'text').map((piece) => piece.runs.map((run) => run.text).join(''));
    draft.body = parts.join('\n');
    return pack(template, draft, saved.customPalettes);
  }

  /** The saved draft that a welcome was made with, before the client remembered it. */
  function draftOf(html) {
    if (!designed(html)) return null;
    const saved = workspace(), wanted = text(html);
    for (const template of Welcome.templates) {
      const draft = saved.drafts?.[template.id];
      try {
        if (draft && text(Welcome.generate(template, draft)) === wanted) return pack(template, draft, saved.customPalettes);
      } catch { /* a draft of an older version */ }
    }
    return null;
  }

  const load = () => {
    const rooms = json(w.app.loadRooms());
    rooms.designs ??= {};
    return rooms;
  };
  function store(rooms) {
    const keys = Object.keys(rooms.designs).sort((a, b) => rooms.designs[a].used - rooms.designs[b].used);
    while (keys.length > ROOMS) delete rooms.designs[keys.shift()];
    // Designs with photos are large: forget the oldest until the file is small enough.
    while (!w.app.saveRooms(JSON.stringify(rooms)) && keys.length > 1) delete rooms.designs[keys.shift()];
  }

  /** Called when the editor is opened for a room. */
  w.ftOpenRoomWelcome = async (room, html) => {
    const rooms = load(), seen = fingerprint(html), known = rooms.designs[room], now = design();
    if (rooms.last && rooms.last !== room && rooms.designs[rooms.last] && now) rooms.designs[rooms.last].design = now;
    let dropped = 0;
    if (!empty(html) && !(rooms.last === room && known?.seen === seen)) {
      const made = (known?.seen === seen && known.design) || draftOf(html);
      if (!made || !await open(made)) {
        if (designer) {
          const made = await layers(html);
          dropped = made.dropped;
          if (!await open(made.file)) {
            // A drawing that the page refuses, or a linked picture that the user did.
            Object.assign(made.file.draft, { backgroundSvg: '', backgroundUrl: '' });
            dropped++;
            if (!await open(made.file)) return w.app.welcomeNotRead(true);
          }
        } else if (!await open(filled(html))) return w.app.welcomeNotRead(true);
      }
    }
    rooms.last = room;
    rooms.designs[room] = { seen, applied: known?.applied, used: Date.now() };
    store(rooms);
    if (dropped) w.app.welcomeNotRead(false);
  };

  /** True if applying a design would replace something that was not made with one of these editors. */
  w.ftReplacesOther = (room, html) => !empty(html) && !designed(html) && load().designs[room]?.applied !== fingerprint(html);

  /** Called with the welcome that the room has after applying the design. */
  w.ftWelcomeApplied = (room, html) => {
    const rooms = load(), seen = fingerprint(html);
    rooms.last = room;
    rooms.designs[room] = { seen, applied: seen, used: Date.now(), design: design() };
    store(rooms);
  };

  w.ftWelcomeReader = { read, layers, fingerprint, designed };
})();
