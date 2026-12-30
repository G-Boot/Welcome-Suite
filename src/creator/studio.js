'use strict';
(() => {
  const { templates, palettes, fields, borderFields, artworkGroups, archivedArtwork, newDraft, generate, measure, issues, paneLayout } = Welcome;
  const $ = id => document.getElementById(id);
  const iconPaths = {
    undo:'<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 6 6v3"/>',
    redo:'<path d="m15 4 6 6-6 6m6-6H10a6 6 0 0 0-6 6v3"/>',
    down:'<path d="m5 9 7 7 7-7"/>',
    pipette:'<path d="m14 6 3-3a2.8 2.8 0 0 1 4 4l-3 3m-6-5 7 7M13 6 4 15l-1 6 6-1 9-9M8 12h8"/>',
    book:'<path d="M3 4c3-1 6-.6 9 1.5C15 3.4 18 3 21 4v14c-3-1-6-.6-9 1.5C9 17.4 6 17 3 18zM12 5.5v14"/>',
    chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4m-12-5h4v4h-4z"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    sliders:'<path d="M3 6h8m5 0h5M3 12h3m5 0h10M3 18h10m5 0h3"/><circle cx="13.5" cy="6" r="2.5"/><circle cx="8.5" cy="12" r="2.5"/><circle cx="15.5" cy="18" r="2.5"/>',
    monitor:'<rect x="2.5" y="3.5" width="19" height="14" rx="2"/><path d="M8 21h8m-4-3v3"/>',
    left:'<path d="m14 5-7 7 7 7"/>', right:'<path d="m9 5 7 7-7 7"/>',
    alignCenter:'<path d="M4 5h16M7 9h10M4 13h16M7 17h10"/>',
    alignLeft:'<path d="M4 5h16M4 9h10M4 13h16M4 17h10"/>',
    alignRight:'<path d="M4 5h16M10 9h10M4 13h16M10 17h10"/>',
    alignJustify:'<path d="M4 5h16M4 9h16M4 13h16M4 17h16"/>',
    border:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M8 8h8v8H8z"/>',
    eye:'<path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:'<path d="M3 3l18 18M9 5q7-2 13 7l-3 4M5 7l-3 5q7 10 15 6M10 10a3 3 0 0 0 4 4"/>',
    locked:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',
    unlocked:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10-2M12 15v2"/>',
    pencil:'<path d="m15 5 4 4M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15z"/>',
    reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
    trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',check:'<path d="m5 12 4 4L19 6"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[key] + '</svg>';
  document.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });

  const workspace = workspaceState('creator');
  const paneLocks = {
    sizesLocked:'text sizes', panesLocked:'transparency',
    fadesLocked:'fade lengths', directionsLocked:'shade directions'
  };
  const lastPaneEdit = {};
  const alignmentFields = ['headerAlign', 'leftAlign', 'rightAlign', 'footerAlign'];
  const paletteRoles = [
    {role:'background',label:'Background',paletteIndex:1},
    {role:'accent',label:'Accent',paletteIndex:2},
    {role:'text',label:'Text',paletteIndex:3},
    {role:'panel',label:'Panel',paletteIndex:4}
  ];
  const colorAreas = {
    header:{name:'Header', border:'borderHeader'},
    title:{name:'Welcome title', border:'borderTitle'},
    body:{name:'Welcome message', border:'borderBody'},
    section:{name:'Section', border:'borderSection'},
    notes:{name:'Notes', border:'borderNotes'},
    left:{name:'Left pane', border:'borderLeftPane'},
    right:{name:'Right pane', border:'borderRightPane'},
    footer:{name:'Footer', border:'borderFooter'}
  };
  function createColorPicker(area, name) {
    const picker = $('toolbar-color-picker').content.cloneNode(true);
    for (const element of picker.querySelectorAll('[id]')) element.id = area + '-' + element.id;
    for (const label of picker.querySelectorAll('label')) label.htmlFor = area + '-' + label.htmlFor;
    for (const input of picker.querySelectorAll('[aria-label]')) {
      input.setAttribute('aria-label', name + ' ' + input.getAttribute('aria-label'));
    }
    return picker;
  }
  for (const toolbar of document.querySelectorAll('.pane-color-picker')) {
    const area = toolbar.dataset.pane;
    const picker = createColorPicker(area,colorAreas[area].name);
    if (!['left','right'].includes(area)) {
      const options = picker.querySelector('select').options;
      if (area !== 'header') picker.querySelector('[value="HeadingColor"]').remove();
      options[0].textContent = area === 'section' ? 'Section heading' : 'Text';
      picker.querySelector('[value="BackgroundColor"]').textContent = 'Background';
    }
    for (const control of picker.querySelectorAll('select,input')) {
      control.setAttribute('aria-describedby',area+'-contrast');
    }
    const description = document.createElement('span');
    description.className = 'sr-only';
    description.id = area + '-contrast-summary';
    const trigger = toolbar.querySelector('.toolbar-color-trigger');
    trigger.setAttribute('aria-controls',area+'-text-color-popover');
    trigger.setAttribute('aria-describedby',description.id);
    toolbar.append(description);
    toolbar.append(picker);
  }
  const paneColorHints = {
    TextColor:'Changes the message below the heading.',
    HeadingColor:'Changes only this pane’s heading.',
    BackgroundColor:'Colors the fill and its fade. Lower pane transparency to reveal the color.',
    BorderColor:'Choosing a color turns on this pane’s border.'
  };
  const isArtworkTool = template => ['mandala','mandala2','glass','stained','screenprint','bbq'].includes(template.id);
  const fixedArtwork = template => isArtworkTool(template) || ['cafe','lantern','clockwork','enchanted','postcard','signal','express','garden','butterfly','autumn','aurora','cinema'].includes(template.id)
    ? template.backgroundArtwork : null;
  const customPalettes = {};
  let recentGlass = [];
  const pickerMemory = {recent:[],favourites:[]};
  const savedColours = list => Array.isArray(list)
    ? [...new Set(list.filter(c => Welcome.textColor(c,null)).map(c => c.toLowerCase()))].slice(0,8) : [];
  let drafts = {}, templateDefaults = {}, selected = templates[0];
  // Keep inactive scene records out of the editor and its migration logic.
  // Restored templates return to normal draft and default handling.
  const archivedIds = [
    'mandala','glass','orbit','horizons','sunset','alpine','meetup','radio','arcade','quiet','archive','help','terminal'
  ].filter(id => !templates.some(t => t.id === id));
  const archivedRecords = records => Object.fromEntries(archivedIds
    .filter(id => Object.hasOwn(records ?? {}, id)).map(id => [id, records[id]]));
  let archivedDrafts = {}, archivedDefaults = {};
  let roomTheme = 'fxPro', personalPreset = '';
  let saveState = 'Local draft';
  let statusTimer;
  let activeField = 'body';
  let view = 'preview';
  let html = '';
  let revision = 0, previewRetry;
  let contrastResults = [], colourInput;
  let contrastTimer, previewDraft;
  let feedbackTimer;
  let imageDimensionTimer;
  let imageDimensionRequest = 0;
  const maxSvgFileSize = Math.floor(Welcome.htmlLimit * 3 / 4);

  function validImageDimension(value, fallback) {
    const dimension = Number(value);
    return Number.isInteger(dimension) && dimension > 0 && dimension <= 20000 ? dimension : fallback;
  }

  function svgReferenceIsExternal(value) {
    if (/@import|javascript\s*:|expression\s*\(|-moz-binding/i.test(value)) return true;
    const urlPattern = /url\(\s*(?:(['"])(.*?)\1|([^)]*))\s*\)/gi;
    for (const match of value.matchAll(urlPattern)) {
      const reference = (match[2] ?? match[3] ?? '').trim();
      if (!reference.startsWith('#')) return true;
    }
    return false;
  }

  function sanitizeSvg(source) {
    if (/<!doctype|<!entity/i.test(source)) throw new Error('This SVG uses a document type or entity declaration. Save it as a standalone SVG and try again.');
    const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
    const root = parsed.documentElement;
    if (!root || root.localName.toLowerCase() !== 'svg' || root.namespaceURI !== 'http://www.w3.org/2000/svg' || parsed.getElementsByTagName('parsererror').length) {
      throw new Error('Could not read this as valid SVG XML. Choose a valid .svg file.');
    }
    const blockedElements = new Set(['script','foreignobject','iframe','object','embed','audio','video','animate','animatemotion','animatetransform','set']);
    const nodes = [root, ...root.querySelectorAll('*')];
    for (const node of nodes) {
      const elementName = node.localName.toLowerCase();
      if (node.namespaceURI !== 'http://www.w3.org/2000/svg' || blockedElements.has(elementName)) {
        throw new Error('This SVG includes active or unsupported content. Remove scripts, embedded HTML, animation, or linked content and try again.');
      }
      for (const attribute of Array.from(node.attributes)) {
        const name = attribute.name.toLowerCase();
        if (name.startsWith('on') || name === 'xml:base') {
          throw new Error('This SVG includes active or unsupported content. Remove scripts, embedded HTML, animation, or linked content and try again.');
        }
        if (attribute.localName.toLowerCase() === 'href' && attribute.value.trim() && !attribute.value.trim().startsWith('#')) {
          throw new Error('This SVG links to another file. Embed the artwork directly in the SVG and try again.');
        }
        if (svgReferenceIsExternal(attribute.value) || (elementName === 'style' && svgReferenceIsExternal(node.textContent))) {
          throw new Error('This SVG references an external file. Use local artwork and try again.');
        }
      }
    }
    if (!root.hasAttribute('preserveAspectRatio')) root.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    return new XMLSerializer().serializeToString(root);
  }

  function svgDataUrl(source) {
    const bytes = new TextEncoder().encode(source);
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    }
    return 'data:image/svg+xml;base64,' + btoa(binary);
  }

  function showSvgImportStatus(draft, message, isError = false) {
    const imported = Boolean(Welcome.svgImageSource(draft.backgroundSvg));
    const status = $('svg-import-status');
    status.textContent = message || (imported ? 'Using ' + (draft.backgroundSvgName || 'imported.svg') + '.' : '');
    status.classList.toggle('svg-import-error', isError);
    $('clear-background-svg').hidden = !imported;
    $('background-mode-control').hidden = imported || draft.artworkBackground || draft.backgroundArtwork !== 'none';
  }

  function restorePaneSettings(item) {
    // Before the paired controls, Auto with no known dimensions allowed a manual split.
    if (item.sizesLocked === undefined && item.adaptPaneLayout && item.wallpaperRatio === 'auto' &&
        !(item.backgroundImageWidth && item.backgroundImageHeight) && item.leftPercent !== 60) {
      item.adaptPaneLayout = false;
    }
    item.sizesLocked = item.sizesLocked !== false;
    item.leftSize ??= item.textSize;
    item.rightSize ??= item.textSize;
    for (const [lock, pair] of Object.entries(Welcome.sliderPairs)) {
      item[lock] = item[lock] === true;
      for (const key of pair) Welcome.setSliderValue(item, key, item[key]);
    }
  }

  function restoreCityShades(template,draft) {
    if (draft.cityShadeVersion === 2) return;
    draft.cityShadeVersion = 2;
    // Saved defaults and drafts based on them belong to the user. For each
    // older factory band, require the whole original style, including case.
    if (templateDefaults.signal || draft.palette !== 'noir') return;
    const original = newDraft(template);
    for (const area of ['header','footer']) {
      const background = area + 'BackgroundColor';
      original[background] = '#CDAB8F';
      const border = area === 'header' ? 'borderHeader' : 'borderFooter';
      const keys = new Set([...Object.keys(original),...Object.keys(draft)]);
      if ([...keys].every(k => !(k.startsWith(area) || k === border) || draft[k] === original[k])) {
        draft[background] = template.defaults[background];
      }
    }
  }

  function restoreExpressLayout(draft) {
    // Identify the old factory styling as a set. A single narrow section,
    // dark colour or manually formatted board isn't a migration signal.
    const old = {headerTextColor:'#f5f5f5', bodyBackgroundColor:'#080808', bodyFillTransparency:50,
      bodyBorderColor:'#f9f06b', notesBackgroundColor:'#29365A', notesFillTransparency:20};
    if (!Object.entries(old).every(([key,value]) => draft[key] === value)) return;
    for (const key of Object.keys(old)) {
      if (key !== 'bodyBorderColor' || !draft.borderBody) delete draft[key];
    }
    // Keep the original ticket migration independent of the current opening design.
    const defaults = {palette:'noir', backgroundTransparency:0, frameRatio:'16:10', textShadow:'auto',
      headerAlign:'center', headerSize:12, titleAlign:'center', titleGap:0, titleSize:28,
      bodyAlign:'center', bodyGap:2, sectionAlign:'center', sectionPadding:7, sectionGap:4,
      borderSection:true, sectionBorderStyle:'double', sectionBorderWidth:3, footerAlign:'center', footerGap:7};
    if (draft.frameRatio === '16:9') draft.frameRatio = defaults.frameRatio;
    if (draft.textShadow === 'dark') draft.textShadow = defaults.textShadow;
    if (draft.sectionWidth === 40) {
      draft.sectionWidth = 100;
      draft.borderSection = true;
    }
    for (const [key,value] of Object.entries(defaults)) {
      if (!fields.includes(key)) draft[key] ??= value;
    }
  }

  // Earlier versions let a replacement image hide the design controls.
  // Retain that source locally, but use the editable design for the thumbnail,
  // preview and export. Keep the user's transparency and per-design settings.
  function restoreFixedArtwork(template, draft) {
    const artwork = fixedArtwork(template);
    if (!artwork) return;
    if (template.id === 'signal') {
      if (draft.label === 'SIGNAL DESK') draft.label = template.label;
      if (!draft.wallpaperRatio || draft.wallpaperRatio === 'auto') draft.wallpaperRatio = '16:9';
      Object.assign(draft,{backgroundImageWidth:0,backgroundImageHeight:0,backgroundImageSource:''});
    }
    if (template.id === 'aurora' && !templateDefaults.aurora && draft.backgroundArtwork === 'aurora-902') {
      // Compare the entire previous factory draft, including the six sample
      // fields. Edited wording, formatting and explicit defaults stay together.
      const old = {...newDraft(template),backgroundArtwork:'aurora-902',frameRatio:'auto',
        titleSize:36,bodySize:17,bodyPadding:12,label:'✦  AFTER DARK  ✦',title:'Aurora Skies',
        body:'Welcome to $channel, $nick.',heading:'Under the lights',
        notes:'Tell us where you’re watching from.\nShare a song for the night sky.',
        footer:'Stay a while. The sky is just waking up.'};
      const keys = new Set([...Object.keys(old),...Object.keys(draft)]);
      if ([...keys].every(key => key === 'palette' || draft[key] === old[key])) {
        Object.assign(draft,newDraft(template),{palette:draft.palette});
      }
    }
    if (template.id === 'butterfly' && !templateDefaults.butterfly && draft.backgroundArtwork === 'wings-902' &&
        !draft.backgroundUrl && !draft.backgroundSvg) {
      // Keep edited layouts, saved defaults and copy as a unit. An earlier
      // replacement is retained below, even when we recognise the sample.
      const old = {...newDraft(template),backgroundArtwork:'wings-902',frameRatio:'auto',
        titleSize:36,bodySize:17,bodyPadding:12};
      const keys = new Set([...Object.keys(old),...Object.keys(draft)]);
      if ([...keys].every(key => fields.includes(key) || key === 'palette' || draft[key] === old[key])) {
        const sample = {label:'✧  WILDFLOWER SOCIETY  ✧', title:'Butterfly Vale', body:'Welcome to $channel, $nick.',
          heading:'Field notes', notes:'Which butterfly did you spot today?\nShare a photo or ask for an ID.',
          footer:'May a butterfly land on your sleeve.'};
        if (fields.every(key => draft[key] === sample[key])) {
          for (const key of fields) draft[key] = template[key];
        }
        Object.assign(draft,template.posterDefaults);
      }
    }
    if (template.id === 'autumn' && !templateDefaults.autumn && draft.backgroundArtwork === 'foxfire-902' &&
        !draft.backgroundUrl && !draft.backgroundSvg) {
      // Keep edited layouts, saved defaults and copy as a unit. An earlier
      // replacement is retained below, even when we recognise the sample.
      const old = {...newDraft(template),backgroundArtwork:'foxfire-902',frameRatio:'auto',
        bodySize:17,bodyPadding:12};
      const keys = new Set([...Object.keys(old),...Object.keys(draft)]);
      if ([...keys].every(key => fields.includes(key) || key === 'palette' || draft[key] === old[key])) {
        const sample = {label:'◆  THE WALKING CLUB  ◆',title:'Autumn Woods',body:'Welcome to $channel, $nick.',
          heading:'Trail notes',notes:'Where did you walk today?\nWhat caught your eye?',footer:'Keep an eye out for the fox.'};
        if (fields.every(key => draft[key] === sample[key])) {
          for (const key of fields) draft[key] = template[key];
        }
        Object.assign(draft,template.posterDefaults);
      }
    }
    // Update the old sample as a unit. A single edited field, an extra
    // section or a saved default means the existing wording belongs to the user.
    if (template.id === 'garden' && !templateDefaults.garden && !draft.otherSections?.length &&
        !draft.noSections && draft.bodyVisible !== false && draft.bodyTextVisible !== false) {
      const sample = {label:'COMMUNITY GARDEN', title:'Garden Gate', body:'Welcome, $nick. What’s growing in your garden?', heading:'This week', notes:'Share a photo of your first bloom.\nAsk for advice on your next planting.', footer:'Happy growing from $channel.' };
      if (fields.every(key => draft[key] === sample[key])) {
        for (const key of fields) draft[key] = template[key];
      }
    }
    if (template.id === 'garden' && !templateDefaults.garden && draft.springBloom &&
        draft.backgroundArtwork === 'garden-bloom-902' && !draft.backgroundUrl && !draft.backgroundSvg) {
      // Upgrade only the previous factory styling. Never restyle a saved
      // default or an edited layout, even if it uses the old illustration.
      const factory = {...newDraft(template),frameRatio:'auto',headerFillTransparency:0,
        headerSize:undefined,bodySize:16,backgroundArtwork:'garden-bloom-902',springBloom:true};
      const keys = new Set([...Object.keys(factory),...Object.keys(draft)]);
      if ([...keys].every(key => fields.includes(key) || key === 'palette' || factory[key] === draft[key])) {
        Object.assign(draft,template.posterDefaults);
      }
    }
    if (template.id === 'cinema' && draft.backgroundArtwork === 'none' && !draft.artworkBackground &&
        !draft.backgroundSvg && !draft.backgroundUrl) {
      // Keep a deliberate “No illustration” choice with the remaining slider.
      draft.backgroundTransparency = 100;
    }
    if (template.id === 'express' || template.id === 'garden' || template.id === 'cinema') {
      if (template.id === 'express') restoreExpressLayout(draft);
      if (draft.artworkBackground && draft.backgroundArtwork === 'none') draft.backgroundArtwork = template.art;
    }
    const {backgroundArtwork,backgroundUrl,backgroundSvg,backgroundSvgName,backgroundMode} = draft;
    if (backgroundUrl || backgroundSvg || (backgroundArtwork && backgroundArtwork !== 'none' && backgroundArtwork !== artwork)) {
      draft.previousBackground = {backgroundArtwork,backgroundUrl,backgroundSvg,backgroundSvgName,backgroundMode};
    }
    Object.assign(draft,{artworkBackground:false,backgroundArtwork:artwork,
      backgroundUrl:'',backgroundSvg:'',backgroundSvgName:''});
  }

  function restoreRadioLayout(template, draft) {
    if (template.id !== 'radio' || draft.airwaves || archivedArtwork.has(draft.backgroundArtwork)) return;
    // Old Spectrum drafts stored the original copy and solid broadcast fills.
    // Replace only factory values, leaving edits and alternate artwork intact.
    const original = newDraft(template,{});
    for (const [key,value] of Object.entries(template.defaults)) {
      if (draft[key] === undefined || (key !== 'frameRatio' && draft[key] === original[key])) draft[key] = value;
    }
    if (draft.backgroundArtwork === 'radio-spectrum' && !draft.backgroundUrl && !draft.backgroundSvg) {
      draft.backgroundArtwork = template.backgroundArtwork;
    }
  }

  let roomName='',bridgeLoaded=false;
  function restoreState(raw) {
    if (raw) {
      const stored = JSON.parse(raw);
      archivedDrafts = archivedRecords(stored.drafts);
      archivedDefaults = archivedRecords(stored.defaults);
      recentGlass = savedColours(stored.recentGlass);
      pickerMemory.recent = savedColours(stored.pickerMemory?.recent ?? recentGlass);
      pickerMemory.favourites = savedColours(stored.pickerMemory?.favourites);
      $('show-pane-preview').checked = stored.showPanePreview !== false;
      for (const [key, colors] of Object.entries(stored.customPalettes || {})) {
        if (Welcome.validCustomPalette(key, colors)) palettes[key] = customPalettes[key] = colors;
      }
      for (const t of templates) {
        const savedDefault = stored.defaults?.[t.id];
        const item = stored.drafts?.[t.id];
        if (savedDefault && fields.every(key => typeof savedDefault[key] === 'string') && Object.hasOwn(palettes,savedDefault.palette)) {
          if (t.layout === 'split') restorePaneSettings(savedDefault);
          if (savedDefault.screenprint) savedDefault.screenprint = Welcome.screenprintSettings(savedDefault.screenprint);
          if (savedDefault.bbq) savedDefault.bbq = Welcome.bbqSettings(savedDefault.bbq);
          // Explicitly saved defaults from the original glass template
          // can predate the shape picker and have no design object at all.
          if (!savedDefault.glass && Welcome.selectedArtwork(t,savedDefault) === 'glass-902') {
            savedDefault.glass = {shape:'rose'};
          }
          // An explicit save before the flight revision could rely on the
          // old implicit scene. New saves record the chosen scene below.
          if (!savedDefault.butterfly && savedDefault.backgroundArtwork === 'wings-vale') {
            savedDefault.butterfly = Welcome.butterflySettings({species:'ulysses',flight:'pair'});
            if (item?.backgroundArtwork === 'wings-vale') item.butterfly ??= {...savedDefault.butterfly};
          }
          // Older saved defaults may omit automatic shade direction or image transparency.
          const baseline = newDraft(t, {});
          // Older single-pane defaults can predate the artwork picker.
          if (t.layout !== 'split') Object.assign(baseline,{artworkBackground:true,backgroundArtwork:'none'});
          templateDefaults[t.id] = {...baseline, legacyArtwork:true, ...savedDefault};
          restoreFixedArtwork(t,templateDefaults[t.id]);
          restoreRadioLayout(t,templateDefaults[t.id]);
        }
        if (item && fields.every(key => typeof item[key] === 'string') && Object.hasOwn(palettes,item.palette)) {
          // Drafts saved before the 902 variants retain their original artwork.
          item.legacyArtwork = item.legacyArtwork !== false;
          if (!item.glass && Welcome.selectedArtwork(t,item) === 'glass-902') {
            if (savedDefault?.glass?.shape === 'rose' || t.id !== 'glass') item.glass = {shape:'rose'};
            else if (item.title === 'The Rose Window') item.title = t.title;
          }
          if (item.screenprint) item.screenprint = Welcome.screenprintSettings(item.screenprint);
          if (item.bbq) item.bbq = Welcome.bbqSettings(item.bbq);
          drafts[t.id] = item;
          item.artworkBackground = t.layout !== 'split' && item.artworkBackground !== false;
          const knownArtwork = artworkGroups.some(group => group.options.some(option => option.id === item.backgroundArtwork));
          item.backgroundArtwork = knownArtwork || archivedArtwork.has(item.backgroundArtwork) ? item.backgroundArtwork :
            (t.layout === 'split' && item.backgroundArtwork !== 'none' ? t.backgroundArtwork : 'none');
          if (typeof item.backgroundUrl !== 'string') item.backgroundUrl = '';
          item.backgroundMode = Welcome.imageMode(item.backgroundMode ?? 'stretch');
          item.backgroundSvg = Welcome.svgImageSource(item.backgroundSvg);
          item.backgroundSvgName = item.backgroundSvg && typeof item.backgroundSvgName === 'string' ? item.backgroundSvgName : '';
          if (item.backgroundSvg) item.backgroundUrl = '';
          if (item.backgroundSvg || item.backgroundUrl.trim()) {
            item.backgroundArtwork = 'none';
            item.artworkBackground = false;
          }
          if (t.id === 'signal') restoreCityShades(t,item);
          restoreFixedArtwork(t,item);
          restoreRadioLayout(t,item);
          item.sectionTransparency = Welcome.paneTransparency(item.sectionTransparency);
          item.sectionWidth = Welcome.sectionWidth(item.sectionWidth);
          item.notesTransparency = Welcome.paneTransparency(item.notesTransparency);
          item.welcomeHeaderTransparency = Welcome.welcomeHeaderTransparency(item.welcomeHeaderTransparency);
          for (const key of borderFields) item[key] = item[key] === true;
          if (t.layout !== 'split') {
            if (!['auto','16:9','16:10','4:3','21:9','1:1','9:16','custom'].includes(item.frameRatio)) item.frameRatio = 'auto';
            item.customFrameWidth = validImageDimension(item.customFrameWidth, 1920);
            item.customFrameHeight = validImageDimension(item.customFrameHeight, 1080);
            item.welcomeWidth = Welcome.welcomeWidth(item.welcomeWidth);
          }
          if (t.layout === 'split') {
            restorePaneSettings(item);
            item.leftPercent = Welcome.paneWidth(item.leftPercent);
            item.textSize = Welcome.textSize(item.textSize);
            // Carry older drafts' shared alignment into each of the new controls.
            const legacyAlignment = Welcome.textAlignment(item.textAlign);
            for (const key of alignmentFields) item[key] = Welcome.textAlignment(item[key] ?? legacyAlignment);
            delete item.textAlign;
            if (!['auto','16:9','16:10','4:3','21:9','1:1','9:16','custom'].includes(item.wallpaperRatio)) item.wallpaperRatio = 'auto';
            item.customWallpaperWidth = validImageDimension(item.customWallpaperWidth, 1920);
            item.customWallpaperHeight = validImageDimension(item.customWallpaperHeight, 1080);
            item.backgroundImageWidth = validImageDimension(item.backgroundImageWidth, 0);
            item.backgroundImageHeight = validImageDimension(item.backgroundImageHeight, 0);
            if (typeof item.backgroundImageSource !== 'string') item.backgroundImageSource = '';
            item.adaptPaneLayout = item.adaptPaneLayout === true;
            const defaultTextColor = palettes[item.palette][3];
            item.leftTextColor = Welcome.textColor(item.leftTextColor, defaultTextColor);
            item.rightTextColor = Welcome.textColor(item.rightTextColor, defaultTextColor);
            item.leftTextVisible = item.leftTextVisible !== undefined
              ? item.leftTextVisible !== false : item.leftEnabled !== false;
            item.rightTextVisible = item.rightTextVisible !== undefined
              ? item.rightTextVisible !== false : item.rightEnabled !== false;
            delete item.leftEnabled;
            delete item.rightEnabled;
            if (item.backgroundImageSource !== item.backgroundUrl) {
              item.backgroundImageWidth = 0;
              item.backgroundImageHeight = 0;
              item.backgroundImageSource = '';
            }
          }
        }
      }
      selected = templates.find(t => t.id === stored.selected) ||
        (archivedIds.includes(stored.selected) ? templates[0] : selected);
      if (drafts[selected.id]) saveState = 'Draft saved locally';
      if (Object.hasOwn(roomStyles.rooms, stored.roomTheme)) {
        roomTheme = stored.roomTheme;
        if (Object.hasOwn(roomStyles.presets, stored.personalPreset)) personalPreset = stored.personalPreset;
      } else if (stored.theme) {
        // The original selector combined one room style with three personal presets.
        roomTheme = 'style';
        const legacyPresets = {default:'Default', mint:'Mint', fxpro:'fxPro'};
        if (Object.hasOwn(legacyPresets, stored.theme)) personalPreset = legacyPresets[stored.theme];
      }
    }
  }
  try {restoreState(workspace.read(localStorage));} catch { saveState = 'Session draft'; }
  // Each open template has its own transient draft history. Defaults and
  // preview preferences are deliberately outside these snapshots.
  const histories = new Map();
  // Browsing a new room must not save sample copy over existing drafts.
  let roomCards, savedSelection;
  const untouched = new Map();
  function endRoomBrowse(){
    for(const [id,prior] of untouched){
      if(prior)drafts[id]=prior;else delete drafts[id];
      histories.delete(id);
    }
    if(savedSelection)selected=savedSelection;
    savedSelection=null;
    untouched.clear();
    roomCards=null;
  }
  const resetButton = $('reset-options');
  const resetChoices = $('reset-choices');
  const editor = document.querySelector('.editor');
  let editGroup;

  function updateActions() {
    const history = histories.get(selected.id);
    $('undo-template').disabled = !history.undo.length;
    $('redo-template').disabled = !history.redo.length;
    $('reset-template').disabled = $('clear-template-default').disabled = !templateDefaults[selected.id];
  }

  function openDraft() {
    editGroup = null;
    loadFields();
    if (!histories.has(selected.id)) {
      histories.set(selected.id,{undo:[],redo:[],current:JSON.stringify(drafts[selected.id])});
    }
    updateActions();
  }

  // Group continuous slider movements and short bursts of typing. Discrete
  // actions such as choosing a swatch or inserting a token get their own step.
  editor.addEventListener('input',event => {
    const input = event.target;
    if (input.type !== 'range' && !(event instanceof InputEvent)) {
      editGroup = null;
      return;
    }
    const now = performance.now();
    if (editGroup?.input !== input || (input.type !== 'range' &&
        (now-editGroup.time > 800 || editGroup.kind !== event.inputType ||
          !['insertText','deleteContentBackward','deleteContentForward','insertCompositionText'].includes(event.inputType)))) {
      editGroup = {input,kind:event.inputType,started:false};
    }
    editGroup.time = now;
  },true);
  for (const type of ['change','focusout','pointerdown','click']) {
    document.addEventListener(type,() => { editGroup = null; },true);
  }

  function rememberEdit() {
    const history = histories.get(selected.id);
    const current = JSON.stringify(drafts[selected.id]);
    if (history.current !== current) {
      if (!editGroup?.started) {
        history.undo.push(history.current);
        if (history.undo.length > 60) history.undo.shift();
      }
      if (editGroup) editGroup.started = true;
      history.current = current;
      history.redo.length = 0;
    }
    updateActions();
  }

  function replaceDraft(restored) {
    clearTimeout(imageDimensionTimer);
    imageDimensionRequest++;
    editGroup = null;
    previousPoster = null;
    drafts[selected.id] = restored;
    loadFields();
  }

  function stepDraft(from,to) {
    if(gallery?.starting())return;
    const history = histories.get(selected.id);
    if (!history[from].length) return;
    const active = document.activeElement;
    const text = typeof active.selectionStart === 'number' ? active.value : null;
    const stream = active.closest('#stream-list fieldset');
    const row = stream && [...$('stream-list').children].indexOf(stream);
    const restored = JSON.parse(history[from].pop());
    history[to].push(history.current);
    const current = drafts[selected.id];
    if (glassHistory.has(current) && JSON.stringify(current.glass) === JSON.stringify(restored.glass)) {
      glassHistory.set(restored,glassHistory.get(current));
    }
    replaceDraft(restored);
    history.current = JSON.stringify(restored);
    updateActions();
    persistState();
    const focus = stream ? $('stream-list').children[row]?.elements.namedItem(active.name) : active;
    if (focus?.isConnected && !focus.disabled && editor.contains(focus)) {
      focus.focus({preventScroll:true});
      if (text !== null && typeof focus.selectionStart === 'number' && text !== focus.value) {
        // Keep the caret at the end of the changed text, even mid-paragraph.
        let end = focus.value.length, oldEnd = text.length;
        while (end && oldEnd && focus.value[end-1] === text[oldEnd-1]) { end--; oldEnd--; }
        focus.setSelectionRange(end,end);
      }
    } else if (active.id === from + '-template') $(to + '-template').focus({preventScroll:true});
  }

  $('undo-template').onclick = () => stepDraft('undo','redo');
  $('redo-template').onclick = () => stepDraft('redo','undo');
  document.addEventListener('keydown',event => {
    if (!(event.target instanceof Element) || event.defaultPrevented || event.isComposing || event.altKey || !(event.ctrlKey || event.metaKey) ||
        document.querySelector('dialog[open]') || event.target.isContentEditable ||
        event.target.closest('.marker-input,#stained-hex,#glass-hex,#preview-width,#source')) return;
    let key = event.key;
    if (!key || key === 'Unidentified') {
      // JavaFX can omit key names and lose native redo after a message edit.
      // Use the same draft history as named shortcuts for the message fields.
      if (event.target.matches('input[type=number]') ||
          (typeof event.target.selectionStart === 'number' && !fields.includes(event.target.id))) return;
      key = {89:'y',90:'z'}[event.keyCode];
      if (!key) return;
    }
    key = key.toLowerCase();
    if (key !== 'z' && (key !== 'y' || event.shiftKey)) return;
    event.preventDefault();
    closeReset(true);
    if (key === 'y' || event.shiftKey) stepDraft('redo','undo');
    else stepDraft('undo','redo');
  });

  function closeReset(returnFocus=false) {
    if (resetChoices.hidden) return;
    resetChoices.hidden = true;
    resetButton.setAttribute('aria-expanded','false');
    if (returnFocus) resetButton.focus({preventScroll:true});
  }
  function openReset(last=false) {
    resetChoices.hidden = false;
    resetButton.setAttribute('aria-expanded','true');
    const buttons = resetChoices.querySelectorAll('button:enabled');
    buttons[last ? buttons.length-1 : 0].focus({preventScroll:true});
  }
  resetButton.onclick = () => resetChoices.hidden ? openReset() : closeReset(true);
  resetButton.parentElement.addEventListener('keydown',event => {
    if (event.key === 'Escape') return closeReset(true);
    if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const up = event.key === 'ArrowUp';
    if (resetChoices.hidden) return openReset(up || event.key === 'End');
    const buttons = [...resetChoices.querySelectorAll('button:enabled')];
    const index = buttons.indexOf(document.activeElement);
    buttons[event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length-1 :
      (index + (up ? -1 : 1) + buttons.length) % buttons.length].focus();
  });
  for (const type of ['focusin','pointerdown']) {
    document.addEventListener(type,event => {
      if (!resetButton.parentElement.contains(event.target)) closeReset();
    });
  }

  let previousPoster;
  function save() {
    if(roomCards)savedSelection=selected;
    untouched.delete(selected.id);
    rememberEdit();
    previousPoster = null;
    if (selected.posterName) $('premiere-settings').textContent = 'Apply ' + selected.posterName + ' settings';
    persistState();
  }
  function persistState(acceptedId) {
    try {
      const state = {selected:acceptedId || (savedSelection||selected).id,customPalettes,recentGlass,pickerMemory,
        drafts:{...archivedDrafts,...drafts},defaults:{...archivedDefaults,...templateDefaults},
        roomTheme,personalPreset,showPanePreview:$('show-pane-preview').checked};
      for(const [id,prior] of untouched){
        if(id===acceptedId)continue;
        if(prior)state.drafts[id]=prior;else delete state.drafts[id];
      }
      workspace.write(state,window.app,localStorage);
      saveState = 'Draft saved locally';
    } catch { saveState = 'Session only'; }
    clearTimeout(statusTimer);
    if ($('draft-status').textContent !== saveState) $('draft-status').textContent = saveState;
  }

  // Keep user-supplied names and project origins as text. Close the prompt
  // before updating the editor, including when the palette editor is underneath.
  function confirmAction(title, message, action, accept, cancel) {
    const dialog = $('confirm-action');
    if (dialog.open) return cancel?.();
    $('confirm-title').textContent = title;
    $('confirm-message').textContent = message;
    $('confirm-accept').textContent = action;
    const form = dialog.querySelector('form');
    function finish(event) {
      event.preventDefault();
      form.onsubmit = dialog.oncancel = null;
      dialog.close();
      if (event.submitter === $('confirm-accept')) accept();
      else cancel?.();
    }
    form.onsubmit = dialog.oncancel = finish;
    dialog.showModal();
  }

  function announceDefault(message) {
    if (saveState === 'Session only') return;
    $('draft-status').textContent = message;
    statusTimer = setTimeout(() => { $('draft-status').textContent = saveState; },2400);
  }

  function updateWallpaperControls(draft) {
    $('custom-wallpaper-dimensions').hidden = draft.wallpaperRatio !== 'custom';
    $('custom-wallpaper-hint').hidden = draft.wallpaperRatio !== 'custom';
    showPaneRatio(draft);
  }

  function ratioLabel(width, height) {
    let a = width, b = height;
    while (b) [a, b] = [b, a % b];
    return (width / a) + ':' + (height / a);
  }

  function showImageDimensions(draft, message) {
    const info = $('image-dimensions');
    if (draft.photo) {
      info.textContent = 'Auto follows the local photo.';
    } else if (Welcome.svgImageSource(draft.backgroundSvg) || draft.backgroundArtwork !== 'none') {
      info.textContent = 'The selected SVG fills the wallpaper area. Auto uses the default 16:9 ratio unless you choose another ratio.';
    } else if (!draft.backgroundUrl.trim()) {
      info.textContent = 'Auto will detect dimensions when you add an image URL.';
    } else if (draft.backgroundImageWidth > 0 && draft.backgroundImageHeight > 0 && draft.backgroundImageSource === draft.backgroundUrl) {
      info.textContent = 'Detected ' + draft.backgroundImageWidth + ' × ' + draft.backgroundImageHeight + ' (' +
        ratioLabel(draft.backgroundImageWidth, draft.backgroundImageHeight) + ').';
    } else {
      info.textContent = message || 'Choose a preset or custom ratio if the image dimensions cannot be read.';
    }
  }

  function inspectBackgroundImage() {
    clearTimeout(imageDimensionTimer);
    const request = ++imageDimensionRequest;
    const templateId = selected.id;
    const draft = drafts[templateId];
    const imageUrl = Welcome.imageUrl(draft.backgroundUrl);
    if (!imageUrl) {
      showImageDimensions(draft, draft.backgroundUrl.trim() ? 'Enter a valid image URL to detect its dimensions.' : 'Auto will detect dimensions when you add an image URL.');
      return;
    }
    if (draft.backgroundImageSource === draft.backgroundUrl && draft.backgroundImageWidth > 0 && draft.backgroundImageHeight > 0) {
      showImageDimensions(draft);
      return;
    }
    showImageDimensions(draft, 'Reading image dimensions…');
    imageDimensionTimer = setTimeout(() => {
      const probe = new Image();
      probe.onload = () => {
        if (request !== imageDimensionRequest || selected.id !== templateId || draft.backgroundUrl !== $('background-url').value) return;
        draft.backgroundImageWidth = probe.naturalWidth;
        draft.backgroundImageHeight = probe.naturalHeight;
        draft.backgroundImageSource = draft.backgroundUrl;
        showImageDimensions(draft);
        updateWallpaperControls(draft);
        renderOutput();
        // Image measurements belong to the URL edit, not a separate user action.
        histories.get(templateId).current = JSON.stringify(draft);
        persistState();
      };
      probe.onerror = () => {
        if (request !== imageDimensionRequest || selected.id !== templateId || draft.backgroundUrl !== $('background-url').value) return;
        draft.backgroundImageWidth = 0;
        draft.backgroundImageHeight = 0;
        draft.backgroundImageSource = '';
        showImageDimensions(draft, 'Could not read dimensions. Choose a preset or custom ratio.');
        updateWallpaperControls(draft);
        renderOutput();
      };
      probe.src = imageUrl;
    }, 350);
  }

  function defaultDraft(template) {
    const saved = templateDefaults[template.id];
    return saved ? structuredClone(saved) : newDraft(template);
  }

  function previewDocumentHead(draft, activeStyle) {
    const image = Welcome.imageUrl(draft.backgroundUrl);
    const imageSources = image ? 'data: ' + new URL(image).origin : 'data:';
    return '<!doctype html><html><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src ' + imageSources + '; style-src \'unsafe-inline\'"><style>' +
      'body{background-color:white}' + activeStyle.css + roomStyles.global;
  }

  function switchPalette(template, draft, key, previous = palettes[draft.palette]) {
    const saved = template.id === 'signal' ? (templateDefaults.signal ?? newDraft(template)) : undefined;
    Welcome.applyPalette(draft,key,previous[3],{signalDefault:saved,previous});
  }

  function showWelcomeBackground() {
    const draft = drafts[selected.id];
    const colour = Welcome.welcomePalette(draft)[1];
    $('welcome-color').value = colour;
    $('welcome-hex').value = colour.toUpperCase();
    $('welcome-color-reset').disabled = !draft.welcomeBackground;
    if (!mandalaPanel.hidden) showRingControls();
    if (!maker2.panel.hidden) maker2.show();
    if (!printStudio.panel.hidden) printStudio.show();
    if (!glassPanel.hidden) drawGlass();
    if (!stainedPanel.hidden) stainedStudio.draw(draft);
  }

  function setWelcomeBackground(colour) {
    const draft = drafts[selected.id];
    if (colour) draft.welcomeBackground = colour;
    else delete draft.welcomeBackground;
    showWelcomeBackground();
    showPaneColorControls(draft);
    renderOutput();
    save();
  }

  $('welcome-color').oninput = event => setWelcomeBackground(event.target.value);
  $('welcome-hex').oninput = event => {
    const colour = Welcome.textColor('#' + event.target.value.replace(/^#/,''),null);
    if (colour) setWelcomeBackground(colour);
  };
  $('welcome-hex').onblur = () => { $('welcome-hex').value = $('welcome-color').value.toUpperCase(); };
  $('welcome-color-reset').onclick = () => setWelcomeBackground(null);
  $('welcome-image-settings').onclick = () => {
    $('background-settings').scrollIntoView({block:'start'});
    const target = {cafe:'cafe-rain',lantern:'lantern-shape',clockwork:'clockwork-hour',enchanted:'enchanted-cottages',postcard:'postcard-destination',garden:'garden-light',aurora:'aurora-intensity',butterfly:'butterfly-species',autumn:'autumn-fox',signal:'city-time',express:'express-livery',cinema:'backgroundTransparency'}[selected.id] || 'background-artwork';
    $(target).focus({preventScroll:true});
  };

  function palettePicker(focusKey) {
    showWelcomeBackground();
    const picker = $('palettes');
    $('edit-palette').hidden = !Object.hasOwn(customPalettes, drafts[selected.id].palette);
    picker.replaceChildren();
    for (const [key,[name,bg,accent]] of Object.entries(palettes)) {
      const active = key === drafts[selected.id].palette;
      const b = document.createElement('button');
      b.className = 'swatch'; b.type = 'button';
      b.dataset.tip = name + ' — apply these colours to the welcome and palette-aware artwork.';
      b.setAttribute('aria-label',name); b.setAttribute('aria-pressed',String(active));
      b.style.setProperty('--swatch', accent);
      b.style.setProperty('--swatch-bg', bg);
      if (active) { b.innerHTML = icon('check'); $('palette-name').textContent = name; }
      b.onclick = () => {
        const draft = drafts[selected.id];
        switchPalette(selected,draft,key);
        showPaneColorControls(draft);
        palettePicker(key); renderOutput(); save();
      };
      picker.append(b);
      if (key === focusKey) b.focus();
    }
  }
  const paletteDialog = $('palette-dialog');
  const paletteName = $('custom-name');
  let editingKey;
  const colorInputs = paletteRoles.map(({role, label}) => {
    const row = document.createElement('div');
    row.innerHTML = `<label for="custom-${role}">${label}</label>
      <input type="color" id="custom-${role}">
      <input aria-label="${label} hex color" required pattern="#?[a-fA-F0-9]{6}" title="Enter six hex digits, for example #123ABC" spellcheck="false">`;
    const [picker, hex] = row.querySelectorAll('input');
    for (const input of [picker,hex]) input.setAttribute('aria-describedby','palette-contrast');
    picker.oninput = () => {
      hex.value = picker.value.toUpperCase();
      updatePaletteSample();
    };
    hex.oninput = () => {
      if (!hex.validity.valid) return;
      picker.value = '#' + hex.value.replace(/^#/, '');
      updatePaletteSample();
    };
    $('palette-colors').append(row);
    return {picker, hex};
  });

  function updatePaletteSample(input,colour) {
    const [bg, accent, ink, panel] = colorInputs.map(({picker}) => picker === input && colour ? colour : picker.value);
    const sample = $('palette-sample');
    sample.style.backgroundColor = bg;
    sample.style.color = ink;
    sample.querySelector('strong').style.color = accent;
    sample.querySelector('div').style.backgroundColor = panel;
    showPaletteContrast(input,WelcomeContrast.palette(bg,accent,ink,panel));
  }

  function openPalette(edit) {
    const key = drafts[selected.id].palette;
    editingKey = edit ? key : null;
    $('palette-title').textContent = edit ? 'Edit palette' : 'New palette';
    $('delete-palette').hidden = !edit;
    $('palette-note').textContent = edit
      ? 'Changes apply to every draft and saved default using this palette.'
      : 'Save a palette for this application on this device.';
    paletteName.setCustomValidity('');
    paletteName.value = edit ? palettes[key][0] : '';
    colorInputs.forEach(({picker, hex}, i) => {
      picker.value = palettes[key][i + 1];
      hex.value = picker.value.toUpperCase();
    });
    updatePaletteSample();
    paletteDialog.showModal();
    paletteName.select();
  }

  $('new-palette').onclick = () => openPalette(false);
  $('edit-palette').onclick = () => openPalette(true);
  $('cancel-palette').onclick = $('close-palette').onclick = () => paletteDialog.close();
  paletteName.oninput = () => paletteName.setCustomValidity('');

  function updateSharedPalette(key, colors) {
    const previous = palettes[key];
    if (colors) palettes[key] = customPalettes[key] = colors;
    if (!previous) switchPalette(selected,drafts[selected.id],key);
    else for (const t of templates) {
      const replacement = colors ? key : newDraft(t).palette;
      const update = draft => {
        if (draft?.palette === key) switchPalette(t,draft,replacement,previous);
      };
      // Shared palette edits apply to every use, including inactive history.
      // Undoing a text edit must never resurrect a deleted palette.
      const history = histories.get(t.id);
      if (history) {
        const refresh = snapshot => {
          const draft = JSON.parse(snapshot);
          if (draft.palette !== key) return snapshot;
          update(draft);
          return JSON.stringify(draft);
        };
        history.current = refresh(history.current);
        history.undo = history.undo.map(refresh);
        history.redo = history.redo.map(refresh);
      }
      update(drafts[t.id]);
      update(templateDefaults[t.id]);
    }
    if (!colors) {
      delete customPalettes[key];
      delete palettes[key];
    }
    paletteDialog.close();
    const draft = drafts[selected.id];
    showPaneColorControls(draft);
    palettePicker(draft.palette);
    gallery?.refresh();
    renderOutput();
    save();
  }

  $('palette-form').onsubmit = event => {
    event.preventDefault();
    const name = paletteName.value.trim();
    const duplicate = Object.entries(palettes).some(([key, [other]]) =>
      key !== editingKey && other.toLowerCase() === name.toLowerCase());
    if (!name || duplicate) {
      paletteName.setCustomValidity(duplicate ? 'That name is already in use.' : 'Enter a palette name.');
      paletteName.reportValidity();
      return;
    }
    const colors = [name, ...colorInputs.map(({picker}) => picker.value)];
    if (editingKey) return updateSharedPalette(editingKey, colors);
    let index = 1;
    while (Object.hasOwn(customPalettes, 'custom-' + index)) index++;
    const key = 'custom-' + index;
    updateSharedPalette(key, colors);
  };

  $('delete-palette').onclick = () => {
    const key = editingKey;
    confirmAction('Delete palette?', 'Drafts and saved defaults using “' + palettes[key][0] +
      '” will switch to their template’s built-in palette.', 'Delete palette', () => updateSharedPalette(key, null));
  };

  // Reuse the same inputs, listeners and placeholder targets in both editor layouts.
  const paneFields = ['title','body','heading','notes'].map(key => {
    const field = $(key).closest('.field');
    const home = document.createComment(key);
    field.before(home);
    return {field,home,container:$(key === 'title' || key === 'body' ? 'left-copy' : 'right-copy')};
  });
  const tokens = document.querySelector('.tokens');
  const tokenHome = document.createComment('placeholders');
  tokens.before(tokenHome);
  const blockNames = {header:'Header',body:'Welcome message',streams:'Stream links',footer:'Footer'};
  function markerName(draft,key) {
    if (typeof key !== 'number') return draft.editorNames?.[key] ||
      (selected.id === 'postcard' && {header:'Salutation',body:'Postcard note',footer:'Signature'}[key]) || blockNames[key];
    const item = Welcome.sectionsOf(draft)[key];
    return item.sectionEditorName || item.heading.trim() || 'Section ' + (key+1);
  }
  function refreshMarker(row,label) {
    row.firstElementChild.textContent = label;
    row.querySelector('.rename-block').setAttribute('aria-label','Rename “' + label + '” in editor');
    row.querySelector('.delete-section')?.setAttribute('aria-label','Delete section “' + label + '”');
    row.querySelectorAll('.move-block').forEach((arrow,i) => {
      arrow.title = 'Move ' + label + (i ? ' down' : ' up');
      arrow.setAttribute('aria-label',arrow.title);
    });
  }
  function addRename(row,draft,key) {
    const name = row.firstElementChild;
    const pencil = document.createElement('button');
    pencil.type = 'button';
    pencil.className = 'rename-block';
    pencil.innerHTML = icon('pencil');
    pencil.title = 'Rename in the editor only. Clear the name to restore automatic naming.';
    row.append(pencil);
    function rename() {
      clearTimeout(pendingSectionClick);
      if (name.hidden) return;
      const input = document.createElement('input');
      input.className = 'marker-input';
      input.value = name.textContent;
      input.setAttribute('aria-label','Editor name');
      input.title = 'Enter to save, Escape to cancel. Clear to restore automatic naming.';
      name.hidden = true;
      name.after(input);
      function finish(commit) {
        input.onblur = null;
        if (commit) {
          const value = input.value.trim();
          if (typeof key === 'number') {
            const list = Welcome.sectionsOf(draft);
            list[key].sectionEditorName = value;
            Welcome.selectSection(draft,list,draft.activeSection || 0);
          } else draft.editorNames = {...draft.editorNames,[key]:value};
          refreshMarker(row,markerName(draft,key));
          if (typeof key === 'number') showContrast(contrastResults);
          save();
        }
        input.remove();
        name.hidden = false;
      }
      input.onblur = () => finish(true);
      input.onkeydown = event => {
        if (event.isComposing || !['Enter','Escape'].includes(event.key)) return;
        event.preventDefault();
        event.stopPropagation();
        finish(event.key === 'Enter');
        pencil.focus({preventScroll:true});
      };
      input.focus();
      input.select();
    }
    pencil.onclick = rename;
    name.ondblclick = rename;
    refreshMarker(row,markerName(draft,key));
  }
  let pendingSectionClick;
  function showSections(draft) {
    const blocks = $('welcome-blocks');
    clearTimeout(pendingSectionClick);
    blocks.querySelectorAll('.notes-marker,.move-block,.rename-block').forEach(node => node.remove());
    if (selected.layout === 'split') {
      for (const key of ['header','footer']) addRename($('block-'+key).querySelector('.control-group-heading'),draft,key);
      blocks.append($('block-header'),$('block-body'),$('block-notes'),$('block-panes'),$('block-footer'));
      return;
    }
    const list = Welcome.sectionsOf(draft);
    const index = draft.activeSection || 0;
    $('section-fields').hidden = !list.length;
    const order = Welcome.blockOrder(draft,list.length);
    order.forEach((key,i) => {
      const named = typeof key === 'number';
      const block = named ? null : $('block-'+key);
      const row = named ? document.createElement('div') : block.querySelector('.control-group-heading');
      if (named) {
        row.className = 'control-group-heading notes-marker';
        row.dataset.section = key;
        const name = document.createElement('button');
        name.type = 'button';
        name.setAttribute('aria-expanded',String(key === index));
        name.onclick = event => {
          clearTimeout(pendingSectionClick);
          if (key === index || event.detail > 1) return;
          // Keep the label under the pointer during a double-click.
          if (event.detail === 0) editSection('select',key);
          else pendingSectionClick = setTimeout(() => editSection('select',key),300);
        };
        row.append(name);
        blocks.append(row);
        if (key === index) blocks.append($('block-notes'));
      } else blocks.append(block);
      addRename(row,draft,key);
      const label = row.firstElementChild.textContent;
      for (const step of [-1,1]) {
        const arrow = document.createElement('button');
        arrow.type = 'button';
        arrow.className = 'move-block';
        arrow.textContent = step < 0 ? '↑' : '↓';
        arrow.title = 'Move ' + label + (step < 0 ? ' up' : ' down');
        arrow.setAttribute('aria-label',arrow.title);
        const target = i + step;
        arrow.disabled = target < 0 || target >= order.length;
        arrow.onclick = () => {
          [order[i],order[target]] = [order[target],order[i]];
          draft.blockOrder = order;
          showSections(draft);
          renderOutput(); save();
          const moved = named ? blocks.querySelectorAll('.notes-marker')[order.slice(0,target).filter(k => typeof k === 'number').length] : row;
          const arrows = moved.querySelectorAll('.move-block');
          const next = arrows[step < 0 ? 0 : 1];
          (next.disabled ? arrows[step < 0 ? 1 : 0] : next).focus();
        };
        row.append(arrow);
      }
      if (named) {
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'delete-section';
        remove.innerHTML = icon('trash');
        remove.title = 'Delete section and its notes';
        remove.setAttribute('aria-label','Delete section “' + label + '”');
        remove.onclick = () => confirmAction('Delete section?',
          'This will delete “' + markerName(draft,key) + '” and all its notes.',
          'Delete section', () => editSection('remove',key));
        row.append(remove);
      }
    });
    if (!list.length) blocks.append($('block-notes'));
    if (!list.length && ['heading','notes'].includes(activeField)) activeField = 'body';
  }
  function editSection(action,index) {
    const draft = drafts[selected.id];
    const list = Welcome.sectionsOf(draft);
    const from = draft.activeSection || 0;
    const order = Welcome.blockOrder(draft,list.length);
    if (action === 'add') {
      const base = list[from] || Welcome.sectionsOf({...newDraft(selected),noSections:false})[0];
      index = list.length;
      order.splice(list.length ? order.indexOf(from)+1 : order.indexOf('footer'),0,index);
      draft.blockOrder = order;
      list.splice(index,0,{...base,heading:'',sectionEditorName:'',notes:'',sectionVisible:true,
        sectionTextVisible:true,notesVisible:true,notesTextVisible:true});
    } else if (action === 'remove') {
      const removed = index;
      order.splice(order.indexOf(removed),1);
      draft.blockOrder = order.map(key => typeof key === 'number' && key > removed ? key-1 : key);
      list.splice(removed,1);
      index = from > removed ? from-1 : Math.max(0,Math.min(from,list.length-1));
    }
    Welcome.selectSection(draft,list,index);
    loadFields();
    save();
    if (action === 'add') {
      $('heading').focus();
      $('heading').select();
    } else (document.querySelector('.notes-marker [aria-expanded=true]') || $('add-section')).focus({preventScroll:true});
  }
  $('add-section').onclick = () => editSection('add');

  function showStreams(draft) {
    const list = $('stream-list');
    list.replaceChildren();
    const radio = selected.id === 'radio';
    $('block-streams').hidden = $('jump-streams').hidden = !radio;
    if (!radio) return;
    // Keep the first slot available even when only guest links are published.
    const rows = Welcome.streamsOf(draft);
    draft.radioStreams = rows;
    for (const [index,row] of rows.entries()) {
      const slot = $('stream-fields').content.firstElementChild.cloneNode(true);
      const title = index ? 'DJ stream '+index : 'Room stream';
      slot.querySelector('legend').textContent = title;
      const url = slot.elements.namedItem('url');
      const label = slot.elements.namedItem('label');
      const error = slot.querySelector('[role=status]');
      error.id = 'stream-error-'+index;
      url.setAttribute('aria-describedby',error.id);
      const open = slot.querySelector('a');
      open.setAttribute('aria-label','Open '+title+' in a new tab');
      function updateLink() {
        const problem = Welcome.streamError(row);
        error.textContent = problem;
        error.hidden = !problem;
        url.setAttribute('aria-invalid',String(!!problem));
        const href = Welcome.httpUrl(row.url);
        label.placeholder = index ? (href ? new URL(href).host : 'DJ name') : 'Listen live';
        if (href) open.href = href;
        else open.removeAttribute('href');
        open.hidden = !href;
      }
      for (const input of slot.querySelectorAll('input')) {
        const key = input.type === 'checkbox' ? 'checked' : 'value';
        input[key] = row[input.name];
        input.oninput = () => {
          row[input.name] = input[key];
          updateLink();
          renderOutput(); save();
        };
      }
      for (const button of slot.querySelectorAll('button')) {
        const action = button.dataset.action;
        const remove = action === 'remove';
        if (!index && !remove) { button.remove(); continue; }
        const target = index + (action === 'up' ? -1 : 1);
        button.disabled = !remove && (target < 1 || target >= rows.length);
        if (remove) button.innerHTML = icon('trash');
        button.dataset.tip = remove ? (index ? 'Delete ' : 'Clear ') + title : 'Move '+title+' '+action;
        button.setAttribute('aria-label',button.dataset.tip);
        const apply = () => {
          if (remove) {
            if (index) rows.splice(index,1);
            else rows[0] = {};
          } else [rows[index],rows[target]] = [rows[target],rows[index]];
          showStreams(draft);
          renderOutput(); save();
          const moved = list.children[remove ? index : target];
          (moved?.querySelector('[data-action="'+action+'"]:enabled') || moved?.querySelector('[name=url]') || $('add-dj')).focus();
        };
        button.onclick = () => {
          if (!remove || !(row.url || row.label || row.detail)) return apply();
          confirmAction(button.dataset.tip + '?', 'This will remove the stream link, name and details.',
            index ? 'Delete stream' : 'Clear stream', apply);
        };
      }
      updateLink();
      list.append(slot);
    }
  }
  $('jump-streams').onclick = () => {
    $('block-streams').scrollIntoView({block:'start'});
    $('stream-list').querySelector('[name=url]').focus({preventScroll:true});
  };
  $('add-dj').onclick = () => {
    const draft = drafts.radio;
    draft.radioStreams.push({});
    showStreams(draft);
    $('stream-list').lastElementChild.querySelector('[name=url]').focus();
    save();
  };

  function loadFields() {
    const d = drafts[selected.id] ||= newDraft(selected);
    const split = selected.layout === 'split';
    $('split-settings').hidden = !split;
    for (const {field,home,container} of paneFields) {
      if (split) {
        const input = field.querySelector(':scope > input, :scope > textarea');
        input.dataset.tip = input.tagName === 'TEXTAREA' ? 'Each line break is kept. Insert $nick or $channel for the visitor and room names.' : 'The heading scales with the pane text. Change its colour from the toolbar swatch.';
        field.classList.remove('element-muted');
        container.append(field);
      } else {
        home.after(field);
        const input = field.querySelector(':scope > input, :scope > textarea');
        input.dataset.tip = singleTextTips[input.id];
      }
    }
    if (split) $('pane-copy').append(tokens);
    else tokenHome.after(tokens);
    for (const lock in paneLocks) lastPaneEdit[lock] = 'left';
    $('single-size-settings').hidden = split;
    document.querySelectorAll('.single-field-tools').forEach(control => { control.hidden = split; });
    document.querySelectorAll('.split-field-tools').forEach(control => { control.hidden = !split; });
    document.querySelectorAll('.split-transparency-control').forEach(control => { control.hidden = !split; });
    document.querySelectorAll('.single-only').forEach(control => { control.hidden = split; });
    document.querySelectorAll('.split-only').forEach(control => { control.hidden = !split; });
    showStreams(d);
    showSections(d);
    const creator = isArtworkTool(selected);
    $('artwork-background-control').hidden = split || Boolean(fixedArtwork(selected));
    for (const id of ['background-artwork-control','svg-import-control','background-url-control']) {
      $(id).hidden = Boolean(fixedArtwork(selected));
    }
    document.querySelector('[data-wallpaper-ratio="auto"]').hidden = selected.id === 'signal';
    $('welcome-image-settings').hidden = creator;
    $('welcome-image-hint').hidden = creator;
    $('background-heading').textContent = creator ? 'Presentation' : 'Background image';
    $('background-transparency-label').textContent = creator ? 'Artwork transparency' : 'Background image transparency';
    const transparency = $('backgroundTransparency-control');
    transparency.classList.toggle('pane-range',creator);
    if (creator) $('welcome-background').append(transparency);
    else $('background-artwork-control').after(transparency);
    // A template can have built-in formatting without offering a separate preset.
    $('premiere-settings').hidden = !selected.posterName;
    if (selected.posterName) $('premiere-settings').textContent = 'Apply ' + selected.posterName + ' settings';
    showBackgroundControls(d);
    const timetable = selected.layout === 'timetable';
    $('timetable-help').hidden = !timetable;
    if (timetable) $('notes').dataset.tip = 'Use one departure per line. Separate time and destination with | or start a line with * to highlight it.';
    if (timetable) $('notes').setAttribute('aria-describedby', 'timetable-help');
    else $('notes').removeAttribute('aria-describedby');
    $('sectionTransparency-control').hidden = split || Welcome.fillKey(selected,'section') !== 'sectionTransparency';
    showTransparency('sectionTransparency', d.sectionTransparency);
    $('notesTransparency-control').hidden = !['meetup','radio'].includes(selected.id);
    showTransparency('notesTransparency', d.notesTransparency);
    $('welcomeHeaderTransparency-control').hidden = !['meetup','radio'].includes(selected.id);
    showTransparency('welcomeHeaderTransparency', d.welcomeHeaderTransparency);
    $('title-label').textContent = split ? 'Left pane heading' : 'Welcome title';
    $('body-label').textContent = split ? 'Left pane text' : 'Welcome message';
    $('heading-label').textContent = split ? 'Right pane heading' : 'Section heading';
    $('notes-label').textContent = split ? 'Right pane text' : timetable ? 'Departures' : 'Room notes';
    $('notes-hint').hidden = split;
    showBorderControls(d);
    for (const side of Object.keys(colorAreas)) $(side + '-color-target').value = 'TextColor';
    const headerTarget = $('header-color-target');
    headerTarget.options[0].textContent = split ? 'Text' : 'Header label';
    const titleOption = headerTarget.querySelector('[value="HeadingColor"]');
    if (split) titleOption?.remove();
    else if (!titleOption) headerTarget.add(new Option('Welcome title','HeadingColor'),1);
    if (!split) headerTarget.options[1].textContent = 'Welcome title';
    const noteTarget = $('notes-color-target');
    for (const option of [...noteTarget.options]) {
      if (['MarkerColor','HighlightColor','HighlightTextColor'].includes(option.value)) option.remove();
    }
    if (timetable || selected.layout === 'ledger' || selected.id === 'cinema') noteTarget.add(new Option(timetable ? 'Departure times' : 'List numbers','MarkerColor'));
    if (selected.id === 'radio' && d.airwaves) noteTarget.add(new Option('Music notes','MarkerColor'));
    if (selected.markerName) noteTarget.add(new Option(selected.markerName,'MarkerColor'));
    if (timetable) {
      noteTarget.add(new Option('Highlighted background','HighlightColor'));
      noteTarget.add(new Option('Highlighted text','HighlightTextColor'));
    }
    showAlignmentControls(d);
    refreshFormats(d,true);
    for (const area of shadeAreas) {
      $(area + '-shade').hidden = true;
      $(area + '-shade-trigger').setAttribute('aria-expanded','false');
      if (!split) showAreaShade(area,d);
    }
    if (split) {
      showPaneDirections(d);
      $('left-text-visible').checked = d.leftTextVisible;
      $('right-text-visible').checked = d.rightTextVisible;
      d.leftSize ??= Welcome.textSize(d.textSize);
      d.rightSize ??= Welcome.textSize(d.textSize);
      showWallpaperRatioControls(d);
      $('wallpaper-width').value = d.customWallpaperWidth;
      $('wallpaper-height').value = d.customWallpaperHeight;
      $('adapt-pane-layout').checked = d.adaptPaneLayout;
      showSplitSliders(d);
      updateWallpaperControls(d);
      showImageDimensions(d);
      inspectBackgroundImage();
    } else {
      $('frame-width').value = d.customFrameWidth;
      $('frame-height').value = d.customFrameHeight;
      $('welcome-width').value = Welcome.welcomeWidth(d.welcomeWidth);
      $('welcome-width-value').value = Welcome.welcomeWidth(d.welcomeWidth) + '%';
      document.querySelectorAll('[data-frame-ratio]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.frameRatio === d.frameRatio));
      });
      $('custom-frame-dimensions').hidden = d.frameRatio !== 'custom';
    }
    for (const key of fields) $(key).value = d[key];
    updatePaneTextControls(d);
    palettePicker(); renderOutput();
  }
  function showPaneRatio(draft) {
    const {automatic, width, stacked, requested} = paneLayout(draft,selected);
    const sliderWidth = automatic ? width : requested ?? width;
    for (const side of ['left','right']) {
      const slider = $(side + 'Width');
      const percent = stacked ? 100 : side === 'left' ? sliderWidth : 100 - sliderWidth;
      slider.disabled = automatic;
      slider.dataset.tip = automatic
        ? 'Turn off Auto-size panes to adjust the split manually. Your previous widths are saved.'
        : 'Set the ' + side + ' pane’s share of the welcome. The other pane takes the remaining width.' +
          (selected.id === 'signal' ? ' City Lights keeps enough space for both visible panes.' : '');
      slider.max = stacked ? 100 : 99;
      slider.value = percent;
      $(side + 'Width-value').value = percent + '%';
      slider.setAttribute('aria-valuetext', percent + '%' + (requested && !automatic
        ? ' requested, ' + (side === 'left' ? width : 100 - width) + '% in the welcome' : ''));
    }
    $('pane-width-hint').textContent = stacked ? 'Stacked · 100% each' :
      requested ? 'Adjusted to ' + width + '% / ' + (100 - width) + '% to fit text' :
      automatic ? 'Widths follow the wallpaper ratio' : 'Widths always total 100%';
  }
  function showTransparency(key, value) {
    $(key).value = value;
    $(key + '-value').value = value + '%';
    $(key).setAttribute('aria-valuetext', value + '% transparent');
    if (key === 'backgroundTransparency') {
      for (const id of ['screenprint-hidden-hint','bbq-hidden-hint','stained-hidden-hint','cafe-hidden-hint','lantern-hidden-hint','clockwork-hidden-hint','mandala-hidden-hint','mandala2-hidden-hint','glass-hidden-hint','enchanted-hidden-hint','postcard-hidden-hint','garden-hidden-hint','aurora-hidden-hint','butterfly-hidden-hint','autumn-hidden-hint','city-hidden-hint','express-hidden-hint']) $(id).hidden = value !== 100;
    }
  }
  function showPaneLock(draft, lock) {
    const button = $(lock);
    const locked = draft[lock] === true;
    button.setAttribute('aria-pressed', String(locked));
    button.innerHTML = icon(locked ? 'locked' : 'unlocked');
    button.dataset.tip = locked
      ? 'Unlink ' + paneLocks[lock] + ' to adjust each pane separately. Both values stay as they are.'
      : 'Link ' + paneLocks[lock] + ' using the ' + lastPaneEdit[lock] + ' pane’s value. Either side will then change both.';
  }

  function showSliderPair(draft, lock) {
    for (const key of Welcome.sliderPairs[lock]) {
      if (lock === 'sizesLocked') {
        $(key).value = draft[key];
        $(key + '-value').value = draft[key] + ' px';
        $(key).setAttribute('aria-valuetext', draft[key] + ' pixels');
      } else if (lock === 'fadesLocked') showPaneFade(key, draft[key]);
      else showTransparency(key, draft[key]);
      if (lock === 'headerFooterLocked') {
        showAreaShade(key === 'headerTransparency' ? 'header' : 'footer',draft);
        const locked = draft[lock] === true;
        const button = $(key + '-lock');
        button.setAttribute('aria-pressed', String(locked));
        button.innerHTML = icon(locked ? 'locked' : 'unlocked');
        $(key + '-tip').textContent = locked
          ? 'Unlink the header and footer to adjust their transparency separately.'
          : 'Copy this transparency to the other bar and link the header and footer.';
      }
    }
    if (lock !== 'headerFooterLocked') showPaneLock(draft,lock);
  }
  function showSplitSliders(draft) {
    for (const lock in Welcome.sliderPairs) showSliderPair(draft,lock);
  }
  function showAlignmentControls(draft) {
    document.querySelectorAll('[data-alignment-target]').forEach(button => {
      const area = button.dataset.alignmentTarget.replace('Align','');
      button.setAttribute('aria-pressed', String(Welcome.elementFormat(selected,draft,area).align === button.dataset.alignment));
    });
  }
  function showBorderControls(draft) {
    document.querySelectorAll('[data-border-target]').forEach(button => {
      button.setAttribute('aria-pressed', String(draft[button.dataset.borderTarget] === true));
    });
  }
  function showPaneColorControls(draft) {
    for (const [side,area] of Object.entries(colorAreas)) {
      const target = $(side + '-color-target');
      const hideText = isPane(side) && draft[side + 'TextVisible'] === false;
      for (const option of target.options) {
        option.disabled = hideText && ['TextColor','HeadingColor'].includes(option.value);
      }
      if (target.selectedOptions[0]?.disabled || !target.value) target.value = 'BackgroundColor';
      const color = Welcome.paneColor(selected, draft, side, target.value);
      const label = target.selectedOptions[0].textContent.toLowerCase();
      const picker = $(side + '-text-color-popover');
      const hint = picker.querySelector('.pane-color-hint');
      if (side !== 'left' && side !== 'right') {
        hint.textContent = target.value === 'BackgroundColor'
          ? 'Use the gradient button beside the swatch to adjust shading.'
          : target.value === 'BorderColor' ? 'Choosing a color turns on the ' + side + ' border.'
          : 'Changes the ' + label + ' in this ' + side + '.';
      } else hint.textContent = paneColorHints[target.value];
      showColorOptions(side,color,palettes[draft.palette],label);
      const trigger = $(side + '-text-color-trigger');
      trigger.setAttribute('aria-label', 'Choose ' + area.name.toLowerCase() + ' colors, ' + label + ' ' + color);
    }
  }

  function showColorOptions(side, color, palette, label) {
    const picker = $(side + '-text-color-popover');
    $(side + '-text-color').value = color;
    $(side + '-color-hex').value = color.toUpperCase();
    const trigger = $(side + '-text-color-trigger');
    trigger.querySelector('.toolbar-color-swatch').style.backgroundColor = color;
    for (const option of paletteRoles) {
      const paletteColor = palette[option.paletteIndex];
      const button = picker.querySelector('[data-palette-color-role="' + option.role + '"]');
      button.querySelector('.pane-palette-color-swatch').style.backgroundColor = paletteColor;
      button.querySelector('code').textContent = paletteColor.toUpperCase();
      button.setAttribute('aria-label', 'Use ' + option.label.toLowerCase() + ' color from the ' + palette[0] + ' palette, ' + paletteColor);
      button.setAttribute('aria-pressed', String(color.toLowerCase() === paletteColor.toLowerCase()));
      button.dataset.tip = 'Use the palette’s ' + option.label.toLowerCase() + ' colour (' + paletteColor.toUpperCase() + ') for the ' + label + '.';
    }
  }

  function showWallpaperRatioControls(draft) {
    document.querySelectorAll('[data-wallpaper-ratio]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.wallpaperRatio === draft.wallpaperRatio));
    });
  }
  function showBackgroundModeControls(draft) {
    document.querySelectorAll('[data-background-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.backgroundMode === draft.backgroundMode));
    });
  }
  for (const [lock, pair] of Object.entries(Welcome.sliderPairs)) {
    for (const key of pair) {
      $(key).oninput = () => {
        const draft = drafts[selected.id];
        if (lock !== 'headerFooterLocked') lastPaneEdit[lock] = key.startsWith('left') ? 'left' : 'right';
        Welcome.setSliderValue(draft, key, $(key).valueAsNumber);
        showSliderPair(draft, lock);
        if (lock === 'sizesLocked') refreshFormats(draft);
        renderOutput(); save();
      };
      if (lock === 'headerFooterLocked') {
        $(key + '-lock').onclick = () => togglePaneLock(lock,key);
      }
    }
  }

  function togglePaneLock(lock, source) {
    const draft = drafts[selected.id];
    draft[lock] = !draft[lock];
    if (lock === 'directionsLocked') {
      if (draft[lock]) Welcome.setPaneDirection(draft,source,Welcome.paneDirection(draft,source));
      showPaneDirections(draft);
    } else {
      if (draft[lock]) Welcome.setSliderValue(draft,source,draft[source]);
      showSliderPair(draft,lock);
    }
    renderOutput(); save();
  }

  const unlockSizes = $('unlock-sizes');
  unlockSizes.querySelector('form').onsubmit = event => {
    if (event.submitter?.value === 'unlock') togglePaneLock('sizesLocked');
  };
  for (const lock in paneLocks) {
    $(lock).onclick = () => {
      if (lock === 'sizesLocked' && drafts[selected.id].sizesLocked) {
        unlockSizes.showModal();
        return;
      }
      const side = lastPaneEdit[lock];
      const source = lock === 'directionsLocked' ? side : Welcome.sliderPairs[lock][side === 'left' ? 0 : 1];
      togglePaneLock(lock,source);
    };
  }
  document.querySelectorAll('[data-border-target]').forEach(button => {
    button.onclick = () => {
      const key = button.dataset.borderTarget;
      const draft = drafts[selected.id];
      draft[key] = draft[key] !== true;
      showBorderControls(draft);
      showPaneColorControls(draft);
      renderOutput(); save();
    };
  });
  $('backgroundTransparency').oninput = event => {
    const draft = drafts[selected.id];
    draft.backgroundTransparency = event.target.valueAsNumber;
    showTransparency('backgroundTransparency', draft.backgroundTransparency);
    if (selected.posterDefaults || selected.id === 'postcard') {
      refreshFormats(draft);
      showPaneColorControls(draft);
    }
    renderOutput(); save();
  };
  for (const [area,key] of [['section','sectionTransparency'],['header','welcomeHeaderTransparency'],['notes','notesTransparency']]) {
    $(key).oninput = () => {
      changeFill(area,$(key).valueAsNumber);
      renderOutput(); save();
    };
  }
  for (const side of ['left','right']) {
    $(side + 'Width').oninput = event => {
      const value = event.target.valueAsNumber;
      const draft = drafts[selected.id];
      draft.leftPercent = side === 'left' ? value : 100 - value;
      showPaneRatio(draft);
      renderOutput(); save();
    };
  }
  const shadeAreas = Welcome.singleAreas;
  function showAreaShade(area,draft) {
    const key = Welcome.fillKey(selected,area);
    const style = Welcome.areaStyle(selected,draft,area);
    const slider = $(area + 'FillTransparency');
    // Keep the original transparency sliders and their existing links where available.
    slider.parentElement.hidden = key !== slider.id;
    showTransparency(slider.id,style.transparency);
    showPaneFade(area + 'Fade',style.fade);
    for (const button of $(area + 'Direction').children) {
      button.setAttribute('aria-pressed', String(button.value === style.edge));
    }
    $(area + '-shade-trigger').classList.toggle('has-fade',style.fade > 0 && style.transparency < 100);
  }
  function revealFill(area,draft) {
    const key = Welcome.fillKey(selected,area);
    if (key.endsWith('FillTransparency') && draft[key] === undefined) changeFill(area,20);
    showAreaShade(area,draft);
  }
  for (const area of shadeAreas) {
    const toolbar = document.querySelector('[data-pane="' + area + '"]');
    const name = colorAreas[area].name;
    const trigger = document.createElement('button');
    trigger.id = area + '-shade-trigger';
    trigger.type = 'button';
    trigger.className = 'shade-trigger';
    trigger.innerHTML = '<span aria-hidden="true"></span>';
    trigger.setAttribute('aria-label',name + ' shading');
    trigger.dataset.tip = 'Adjust the fade length and direction of the ' + name.toLowerCase() + ' background. Choose its colour with the swatch.';
    $(area + '-text-color-trigger').after(trigger);
    const controls = $('area-shade-template').content.firstElementChild.cloneNode(true);
    controls.id = area + '-shade';
    trigger.setAttribute('aria-controls',controls.id);
    trigger.onclick = () => {
      controls.hidden = !controls.hidden;
      trigger.setAttribute('aria-expanded',String(!controls.hidden));
      $(area + '-text-color-popover').hidden = true;
      $(area + '-text-color-trigger').setAttribute('aria-expanded','false');
    };
    const directions = controls.querySelector('.shade-directions');
    directions.id = area + 'Direction';
    directions.setAttribute('aria-label',name + ' shade direction');
    for (const row of controls.querySelectorAll('.pane-range')) {
      const slider = row.querySelector('input');
      const fade = slider.step === '5';
      slider.id = area + (fade ? 'Fade' : 'FillTransparency');
      slider.dataset.tip = fade ? 'Fade the final portion of the fill to clear. At 0% the fill is uniform.' : 'At 100% the background disappears and the text stays visible.';
      row.querySelector('label').htmlFor = slider.id;
      row.querySelector('output').id = slider.id + '-value';
      row.querySelector('output').htmlFor.value = slider.id;
      slider.setAttribute('aria-label', name + (fade ? ' fade length' : ' background transparency'));
      slider.oninput = () => {
        const draft = drafts[selected.id];
        if (fade) draft[slider.id] = slider.valueAsNumber;
        else changeFill(area,slider.valueAsNumber);
        if (fade && slider.valueAsNumber) revealFill(area,draft);
        else showAreaShade(area,draft);
        renderOutput(); save();
      };
    }
    const reset = controls.querySelector('.shade-reset');
    reset.setAttribute('aria-label','Reset ' + name.toLowerCase() + ' shading');
    reset.dataset.tip = 'Restore the original transparency, fade and direction, keeping your colours. Linked transparency also updates the other bar.';
    reset.onclick = () => {
      const draft = drafts[selected.id];
      const defaults = newDraft(selected);
      for (const key of [area + 'Direction', area + 'Fade']) {
        if (key in defaults) draft[key] = defaults[key];
        else delete draft[key];
      }
      const key = Welcome.fillKey(selected,area);
      const value = defaults[key];
      if (selected.layout === 'split') {
        Welcome.setSliderValue(draft,key,value);
        showSliderPair(draft,'headerFooterLocked');
      } else {
        if (value === undefined && !draft[area+'TransparencyLinked']) delete draft[key];
        else changeFill(area,value ?? 100);
      }
      showAreaShade(area,draft);
      showPaneColorControls(draft);
      renderOutput(); save();
    };
    toolbar.closest('.field').append(controls);
  }
  function showPaneDirections(draft) {
    showPaneLock(draft,'directionsLocked');
    for (const side of ['left','right']) {
      const key = side + 'Direction';
      const direction = Welcome.paneDirection(draft, side);
      for (const choice of $(key).children) {
        choice.setAttribute('aria-pressed', String(choice.value === direction));
      }
    }
  }

  for (const side of ['left','right',...shadeAreas]) {
    const key = side + 'Direction';
    const pane = !shadeAreas.includes(side);
    const edges = ['Left','Right','Top','Bottom','Centre'];
    if (pane) edges.unshift('Auto');
    for (const edge of edges) {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.value = edge.toLowerCase();
      choice.dataset.tip = edge === 'Auto' ? 'Shade from the outside edge towards the other pane. This follows stacked layouts too.' :
        edge === 'Centre' ? 'Keep the strongest shade in the centre and fade equally to the left and right. Set Fade length above 0% to see it.' :
        'Start the shade at the ' + choice.value + ' edge and fade across the background. Set Fade length above 0% to see it.';
      choice.setAttribute('aria-label', edge === 'Auto' ? 'Automatic shade direction' : 'Shade from the ' + choice.value);
      choice.innerHTML = (edge === 'Auto' ? icon('grid') : '<span aria-hidden="true"></span>') + '<small>' + edge + '</small>';
      choice.onclick = () => {
        const draft = drafts[selected.id];
        if (pane) {
          lastPaneEdit.directionsLocked = side;
          Welcome.setPaneDirection(draft, side, choice.value);
          showPaneDirections(draft);
        } else {
          draft[key] = choice.value;
          showAreaShade(side,draft);
        }
        renderOutput(); save();
      };
      $(key).append(choice);
    }
    if (!pane) continue;
    $(side + 'Visible').onclick = () => {
      const draft = drafts[selected.id];
      draft[side + 'Visible'] = draft[side + 'Visible'] === false;
      updatePaneTextControls(draft);
      renderOutput(); save();
    };
  }

  // Share controls between the six single-pane fields and the two split bars.
  // Pane widths, body sizes and visibility keep their existing paired controls.
  const formats = new Map();
  const isPane = area => area === 'left' || area === 'right';
  const formatAreas = () => selected.layout === 'split' ? ['header','left','right','footer'] : shadeAreas;
  function changeFill(area,value) {
    const draft = drafts[selected.id];
    Welcome.setElementValue(selected,draft,area,'Transparency',value);
    for (const target of shadeAreas) {
      const key = Welcome.fillKey(selected,target);
      if (!key.endsWith('FillTransparency')) showTransparency(key,draft[key]);
      showAreaShade(target,draft);
    }
    showPaneColorControls(draft);
  }

  function createFormat(area) {
    const {name,border} = colorAreas[area];
    const pane = isPane(area);
    const toolbar = document.querySelector('[data-pane="' + area + '"]');
    const buttons = toolbar.querySelector('.alignment-buttons');
    const panel = document.createElement('div');
    panel.id = area + '-format';
    panel.className = 'element-format';
    panel.hidden = true;
    const trigger = document.createElement('button');
    trigger.id = area + '-format-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-controls',panel.id);
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-label',name + ' formatting');
    trigger.dataset.tip = 'Adjust type, shadow, spacing, border and layout for the ' + name.toLowerCase() + '.';
    trigger.innerHTML = icon('sliders') + (pane ? ' Format ' + area : '');
    trigger.onclick = () => {
      panel.hidden = !panel.hidden;
      trigger.setAttribute('aria-expanded',String(!panel.hidden));
      if (!panel.hidden && pane) {
        const other = area === 'left' ? 'right' : 'left';
        $(other + '-format').hidden = true;
        $(other + '-format-trigger').setAttribute('aria-expanded','false');
      }
    };
    if (pane) {
      $('pane-format-buttons').append(trigger);
      $('pane-formats').append(panel);
    } else {
      toolbar.classList.add('element-toolbar');
      if (!buttons.querySelector('[data-alignment-target]')) {
        const alignments = document.querySelectorAll('[data-alignment-target="headerAlign"]');
        for (const original of alignments) {
          const button = original.cloneNode(true);
          button.dataset.alignmentTarget = area + 'Align';
          buttons.insertBefore(button,$(area+'-text-color-trigger'));
        }
      }
      $(area+'-text-color-trigger').before(trigger);
      const eye = document.createElement('button');
      eye.id = area+'Visible';
      eye.type = 'button';
      eye.className = 'element-eye';
      eye.setAttribute('aria-label','Show ' + name.toLowerCase());
      eye.onclick = () => {
        const draft = drafts[selected.id];
        draft[eye.id] = draft[eye.id] === false;
        refreshFormats(draft);
        showPaneColorControls(draft);
        renderOutput(); save();
      };
      buttons.append(eye);
      toolbar.closest('.field').append(panel);
    }
    const controls = [];
    const add = (suffix,label,options,tip) => {
      const row = document.createElement('div');
      const caption = document.createElement('label');
      const input = document.createElement(options.choices ? 'select' : 'input');
      input.id = area + suffix;
      input.setAttribute('aria-label',name + ' ' + label.toLowerCase());
      input.dataset.tip = tip;
      caption.htmlFor = input.id;
      caption.textContent = label;
      row.append(caption,input);
      if (options.choices) {
        input.className = 'editor-select';
        for (const [value,text] of Object.entries(options.choices)) input.add(new Option(text,value));
      } else if (options.toggle) {
        row.className = 'format-check';
        input.type = 'checkbox';
        row.prepend(input);
      } else {
        row.className = 'pane-range';
        input.type = 'range';
        input.min = options.min;
        input.max = options.max;
        input.step = options.step || 1;
        const output = document.createElement('output');
        output.htmlFor.value = input.id;
        output.id = input.id + '-value';
        caption.append(output);
      }
      controls.push({suffix,input,row});
      panel.append(row);
      input.oninput = () => {
        const draft = drafts[selected.id];
        const value = options.toggle ? input.checked : options.choices ? input.value : input.valueAsNumber;
        if (suffix === 'Size') Welcome.setElementValue(selected,draft,area,'Size',value);
        else if (suffix.endsWith('Linked')) {
          const kind = suffix.replace('Linked','');
          draft[input.id] = value;
          const peer = formatAreas().find(other => other !== area && draft[other+suffix]);
          if (value && peer) {
            if (kind === 'Size') draft[area+'Size'] = Welcome.elementFormat(selected,draft,peer).size;
            else changeFill(area,Welcome.areaStyle(selected,draft,peer).transparency);
          }
        } else {
          if (value === -1) delete draft[input.id];
          else draft[input.id] = value;
          if (suffix === 'BorderWidth' || suffix === 'BorderStyle') {
            draft[border] = true;
            showBorderControls(draft);
          }
        }
        refreshFormats(draft);
        showPaneColorControls(draft);
        renderOutput(); save();
      };
    };
    const toggle = {toggle:true};
    const shadows = {choices:{inherit:'Template',auto:'Auto',light:'Light',dark:'Dark',off:'Off'}};
    if (pane) {
      add('HeadingVisible','Show heading',toggle,'Hide just the heading without deleting it.');
      add('BodyVisible','Show message',toggle,'Hide just the message without deleting it.');
      add('HeadingSize','Heading size',{min:10,max:36},'Set an independent heading size. Reset formatting to follow the pane text size again.');
      add('HeadingShadow','Heading shadow',{choices:{...shadows.choices,inherit:'Follow pane'}},'Override the text shadow for the heading alone.');
      add('HeadingAlign','Heading alignment',{choices:{inherit:'Follow pane',left:'Left',center:'Centre',right:'Right',justify:'Justify'}},'Override the pane alignment for its heading.');
    } else {
      add('TextVisible','Show text',toggle,'Hide the words while retaining the fill and border. The eye removes the whole element.');
      add('SizeLinked','Link text size',toggle,'Match other elements with Link text size checked. Unlink to keep the current size.');
      add('Size','Text size',{min:10,max:36},'Adjust the size of this text in pixels.');
      add('Width','Width',{min:40,max:100,step:5},'Set the width within the available space.');
      add('Position','Position',{choices:{left:'Left',center:'Centre',right:'Right'}},'Place a narrower block within the available space, independently of text alignment.');
      add('TransparencyLinked','Link transparency',toggle,'Match transparency with other checked elements. Their colours and fade directions stay independent.');
    }
    add('Shadow','Text shadow',shadows,'Auto chooses light or dark from this text colour. Template keeps the original shadow.');
    add('Padding',area === 'notes' ? 'List padding' : 'Padding',{min:-1,max:32},'Space inside this area. Reset formatting to restore the template spacing.');
    add('Gap',pane ? 'Heading gap' : 'Space above',{min:-1,max:40},'Adjust the vertical gap in pixels.');
    add('BorderStyle','Border style',{choices:{solid:'Solid',dashed:'Dashed',dotted:'Dotted',double:'Double'}},'Choosing a style enables the border. Double lines need at least 3 pixels.');
    add('BorderWidth','Border thickness',{min:1,max:8},'Set the border thickness in pixels and turn it on.');
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'format-reset';
    reset.textContent = 'Reset formatting';
    reset.dataset.tip = 'Restore layout, type, spacing and border settings for this area. Keep your colours, shading and text.';
    reset.onclick = () => {
      const draft = drafts[selected.id];
      const defaults = newDraft(selected);
      for (const key of [...controls.map(c=>c.input.id),area+'Align',border]) {
        if (key in defaults) draft[key] = defaults[key];
        else delete draft[key];
      }
      showBorderControls(draft);
      showAlignmentControls(draft);
      showPaneColorControls(draft);
      refreshFormats(draft);
      renderOutput(); save();
    };
    panel.append(reset);
    formats.set(area,{controls,panel,trigger});
  }
  function refreshFormats(draft,close = false) {
    const active = formatAreas();
    for (const [area,{controls,panel,trigger}] of formats) {
      if (close) {
        panel.hidden = true;
        trigger.setAttribute('aria-expanded','false');
      }
      if (!active.includes(area)) continue;
      const style = Welcome.elementFormat(selected,draft,area);
      const split = selected.layout === 'split';
      if (!isPane(area)) {
        const eye = $(area+'Visible');
        eye.setAttribute('aria-pressed',String(style.visible));
        eye.innerHTML = icon(style.visible ? 'eye' : 'eyeOff');
        eye.dataset.tip = (style.visible ? 'Hide ' : 'Restore ') + colorAreas[area].name.toLowerCase() + ' without deleting its contents.';
        eye.closest('.field').classList.toggle('element-muted',!style.visible || !style.showText);
      }
      for (const {input,suffix,row} of controls) {
        const value = draft[input.id];
        if (suffix === 'Size') input.max = selected.maxTextSize ?? 36;
        if (suffix === 'TransparencyLinked') row.hidden = split;
        if (suffix === 'Gap' && area === 'header') {
          const label = split ? 'Space below' : 'Space above';
          row.querySelector('label').firstChild.textContent = label;
          input.setAttribute('aria-label','Header ' + label.toLowerCase());
        }
        if (input.type === 'checkbox') {
          input.checked = suffix.endsWith('Linked') ? value === true : value !== false;
        } else if (input.type === 'range') {
          const prop = suffix[0].toLowerCase() + suffix.slice(1);
          const n = suffix === 'HeadingSize' ? value : style[prop];
          const auto = n == null;
          if (suffix === 'BorderWidth') input.min = style.borderStyle === 'double' ? 3 : 1;
          input.value = auto ? (suffix === 'HeadingSize' ? Math.round(style.size*1.3) : -1) : n;
          const label = auto ? 'Template' : n + (suffix === 'Width' ? '%' : ' px');
          $(input.id+'-value').value = label;
          input.setAttribute('aria-valuetext',label);
        } else {
          input.value = ['HeadingAlign','HeadingShadow'].includes(suffix)
            ? (value || 'inherit') : style[suffix[0].toLowerCase()+suffix.slice(1)];
          if (suffix === 'Position') input.disabled = style.width === 100;
        }
      }
    }
  }
  for (const area of Object.keys(colorAreas)) createFormat(area);

  const singleTextTips = {
    title:'The main greeting. Use $nick to address each visitor by name.',
    body:'Write the welcome message here. Line breaks are preserved when you export.',
    heading:'Add a heading above the notes. Clear it to leave the notes unlabelled.',
    notes:'Enter one note per line. Empty lines are skipped.'
  };
  const editorTips = {
    'new-palette':'Start with the current palette and save your own colours.',
    'edit-palette':'Edit this custom palette. Changes apply to other drafts using it too.',
    'welcome-width':'Set how much of the room width the welcome occupies. Narrower welcomes stay centred.',
    'artwork-background':'Use this template’s own illustration. Selecting it replaces a custom background.',
    'background-artwork':'Choose an embedded illustration. A scene sits behind the greeting on single-pane templates. Backdrops fill the welcome.',
    'city-time':'Change the light across the sky, skyline and river while keeping your palette.',
    'city-phase':'Choose a full moon or crescent, or hide the moon and its reflection.',
    'city-train':'Show the express crossing the viaduct.',
    'city-boat':'Show the ferry, its wake and reflected lights.',
    'reset-city':'Restore the blue hour sky, full moon, train and ferry. Keep your colours and text.',
    'cafe-rain':'Set the number and brightness of raindrops on the glass. At zero the rain has stopped and the street is still wet.',
    'cafe-glow':'Dim the two brass lamps and the light they cast on the counter. At zero they are off.',
    'cafe-view':'Choose a midnight view. Set the rain on the glass separately.',
    'cafe-counter':'Choose a place setting. A brass stand makes room for the cup when the cat is asleep.',
    'cafe-mug':'Choose a cup and matching saucer for the counter.',
    'cafe-steam':'Show curls of steam above the coffee.',
    'cafe-cat':'Make room for a sleeping ginger tabby beside the cup.',
    'reset-cafe':'Restore the street, plant and candle, rain, lamps, jade cup, steam and sleeping cat. Keep your greeting, palette and layout.',
    'lantern-shape':'Choose round, tall or diamond-shaped paper lanterns.',
    'lantern-colour':'Change the hanging lanterns and the glow of the floating lanterns.',
    'lantern-moon':'Choose a full, half or crescent moon, or hide the moon and its reflection.',
    'lantern-blossoms':'Dress the branches in cherry blossom and scatter petals over the river.',
    'lantern-floats':'Show floating lanterns and their trails of light on the river.',
    'lantern-texture':'Choose still water, gentle ripples or a breeze that breaks the reflections into shorter glints.',
    'lantern-reflection':'Adjust the light on the water. At 0% the moon, windows and lanterns stay lit.',
    'lantern-density':'Choose 3, 10 or 16 floating lanterns. Switching them off keeps your choice.',
    'reset-lantern':'Restore red round lanterns, a full moon, blossoms and ten floating lights on gentle ripples at 80% reflected light. Keep your words, palette and layout.',
    'enchanted-cottages':'Light the whole village, keep two neighbours or leave one cottage at the top of the path.',
    'enchanted-caps':'Pick a cap colour or let the roofs follow the palette accent.',
    'enchanted-fireflies':'Turn the firefly glow up, soften it or hide the lights. The lanterns stay lit.',
    'enchanted-owl':'Hide the owl beside the cottages or in the ferns, or let it fly away.',
    'enchanted-waterfall':'Show the two cascades and the bright pool below them.',
    'enchanted-rabbit':'Let a rabbit peek out beside the path.',
    'reset-enchanted':'Restore the berry village, bright fireflies, owl, rabbit and waterfall. Keep your text, palette and layout.',
    'postcard-destination':'Travel to the Amalfi Coast, Santorini, Mount Fuji, the Moon or Palm Cove.',
    'postcard-paper':'Write on warm ivory, ruled blue paper or vintage kraft. The palette tints the stock.',
    'postcard-stamp':'Choose a miniature illustration for the perforated stamp, or leave it off.',
    'postcard-postmark':'Cancel the stamp with a coastal seal or a paper plane. Choose No postmark for a fresh stamp.',
    'postcard-hand':'Choose the lettering for the salutation, note and signature. Available fonts vary by device.',
    'postcard-border':'Frame the card with alternating red and blue stripes.',
    'postcard-boat':'Show the sailboat, its wake and the reflection on the water.',
    'postcard-moonBase':'Show the Space Eggs terminal, launch tower and polished rocket.',
    'postcard-moonDiner':'Show the WcDonald’s drive-through, its golden W and the astronaut’s hot chips.',
    'postcard-moonVehicle':'Park a lunar pickup on the Moon, turn it into a wedge of cheese or leave the tracks clear.',
    'postcard-moonNote':'Choose a note from Sincere to Peak Dad. You can edit every word in Postcard note.',
    'reset-postcard':'Bring back the Amalfi Coast, sailboat, air mail stripes, ivory paper, lighthouse and coastal postmark. Keep your words and layout.',
    'aurora-intensity':'Show bright or soft northern lights, or keep just the night sky.',
    'aurora-colour':'Choose the colour of the curtains of light and their reflection in the fjord.',
    'aurora-moon':'Choose a crescent, a full moon or a moonless sky.',
    'aurora-sky':'Add shooting stars or falling snow, or keep the stars alone.',
    'aurora-shore':'Light the cabins, darken the windows or leave the shore to the pines.',
    'aurora-boat':'Show the fishing boat and its reflection.',
    'shuffle-aurora':'Try another combination of light, sky and shoreline.',
    'reset-aurora':'Restore the green aurora, crescent, shooting stars, lit cabins and fishing boat. Keep your text, palette and layout.',
    'clockwork-hour':'Set the short hand on the twelve-hour dial.',
    'clockwork-minute':'Set the long hand. The hour hand advances with the minutes.',
    'clockwork-face':'Change the dial markings and keep the hands at the same time.',
    'clockwork-finish':'Change the metal on the watch, wheels and fittings.',
    'clockwork-gears':'Arrange the exposed gears around the pocket watch.',
    'clockwork-main':'Light the large amber bulb.',
    'clockwork-pilot':'Light the small bulb beside the pressure gauges.',
    'reset-clockwork':'Return to the original face at 10:10, polished brass, the wheel train and both bulbs lit. Keep your words, palette and layout.',
    'autumn-fox':'Choose a fox pose or leave the clearing open.',
    'autumn-coat':'Choose a natural coat or borrow the accent from your palette.',
    'autumn-scarf':'Add a striped scarf. It tucks out of sight when the fox curls up.',
    'autumn-fall':'Choose still air, a few falling leaves or a flurry.',
    'autumn-light':'Choose the light from cool morning to moonlight.',
    'autumn-grove':'Frame the clearing with maples, birches, evergreens or mixed trees.',
    'autumn-trail':'Follow the trail, cross a brook on stepping stones or leave a mossy glade.',
    'autumn-left':'Grow mushrooms, berries, asters, ferns or grass on the left.',
    'autumn-right':'Choose what grows on the right, independently of the left.',
    'autumn-beams':'Let shafts of light reach the forest floor.',
    'autumn-mist':'Soften the distant trees with mist.',
    'autumn-owl':'Perch an owl on the left branch.',
    'autumn-hare':'Add a hare at the edge of the clearing.',
    'autumn-fireflies':'Scatter points of light through the trees.',
    'quiet-autumn':'Remove the owl, hare and fireflies and keep your centrepiece.',
    'shuffle-autumn':'Try another mix of fox, woods, light and visitors.',
    'reset-autumn':'Restore the sunlit clearing without a fox or visitors. Keep your colours, layout and words.',
    'butterfly-species':'Choose the shape and markings of the main wings, or leave the centre open.',
    'butterfly-colour':'Recolour the centrepiece alone. The smaller butterflies keep their natural colours.',
    'butterfly-rotation':'Turn the centrepiece up to 180° in either direction. Zero points straight up.',
    'butterfly-light':'Choose sunrise, daylight, sunset, moonlight or the northern lights.',
    'butterfly-valley':'Look across waterfalls, a still lake or a meadow.',
    'butterfly-left':'Plant the left bank with wildflowers or leave it green.',
    'butterfly-right':'Plant the right bank independently of the left.',
    'butterfly-flight':'Choose a number or pick Say Hello to My Little Friends to show as many butterflies as your scene and message allow.',
    'butterfly-visitor-type':'Choose one species for all the smaller visitors or try a mixture.',
    'butterfly-flight-size':'Bring the flying butterflies closer. The centrepiece stays the same size.',
    'butterfly-bee-size':'Bring both bees closer to the foreground.',
    'butterfly-bird-size':'Bring the hummingbird closer. A centrepiece leaves less room for its wings.',
    'butterfly-firefly-size':'Enlarge the fireflies and their golden glow together.',
    'randomise-butterfly':'Try new positions and sizes for the visitors you have turned on. Keep your butterfly type, number and scenery.',
    'butterfly-bees':'Add two striped bees over the flowers.',
    'butterfly-bird':'Show a hummingbird over the flowers.',
    'butterfly-fireflies':'Light up the banks with golden fireflies.',
    'butterfly-pollen':'Scatter light and pollen through the air.',
    'quiet-butterfly':'Keep the centrepiece and remove all the smaller visitors.',
    'shuffle-butterfly':'Try another combination of wings, plants, visitors and light.',
    'garden-light':'Choose sunrise, blue sky, sunset or a moonlit night.',
    'garden-view':'Look past the arch to a cottage, a windmill or an open meadow.',
    'garden-open':'Swing both iron gates open along the path.',
    'garden-lamps':'Light the two gate lanterns and the cottage windows.',
    'garden-arch':'Train roses, wisteria or ivy over the arch, or show the bare ironwork.',
    'garden-iron':'Choose the ironwork on both leaves of the gate. Try each pattern open and closed.',
    'garden-left':'Plant the bed on the left of the path.',
    'garden-right':'Plant the bed on the right of the path.',
    'garden-butterflies':'Show a blue butterfly above the far hedge.',
    'garden-bees':'Add three bees above the left flower bed.',
    'garden-swallows':'Show three swallows in the sky.',
    'garden-dragonflies':'Add a turquoise dragonfly over the right bed.',
    'garden-fireflies':'Scatter points of golden light around the path.',
    'quiet-garden':'Remove just the flying visitors.',
    'shuffle-garden':'Try a random garden. Keep your colours, words and formatting.',
    'reset-garden':'Bring back the sunrise garden with climbing roses. Keep your colours, words and formatting.',
    'express-livery':'Change the paint on the locomotive, tender and coaches. The wheels stay steel.',
    'express-number':'Show up to 5 digits on the tender behind the cab. Leading zeros stay. Clear to hide the number. The platform in your text stays separate.',
    'express-phase':'Choose a moon phase or hide the moon and its reflection on the lake.',
    'express-steam':'Show the plume of steam and sparks above the engine.',
    'express-lights':'Light the station clock, village windows and lakeside path.',
    'express-aurora':'Show the northern lights above the mountain pass.',
    'express-snow':'Add still flakes of snow across the valley.',
    'reset-express':'Restore the original train, moon, steam, lights and snowfall for this template. Keep your palette, text, departures and layout.',
    backgroundTransparency:'Fade the artwork without fading the text. At 100% the exported welcome omits the image.',
    textShadow:'Auto picks a contrasting shadow based on the body text colour. Choose Light or Dark to override it.',
    'background-svg-file':'Embed a standalone SVG up to 45 KB. The image counts towards the HTML limit.',
    'clear-background-svg':'Remove the imported vector image from this draft.',
    'background-url':'Existing wallpaper link. Choose an SVG to replace it.',
    label:'A short label at the top of the welcome. Use $channel to include the room name.',
    footer:'A closing line below the welcome. Clear this field to omit the footer.',
    headerTransparency:'Fade the header background to reveal the artwork. The header text stays visible.',
    footerTransparency:'Fade the footer background without fading the closing line.',
    welcomeHeaderTransparency:'Let more of the artwork show through the header while keeping the lettering solid.',
    sectionTransparency:'Fade the panel behind the section heading and notes.',
    notesTransparency:'Fade the background behind the room notes without changing the text colour.',
    theme:'Simulate a Filetopia room theme. This changes the preview only.',
    preset:'Preview a visitor’s personal preset. Choose Use room theme to remove the override.',
    'preview-width':'Try a room width in pixels to check how long lines wrap. This does not change the exported width.',
    'preview-fit':'Resize the preview to fit the available panel width.',
    'view-preview':'See the welcome with sample visitor and room names.',
    'view-html':'Inspect the generated HTML with the original Filetopia placeholders.',
    'html-meter':'Tracks the whole welcome, including HTML, embedded images and SVGs, against the 60,000-unit limit.',
    'bytes-meter':'Counts the UTF-8 bytes in the complete room HTML, including embedded images and SVGs. The limit is 60,000 bytes.',
    'text-meter':'Tracks the message after Filetopia strips HTML tags. The limit is 10,000 units.'
  };
  for (const [id,tip] of Object.entries(editorTips)) $(id).dataset.tip = tip;
  for (const input of document.querySelectorAll('#custom-frame-dimensions input, #custom-wallpaper-dimensions input')) {
    input.dataset.tip = 'The width and height together set the aspect ratio. The welcome still scales to the room.';
  }
  for (const button of document.querySelectorAll('[data-token]')) {
    const name = button.dataset.token === '$nick' ? 'visitor’s nickname' : 'room name';
    button.dataset.tip = 'Insert the ' + name + ' at the cursor in the last text field you selected.';
  }
  for (const button of document.querySelectorAll('[data-wallpaper-ratio],[data-frame-ratio]')) {
    const ratio = button.dataset.wallpaperRatio || button.dataset.frameRatio;
    if (ratio === 'auto') {
      button.dataset.tip = button.dataset.wallpaperRatio
        ? 'Use the linked image’s dimensions when available. Otherwise use 16:9.'
        : 'Let the message determine the welcome height.';
    } else {
      button.dataset.tip = (ratio === 'custom' ? 'Enter your own width and height' : 'Use a ' + ratio + ' ratio') +
        (button.dataset.wallpaperRatio ? ' for the wallpaper and automatic pane layout.' : ' to set the minimum welcome height.');
    }
  }
  for (const button of document.querySelectorAll('[data-alignment-target]')) {
    const area = button.dataset.alignmentTarget.replace('Align','');
    const subject = ['left','right'].includes(area) ? 'the ' + area + ' pane’s heading and message' : 'the ' + area;
    button.dataset.tip = button.dataset.alignment === 'justify'
      ? 'Spread words in ' + subject + ' across each full line. Narrow areas may leave large gaps.'
      : 'Align ' + subject + ' to the ' + button.dataset.alignment + '.';
  }
  for (const button of document.querySelectorAll('[data-border-target]')) {
    const area = button.dataset.borderTarget.slice(6).replace('Pane',' pane').toLowerCase();
    button.dataset.tip = 'Toggle a border around the ' + area + '.';
  }
  for (const button of document.querySelectorAll('main button[title]')) {
    button.dataset.tip ||= button.title;
    button.removeAttribute('title');
  }

  const paneTip = $('pane-tip');
  $('adapt-pane-layout').dataset.tip = 'Use the wallpaper ratio to choose widths. Square and portrait layouts stack the panes. When dimensions are unknown, the preview uses a 60/40 split. Turn off Auto-size to set widths manually.';
  $('show-pane-preview').dataset.tip = 'Show a compact view of both panes. This leaves the main preview and export unchanged.';
  $('show-pane-preview').onchange = () => {
    renderOutput();
    save();
  };
  for (const side of ['left','right']) {
    $(side + '-text-visible').dataset.tip = 'Show the heading and message. Clear to keep the pane’s shade and border without its text.';
    $(side + 'Size').dataset.tip = 'Set the body text in pixels. The pane heading scales with it. The header and footer keep their own size.';
    $(side + 'Transparency').dataset.tip = 'Reveal more artwork without fading the words. At 100% the pane fill disappears.';
    $(side + 'Fade').dataset.tip = 'Choose how much of the pane fades to clear. At 0% the colour is uniform. At 100% the gradient spans the whole pane.';
    $(side + '-text-color-trigger').dataset.tip = 'Choose colours for the body text, heading, background or border.';
    $(side + '-text-color').dataset.tip = 'Pick a custom colour for the selected part of this pane.';
  }
  let tipTimer;
  let tipTarget;
  let keyboardTip = false;
  function hideTip() {
    clearTimeout(tipTimer);
    tipTarget = null;
    keyboardTip = false;
    paneTip.hidden = true;
  }

  function positionTip() {
    const rect = tipTarget.getBoundingClientRect();
    if (!rect.height || rect.bottom <= 0 || rect.top >= innerHeight) return hideTip();
    const left = rect.left + (rect.width - paneTip.offsetWidth) / 2;
    const top = rect.top > paneTip.offsetHeight + 12 ? rect.top - paneTip.offsetHeight - 8 : rect.bottom + 8;
    paneTip.style.left = Math.max(8, Math.min(left, innerWidth - paneTip.offsetWidth - 8)) + 'px';
    paneTip.style.top = Math.max(8, Math.min(top, innerHeight - paneTip.offsetHeight - 8)) + 'px';
  }

  function requestTip(event) {
    const target = event.target.closest('[data-tip],label');
    const control = target?.control || target;
    if (!control?.dataset.tip || (event.type === 'pointerover' && target === tipTarget)) return;
    hideTip();
    tipTarget = target;
    keyboardTip = event.type === 'focusin';
    control.setAttribute('aria-description', control.dataset.tip);
    tipTimer = setTimeout(() => {
      paneTip.textContent = control.dataset.tip;
      paneTip.hidden = false;
      positionTip();
    }, 400);
  }
  document.addEventListener('pointerover',requestTip);
  document.addEventListener('focusin',requestTip);
  document.addEventListener('pointerout',event => {
    if (!keyboardTip && tipTarget && !tipTarget.contains(event.relatedTarget)) hideTip();
  });
  for (const type of ['focusout','pointerdown','input','click','keydown']) {
    document.addEventListener(type,hideTip);
  }
  // Moving focus can scroll the editor before the tooltip appears.
  window.addEventListener('scroll',() => {
    if (!keyboardTip) hideTip();
    else if (!paneTip.hidden) positionTip();
  },true);
  window.addEventListener('resize',hideTip);

  function updatePlaceholderButtons() {
    for (const button of document.querySelectorAll('[data-token]')) {
      button.disabled = $(activeField).disabled;
    }
  }

  function updatePaneTextControls(draft) {
    refreshFormats(draft);
    showPaneColorControls(draft);
    for (const [side, heading, body] of [['left','title','body'], ['right','heading','notes']]) {
      const invisible = selected.layout === 'split' && draft[side + 'Visible'] === false;
      const hidden = invisible || (selected.layout === 'split' && draft[side + 'TextVisible'] === false);
      const eye = $(side + 'Visible');
      eye.innerHTML = icon(invisible ? 'eyeOff' : 'eye');
      eye.setAttribute('aria-pressed', String(!invisible));
      eye.dataset.tip = invisible ? 'Show the pane again with its saved settings.' :
        'Hide text, border and shading. The other pane keeps its width and the artwork shows through.';
      $(side + '-text-visible').disabled = invisible;
      $(side + 'Size').disabled = hidden;
      $(side + 'Transparency').disabled = invisible;
      $(side + 'Fade').disabled = invisible;
      for (const choice of $(side + 'Direction').children) choice.disabled = invisible;
      for (const key of [heading, body]) {
        $(key).disabled = hidden;
        $(key + '-field-label').classList.toggle('text-hidden', hidden);
      }
      const picker = $(side + '-text-color-trigger').closest('.pane-color-picker');
      for (const control of picker.querySelectorAll('input, select, button:not(.pane-eye)')) {
        control.disabled = control.hasAttribute('data-alignment-target') ? hidden : invisible;
      }
      if (hidden) {
        $(side + '-text-color-popover').hidden = true;
        $(side + '-text-color-trigger').setAttribute('aria-expanded', 'false');
      }
    }
    updatePlaceholderButtons();
  }

  for (const [key,id] of [['leftTextVisible','left-text-visible'],['rightTextVisible','right-text-visible']]) {
    $(id).onchange = () => {
      const draft = drafts[selected.id];
      draft[key] = $(id).checked;
      updatePaneTextControls(draft);
      renderOutput(); save();
    };
  }
  function positionColorPicker() {
    const box = document.querySelector('.pane-color-popover:not([hidden])');
    if (!box) return;
    const anchor = box.closest('.pane-color-picker').getBoundingClientRect();
    // The editor panel clips its children even when the screen has more room.
    const panel = box.closest('.panel').getBoundingClientRect();
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop ?? 0;
    const bottom = top + (viewport?.height ?? window.innerHeight);
    const above = anchor.top - Math.max(top, panel.top) - 16;
    const below = Math.min(bottom, panel.bottom) - anchor.bottom - 16;
    const fullHeight = box.scrollHeight + box.offsetHeight - box.clientHeight;
    const openAbove = below < fullHeight && above > below;
    box.classList.toggle('opens-above', openAbove);
    box.style.maxHeight = Math.max(0, Math.floor(openAbove ? above : below)) + 'px';
  }
  window.addEventListener('scroll', positionColorPicker, {passive:true});
  window.addEventListener('resize', positionColorPicker);
  window.visualViewport?.addEventListener('resize', positionColorPicker);
  window.visualViewport?.addEventListener('scroll', positionColorPicker);

  function bindColorPicker(side, setColor, refresh) {
    const trigger = $(side + '-text-color-trigger');
    const popover = $(side + '-text-color-popover');
    const colorInput = $(side + '-text-color');
    const hex = $(side + '-color-hex');
    const reset = popover.querySelector('.pane-color-reset');
    hex.dataset.tip = 'Enter six hexadecimal digits, for example #123ABC.';
    reset.dataset.tip = 'Restore the selected colour and follow future palette changes.';
    trigger.onclick = event => {
      const open = popover.hidden;
      document.querySelectorAll('.pane-color-picker').forEach(picker => {
        picker.querySelector('.pane-color-popover').hidden = true;
        picker.querySelector('.toolbar-color-trigger').setAttribute('aria-expanded', 'false');
      });
      if (open) {
        refresh();
        popover.hidden = false;
        popover.scrollTop = 0;
        positionColorPicker();
        trigger.setAttribute('aria-expanded', 'true');
        if (event.detail === 0) popover.querySelector('select')?.focus({preventScroll:true});
      }
    };
    colorInput.oninput = () => setColor(colorInput.value);
    hex.oninput = () => {
      const color = Welcome.textColor('#' + hex.value.replace(/^#/, ''), null);
      if (color) setColor(color);
    };
    hex.onblur = () => { hex.value = colorInput.value.toUpperCase(); };
    reset.onclick = () => setColor(null);
    for (const option of paletteRoles) {
      const button = popover.querySelector('[data-palette-color-role="' + option.role + '"]');
      button.onclick = () => setColor(palettes[drafts[selected.id].palette][option.paletteIndex]);
    }
  }

  for (const [side,area] of Object.entries(colorAreas)) {
    const trigger = $(side + '-text-color-trigger');
    const target = $(side + '-color-target');
    const colorInput = $(side + '-text-color');
    target.dataset.tip = 'Choose which part of the ' + area.name.toLowerCase() + ' to recolour.';
    trigger.dataset.tip ||= 'Choose colours for the ' + side + ' text, background or border.';
    colorInput.dataset.tip ||= 'Pick a custom colour for the selected part of the ' + side + '.';
    function setColor(color) {
      const draft = drafts[selected.id];
      const field = side === 'title' && target.value === 'TextColor' ? 'headerHeadingColor' : side + target.value;
      if (color === null) {
        delete draft[field];
      } else {
        draft[field] = color;
        if (target.value === 'BackgroundColor' && shadeAreas.includes(side)) revealFill(side,draft);
        if (target.value === 'BorderColor') {
          draft[area.border] = true;
          showBorderControls(draft);
        }
      }
      showPaneColorControls(draft);
      renderOutput(); save();
    }
    target.onchange = () => {
      showPaneColorControls(drafts[selected.id]);
      showAreaContrast(side);
      positionColorPicker();
    };
    bindColorPicker(side,setColor,() => showPaneColorControls(drafts[selected.id]));
  }
  document.addEventListener('click', event => {
    const activePicker = event.target.closest('.pane-color-picker');
    document.querySelectorAll('.pane-color-picker').forEach(picker => {
      if (picker === activePicker) return;
      picker.querySelector('.pane-color-popover').hidden = true;
      picker.querySelector('.toolbar-color-trigger').setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.pane-color-picker').forEach(picker => {
      const popover = picker.querySelector('.pane-color-popover');
      popover.hidden = true;
      const trigger = picker.querySelector('.toolbar-color-trigger');
      trigger.setAttribute('aria-expanded', 'false');
      if (popover.contains(event.target)) trigger.focus({preventScroll:true});
    });
  });
  function showPaneFade(key, value) {
    const fade = Welcome.paneFade(value);
    const label = fade ? fade + '%' : 'Off';
    $(key).value = fade;
    $(key + '-value').value = label;
    $(key).setAttribute('aria-valuetext', label);
  }

  let applyingCard = false;
  $('textShadow').onchange = event => {
    // The 906 host dispatches a synthetic change during its Apply callback.
    // Wait for the return value before committing an untouched card.
    if (applyingCard) return;
    drafts[selected.id].textShadow = event.target.value;
    renderOutput(); save();
  };

  const maker2=installMandala2({draft:()=>drafts[selected.id],showRange,icon,commit(){
    showPaneColorControls(drafts[selected.id]);
    renderOutput();
    save();
  }});
  const mandalaPanel = $('mandala-settings');
  const motifs = [...mandalaPanel.querySelectorAll('[data-motif]')];
  const mandalaInputs = mandalaPanel.querySelectorAll('input[name]');
  const petalRange = $('mandala-petals');
  const ringPickers = [];

  function ringMenu(id, label, hint) {
    const menu = document.createElement('select');
    menu.id = id;
    menu.setAttribute('aria-label',label);
    menu.setAttribute('aria-describedby',hint);
    menu.add(new Option('Auto',''));
    return menu;
  }

  function changeRing(index, changes) {
    const settings = Welcome.mandalaSettings(drafts[selected.id].mandala);
    for (const [key,value] of Object.entries(changes)) settings[key][index] = value;
    changeMandala(settings);
  }

  function ringAdjustments(index, id, name) {
    const row = $('ring-adjustment-template').content.firstElementChild.cloneNode(true);
    const number = row.querySelector('.ring-number');
    number.textContent = index + 1;
    const [rotation,width] = row.querySelectorAll('input');
    for (const [input,setting] of [[rotation,'rotation'],[width,'width']]) {
      input.id = id + '-' + setting;
      input.setAttribute('aria-label',name + ' ' + setting);
      input.nextElementSibling.setAttribute('for',input.id);
    }
    rotation.oninput = () => changeRing(index,{ringRotations:rotation.valueAsNumber});
    width.oninput = () => changeRing(index,{ringWidths:width.valueAsNumber});
    const reset = row.querySelector('button');
    reset.innerHTML = icon('reset');
    reset.dataset.tip = 'Reset ' + name + ' to 0° rotation and 100% width.';
    reset.setAttribute('aria-label',reset.dataset.tip);
    reset.onclick = () => changeRing(index,{ringRotations:0,ringWidths:100});
    $('mandala-ring-adjustments').append(row);
    return {row,number,rotation,width,reset};
  }

  for (let index = 0; index < Number($('mandala-rings').max); index++) {
    const id = 'ring-' + (index + 1);
    const name = 'Ring ' + (index + 1);
    const wrapper = document.createElement('div');
    wrapper.className = 'pane-color-picker';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'toolbar-color-trigger';
    trigger.id = id + '-text-color-trigger';
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-controls',id + '-text-color-popover');
    trigger.innerHTML = '<span class="toolbar-color-swatch"></span>' + name;
    const picker = createColorPicker(id,name);
    picker.querySelector('label').remove();
    picker.querySelector('select').remove();
    const hint = picker.querySelector('.pane-color-hint');
    wrapper.append(trigger,picker);
    $('mandala-ring-colors').append(wrapper);
    bindColorPicker(id,color => changeRing(index,{ringColors:color}),showRingControls);

    const pattern = ringMenu(id + '-motif',name + ' pattern','ring-pattern-hint');
    for (const button of motifs) {
      pattern.add(new Option(button.querySelector('span').textContent,button.dataset.motif));
    }
    pattern.onchange = () => changeRing(index,{ringMotifs:pattern.value || null});
    $('mandala-ring-patterns').append(pattern);

    const petals = ringMenu(id + '-petals',name + ' petal count','ring-petal-hint');
    for (let count = Number(petalRange.min); count <= Number(petalRange.max); count++) {
      petals.add(new Option(count,count));
    }
    petals.onchange = () => changeRing(index,{ringPetals:petals.value ? Number(petals.value) : null});
    $('mandala-ring-petals').append(petals);
    const adjustments = ringAdjustments(index,id,name);
    ringPickers.push({id,name,wrapper,trigger,hint,pattern,petals,adjustments});
  }

  function showRange(input, value) {
    input.value = value;
    const label = value + (input.dataset.unit || '');
    input.closest('.pane-range').querySelector('output').value = label;
    input.setAttribute('aria-valuetext',label);
  }

  function showRingControls() {
    const draft = drafts[selected.id];
    const settings = Welcome.mandalaSettings(draft.mandala);
    const palette = palettes[draft.palette];
    const {ringColors} = Welcome.mandalaColours(Welcome.welcomePalette(draft)[1],palette[2],settings);
    ringPickers.forEach(({id,name,wrapper,trigger,hint,pattern,petals,adjustments},index) => {
      for (const element of [wrapper,pattern,petals,adjustments.row]) element.hidden = index >= settings.rings;
      if (wrapper.hidden) return;
      pattern.value = settings.ringMotifs[index] ?? '';
      pattern.classList.toggle('custom',Boolean(pattern.value));
      petals.value = settings.ringPetals[index] ?? '';
      petals.classList.toggle('custom',Boolean(petals.value));
      const color = ringColors[index];
      adjustments.number.style.borderColor = color;
      showRange(adjustments.rotation,settings.ringRotations[index] ?? 0);
      showRange(adjustments.width,settings.ringWidths[index] ?? 100);
      adjustments.reset.disabled = adjustments.rotation.value === '0' && adjustments.width.value === '100';
      const custom = settings.ringColors[index];
      const position = index === 0 ? ' (outer)' : index === settings.rings - 1 ? ' (inner)' : '';
      const label = name + position;
      showColorOptions(id,color,palette,label.toLowerCase());
      trigger.querySelector('.toolbar-color-swatch').innerHTML = custom ? icon('pencil') : '';
      trigger.dataset.tip = label + ' · ' + (custom ? 'Custom' : 'Palette default') + ' ' + color.toUpperCase();
      trigger.setAttribute('aria-label','Choose colour for ' + trigger.dataset.tip);
      hint.textContent = label + (settings.outline ? ' · Outlines' : ' · Petals');
    });
  }

  let beforeShuffle;
  function showMandala(settings) {
    for (const button of motifs) {
      const active = button.dataset.motif === settings.motif;
      button.setAttribute('aria-pressed',String(active));
      if (active) $('ring-pattern-hint').textContent = 'Auto uses ' + button.querySelector('span').textContent;
    }
    $('ring-petal-hint').textContent = 'Auto uses ' + settings.petals;
    for (const input of mandalaInputs) {
      const value = settings[input.name];
      if (input.type === 'checkbox') input.checked = value;
      else showRange(input,value);
    }
    showRingControls();
    $('undo-mandala').hidden = !beforeShuffle;
  }

  function changeMandala(changes, shuffle = false) {
    const draft = drafts[selected.id];
    const current = Welcome.mandalaSettings(draft.mandala);
    beforeShuffle = shuffle ? current : null;
    draft.mandala = {...current,...changes};
    showMandala(draft.mandala);
    renderOutput();
    save();
  }

  for (const button of motifs) button.onclick = () => changeMandala({motif:button.dataset.motif});
  for (const input of mandalaInputs) {
    input.oninput = () => changeMandala({[input.name]:input.type === 'checkbox' ? input.checked : input.valueAsNumber});
  }
  $('shuffle-mandala').onclick = () => {
    const random = max => Math.floor(Math.random() * max);
    const changes = {motif:motifs[random(motifs.length)].dataset.motif};
    for (const name of ['petals','rings','offset','rotation']) {
      const slider = $('mandala-' + name);
      changes[name] = Number(slider.min) + random(slider.max - slider.min + 1);
    }
    changeMandala(changes,true);
  };
  $('undo-mandala').onclick = () => changeMandala(beforeShuffle);
  $('reset-mandala').onclick = () => {
    const {ringColors} = Welcome.mandalaSettings(drafts[selected.id].mandala);
    changeMandala({...Welcome.mandalaSettings(),ringColors});
  };

  // A single model drives the window, its editable cuts and the room image.
  // Only generate the editable SVG while the painting surface is open.
  const stainedPanel=$('stained-settings');
  const stainedStudio=(()=>{
    const {stainedPresets,stainedPreset,stainedSettings,stainedWindow,stainedOptions,stainedGroups}=Welcome;
    const controls=stainedPanel.querySelectorAll('[name]');
    const locks=stainedPanel.querySelectorAll('[data-keep]');
    const painting=$('stained-paint'),stage=$('stained-stage'),canvas=$('stained-canvas');
    const brush=$('stained-brush'),hex=$('stained-hex'),mode=$('stained-mode');
    const sample=$('stained-sample'),erase=$('stained-erase'),inks=$('stained-inks');
    const note=$('stained-paint-note');
    let tool='paint',currentCut,panes=[],swatchKey='';
    const current=()=>stainedSettings(drafts[selected.id].stained);
    const toggled=(el,value)=>el.setAttribute('aria-pressed',String(value));
    function apply(settings) {
      const draft=drafts[selected.id];
      draft.stained=stainedSettings(settings);
      show(draft);
      renderOutput();
      save();
    }
    for(const [key,options] of Object.entries(stainedOptions))
      for(const [value,label] of Object.entries(options)) $('stained-'+key).add(new Option(label,value));
    for(const input of controls) {
      const change=()=>{
        const value=input.type==='checkbox'?input.checked:input.type==='range'?input.valueAsNumber:input.value;
        apply({...current(),[input.name]:value});
      };
      if(input.type==='range'||input.type==='color')input.oninput=change;
      else input.onchange=change;
    }
    for(const lock of locks)lock.onchange=()=>{
      const s=current();
      s.locks[lock.dataset.keep]=lock.checked;
      apply(s);
    };
    for(const button of stainedPanel.querySelectorAll('[data-reset-stained]')){
      const group=button.dataset.resetStained;
      button.dataset.tip='Return these settings to Kingfisher. Keep your paint, locks and other controls.';
      button.onclick=()=>{
        const s=current(),factory=stainedSettings();
        for(const key of stainedGroups[group])s[key]=factory[key];
        apply(s);
      };
    }
    $('reset-stained').onclick=()=>apply(stainedSettings());
    $('shuffle-stained').onclick=()=>apply(Welcome.shuffleStained(current()));
    const presets=$('stained-presets');
    function designs(){
      if(presets.children.length)return;
      for(const [key,{name}] of Object.entries(stainedPresets)){
        const button=document.createElement('button'),photo=document.createElement('img');
        button.type='button';button.value=key;
        button.dataset.tip='Use '+name+'. Keep your hand-painted panes, colour edits and message.';
        const [,bg,accent]=Welcome.palettes.cobalt;
        photo.src='data:image/svg+xml;base64,'+btoa(stainedWindow(bg,accent,stainedPreset(key)));
        photo.alt='';
        button.append(photo,name);
        button.onclick=()=>apply(stainedPreset(key,current()));
        presets.append(button);
      }
    }
    function choose(toolName,colour=brush.value) {
      tool=toolName;
      brush.value=colour;
      hex.value=colour.toUpperCase();
      toggled(sample,tool==='sample');
      toggled(erase,tool==='erase');
      for(const item of inks.children)toggled(item,tool==='paint'&&item.value===brush.value);
      note.textContent=tool==='sample'?'Pick a pane to sample its colour. Press Escape to cancel.':
        mode.value==='dye'?'Change this colour throughout the glass. Individual pane paint stays on top.':
        mode.value==='pair'?'The left and right panels paint together. Other panes paint individually.':
        mode.value==='area'?'Choose a section to '+(tool==='erase'?'erase.':'paint.') :
        'Choose a colour, then '+(tool==='erase'?'erase a pane.':'click a pane. Use the arrows and Enter to paint by keyboard.');
    }
    for(let i=0;i<12;i++){
      const swatch=document.createElement('button');
      swatch.type='button';
      swatch.setAttribute('aria-label','Glass colour '+(i+1));
      swatch.onclick=()=>choose('paint',swatch.value);
      inks.append(swatch);
    }
    brush.oninput=()=>choose('paint');
    hex.oninput=()=>{
      const value=hex.value.replace(/^#/,'');
      if(/^[a-f0-9]{6}$/i.test(value))choose('paint','#'+value);
    };
    hex.onblur=()=>choose(tool);
    sample.onclick=()=>choose(tool==='sample'?'paint':'sample');
    erase.onclick=()=>choose(tool==='erase'?'paint':'erase');
    mode.onchange=()=>choose(tool);
    // Filetopia 904 WebView can send empty key and code strings on
    // focused SVG paths. Keep the fallback local to this paint surface.
    const paintKeys = {13:'Enter',27:'Escape',32:' ',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'};
    const paintKey = e => e.key && e.key !== 'Unidentified' ? e.key : paintKeys[e.keyCode];
    painting.onkeydown=e=>{if(paintKey(e)==='Escape')choose('paint');};
    $('stained-zoom').onclick=()=>{
      const on=stage.classList.toggle('zoom');
      toggled($('stained-zoom'),on);
      $('stained-zoom').textContent=on?'Zoom out':'Zoom in';
      stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;
      stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;
    };
    function targets(pane){
      if(!pane)return [];
      const {cut,tone}=pane.dataset;
      if(tool==='sample')return [pane];
      if(mode.value==='dye')return panes.filter(p=>p.dataset.tone===tone);
      if(mode.value==='area')return panes.filter(p=>p.dataset.cut.split('-')[0]===cut.split('-')[0]);
      if(mode.value==='pair'&&Welcome.stainedSide(cut.split('-')[0]))
        return panes.filter(p=>p.dataset.cut.slice(1)===cut.slice(1));
      return [pane];
    }
    function mark(pane){
      const active=new Set(targets(pane));
      for(const p of panes)p.classList.toggle('paint-target',active.has(p));
    }
    function colour(pane){
      const {cut,dye,tone}=pane.dataset;
      currentCut=cut;
      if(tool==='sample'){choose('paint',dye);mark(pane);return;}
      const s=current();
      if(mode.value==='dye'){
        if(tool==='erase')delete s.dyes[tone];else s.dyes[tone]=brush.value;
      }else for(const p of targets(pane)) {
        if(tool==='erase')delete s.paint[p.dataset.cut];else s.paint[p.dataset.cut]=brush.value;
      }
      apply(s);
    }
    canvas.onpointerover=e=>{if(e.target.dataset.cut)mark(e.target);};
    canvas.onpointerleave=()=>mark();
    canvas.onclick=e=>{if(e.target.dataset.cut)colour(e.target);};
    canvas.addEventListener('focusin',e=>{
      if(!e.target.dataset.cut)return;
      currentCut=e.target.dataset.cut;
      for(const p of panes)p.setAttribute('tabindex',p===e.target?'0':'-1');
      mark(e.target);
    });
    canvas.addEventListener('focusout',()=>mark());
    canvas.onkeydown=e=>{
      const index=panes.indexOf(e.target);
      if(index<0)return;
      const key=paintKey(e);
      if(key==='Enter'||key===' '){e.preventDefault();colour(e.target);return;}
      const delta={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[key];
      if(!delta)return;
      e.preventDefault();
      let next=index;
      do next=(next+delta+panes.length)%panes.length;
      while(next!==index && (key==='ArrowUp'||key==='ArrowDown') &&
        panes[next].dataset.cut.split('-')[0]===e.target.dataset.cut.split('-')[0]);
      panes[next].focus();
    };
    $('stained-clear').onclick=()=>{
      const s=current();
      for(const pane of panes)delete s.paint[pane.dataset.cut];
      apply(s);
    };
    $('stained-clear-dyes').onclick=()=>apply({...current(),dyes:{}});
    painting.ontoggle=()=>{if(painting.open&&!stainedPanel.hidden)draw(drafts[selected.id]);};
    function draw(draft){
      if(!painting.open||stainedPanel.hidden)return;
      const s=stainedSettings(draft.stained);
      const key=JSON.stringify([s.harmony,s.dyes]);
      if(key!==swatchKey){
        swatchKey=key;
        const colors=Welcome.stainedPigments[s.harmony].split(' ');
        for(const [i,item] of Array.from(inks.children).entries()){
          item.value=(s.dyes[i]||'#'+colors[i]).toLowerCase();
          item.style.backgroundColor=item.value;
          item.dataset.tip='Paint with '+item.value.toUpperCase();
          item.setAttribute('aria-label',item.dataset.tip);
        }
      }
      choose(tool);
      const focus=canvas.contains(document.activeElement);
      const [,bg,accent]=Welcome.welcomePalette(draft);
      canvas.innerHTML=stainedWindow(bg,accent,s,true);
      panes=Array.from(canvas.querySelectorAll('[data-cut]'));
      const target=panes.find(p=>p.dataset.cut===currentCut)||panes.find(p=>p.dataset.cut.startsWith(s.subject+'-'))||panes[0];
      for(const p of panes){
        const [area,n]=p.dataset.cut.split('-');
        const label=stainedOptions.subject[area]||stainedOptions.field[area]||
          (area==='halo'?'Rim':area==='disc'?'Medallion':(area[0]==='l'?'Left ':'Right ')+stainedOptions.sides[area.slice(1)]);
        p.setAttribute('role','button');
        p.setAttribute('aria-label',label+', pane '+(Number(n)+1)+', '+p.dataset.dye);
        p.setAttribute('tabindex',p===target?'0':'-1');
      }
      if(focus)target.focus({preventScroll:true});
      $('stained-clear').disabled=!panes.some(p=>s.paint[p.dataset.cut]);
      $('stained-clear-dyes').disabled=!Object.keys(s.dyes).length;
    }
    function show(draft){
      designs();
      const s=stainedSettings(draft.stained);
      for(const c of controls){
        if(c.type==='checkbox')c.checked=s[c.name];
        else if(c.type==='range')showRange(c,s[c.name]);
        else if(c.value!==s[c.name])c.value=s[c.name];
      }
      $('stained-facing').hidden=s.subject!=='bird';
      for(const button of presets.children){
        const preset=stainedPreset(button.value);
        toggled(button,Array.from(controls).every(c=>s[c.name]===preset[c.name]));
      }
      for(const lock of locks)lock.checked=s.locks[lock.dataset.keep];
      $('shuffle-stained').disabled=Object.values(s.locks).every(Boolean);
      draw(draft);
    }
    return {show,draw};
  })();

  const glassPanel = $('glass-settings');
  const glassCanvas = $('glass-canvas');
  const glassStage = $('glass-stage');
  const glassInputs = glassPanel.querySelectorAll('input[name], [data-row]');
  const glassHistory = new WeakMap();
  const brush = $('glass-brush');
  const brushHex = $('glass-hex');
  const eraser = $('glass-erase');
  const pipette = $('glass-pick');
  const recentRow = $('glass-recent');
  const glassMode = $('glass-mode');
  let activeRing = 0, activePane, brushIndex = 7, glassPanes = [];
  const glassDraft = () => Welcome.glassSettings(drafts[selected.id].glass);
  function glassEdits() {
    const draft = drafts[selected.id];
    if (!glassHistory.has(draft)) glassHistory.set(draft,{undo:[],redo:[]});
    return glassHistory.get(draft);
  }

  function showRecentGlass() {
    recentRow.replaceChildren(recentGlass.length ? 'Recent' : 'Recent colours appear here as you paint.');
    for (const colour of recentGlass) {
      const button = document.createElement('button');
      button.type = 'button';
      button.value = button.style.backgroundColor = colour;
      button.dataset.tip = 'Use ' + colour.toUpperCase();
      button.setAttribute('aria-label',button.dataset.tip);
      button.onclick = () => showBrush(colour,null);
      recentRow.append(button);
    }
  }
  showRecentGlass();
  function showBrush(colour,index,erase=false,pick=false) {
    brushIndex = index;
    brush.value = colour;
    brushHex.value = colour.toUpperCase();
    eraser.setAttribute('aria-pressed',String(erase));
    pipette.setAttribute('aria-pressed',String(pick));
    recentRow.hidden = pick;
    $('glass-pick-hint').hidden = !pick;
    for (const button of $('glass-swatches').children) {
      button.setAttribute('aria-pressed',String(!erase && !pick && button.value === colour));
    }
  }
  for (const [shape,name] of Object.entries(Welcome.glassShapes)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = shape;
    const image = document.createElement('img');
    image.alt = '';
    const [,bg,accent] = palettes.cobalt;
    const glass = Welcome.glassWindow(bg,accent,{shape,sides:false});
    // Keep the towers and the tip of the jewel in the thumbnail, even
    // when the button is only 60 px wide. The welcome still resizes freely.
    const thumbnail = shape === 'deco'
      ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 710 500">'+glass+'</svg>'
      : glass;
    image.src = 'data:image/svg+xml;base64,' + btoa(thumbnail);
    button.append(image,name);
    button.onclick = () => {
      if (shape !== glassDraft().shape) editGlass(s => { s.shape = shape; });
    };
    $('glass-shapes').append(button);
  }
  for (const name of Object.keys(Welcome.glassPalettes)) $('glass-palette').add(new Option(name,name));
  for (const [id,name] of Object.entries(Welcome.glassPatterns)) $('glass-pattern').add(new Option(name,id));
  for (let index=0; index<Welcome.glassPalettes.Cathedral.length; index++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = icon('check');
    button.onclick = () => showBrush(button.value,index);
    $('glass-swatches').append(button);
  }
  brush.oninput = () => showBrush(brush.value,null);
  brushHex.oninput = () => {
    const value = '#' + brushHex.value.trim().replace(/^#/,'');
    if (Welcome.textColor(value,null)) showBrush(value.toLowerCase(),null);
  };
  brushHex.onblur = () => { brushHex.value = brush.value.toUpperCase(); };
  eraser.onclick = () => showBrush(brush.value,brushIndex,eraser.getAttribute('aria-pressed') !== 'true');
  const pickingGlass = () => pipette.getAttribute('aria-pressed') === 'true';
  pipette.onclick = () => showBrush(brush.value,brushIndex,false,!pickingGlass());
  glassPanel.addEventListener('keydown',event => {
    if (event.key === 'Escape' && pickingGlass()) {
      showBrush(brush.value,brushIndex);
      highlightGlass(document.activeElement?.dataset.glass);
    }
  });

  function showGlassControls(settings) {
    const rose = settings.shape === 'rose';
    if (glassCanvas.dataset.shape !== settings.shape) {
      glassCanvas.dataset.shape = settings.shape;
      glassCanvas.setAttribute('aria-label','Paint '+Welcome.glassShapes[settings.shape]);
      glassStage.classList.toggle('panel-glass',!rose);
      glassStage.classList.toggle('wide-glass',settings.shape === 'lake' || settings.shape === 'deco');
      if (glassStage.classList.contains('zoom')) $('glass-zoom').click();
      activePane = null;
      for (const button of $('glass-shapes').children) {
        button.setAttribute('aria-pressed',String(button.value === settings.shape));
      }
      glassPanel.querySelector('.glass-rings').hidden = !rose;
      $('glass-sides').closest('.pane-visibility').hidden = !rose;
      const modes = rose ? {mirror:'Mirror pair',repeat:'Repeat around ring',ring:'Whole ring'}
        : {matching:'Matching colour',section:'Whole section'};
      glassMode.replaceChildren(new Option('Single pane','single'));
      for (const [key,label] of Object.entries(modes)) glassMode.add(new Option(label,key));
    }
    activeRing = Math.min(settings.rings-1,activeRing);
    for (const [i,button] of [...$('glass-tabs').children].entries()) {
      button.hidden = i >= settings.rings;
      button.setAttribute('aria-pressed',String(activeRing === i));
    }
    for (const input of glassInputs) {
      const value = input.dataset.row ? settings.rows[activeRing][input.dataset.row] : settings[input.name];
      if (input.type === 'range') showRange(input,value);
      else if (input.type === 'checkbox') input.checked = value;
      else input.value = value;
    }
    $('glass-palette').value = settings.palette;
    const colours = Welcome.glassPalettes[settings.palette];
    colours.forEach((colour,index) => {
      const button = $('glass-swatches').children[index];
      button.style.background = button.value = colour;
      button.setAttribute('aria-label','Paint ' + colour.toUpperCase());
    });
    showBrush(colours[brushIndex] ?? brush.value,brushIndex,eraser.getAttribute('aria-pressed') === 'true');
    $('glass-clear').disabled = !Object.keys(settings.paint).some(key => Welcome.glassPaintShape(key) === settings.shape);
    $('glass-undo').disabled = !glassEdits().undo.length;
    $('glass-redo').disabled = !glassEdits().redo.length;
  }

  function glassLabel(key) {
    if (Welcome.glassPaintShape(key) !== 'rose') return Welcome.glassSection(key)+', pane '+(Number(key.split('-')[1])+1);
    if (key === 'centre') return 'Centre';
    const [ring,index,part] = key.split('-').map(Number);
    return 'Ring ' + (ring+1) + ', division ' + (index+1) + ', ' + ['main','outer','inner'][part] + ' pane';
  }
  function highlightGlass(key) {
    const targets = key ? Welcome.glassTargets(glassDraft(),key,pickingGlass() ? 'single' : glassMode.value) : [];
    for (const pane of glassPanes) pane.classList.toggle('glass-target',targets.includes(pane.dataset.glass));
  }
  function panePigment(pane) {
    return pane.dataset.pigment || pane.getAttribute('fill');
  }
  function drawGlass() {
    const draft = drafts[selected.id];
    const [,bg,accent] = Welcome.welcomePalette(draft);
    const focused = glassCanvas.contains(document.activeElement);
    // The same validated shapes supply the editable surface and exported image.
    glassCanvas.innerHTML = Welcome.glassWindow(bg,accent,draft.glass,true);
    glassPanes = [...glassCanvas.querySelectorAll('[data-glass]')];
    const current = glassPanes.find(p => p.dataset.glass === activePane) || glassPanes[0];
    for (const pane of glassPanes) {
      pane.setAttribute('role','button');
      pane.setAttribute('aria-label',glassLabel(pane.dataset.glass) + ', ' + panePigment(pane));
      pane.setAttribute('tabindex',pane === current ? '0' : '-1');
    }
    $('glass-count').textContent = glassPanes.length + ' panes';
    if (focused) current.focus({preventScroll:true});
  }
  function showGlass() {
    showGlassControls(glassDraft());
    drawGlass();
  }
  function commitGlass(settings) {
    drafts[selected.id].glass = settings;
    showGlass();
    renderOutput();
    save();
  }
  // A complete drag of a slider is one undo step. History belongs to the
  // draft, so switching templates or resetting a default cannot mix designs.
  function editGlass(edit,slider=null) {
    const settings = glassDraft();
    const history = glassEdits();
    if (!slider || slider !== history.drag) {
      history.undo.push(drafts[selected.id].glass);
      if (history.undo.length > 60) history.undo.shift();
    }
    history.drag = slider;
    history.redo.length = 0;
    edit(settings);
    commitGlass(settings);
  }
  function stepGlass(from,to) {
    const history = glassEdits();
    if (!history[from].length) return;
    history.drag = null;
    history[to].push(drafts[selected.id].glass);
    commitGlass(history[from].pop());
  }
  $('glass-undo').onclick = () => stepGlass('undo','redo');
  $('glass-redo').onclick = () => stepGlass('redo','undo');
  $('glass-palette').onchange = event => editGlass(s => { s.palette = event.target.value; });
  function clearGlassPaint(settings) {
    for (const key of Object.keys(settings.paint)) {
      if (Welcome.glassPaintShape(key) === settings.shape) delete settings.paint[key];
    }
  }
  $('glass-clear').onclick = () => editGlass(clearGlassPaint);
  $('glass-reset').onclick = () => {
    activeRing = 0;
    glassMode.value = 'single';
    eraser.setAttribute('aria-pressed','false');
    editGlass(s => {
      clearGlassPaint(s);
      const {shape,paint,rows,rings,sides} = s;
      Object.assign(s,Welcome.glassSettings(selected.posterDefaults?.glass),{shape,paint});
      if (shape !== 'rose') Object.assign(s,{rows,rings,sides});
    });
  };
  $('glass-reset-ring').onclick = () => editGlass(s => { s.rows[activeRing] = Welcome.glassSettings().rows[activeRing]; });
  $('glass-zoom').onclick = event => {
    const zoom = glassStage.classList.toggle('zoom');
    event.currentTarget.textContent = zoom ? 'Zoom out' : 'Zoom in';
    event.currentTarget.setAttribute('aria-pressed',String(zoom));
    glassStage.scrollLeft = (glassStage.scrollWidth-glassStage.clientWidth)/2;
    glassStage.scrollTop = (glassStage.scrollHeight-glassStage.clientHeight)/2;
  };
  for (let i=0; i<Number($('glass-rings').max); i++) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.textContent = 'Ring ' + (i+1);
    tab.onclick = () => {
      activeRing = i;
      showGlassControls(glassDraft());
    };
    $('glass-tabs').append(tab);
  }
  for (const input of glassInputs) {
    const adjust = () => {
      const value = input.type === 'range' ? input.valueAsNumber : input.type === 'checkbox' ? input.checked : input.value;
      editGlass(settings => {
        if (input.dataset.row) settings.rows[activeRing][input.dataset.row] = value;
        else settings[input.name] = value;
      },input.type === 'range' || input.type === 'color' ? input : null);
    };
    if (input.tagName === 'SELECT') input.onchange = adjust;
    else {
      input.oninput = adjust;
      input.onchange = () => { glassEdits().drag = null; };
    }
  }

  function paintPane(pane) {
    const key = pane.dataset.glass;
    if (pickingGlass()) {
      showBrush(panePigment(pane).toLowerCase(),null);
      highlightGlass(key);
      return;
    }
    const settings = glassDraft();
    const keys = Welcome.glassTargets(settings,key,glassMode.value);
    if (settings.shape === 'rose' && key !== 'centre') activeRing = Number(key.split('-')[0]);
    const colour = eraser.getAttribute('aria-pressed') === 'true' ? undefined : brush.value;
    if (keys.every(k => settings.paint[k] === colour)) return showGlassControls(settings);
    if (colour && recentGlass[0] !== colour) {
      recentGlass = [colour,...recentGlass.filter(c => c !== colour)].slice(0,8);
      pickerMemory.recent = [colour,...pickerMemory.recent.filter(c => c !== colour)].slice(0,8);
      showRecentGlass();
    }
    editGlass(s => {
      for (const k of keys) {
        if (colour) s.paint[k] = colour;
        else delete s.paint[k];
      }
    });
  }
  glassCanvas.onpointerover = event => highlightGlass(event.target.dataset.glass);
  glassCanvas.onpointerleave = () => highlightGlass();
  glassCanvas.onfocusin = event => {
    activePane = event.target.dataset.glass;
    for (const pane of glassPanes) pane.setAttribute('tabindex',pane === event.target ? '0' : '-1');
    highlightGlass(activePane);
  };
  glassCanvas.onfocusout = () => highlightGlass();
  glassCanvas.onclick = event => {
    if (event.target.dataset.glass) paintPane(event.target);
  };
  glassCanvas.onkeydown = event => {
    const key = event.target.dataset.glass;
    if (!key) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) paintPane(event.target);
    } else if (event.key.startsWith('Arrow')) {
      event.preventDefault();
      const direction = ['ArrowLeft','ArrowUp'].includes(event.key) ? -1 : 1;
      const vertical = ['ArrowUp','ArrowDown'].includes(event.key);
      let index = glassPanes.indexOf(event.target);
      do {
        index = (index + direction + glassPanes.length) % glassPanes.length;
      } while (vertical && Welcome.glassSection(glassPanes[index].dataset.glass) === Welcome.glassSection(key));
      glassPanes[index].focus();
    }
  };

  function showSceneField(id, visible) {
    const input = $(id);
    input.disabled = !visible;
    input.closest('.field, .pane-range').hidden = !visible;
  }

  function sceneControls(key,normalise,update) {
    const inputs = document.querySelectorAll('#' + key + '-settings [name]');
    function show(draft) {
      const settings = normalise(draft[key]);
      if (update) update(settings);
      for (const input of inputs) {
        if (input.type === 'checkbox') input.checked = settings[input.name];
        else if (input.type === 'range') showRange(input,settings[input.name]);
        else if (input.value !== settings[input.name]) input.value = settings[input.name];
      }
    }
    function change(input) {
      const draft = drafts[selected.id], previous = draft[key];
      if (input) {
        const value = input.type === 'checkbox' ? input.checked : input.type === 'range' ? input.valueAsNumber : input.value;
        draft[key] = normalise({...draft[key],[input.name]:value});
      } else if (selected.defaults?.[key]) draft[key] = normalise(selected.defaults[key]);
      else delete draft[key];
      if (key === 'postcard' && selected.id === 'postcard') {
        Welcome.updatePostcardNote(selected,draft,previous);
        if ($('body').value !== draft.body) $('body').value = draft.body;
      }
      show(draft);
      if (key === 'postcard' && selected.id === 'postcard') {
        refreshFormats(draft);
        showPaneColorControls(draft);
      }
      renderOutput();
      save();
    }
    for (const input of inputs) {
      if (input.type === 'range') {
        input.oninput = () => change(input);
        continue;
      }
      if (input.type !== 'text') {
        input.onchange = () => change(input);
        continue;
      }
      // Validate the entire edit. A maxlength would silently truncate a pasted number.
      const hint = $(input.getAttribute('aria-describedby'));
      input.oninput = () => {
        hint.hidden = input.validity.valid;
        if (hint.hidden) change(input);
        else show(drafts[selected.id]);
      };
      input.onblur = () => { hint.hidden = true; };
    }
    const reset = $('reset-' + key);
    if (reset) reset.onclick = () => change();
    return draft => {
      // A template uses the common Reset menu. A backdrop keeps its local action.
      if (reset) {
        const own = Boolean(fixedArtwork(selected));
        reset.hidden = own;
        if (reset.parentElement.childElementCount === 1) reset.parentElement.hidden = own;
        if (own) {
          const action = $('reset-illustration');
          action.hidden = action.disabled = false;
          action.onclick = () => {
            closeReset(true);
            change();
          };
        }
      }
      show(draft);
    };
  }
  for (const input of document.querySelectorAll('#enchanted-settings select')) {
    for (const [value,label] of Object.entries(Welcome.enchantedOptions[input.name])) input.add(new Option(label,value));
  }
  const showEnchanted = sceneControls('enchanted',Welcome.enchantedSettings);

  const gardenInputs = document.querySelectorAll('#garden-settings [name]');
  for (const input of gardenInputs) {
    if (input.type !== 'select-one') continue;
    const options = Welcome.gardenOptions[input.name] || Welcome.gardenOptions.bed;
    for (const [value,label] of Object.entries(options)) input.add(new Option(label,value));
  }
  const showGarden = sceneControls('garden',Welcome.gardenSettings);
  function changeGarden(quiet) {
    const draft = drafts[selected.id];
    const settings = Welcome.gardenSettings(draft.garden);
    for (const input of gardenInputs) {
      if (quiet) {
        if ($('garden-visitors').contains(input)) settings[input.name] = false;
      } else settings[input.name] = input.type === 'checkbox' ? Math.random() < .5 :
        input.options[Math.floor(Math.random()*input.options.length)].value;
    }
    draft.garden = settings;
    showGarden(draft);
    renderOutput();
    save();
  }
  $('quiet-garden').onclick = () => changeGarden(true);
  $('shuffle-garden').onclick = () => changeGarden(false);
  for (const input of document.querySelectorAll('#lantern-settings select')) {
    for (const [value,label] of Object.entries(Welcome.lanternOptions[input.name])) input.add(new Option(label,value));
  }
  const lanternShow = sceneControls('lantern',Welcome.lanternSettings,settings=>{
    showSceneField('lantern-density', settings.floats);
  });
  for (const input of document.querySelectorAll('#aurora-settings select')) {
    for (const [value,label] of Object.entries(Welcome.auroraOptions[input.name])) input.add(new Option(label,value));
  }
  const showAurora = sceneControls('aurora',Welcome.auroraSettings,settings => {
    showSceneField('aurora-colour', settings.intensity !== 'off');
  });
  $('shuffle-aurora').onclick = () => {
    const draft = drafts[selected.id];
    const settings = {boat:Math.random() < .5};
    for (const [key,choices] of Object.entries(Welcome.auroraOptions)) {
      const values = Object.keys(choices);
      settings[key] = values[Math.floor(Math.random()*values.length)];
    }
    draft.aurora = settings;
    showAurora(draft);
    renderOutput();
    save();
  };
  const butterflyInputs = document.querySelectorAll('#butterfly-settings [name]');
  for (const input of butterflyInputs) {
    if (input.type !== 'select-one' || input.name === 'flight') continue;
    const options = Welcome.butterflyOptions[input.name] || Welcome.butterflyOptions.flowers;
    for (const [value,label] of Object.entries(options)) input.add(new Option(label,value));
  }
  const showButterfly = sceneControls('butterfly',Welcome.butterflySettings,settings => {
    showSceneField('butterfly-colour', settings.species !== 'none');
    showSceneField('butterfly-rotation', settings.species !== 'none');
    showSceneField('butterfly-visitor-type', settings.flight !== 'solo');
    showSceneField('butterfly-flight-size', settings.flight !== 'solo');
    showSceneField('butterfly-bee-size', settings.bees);
    showSceneField('butterfly-bird-size', settings.bird);
    showSceneField('butterfly-firefly-size', settings.fireflies);
    // Older drafts omit the original sizes. Show them without editing the draft.
    for (const input of $('butterfly-visitors').querySelectorAll('input[type="range"]')) {
      settings[input.name] ??= 100;
    }
  });
  function showFlightSize({count,capacity}) {
    const select = $('butterfly-flight');
    const hint = $('butterfly-count');
    const {flight,bees,bird,fireflies} = Welcome.butterflySettings(drafts[selected.id].butterfly);
    const {options,value} = Welcome.butterflyFlightMenu(flight,capacity);
    if (select.options.length !== options.length) {
      select.replaceChildren(...options.map(([key,label]) => new Option(label,key)));
    }
    select.value = value;
    select.disabled = capacity === undefined;
    const visible = capacity !== undefined && (count || bees || bird || fireflies);
    $('randomise-butterfly').disabled = !visible;
    $('butterfly-size-hint').hidden = !visible;
    hint.hidden = capacity === undefined;
    if (hint.hidden) return;
    const wanted = Welcome.flightCounts[flight];
    const message = wanted > count
      ? 'Showing ' + count + ' of ' + wanted + '. The rest return when there’s room.'
      : !capacity ? 'Shorten the welcome or simplify the scene to make room for butterflies.'
      : flight === 'max'
        ? count + (count === 1 ? ' butterfly fits' : ' butterflies fit') + ' with space reserved for edits.'
        : capacity === 1 ? 'One butterfly fits with this scene and message.'
        : 'Up to ' + capacity + ' fit with this scene and message.';
    if (hint.textContent !== message) hint.textContent = message;
  }
  function changeValley(action) {
    const draft = drafts[selected.id];
    if (action === 'shuffle') draft.butterfly = Welcome.shuffleButterflies();
    else if (action === 'place') draft.butterfly = Welcome.randomiseButterflies(draft.butterfly);
    else draft.butterfly = Welcome.butterflySettings({...draft.butterfly,flight:'solo',bees:false,bird:false,fireflies:false});
    showButterfly(draft);
    renderOutput();
    save();
  }
  $('randomise-butterfly').onclick = () => changeValley('place');
  $('quiet-butterfly').onclick = () => changeValley('clear');
  $('shuffle-butterfly').onclick = () => changeValley('shuffle');
  const autumnInputs = document.querySelectorAll('#autumn-settings [name]');
  for (const input of autumnInputs) {
    if (input.type !== 'select-one') continue;
    const options = Welcome.autumnOptions[input.name] || Welcome.autumnOptions.floor;
    for (const [value,label] of Object.entries(options)) input.add(new Option(label,value));
  }
  const showAutumn = sceneControls('autumn',Welcome.autumnSettings,settings => {
    const hasFox = settings.fox !== 'none';
    const coat = $('autumn-coat'), scarf = $('autumn-scarf');
    coat.disabled = !hasFox;
    scarf.disabled = !hasFox || settings.fox === 'curl';
    coat.closest('.field').hidden = coat.disabled;
    scarf.closest('.field').hidden = scarf.disabled;
  });
  function changeWoods(quiet) {
    const draft = drafts[selected.id];
    const settings = Welcome.autumnSettings(draft.autumn);
    if (quiet) Object.assign(settings,{owl:false,hare:false,fireflies:false});
    else for (const input of autumnInputs) {
      settings[input.name] = input.type === 'checkbox' ? Math.random() < .5 :
        input.options[Math.floor(Math.random()*input.options.length)].value;
    }
    draft.autumn = settings;
    showAutumn(draft);
    renderOutput();
    save();
  }
  $('quiet-autumn').onclick = () => changeWoods(true);
  $('shuffle-autumn').onclick = () => changeWoods(false);
  const cafeShow = sceneControls('cafe',Welcome.cafeSettings);
  for (let hour=1; hour<=12; hour++) $('clockwork-hour').add(new Option(hour,hour));
  for (let minute=0; minute<60; minute++) {
    const value = String(minute).padStart(2,'0');
    $('clockwork-minute').add(new Option(value,value));
  }
  const showClockwork = sceneControls('clockwork',Welcome.clockworkSettings);
  const moonNote = $('postcard-moonNote');
  for (const [id,label] of Object.entries(Welcome.postcardNoteChoices)) moonNote.add(new Option(label,id));
  moonNote.onchange = () => {
    const draft = drafts[selected.id];
    if (!Welcome.selectPostcardNote(selected,draft,moonNote.value)) return;
    $('body').value = draft.body;
    renderOutput();
    save();
  };
  for (const input of document.querySelectorAll('#postcard-settings select[name]')) {
    const choices = input.name === 'moonVehicle' ? Welcome.postcardMoonVehicles : Welcome.postcardOptions[input.name];
    for (const [value,label] of Object.entries(choices)) input.add(new Option(label,value));
  }
  const postcardControls = sceneControls('postcard',Welcome.postcardSettings,settings=>{
    $('postcard-sail').hidden = settings.destination === 'moon';
    $('postcard-moon').hidden = settings.destination !== 'moon';
    $('postcard-moon-note').hidden = selected.id !== 'postcard' || settings.destination !== 'moon';
    if (!$('postcard-moon-note').hidden) moonNote.value = Welcome.postcardNoteChoice(drafts[selected.id]);
  });
  const showCity = sceneControls('city',Welcome.citySettings);
  const showExpress = sceneControls('express',Welcome.expressSettings);

  const printStudio=installScreenprint({
    draft:()=>drafts[selected.id],own:()=>selected.id==='screenprint',showRange,
    commit(){renderOutput();save();}
  });

  const bbqStudio=installBBQ({
    draft:()=>drafts[selected.id],host:()=>selected.id,
    commit(){renderOutput();save();}
  });

  function templateArtwork() {
    const original = selected.backgroundArtwork || selected.art;
    return archivedArtwork.has(original) ? Welcome.selectedArtwork(selected, newDraft(selected)) : original;
  }

  function showBackgroundControls(draft) {
    const action = $('reset-illustration');
    action.hidden = action.disabled = true;
    action.onclick = null;
    $('textShadow').value = Welcome.textShadow(selected, draft);
    const illustration = Welcome.selectedArtwork(selected, draft);
    $('cafe-settings').hidden = illustration !== 'cafe';
    if (illustration === 'cafe') cafeShow(draft);
    $('lantern-settings').hidden = illustration !== 'lantern';
    if (illustration === 'lantern') lanternShow(draft);
    $('enchanted-settings').hidden = illustration !== 'enchanted';
    // JavaFX can spend seconds clipping the tall editor to its rounded
    // corners on each keystroke. Keep the rounded border and release the
    // outer clip only where rapid edits have delayed repaints.
    if (navigator.userAgent.includes('JavaFX/'))
      editor.style.overflow = illustration === 'enchanted' || ['signal','autumn','screenprint'].includes(selected.id) ? 'visible' : '';
    if (illustration === 'enchanted') showEnchanted(draft);
    $('postcard-settings').hidden = illustration !== 'postcard';
    $('postcard-correspondence').hidden = selected.id !== 'postcard';
    if (illustration === 'postcard') postcardControls(draft);
    $('aurora-settings').hidden = illustration !== 'aurora-fjord';
    if (illustration === 'aurora-fjord') showAurora(draft);
    $('butterfly-settings').hidden = illustration !== 'wings-vale';
    if (illustration === 'wings-vale') showButterfly(draft);
    $('autumn-settings').hidden = illustration !== 'foxfire-woods';
    if (illustration === 'foxfire-woods') showAutumn(draft);
    $('garden-settings').hidden = illustration !== 'garden-spring';
    if (illustration === 'garden-spring') showGarden(draft);
    $('clockwork-settings').hidden = illustration !== 'clockwork';
    if (illustration === 'clockwork') showClockwork(draft);
    $('city-settings').hidden = illustration !== 'city';
    if (illustration === 'city') showCity(draft);
    $('express-settings').hidden = illustration !== 'express-moonlight';
    if (illustration === 'express-moonlight') showExpress(draft);
    printStudio.panel.hidden = illustration !== 'screenprint';
    if (!printStudio.panel.hidden) {
      const own=selected.id==='screenprint';
      const anchor=own ? $('welcome-background') : $('backgroundTransparency-control');
      if(anchor.nextElementSibling!==printStudio.panel)anchor.after(printStudio.panel);
      if(own){
        const action=$('reset-illustration');
        action.hidden=action.disabled=false;
        action.onclick=()=>{closeReset(true);printStudio.reset();};
      }
      printStudio.show();
    }
    bbqStudio.panel.hidden = illustration !== 'bbq';
    if (!bbqStudio.panel.hidden) {
      const own=selected.id==='bbq';
      const anchor=own ? $('welcome-background') : $('backgroundTransparency-control');
      if (anchor.nextElementSibling!==bbqStudio.panel) anchor.after(bbqStudio.panel);
      if (own) {
        const action=$('reset-illustration');
        action.hidden=action.disabled=false;
        action.onclick=()=>{closeReset(true);bbqStudio.reset();};
      }
      bbqStudio.show();
    }
    maker2.panel.hidden = illustration !== 'mandala2';
    if (!maker2.panel.hidden) {
      const anchor=selected.art===illustration ? $('welcome-background') : $('backgroundTransparency-control');
      if (anchor.nextElementSibling!==maker2.panel) anchor.after(maker2.panel);
      maker2.show();
    }
    mandalaPanel.hidden = illustration !== 'mandala-902';
    stainedPanel.hidden = illustration !== 'stained';
    if (!stainedPanel.hidden) {
      const anchor = selected.art === illustration ? $('welcome-background') : $('backgroundTransparency-control');
      if (anchor.nextElementSibling !== stainedPanel) anchor.after(stainedPanel);
      stainedStudio.show(draft);
    }
    glassPanel.hidden = illustration !== 'glass-902';
    // Each creator leads with its own tools. Other templates show them by the picker.
    if (!mandalaPanel.hidden || !glassPanel.hidden) {
      const panel = glassPanel.hidden ? mandalaPanel : glassPanel;
      const anchor = selected.art === illustration ? $('welcome-background') : $('backgroundTransparency-control');
      if (anchor.nextElementSibling !== panel) anchor.after(panel);
      if (panel === glassPanel) {
        draft.glass ??= {shape:'iris'};
        activeRing = 0;
        showGlass();
      } else {
        beforeShuffle = null;
        showMandala(Welcome.mandalaSettings(draft.mandala));
      }
    }
    $('artwork-background').checked = illustration !== 'none' && illustration === templateArtwork();
    // Preserve old IDs until the user explicitly replaces or clears the image.
    const id = draft.artworkBackground && draft.backgroundArtwork === 'none' ? selected.art : draft.backgroundArtwork;
    const archived = archivedArtwork.has(id) && !draft.backgroundSvg && !draft.backgroundUrl.trim() && !draft.photo;
    const picker = $('background-artwork');
    picker.querySelector('option[data-archived]')?.remove();
    if (archived) {
      const saved = new Option('Archived · ' + id + ' (omitted from export)', id);
      saved.disabled = true;
      saved.dataset.archived = '';
      picker.add(saved);
    }
    picker.value = archived ? id : illustration;
    $('backgroundTransparency-control').hidden = illustration === 'none' && !draft.backgroundSvg && !draft.backgroundUrl.trim();
    showTransparency('backgroundTransparency', Welcome.backgroundTransparency(selected, draft));
    $('background-svg-file').value = '';
    if ($('background-url').value !== draft.backgroundUrl) $('background-url').value = draft.backgroundUrl;
    showSvgImportStatus(draft);
    showBackgroundModeControls(draft);
    const linked=!!draft.backgroundUrl.trim() && !fixedArtwork(selected);
    $('background-url-control').hidden = !linked;
    $('background-mode-control').hidden = !linked;
  }

  // Background sources are mutually exclusive. Keep the last raster display mode.
  function setBackground({artwork = false, illustration = 'none', url = '', svg = '', name = ''}) {
    if (fixedArtwork(selected)) return;
    const draft = drafts[selected.id];
    // Start a different source at its intended opacity, preserving edits to a URL.
    if (!(url && draft.backgroundUrl)) delete draft.backgroundTransparency;
    if (artwork) illustration = templateArtwork();
    const ownArtwork = selected.layout !== 'split' && illustration === selected.art;
    draft.legacyArtwork = false;
    draft.artworkBackground = ownArtwork;
    draft.backgroundArtwork = ownArtwork ? 'none' : illustration;
    draft.backgroundUrl = url;
    draft.backgroundSvg = svg;
    draft.backgroundSvgName = name;
    showBackgroundControls(draft);
    if (selected.posterDefaults || selected.id === 'postcard') {
      refreshFormats(draft);
      showPaneColorControls(draft);
    }
    if (selected.layout === 'split') {
      draft.backgroundImageWidth = 0;
      draft.backgroundImageHeight = 0;
      draft.backgroundImageSource = '';
      updateWallpaperControls(draft);
      inspectBackgroundImage();
    }
    renderOutput();
    save();
  }

  $('premiere-settings').onclick = () => {
    if (!selected.posterName) return;
    const current = drafts[selected.id];
    const undo = previousPoster;
    if (undo) drafts[selected.id] = undo;
    else {
      // Rebuild the presentation while preserving the room's copy and reading order.
      const poster = newDraft(selected,selected.posterDefaults);
      const copyFields = source => Object.fromEntries(Object.entries(source).filter(([key]) =>
        fields.includes(key) || key.endsWith('Visible') || key === 'sectionEditorName' || key === 'blockOrder'));
      const base = Welcome.sectionsOf({...poster,noSections:false})[0];
      Object.assign(poster,copyFields(current));
      if (selected.id === 'garden') {
        for (const key of [selected.id,'previousBackground']) if (current[key]) poster[key] = current[key];
      }
      const sections = Welcome.sectionsOf(current).map(section => ({...base,...copyFields(section)}));
      Welcome.selectSection(poster,sections,current.activeSection);
      drafts[selected.id] = poster;
    }
    loadFields();
    save();
    if (!undo) {
      previousPoster = current;
      $('premiere-settings').textContent = 'Undo ' + selected.posterName + ' settings';
    }
  };
  $('artwork-background').onchange = event => setBackground({artwork:event.target.checked});
  $('background-artwork').onchange = event => setBackground({illustration:event.target.value});
  $('remove-wallpaper').onclick = () => setBackground({});
  $('clear-background-svg').onclick = () => setBackground({});
  $('background-svg-file').onchange = async () => {
    const input = $('background-svg-file');
    const file = input.files?.[0];
    const version=WelcomeReview.version();
    const templateId = selected.id;
    const draft = drafts[templateId];
    if (!file||!await WelcomeReview.accepts(input,file)||version!==WelcomeReview.version()||
        fixedArtwork(selected)||selected.id!==templateId||drafts[templateId]!==draft) return;
    try {
      if (!/\.svg$/i.test(file.name) && file.type.toLowerCase() !== 'image/svg+xml') {
        throw new Error('Choose an SVG file.');
      }
      if (file.size > maxSvgFileSize) {
        throw new Error('This file is larger than 45 KB. Reduce its size so the exported welcome can fit Filetopia’s limit.');
      }
      const sanitized = sanitizeSvg(await file.text());
      const dataUrl = svgDataUrl(sanitized);
      if (dataUrl.length > Welcome.htmlLimit) throw new Error('This SVG is too large after encoding. Reduce its size and try again.');
      if (version!==WelcomeReview.version() || drafts[templateId]!==draft || selected.id !== templateId || input.files[0] !== file) return;
      setBackground({svg:dataUrl, name:file.name});
    } catch (error) {
      if (version!==WelcomeReview.version() || drafts[templateId]!==draft || selected.id !== templateId || input.files[0] !== file) return;
      input.value = '';
      const message = draft.backgroundSvg ? error.message + ' The previous SVG is still in use.' : error.message;
      showSvgImportStatus(draft, message, true);
    }
  };
  document.querySelectorAll('[data-wallpaper-ratio]').forEach(button => {
    button.onclick = () => {
      const draft = drafts[selected.id];
      draft.wallpaperRatio = button.dataset.wallpaperRatio;
      showWallpaperRatioControls(draft);
      updateWallpaperControls(draft);
      renderOutput(); save();
      if (draft.wallpaperRatio === 'auto') inspectBackgroundImage();
    };
  });
  for (const [key,id] of [['customWallpaperWidth','wallpaper-width'],['customWallpaperHeight','wallpaper-height']]) {
    $(id).oninput = () => {
      const draft = drafts[selected.id];
      draft[key] = validImageDimension($(id).valueAsNumber, 0);
      updateWallpaperControls(draft);
      renderOutput(); save();
    };
  }
  $('adapt-pane-layout').onchange = () => {
    const draft = drafts[selected.id];
    draft.adaptPaneLayout = $('adapt-pane-layout').checked;
    updateWallpaperControls(draft);
    renderOutput(); save();
  };
  document.querySelectorAll('[data-frame-ratio]').forEach(button => {
    button.onclick = () => {
      const draft = drafts[selected.id];
      draft.frameRatio = button.dataset.frameRatio;
      $('custom-frame-dimensions').hidden = draft.frameRatio !== 'custom';
      document.querySelectorAll('[data-frame-ratio]').forEach(option => {
        option.setAttribute('aria-pressed', String(option === button));
      });
      renderOutput(); save();
    };
  });
  for (const [key,id] of [['customFrameWidth','frame-width'],['customFrameHeight','frame-height']]) {
    $(id).oninput = () => {
      const draft = drafts[selected.id];
      draft[key] = validImageDimension($(id).valueAsNumber, 0);
      renderOutput(); save();
    };
  }
  $('welcome-width').oninput = () => {
    const width = Welcome.welcomeWidth($('welcome-width').valueAsNumber);
    drafts[selected.id].welcomeWidth = width;
    $('welcome-width-value').value = width + '%';
    renderOutput(); save();
  };
  document.querySelectorAll('[data-alignment-target]').forEach(button => {
    button.onclick = () => {
      const field = button.dataset.alignmentTarget;
      drafts[selected.id][field] = Welcome.textAlignment(button.dataset.alignment);
      showAlignmentControls(drafts[selected.id]);
      renderOutput(); save();
    };
  });
  document.querySelectorAll('[data-background-mode]').forEach(button => {
    button.onclick = () => {
      const draft = drafts[selected.id];
      if (fixedArtwork(selected)) return;
      draft.backgroundMode = Welcome.imageMode(button.dataset.backgroundMode);
      showBackgroundModeControls(draft);
      renderOutput(); save();
    };
  });
  function renderOutput() {
    clearTimeout(feedbackTimer);
    if (!bbqStudio.panel.hidden) bbqStudio.arrange();
    $('feedback').hidden = true;
    $('copy').querySelector('span').textContent = 'Copy HTML';
    const draft = drafts[selected.id];
    // Visibility, padding and border edits can change the usable split.
    if (selected.id === 'signal') showPaneRatio(draft);
    const output = Welcome.composeWelcome(selected,draft);
    html = output.html;
    if (!$('butterfly-settings').hidden) showFlightSize(output);
    const size = measure(html);
    const problem = issues(draft,size,selected);
    const format = n => n.toLocaleString('en-US');
    for (const [key,max] of [['html',Welcome.htmlLimit],['bytes',Welcome.htmlLimit],['text',Welcome.textLimit]]) {
      $(key+'-meter').max = max;
      $(key+'-meter').value = size[key]; $(key+'-count').textContent = format(size[key]) + ' / ' + format(max);
    }
    $('limit-state').textContent = problem ? 'Check message' : '✓ Within limits';
    $('limit-state').classList.toggle('bad',Boolean(problem));
    clearTimeout(contrastTimer);
    if (previewDraft !== draft && contrastResults.length) showContrast([]);
    $('issue').textContent = problem; $('issue').hidden = !problem;
    $('copy-rendered').disabled = true;
    $('copy').disabled = $('download').disabled = Boolean(problem);
    $('source').value = html;
    $('apply-room').disabled=Boolean(problem);
    renderPreview(draft,html);
  }
  function renderPreview(draft,markup) {
    const verifySwitch = previewDraft !== draft && selected.id === 'butterfly';
    revision++;
    previewDraft = draft;
    $('contrast-warning').setAttribute('aria-busy','true');
    // Only builder-owned markup enters the sandbox. Nicknames here are sample text.
    const sample = Welcome.sampleNames(markup);
    const activeStyle = roomStyles.presets[personalPreset] || roomStyles.rooms[roomTheme];
    // The outer preview stage scrolls. A temporary inner scrollbar can narrow
    // a tall scene while the frame still has the previous ratio's height.
    const previewHeightStyles = '#preview-content{display:flow-root}#preview-room-space{height:120px}' +
      (selected.id === 'bbq' || selected.id === 'screenprint' || selected.id === 'stained' || selected.id === 'clockwork' || selected.id === 'enchanted' || selected.id === 'cinema' || selected.id === 'mandala2' ? 'html{overflow-y:hidden}' : '') +
      (selected.layout === 'split'
        ? '#preview-content>.notify{display:flow-root}#preview-content>.notify>div:first-child{height:var(--preview-welcome-height, auto);box-sizing:border-box}#preview-content>.notify>div:first-child>.POSITIONRELATIVE{height:100%}#preview-content.measure-natural-height>.notify>div:first-child{height:auto}#preview-content.measure-natural-height>#preview-room-space{height:0}'
        : '');
    const previewHead = previewDocumentHead(draft,activeStyle);
    const miniPreview = $('pane-preview');
    miniPreview.hidden = selected.layout !== 'split' || !$('show-pane-preview').checked;
    let miniPage;
    if (!miniPreview.hidden) {
      // Use the exported markup and the same sandbox, fitted to a compact preview.
      miniPage = previewHead +
        'body{margin:0;padding:0}body>div{padding-bottom:0!important}' +
        'body>div>div.POSITIONABSOLUTE:last-child{position:relative;padding:0!important}' +
        'body>div>div:last-child>div>table{height:100vh!important}' +
        'body>div>div:last-child>div>table>tbody>tr[style]{display:none}' +
        '</style></head><body data-revision="' + revision + '">' + sample + '</body></html>';
      miniPreview.srcdoc = miniPage;
    } else miniPreview.removeAttribute('srcdoc');
    const page = previewHead + previewHeightStyles +
      '</style></head><body id="content"><div id="preview-content" data-revision="' + revision + '" style="display:flow-root"><div class="notify">' + sample + '</div><div id="preview-room-space" aria-hidden="true"></div></div></body></html>';
    // JavaFX WebKit can finish an older navigation after rapid edits.
    // Retry once with the exact requested page, including tentative colours.
    // Leave a loading document alone and cancel superseded checks.
    if (navigator.userAgent.includes('JavaFX/')) {
      clearTimeout(previewRetry);
      const expected = revision;
      previewRetry = setTimeout(() => {
        if (revision !== expected) return;
        const frame = $('frame'), doc = frame.contentDocument;
        if (doc?.readyState === 'complete' && doc.getElementById('preview-content')?.dataset.revision !== String(expected))
          frame.srcdoc = page + '\n';
        const miniDoc = miniPage && miniPreview.contentDocument;
        if (miniDoc?.readyState === 'complete' && miniDoc.body?.dataset.revision !== String(expected))
          miniPreview.srcdoc = miniPage + '\n';
      },verifySwitch ? 1500 : 500);
    }
    // Keep source, capacity and storage synchronous. A single slider drag
    // can otherwise create multiple superseded print documents per frame.
    if(selected.id==='screenprint'){
      const version=revision;
      requestAnimationFrame(()=>{if(version===revision)$('frame').srcdoc=page;});
    }else $('frame').srcdoc=page;
  }
  function switchView(next) {
    view = next;
    $('preview-stage').hidden = view !== 'preview'; $('source-stage').hidden = view !== 'html';
    $('view-preview').setAttribute('aria-pressed',String(view === 'preview'));
    $('view-html').setAttribute('aria-pressed',String(view === 'html'));
    if (view === 'preview') scheduleContrast();
  }
  for (const key of fields) {
    $(key).addEventListener('focus',() => { activeField = key; updatePlaceholderButtons(); });
    $(key).addEventListener('input',() => {
      const d=drafts[selected.id];
      d[key] = $(key).value;
      if (key === 'body' && selected.id === 'postcard') {
        Welcome.editPostcardNote(selected,d);
        moonNote.value = 'own';
      }
      if (key === 'heading' && selected.layout !== 'split') {
        const marker = document.querySelector('.notes-marker [aria-expanded=true]');
        const draft = drafts[selected.id];
        refreshMarker(marker.parentElement,markerName(draft,draft.activeSection || 0));
      }
      renderOutput(); save();
    });
  }
  document.querySelectorAll('[data-token]').forEach(b => b.onclick = () => {
    const target = $(activeField);
    target.setRangeText(b.dataset.token,target.selectionStart,target.selectionEnd,'end');
    target.focus(); target.dispatchEvent(new Event('input'));
  });
  function updatePreviewControls() {
    // Leave every room selectable, including the one underneath an override.
    $('theme').value = personalPreset ? '' : roomTheme;
    $('preset').value = personalPreset;
    $('theme-note').textContent = personalPreset
      ? personalPreset + ' overrides the ' + roomStyles.rooms[roomTheme].label + ' room theme.'
      : '';
    $('theme-note').hidden = !personalPreset;
  }
  for (const group of artworkGroups) {
    const optgroup = document.createElement('optgroup');
    optgroup.label = group.label;
    for (const option of group.options) optgroup.append(new Option(option.label, option.id));
    $('background-artwork').append(optgroup);
  }
  function addOptions(select, styles) {
    const sorted = Object.entries(styles).sort((a, b) => a[1].label.localeCompare(b[1].label));
    for (const [id, style] of sorted) select.add(new Option(style.label, id));
  }
  addOptions($('theme'), roomStyles.rooms);
  addOptions($('preset'), roomStyles.presets);
  function showSelectedStyle() {
    updatePreviewControls();
    switchView('preview');
    renderOutput();
    save();
  }
  function updatePreviewWidthInput() {
    const width = $('frame').getBoundingClientRect().width;
    if (width > 0) $('preview-width').value = Math.round(width);
    updatePreviewFrameHeight();
    scheduleContrast();
  }
  function updatePreviewFrameHeight() {
    const frame = $('frame');
    const previewDocument = frame.contentDocument;
    const content = previewDocument && previewDocument.getElementById('preview-content');
    if (!content) return;
    // The contrast summary can resize the preview during a template switch.
    // Wait for the new split document before measuring its pane table.
    if (selected.layout === 'split' &&
        (content.dataset.revision !== String(revision) || previewDocument.readyState === 'loading')) return;
    const bodyStyles = previewDocument.defaultView.getComputedStyle(previewDocument.body);
    const bodySpace = ['marginTop','marginBottom','paddingTop','paddingBottom']
      .reduce((total, property) => total + (parseFloat(bodyStyles[property]) || 0),0);
    const splitWelcome = selected.layout === 'split';
    if (splitWelcome) {
      const welcome = content.querySelector('.notify > div:first-child');
      const welcomeTables = welcome.querySelectorAll('table');
      const paneTable = welcomeTables[welcomeTables.length - 1];
      const paneContainer = paneTable.parentElement;
      paneTable.style.height = '100%';
      content.classList.add('measure-natural-height');
      const naturalWelcomeHeight = Math.max(welcome.scrollHeight,welcome.getBoundingClientRect().height);
      const welcomeWidth = welcome.getBoundingClientRect().width;
      const naturalContainerStyles = previewDocument.defaultView.getComputedStyle(paneContainer);
      const naturalContainerPadding = ['paddingTop','paddingBottom']
        .reduce((total, property) => total + (parseFloat(naturalContainerStyles[property]) || 0),0);
      const naturalContainerHeight = paneContainer.clientHeight - naturalContainerPadding;
      const naturalTableHeight = paneTable.getBoundingClientRect().height;
      const fixedContentHeight = Math.max(0,naturalContainerHeight - naturalTableHeight);
      const ratioHeight = welcomeWidth / Welcome.wallpaperRatio(drafts[selected.id]);
      content.style.setProperty('--preview-welcome-height',Math.max(naturalWelcomeHeight,ratioHeight) + 'px');
      content.classList.remove('measure-natural-height');
      const containerStyles = previewDocument.defaultView.getComputedStyle(paneContainer);
      const containerPadding = ['paddingTop','paddingBottom']
        .reduce((total, property) => total + (parseFloat(containerStyles[property]) || 0),0);
      const containerHeight = paneContainer.clientHeight - containerPadding;
      paneTable.style.height = Math.max(0,containerHeight - fixedContentHeight) + 'px';
    }
    const contentHeight = Math.max(content.scrollHeight,content.getBoundingClientRect().height) + bodySpace;
    const targetHeight = Math.ceil(contentHeight);
    if (targetHeight > 0 && Math.abs(frame.getBoundingClientRect().height - targetHeight) > 1) {
      frame.style.height = targetHeight + 'px';
    }
  }
  function setPreviewWidth() {
    const width = $('preview-width').valueAsNumber;
    if (!Number.isFinite(width)) return;
    const boundedWidth = Math.max(1,Math.min(10000,Math.round(width)));
    $('frame').style.width = boundedWidth + 'px';
    $('preview-width').value = boundedWidth;
    requestAnimationFrame(updatePreviewFrameHeight);
    scheduleContrast();
  }
  $('preview-width').oninput = setPreviewWidth;
  $('preview-width').onchange = setPreviewWidth;
  $('preview-fit').onclick = () => {
    $('frame').style.width = '';
    updatePreviewWidthInput();
  };
  // Keep warnings separate from validation and from provisional picker edits.
  // Compact summaries use the weakest result for the current colour target.
  function contrastText(result, sample = false) {
    if (!result) return '';
    let name = result.label;
    if (sample) {
      const snippet = Array.from(result.sample);
      name += ' “' + snippet.slice(0,28).join('') + (snippet.length > 28 ? '…' : '') + '”';
      if (result.section != null) {
        const row = document.querySelector('.notes-marker[data-section="' + result.section + '"]');
        const title = row?.firstElementChild.textContent || 'Section ' + (result.section+1);
        name = Array.from(title).slice(0,28).join('') + ' · ' + name;
      }
    }
    if (!result.reading) return name + ' · Contrast unknown. ' + result.advice;
    const rating = result.low ? 'Low contrast' : 'Contrast';
    return name + ' · ' + rating + ' ' + result.reading + (result.estimate ? ' (estimate)' : '') + ' · Aim for ' + result.goal + ':1.' +
      (result.advice ? ' ' + result.advice : '');
  }

  function contrastNote(element,result) {
    const text = contrastText(result);
    if (element.textContent !== text) element.textContent = text;
    element.hidden = !text;
    element.classList.toggle('contrast-low',Boolean(result?.low));
  }

  function colourResults(results,area,target) {
    const active = drafts[selected.id].activeSection || 0;
    return results.filter(item => {
      if (item.section != null && item.section !== active) return false;
      if (area === 'header' && target === 'HeadingColor') return item.area === 'title';
      if (target === 'BackgroundColor') return !item.featured && (item.area === area || item.panel === area);
      if (item.area !== area) return false;
      if (!target) return true;
      if (target === 'HighlightColor') return item.featured;
      return item.target === target;
    });
  }

  function showAreaContrast(area) {
    const menu = $(area+'-color-target');
    const worst = colourResults(contrastResults,area)[0];
    const chosen = colourResults(contrastResults,area,menu.value)[0];
    const trigger = $(area+'-text-color-trigger');
    trigger.classList.toggle('contrast-low',Boolean(worst?.low));
    contrastNote($(area+'-contrast-summary'),worst);
    contrastNote($(area+'-contrast'),chosen);
    for (const option of menu.options) {
      const low = colourResults(contrastResults,area,option.value)[0]?.low;
      if (low) option.label = option.textContent + ' (!)';
      else option.removeAttribute('label');
    }
  }

  function showPaletteContrast(input,readings) {
    // The three pairs describe the palette sample, before template overrides.
    const panel = $('palette-contrast');
    const rows = readings.map(item => {
      const row = document.createElement('div');
      row.textContent = item.label + ' · ' + item.reading + (item.low ? ' · Low' : '');
      row.classList.toggle('contrast-low',item.low);
      return row;
    });
    const hint = document.createElement('div');
    hint.textContent = 'Aim for 4.5:1 in this sample.' +
      (readings.some(item => item.low) ? ' Try a lighter colour on dark fills or a darker one on light fills.' : '');
    panel.replaceChildren(...rows,hint);
    if (input) {
      const pairs = {background:[0,2],accent:[0],text:[1,2],panel:[1]};
      const relevant = pairs[input.id.slice(7)].map(i => readings[i]);
      contrastNote($('cp-contrast'),relevant.sort((a,b) => a.value-b.value)[0]);
    }
  }

  function pickerContrast(results) {
    const id = colourInput?.id || '';
    const area = id.replace(/-text-color$/,'');
    const result = id === 'welcome-color' ? results.find(item => item.usesBackground)
      : colorAreas[area] ? colourResults(results,area,$(area+'-color-target').value)[0] : null;
    contrastNote($('cp-contrast'),result);
  }

  function showContrast(results) {
    contrastResults = results;
    for (const area of Object.keys(colorAreas)) showAreaContrast(area);
    const lows = results.filter(item => item.low);
    const warning = $('contrast-warning');
    const first = contrastText(lows[0],true);
    if (warning.textContent !== first) warning.textContent = first;
    warning.hidden = !first;
    const more = $('contrast-more');
    more.hidden = lows.length < 2;
    more.querySelector('summary').textContent = more.hidden ? '' : (lows.length-1) + ' more to check';
    more.querySelector('ul').replaceChildren(...lows.slice(1).map(item => {
      const row = document.createElement('li');
      row.textContent = contrastText(item,true);
      return row;
    }));
    for (const row of document.querySelectorAll('.notes-marker')) {
      const low = lows.find(item => item.section === Number(row.dataset.section));
      row.classList.toggle('contrast-low',Boolean(low));
      if (low) row.firstElementChild.setAttribute('aria-description',contrastText(low));
      else row.firstElementChild.removeAttribute('aria-description');
    }
    contrastNote($('welcome-contrast'),results.find(item => item.usesBackground && (item.low || !item.reading)));
    contrastNote($('stream-contrast'),results.find(item => item.area === 'streams'));
    positionColorPicker();
  }

  async function checkContrast(content) {
    clearTimeout(contrastTimer);
    if (content?.dataset.revision !== String(revision)) return;
    const loading = WelcomeContrast.prepareScene(content,previewDraft);
    if (loading) {
      await loading;
      if (content.dataset.revision !== String(revision)) return;
    }
    const results = WelcomeContrast.inspect(content,selected,previewDraft);
    if (previewDraft === drafts[selected.id]) showContrast(results);
    if ($('colour-picker').open && !colourInput?.id.startsWith('custom-')) pickerContrast(results);
    $('contrast-warning').removeAttribute('aria-busy');
  }

  function scheduleContrast() {
    clearTimeout(contrastTimer);
    contrastTimer = setTimeout(() => {
      const doc = $('frame').contentDocument;
      if (doc?.readyState === 'complete') checkContrast(doc.getElementById('preview-content'));
    },100);
  }

  $('frame').addEventListener('load', () => {
    updatePreviewWidthInput();
    const content = $('frame').contentDocument.getElementById('preview-content');
    $('copy-rendered').disabled = $('copy').disabled || content?.dataset.revision !== String(revision);
    if (content?.dataset.revision === String(revision)) {
      checkContrast(content);
    }
    // Keep the sandbox on the preview. The editor has an explicit Open link.
    content?.addEventListener('click',event => {
      if (!event.target.closest('a')) return;
      event.preventDefault();
      clearTimeout(feedbackTimer);
      $('feedback').textContent = 'Use Open next to the stream in Stream links to listen in a new tab.';
      $('feedback').hidden = false;
      feedbackTimer = setTimeout(() => { $('feedback').hidden = true; },4500);
    });
  });
  window.addEventListener('resize', updatePreviewWidthInput);
  if (window.ResizeObserver) new ResizeObserver(() => {
    // Let the scrollbar and wrapping settle before writing the height back
    // on narrow screens and in a square City Lights preview.
    if (selected.id === 'signal' || matchMedia('(max-width:720px)').matches) requestAnimationFrame(updatePreviewWidthInput);
    else updatePreviewWidthInput();
  }).observe($('preview-stage'));
  $('theme').onchange = () => {
    roomTheme = $('theme').value;
    personalPreset = '';
    showSelectedStyle();
  };
  $('preset').onchange = () => {
    personalPreset = $('preset').value;
    showSelectedStyle();
  };
  updatePreviewControls();
  const gallery = installCreatorGallery({
    current:()=>selected, defaultDraft, previewDocumentHead, icon,
    select(template) {
      if(gallery.starting()){
        gallery.leave();
        savedSelection=selected;
        roomCards=new Set();
      }
      selected = template;
      if(roomCards && !roomCards.has(template.id)){
        roomCards.add(template.id);
        untouched.set(template.id,drafts[template.id]);
        drafts[template.id]=defaultDraft(template);
        histories.delete(template.id);
      }
      openDraft();
      if(roomCards){
        $('draft-status').textContent=untouched.has(template.id)?'New welcome':saveState;
      }else save();
    }
  });

  function restoreTemplate(restored) {
    const previous = drafts[selected.id].previousBackground;
    if (previous) restored.previousBackground ??= previous;
    replaceDraft(restored);
    save();
  }
  $('reset-template').onclick = () => {
    closeReset(true);
    if (!templateDefaults[selected.id]) return;
    restoreTemplate(defaultDraft(selected));
    announceDefault('Saved default restored');
  };
  $('restore-original').onclick = () => {
    closeReset(true);
    confirmAction('Restore original template?',
      'This replaces the current text, artwork and formatting in ' + selected.name + '.' +
      ' Your saved default will stay available.', 'Restore original', () => {
        restoreTemplate(newDraft(selected));
        announceDefault('Original template restored');
      });
  };
  function saveTemplateDefault() {
    templateDefaults[selected.id] = structuredClone(drafts[selected.id]);
    if (Welcome.selectedArtwork(selected,drafts[selected.id]) === 'wings-vale') {
      templateDefaults[selected.id].butterfly = Welcome.butterflySettings(drafts[selected.id].butterfly);
    }
    gallery?.refresh();
    save();
    announceDefault('Default saved locally');
  }
  $('save-template-default').onclick = () => {
    if (!templateDefaults[selected.id]) return saveTemplateDefault();
    confirmAction('Replace saved default?',
      'This draft will replace your saved default for ' + selected.name + ' and update its gallery thumbnail.',
      'Replace default', saveTemplateDefault);
  };
  $('clear-template-default').onclick = () => {
    closeReset(true);
    if (!templateDefaults[selected.id]) return;
    confirmAction('Clear saved default?',
      'The original ' + selected.name + ' thumbnail will return. Your current draft will stay as it is.',
      'Clear default', () => {
        delete templateDefaults[selected.id];
        gallery?.refresh();
        save();
        announceDefault('Saved default cleared');
      });
  };
  $('view-html').onclick = () => switchView('html');
  $('view-preview').onclick = () => switchView('preview');
  $('guide-close').onclick = () => $('guide').close();
  function renderedFragment(doc, welcome) {
    // Paste targets don't have Filetopia's positioning and opacity classes.
    const fragment = welcome.cloneNode(true);
    const elements = welcome.querySelectorAll('[class]');
    fragment.querySelectorAll('[class]').forEach((element, index) => {
      const style = doc.defaultView.getComputedStyle(elements[index]);
      element.style.position = style.position;
      element.style.opacity = style.opacity;
    });
    return fragment.innerHTML;
  }

  $('copy-rendered').onclick = async () => {
    const version = revision;
    switchView('preview');
    updatePreviewFrameHeight();
    const doc = $('frame').contentDocument;
    const welcome = doc.querySelector('#preview-content > .notify');
    const markup = renderedFragment(doc, welcome);
    // Substituting names and inlining preview styles can increase the size.
    // Validate the exact fragment before either clipboard path runs.
    const problem = issues(drafts[selected.id],measure(markup),selected);
    if (problem) {
      clearTimeout(feedbackTimer);
      $('feedback').textContent = 'Formatted welcome could not be copied. ' + problem;
      $('feedback').hidden = false;
      return;
    }
    const links = [...welcome.querySelectorAll('a[href]')].map(a => a.href);
    const text = [welcome.innerText,...links].join('\n');
    let copied = false;
    try {
      const bridge=window.app||window.studioClipboard;
      if(typeof bridge?.copyHtml==='function'){
        if(!bridge.copyHtml(markup,text))throw Error('Desktop copy unavailable');
      }else await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([markup], {type:'text/html'}),
        'text/plain': new Blob([text], {type:'text/plain'})
      })]);
      copied = true;
    } catch {
      if (version !== revision) return;
      // Local files and older browsers may only support copying a selection.
      doc.defaultView.focus();
      const selection = doc.getSelection();
      selection.selectAllChildren(welcome);
      try { copied = doc.execCommand('copy'); } catch { copied = false; }
      if (copied) selection.removeAllRanges();
    }
    if (version !== revision) return;
    clearTimeout(feedbackTimer);
    $('copy').querySelector('span').textContent = 'Copy HTML';
    $('feedback').hidden = false;
    $('feedback').textContent = copied
      ? 'Formatted welcome copied. Paste into a rich-text editor.'
      : 'Welcome selected. Use your browser’s Copy command.';
    if (copied) feedbackTimer = setTimeout(() => { $('feedback').hidden = true; },4500);
  };
  $('copy').onclick = async () => {
    const version = revision;
    const value = html;
    let copied = false;
    try {
      if(typeof window.app?.copyText==='function')copied=Boolean(window.app.copyText(value));
      else if(typeof window.studioClipboard?.copyText==='function')copied=Boolean(window.studioClipboard.copyText(value));
      else {await navigator.clipboard.writeText(value);copied=true;}
      if(!copied)throw Error('Copy failed');
    } catch {
      if (version !== revision) return;
      switchView('html');
      const source=$('source');
      source.focus();source.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
    }
    if (version !== revision) return;
    $('feedback').hidden = false;
    $('feedback').textContent = copied ? 'Copied. Your welcome HTML is ready to paste.' : 'HTML selected. Use your browser’s Copy command.';
    if (copied) {
      $('copy').querySelector('span').textContent = 'Copied';
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => { $('copy').querySelector('span').textContent = 'Copy HTML'; $('feedback').hidden = true; },4500);
    }
  };
  function downloadHtml(filename,content) {
    if(typeof window.app?.downloadHtml==='function'){
      return window.app.downloadHtml(filename,content);
    }
    if(typeof window.studioWindow?.save==='function'){
      return window.studioWindow.save(filename,content);
    }
    const url = URL.createObjectURL(new Blob([content],{ type:'text/html;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    return true;
  }
  $('download').onclick = () => {
    if(!downloadHtml(selected.id+'-welcome.html',html))return;
    $('feedback').textContent = 'Welcome HTML prepared for download.'; $('feedback').hidden = false;
  };
  // A tentative colour affects only the preview. The normal input handlers
  // remain responsible for saving the final selection, including glass undo.
  function previewColour(input,colour) {
    const id = input.id;
    // The template inspector commits colours to its own copy on Apply.
    if (id.startsWith('ps-')||input.closest('#ps-properties,#welcome-exchange'))return;
    if (id.startsWith('custom-')) return updatePaletteSample(input,colour);
    if (id === 'stained-brush' || id === 'glass-brush') return;
    const original = drafts[selected.id];
    if (!colour) return renderPreview(original,html);
    const draft = {...original};
    if (id === 'welcome-color') draft.welcomeBackground = colour;
    else if (id.startsWith('screenprint-')) draft.screenprint={...draft.screenprint,[input.name]:colour};
    else if (id === 'mandala2-colour') draft.mandala2=maker2.paint(colour);
    else if (id === 'stained-lead') draft.stained = {...draft.stained,lead:colour};
    else if (id.startsWith('glass-')) draft.glass = {...draft.glass,[input.name]:colour};
    else if (id.startsWith('ring-')) {
      draft.mandala = Welcome.mandalaSettings(draft.mandala);
      draft.mandala.ringColors[Number(id.split('-')[1])-1] = colour;
    } else {
      const side = id.replace(/-text-color$/,'');
      const key = $(side+'-color-target').value;
      draft[side === 'title' && key === 'TextColor' ? 'headerHeadingColor' : side+key] = colour;
      if (key === 'BorderColor') draft[colorAreas[side].border] = true;
      if (key === 'BackgroundColor' && shadeAreas.includes(side)) {
        const fill = Welcome.fillKey(selected,side);
        if (fill.endsWith('FillTransparency') && draft[fill] === undefined) Welcome.setElementValue(selected,draft,side,'Transparency',20);
      }
    }
    renderPreview(draft,generate(selected,draft));
  }
  installColourPicker({
    memory:pickerMemory, save:persistState, preview:previewColour,
    onOpen(input) {
      colourInput = input;
      if (input.id.startsWith('custom-')) updatePaletteSample(input);
      else pickerContrast(contrastResults);
    },
    artwork:() => html.match(/<img src="(data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+)" alt="" width="208" height="84"/)?.[1]
  });
  installWelcomeExchange({
    current:()=>({template:selected,draft:drafts[selected.id]}),
    watchDraft(template){
      const entry=drafts[template.id],before=JSON.stringify(entry);
      return ()=>drafts[template.id]===entry&&JSON.stringify(entry)===before;
    },
    cleanSvg:url=>svgDataUrl(sanitizeSvg(new TextDecoder().decode(Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))))),
    confirm:confirmAction,
    previewHead:d=>previewDocumentHead(d,roomStyles.presets[personalPreset]||roomStyles.rooms[roomTheme]),
    addPalette:(id,colours)=>{customPalettes[id]=colours;},
    notice(message){
      $('draft-status').textContent=message;clearTimeout(statusTimer);statusTimer=setTimeout(()=>$('draft-status').textContent=saveState,6500);
    },
    apply(template,draft){
      // A displaced background belongs to this workspace, never to the file.
      const previous=drafts[template.id]?.previousBackground;
      if(previous)draft.previousBackground??=structuredClone(previous);
      if(gallery?.starting()){gallery.leave();gallery.showCurrent();}
      roomCards?.add(template.id);
      if(selected!==template){selected=template;gallery.showCurrent();openDraft();}
      replaceDraft(draft);
      save();
      editor.scrollIntoView({block:'start'});
    }
  });
  function desktopActions(){
    WelcomeReview.start(roomName,html);
    const button=$('apply-room');
    button.hidden=!roomName||typeof window.app?.applyWelcome!=='function';
    button.textContent='Apply to #'+roomName;
    button.disabled=$('copy').disabled;
  }
  function roomStillCurrent(review) {
    try {
      const host = window.app;
      if (review.host !== host || review.room !== roomName ||
          review.version !== WelcomeReview.version() ||
          review.original !== WelcomeReview.original.source?.() ||
          WelcomeReview.original.stale?.()) return false;
      // Older bridges only supply the opening welcome. Never downgrade a
      // live review to that mode if the reader disappears or fails.
      if (!review.live && typeof host.currentWelcome !== 'function') return true;
      return typeof review.original === 'string' && host.currentWelcome() === review.original;
    } catch {
      return false;
    }
  }
  function stopRoomApply() {
    $('feedback').textContent = 'The room changed or its welcome could not be verified. Nothing was applied. Reopen the room and review it again.';
    $('feedback').hidden = false;
  }
  $('apply-room').onclick=()=>{
    if(gallery?.starting()||$('copy').disabled||$('apply-room').hidden)return;
    // A resumed draft may already contain edits when the editor opens.
    // Only fall back to that opening draft if no room HTML was supplied.
    const original=WelcomeReview.original.source?.();
    if(typeof original === 'string' ? html===original : WelcomeReview.unchanged(html)){
      $('feedback').textContent='No changes to apply. The current room is unchanged.';
      $('feedback').hidden=false;return;
    }
    if(saveState==='Session only'){
      $('feedback').textContent='Use Save welcome or Copy HTML. Reopen the current room before replacing its welcome.';
      $('feedback').hidden=false;
      return;
    }
    const review = {original, room:roomName, version:WelcomeReview.version(), host:window.app,
      live:typeof window.app.currentWelcome === 'function' || !!WelcomeReview.original.stale};
    if (!roomStillCurrent(review)) return stopRoomApply();
    const proposed=html;
    WelcomeReview.compare({before:original,after:proposed,action:$('apply-room').textContent,
      warning:'This replaces the entire welcome. If the room has changed, cancel and reopen it first. Save in Room Properties to publish.',
      commit:()=>{if(html===proposed&&!$('copy').disabled&&!$('apply-room').hidden)applyToRoom(review);}});
  };
  function applyToRoom(review){
    if (!roomStillCurrent(review)) return stopRoomApply();
    const id = selected.id, fresh = untouched.has(id), proposed = html;
    let error;
    if (fresh) {
      // Check storage with the previous draft still in place.
      persistState();
      if (saveState === 'Session only') {
        $('feedback').textContent = 'Could not save the draft. Nothing was applied. Use Save welcome to keep this design.';
        $('feedback').hidden = false;
        return;
      }
    }
    // Saving calls into the client. Recheck after that call, immediately
    // before handing the replacement to Room Properties.
    if (fresh && !roomStillCurrent(review)) return stopRoomApply();
    applyingCard = fresh;
    try { error = String(window.app.applyWelcome(proposed) || ''); }
    catch { error = 'Could not load this welcome into Room Properties.'; }
    finally { applyingCard = false; }
    if (!error) {
      if (fresh && selected.id === id && untouched.has(id) && html === proposed) {
        const prior = untouched.get(id);
        persistState(id);
        if (saveState === 'Session only') {
          error = 'Loaded in Room Properties, but the new draft could not be saved. Use Save welcome to keep this design.';
        } else {
          savedSelection = selected;
          untouched.delete(id);
          if (prior) histories.get(id).current = JSON.stringify(prior);
          rememberEdit();
        }
      }
      WelcomeReview.applied(proposed);
      gallery?.applied(proposed);
    }
    $('feedback').textContent = error || 'Loaded in Room Properties. Save there to publish.';
    $('feedback').hidden=false;
  };
  window.ftBridgeReady=()=>{
    if(window.app&&!bridgeLoaded){
      bridgeLoaded=true;
      try {
        const raw=workspace.fromHost(window.app);
        if(raw){
          restoreState(String(raw));histories.clear();
          updatePreviewControls();gallery?.showCurrent();openDraft();
        }
      } catch {saveState='Session only';}
    }
    desktopActions();
  };
  window.ftConfigure=json=>{
    let config;
    try{config=typeof json==='string'?JSON.parse(json):json;}catch{return;}
    if(!config)return;
    roomName=typeof config.room==='string'?config.room:'';
    if(gallery){
      if(roomCards){
        endRoomBrowse();
        openDraft();
        $('draft-status').textContent=saveState;
      }
      gallery.configure(roomName);
    }
    if(Object.hasOwn(roomStyles.rooms,config.roomTheme)){
      roomTheme=config.roomTheme;personalPreset='';updatePreviewControls();
    }
    desktopActions();renderOutput();
  };
  $('draft-status').textContent = saveState;
  gallery?.showCurrent(); openDraft();
  if(window.app)window.ftBridgeReady();
})();
