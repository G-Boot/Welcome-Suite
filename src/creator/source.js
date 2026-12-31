// Colour only the visible source. The original textarea remains the clipboard fallback.
(() => {
  const source = document.getElementById('source');
  const stage = source.parentElement;
  const code = document.createElement('pre');
  code.id = 'scene-code';
  code.tabIndex = 0;
  code.setAttribute('role','region');
  code.setAttribute('aria-label','Generated welcome HTML');
  source.after(code);
  source.tabIndex = -1;
  source.classList.add("copy-fallback");

  function paint() {
    if (stage.hidden || code.textContent === source.value) return;
    const output = document.createDocumentFragment();
    let line, depth = 0;
    function add(text,kind) {
      if (!kind) return line.append(text);
      const span = document.createElement('span');
      span.className = kind;
      span.textContent = text;
      line.append(span);
    }
    function value(text,kind,style) {
      const tokens = /data:image\/[^"'\s)]+|\$(?:nick|channel)\b|(?:^|;)\s*[\w-]+(?=\s*:)/gi;
      let start = 0;
      for (const match of text.matchAll(tokens)) {
        const part = match[0];
        const type = part.startsWith('$') ? 'variable' : /^data:image/i.test(part) ? 'encoded' : style ? 'property' : '';
        if (!type) continue;
        add(text.slice(start,match.index),kind);
        add(part,type);
        start = match.index + part.length;
      }
      add(text.slice(start),kind);
    }
    for (const [part] of source.value.matchAll(/<\/?[a-z][\w:-]*(?:"[^"]*"|'[^']*'|[^"'<>])*>|[^<]+|</gi)) {
      const tag = part.match(/^<(\/?)([\w:-]+)/);
      if (tag?.[1]) depth = Math.max(0,depth-1);
      line = document.createElement('span');
      line.style.paddingLeft = Math.min(depth,10)*2 + 'ch';
      output.append(line);
      if (!tag) { value(part); continue; }
      if (!tag[1] && !/\/>$/.test(part) && !/^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i.test(tag[2])) depth++;
      add(tag[0],'tag');
      let attribute = '';
      for (const [piece] of part.slice(tag[0].length).matchAll(/"[^"]*"|'[^']*'|[\w:-]+|\s+|./gs)) {
        if (/^["']/.test(piece)) {
          add(piece[0],'value');
          value(piece.slice(1,-1),'value',attribute === 'style');
          add(piece[0],'value');
        } else if (/^\w/.test(piece)) {
          attribute = piece.toLowerCase();
          add(piece,'attribute');
        } else add(piece,'tag');
      }
    }
    code.replaceChildren(output);
  }

  code.onkeydown = event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      window.getSelection().selectAllChildren(code);
    }
  };
  code.oncopy = event => {
    if (!event.clipboardData) return;
    // Range reads only source characters, excluding the visual line breaks.
    const selection = window.getSelection();
    if (!selection.rangeCount) return;
    event.clipboardData.setData('text/plain',selection.getRangeAt(0).toString());
    event.preventDefault();
  };
  // The preview document is refreshed after each generated source change.
  const observer = new MutationObserver(paint);
  observer.observe(stage,{attributeFilter:['hidden']});
  observer.observe(document.getElementById('frame'),{attributeFilter:['srcdoc']});
  paint();
})();
