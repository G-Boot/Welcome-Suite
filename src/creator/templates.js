/* Browser scripts use a shared namespace so that the editor also works over file://. */
const Welcome = (() => {
  const palettes = {
    phosphor: ['Phosphor', '#101e17', '#9deca6', '#d7e6d9', '#233e2c'],
    orchid:   ['Orchid', '#251e34', '#d7b3ff', '#eee3f7', '#40314e'],
    amber:    ['Amber', '#2a2118', '#ffcb82', '#f2e5d4', '#4b3823'],
    glacier:  ['Glacier', '#142530', '#93d7f4', '#dae9f1', '#29414e'],
    coral:    ['Coral', '#302026', '#ffb0a0', '#f7dedd', '#4d3036'],
    lagoon:   ['Lagoon', '#082d32', '#65e1d0', '#def8f3', '#17444a'],
    cobalt:   ['Cobalt', '#0b183e', '#88b1ff', '#e6edff', '#24315c'],
    ruby:     ['Ruby', '#380e21', '#ff88aa', '#ffe6eb', '#572138'],
    citrus:   ['Citrus', '#202509', '#d4ed55', '#f3f6d8', '#384019'],
    copper:   ['Copper', '#30190f', '#ffab72', '#ffead8', '#4e301f'],
    slate:    ['Slate', '#182127', '#b1c5cf', '#edf2f4', '#313e46'],
    noir:     ['Noir', '#080808', '#ffffff', '#f5f5f5', '#252525'],
    paper:    ['Paper', '#f7f3e8', '#534d31', '#302e27', '#e3dfcf'],
    seafoam:  ['Seafoam', '#e1f8ee', '#086248', '#173d31', '#c4e9d9'],
    lilac:    ['Lilac', '#f3edff', '#623590', '#322341', '#e1d5f4'],
    azure:    ['Azure', '#eaf4ff', '#174d96', '#19364d', '#cddff5'],
    rose:     ['Rose', '#ffebf1', '#91234e', '#4b2433', '#f6d1de'],
    honey:    ['Honey', '#fff5ca', '#704700', '#43351c', '#f1df9c'],
    sage:     ['Sage', '#eaf1df', '#3c5828', '#29351f', '#d4e2c4'],
    peach:    ['Peach', '#fff0e0', '#8c390f', '#492e23', '#f5d6be'],
    ice:      ['Ice', '#e4f8fc', '#07566a', '#173e47', '#c3e5ed'],
    linen:    ['Linen', '#f4eee7', '#674131', '#3b302a', '#e2d5c9'],
    iris:     ['Iris', '#eef0ff', '#3e4690', '#2e304c', '#d8dcf4'],
    ink:      ['Ink', '#ffffff', '#151515', '#161616', '#e2e2e2']
  };

  // Each layout has its own content and composition. Drafts retain all fields.
  // Defaults set the opening design. A named poster can also be applied
  // independently, without replacing the editor's copy or section order.
  const creatorTemplates = [
    { id:'garden', name:'Garden Gate', type:'Social', palette:'phosphor', art:'garden', layout:'lodge', backgroundArtwork:'garden-spring', posterName:'Spring Bloom',
      posterDefaults:{frameRatio:'4:3', headerSize:12, titleSize:32, titleGap:0, bodySize:17, bodyGap:0,
        headerAlign:'center', titleAlign:'center', bodyAlign:'center', sectionAlign:'center', notesAlign:'center', footerAlign:'center',
        headerFillTransparency:100, bodyPadding:10,
        sectionFillTransparency:10, sectionDirection:'centre', sectionFade:45, sectionGap:0, sectionPadding:6, sectionSize:17,
        footerGap:0, footerPadding:10, footerSize:16},
      label:'', title:'', body:'Welcome, $nick!', heading:'', notes:'', footer:'' },
    { id:'aurora', name:'Aurora Skies', type:'Community', palette:'cobalt', art:'aurora-fjord', layout:'center', backgroundArtwork:'aurora-fjord', posterColours:auroraColours, noteMarker:'✦', markerName:'Stars',
      posterDefaults:{frameRatio:'4:3',titleSize:32, titleGap:0, headerSize:12, bodySize:18, bodyGap:0, bodyPadding:10, textShadow:'auto',
        sectionSize:16, sectionGap:0, sectionPadding:10, sectionDirection:'centre', sectionFade:60, notesSize:15,
        footerGap:0, footerSize:15, footerPadding:10},
      label:'', title:'', body:'Welcome, $nick!', heading:'', notes:'', footer:'' },
    { id:'butterfly', name:'Butterfly Vale', type:'Social', palette:'lagoon', art:'wings-vale', layout:'center', backgroundArtwork:'wings-vale', posterColours:wingColours, noteMarker:'✿', markerName:'Flowers',
      posterDefaults:{frameRatio:'4:3',titleSize:32, titleGap:0, headerSize:12, bodySize:18, bodyGap:0, bodyPadding:10, textShadow:'auto',
        sectionSize:17, sectionGap:0, sectionPadding:10, sectionDirection:'centre', sectionFade:65, notesSize:15,
        footerGap:0, footerSize:16, footerPadding:11},
      label:'', title:'', body:'Welcome, $nick!', heading:'', notes:'', footer:'' },
    { id:'autumn', name:'Autumn Woods', type:'Community', palette:'copper', art:'foxfire-woods', layout:'center', backgroundArtwork:'foxfire-woods', posterColours:woodColours, noteMarker:'❧', markerName:'Leaves',
      posterDefaults:{frameRatio:'4:3',titleSize:32, titleGap:0, headerSize:12, bodySize:18, bodyGap:0, bodyPadding:10, textShadow:'auto',
        sectionSize:17, sectionGap:0, sectionPadding:10, sectionDirection:'centre', sectionFade:70, notesSize:15,
        footerGap:0, footerSize:16, footerPadding:11},
      label:'', title:'', body:'Welcome, $nick!', heading:'', notes:'', footer:'' },
    { id:'cinema', name:'Film Society', type:'Events', titleSize:24, palette:'coral', art:'cinema', layout:'center', backgroundArtwork:'cinema-premiere-902',
      posterDefaults:{bodySize:15, textShadow:'auto', sectionTransparency:60, sectionPadding:12, notesGap:8,
        borderSection:true, sectionBorderStyle:'double', sectionBorderWidth:3, premiereGold:true},
      defaults:{palette:'noir', frameRatio:'16:9', title:'Welcome to Film Society', heading:'Screening notes',
        body:'Take a seat, $nick. The conversation in $channel starts after the credits.'},
      label:'EVENING SCREENING', title:'FILM SOCIETY', body:'Welcome to $channel, $nick.', heading:'SCREENING NOTES', notes:'Name the film before discussing it.\nGive a heads-up before spoilers.', footer:'Enjoy the show.' },
    { id:'signal', name:'City Lights', type:'Two panes', palette:'glacier', art:'signal', layout:'split', paneBackground:'panel', label:'CITY LIGHTS', title:'Welcome, $nick', body:'You’re tuned to $channel. Introduce yourself and tell us what you’re working on.', heading:'On the board', notes:'Today’s topic: works in progress.\nShare a question or lend a hand.', footer:'Thanks for dropping by.', leftPercent:60, backgroundUrl:'', backgroundArtwork:'city', leftTransparency:30, rightTransparency:40,
      defaults:{palette:'noir', wallpaperRatio:'21:9', rightVisible:false, backgroundTransparency:0, cityShadeVersion:2,
        leftTransparency:40, leftFade:70, leftPadding:8, leftDirection:'top', leftSize:14, rightSize:14,
        leftTextColor:'#f5f5f5', rightTextColor:'#f5f5f5', leftHeadingColor:'#f5f5f5', leftBackgroundColor:'#080808',
        headerTransparency:50, footerTransparency:50, headerDirection:'left', footerDirection:'left', headerFade:100, footerFade:100,
        headerTextColor:'#f5f5f5', headerShadow:'auto', footerShadow:'auto',
        borderHeader:true, borderFooter:true, borderLeftPane:true, headerBackgroundColor:'#654737', footerBackgroundColor:'#654737',
        headerBorderColor:'#CDAB8F', footerBorderColor:'#CDAB8F', leftBorderColor:'#CDAB8F'} },
    { id:'express', name:'Night Express', type:'Events', palette:'cobalt', art:'express', layout:'timetable', backgroundArtwork:'express-moonlight',
      defaults:{palette:'noir', backgroundTransparency:30, frameRatio:'custom', customFrameWidth:1200, customFrameHeight:1050, textShadow:'auto',
        express:{phase:'crescent',lights:false,aurora:false},
        headerAlign:'center', headerSize:12, titleAlign:'center', titleGap:0, titleSize:28,
        bodyAlign:'center', bodyGap:2, sectionAlign:'center', sectionSize:17, sectionWidth:90, sectionPadding:8, sectionGap:16,
        borderSection:true, sectionBorderStyle:'double', sectionBorderWidth:3, footerAlign:'center', footerGap:15, footerPadding:5,
        label:'', title:'', body:'', heading:'All aboard, $nick!', footer:'Welcome to $channel. Platform\u00a007\u00a0·\u00a0All times UTC',
        notes:'20:00 | Introductions\n20:15 | Travel stories\n21:00 | Open chat'},
      label:'NIGHT EXPRESS  /  PLATFORM 07', title:'All aboard, $nick', body:'Welcome to $channel. Grab a window seat and tell us where you’re joining from.',
      heading:'Tonight’s departures · UTC', notes:'* 20:00 | Introductions\n20:15 | Travel stories\n21:00 | Open chat', footer:'Missed a stop? Jump in anytime.' },
    { id:'ocean', name:'Ocean Depths', type:'Community', palette:'cobalt', art:'into-blue-902', layout:'center', backgroundArtwork:'into-blue-902', posterName:'Into the Blue', posterColours:oceanColours, noteMarker:'○', markerName:'Bubbles',
      posterDefaults:{oceanOverlay:true, noSections:true, label:'', body:'', heading:'', notes:'', titleSize:23, titleGap:0, headerSize:11,
        headerFillTransparency:80, headerFade:60, bodySize:15, bodyGap:0, bodyPadding:5, bodyFillTransparency:30,
        bodyDirection:'centre', bodyFade:75, textShadow:'auto', sectionSize:16, sectionGap:0, sectionPadding:4,
        sectionTransparency:30, sectionDirection:'centre', sectionFade:75, notesSize:14,
        footerGap:0, footerSize:16, footerFillTransparency:80, footerFade:60},
      label:'✧  THE DIVE CLUB  ✧', title:'Ocean Depths', body:'Welcome to $channel, $nick.',
      heading:'Dive log', notes:'What swam past you today?\nShare a photo from your dive.', footer:'Listen for the whales.' },
    { id:'mandala', name:'Mandala Creator', type:'Art', palette:'orchid', art:'mandala-902', layout:'center', backgroundArtwork:'mandala-902', posterColours:mandalaColours, noteMarker:'◆', markerName:'Diamonds',
      posterDefaults:{palette:'noir', mandala:{motif:'fan',petals:9,rings:2,ringMotifs:[null,'fan',null,'lace'],
          ringColors:[null,null],ringRotations:[null,null,null,-18,-16],offset:43,rotation:22,weight:3,outline:true},
        noSections:true, label:'', title:'', footer:'', titleSize:32, titleGap:0, bodySize:16, bodyGap:14, bodyPadding:14, textShadow:'auto',
        sectionSize:16, sectionGap:0, sectionPadding:10, sectionDirection:'centre', sectionFade:70, notesSize:15,
        footerGap:0, footerSize:15, footerPadding:10},
      label:'OPEN STUDIO', title:'The Art Circle', body:'Welcome to $channel, $nick.', heading:'', notes:'', footer:'What are you working on today?' },
    { id:'mandala2', name:'Mandala Maker 2', type:'Art', palette:'cobalt', art:'mandala2', layout:'center', backgroundArtwork:'mandala2',
      noteMarker:'✧', markerName:'Stars',
      defaults:{frameRatio:'16:10',mandala2:{preset:'peacock'},noSections:true,headerSize:12,headerPadding:0,
        titleSize:30,titleGap:0,bodySize:22,bodyGap:0,bodyPadding:3,sectionSize:17,sectionGap:4,sectionPadding:8,
        notesSize:15,footerGap:0,footerSize:16,footerPadding:8,textShadow:'off'},
      label:'', title:'', body:'Welcome, $nick', heading:'', notes:'', footer:'' },
    { id:'glass', name:'Stained Glass Studio', type:'Art', palette:'cobalt', art:'glass-902', layout:'center', backgroundArtwork:'glass-902', posterName:'Alpine Lake', posterColours:glassColours, noteMarker:'✦', markerName:'Stars',
      posterDefaults:{frameRatio:'16:10', glass:{shape:'lake',palette:'Jewel',light:90,shading:75},
        noSections:true, label:'', title:'', footer:'', titleSize:32, titleGap:0, bodySize:17, bodyGap:0, bodyPadding:8, textShadow:'auto',
        sectionSize:16, sectionGap:0, sectionPadding:10, sectionDirection:'centre', sectionFade:70, notesSize:15,
        footerGap:0, footerSize:15, footerPadding:10},
      label:'OPEN STUDIO', title:'Through the Glass', body:'Welcome to $channel, $nick.', heading:'', notes:'', footer:'Stay and share a little colour.' },
    { id:'cafe', name:'Midnight Café', type:'Social', palette:'phosphor', art:'cafe', layout:'center', backgroundArtwork:'cafe',
      posterDefaults:{frameRatio:'16:9', headerSize:12, titleSize:36, titleGap:0, bodySize:17, bodyGap:6, bodyPadding:0,
        sectionSize:16, sectionGap:9, sectionPadding:6, sectionTransparency:100, notesSize:15,
        footerGap:10, footerSize:15, footerPadding:0, textShadow:'off'},
      label:'', title:'Midnight Café', body:'Come in from the rain, $nick.\nYour usual table is free.', heading:'', notes:'', footer:'' },
    { id:'lantern', name:'Lantern Festival', type:'Events', palette:'cobalt', art:'lantern', layout:'center', backgroundArtwork:'lantern', posterColours:lanternColours, noteMarker:'✿', markerName:'Blossoms',
      posterDefaults:{frameRatio:'16:9',titleSize:32,titleGap:0,headerSize:12,headerPadding:0,bodySize:18,bodyGap:5,bodyPadding:0,textShadow:'auto',
        sectionSize:17,sectionGap:8,sectionPadding:8,sectionDirection:'centre',sectionFade:60,notesSize:15,
        footerGap:0,footerSize:16,footerPadding:9},
      label:'', title:'Lantern Festival', body:'Make a wish, $nick.', heading:'', notes:'', footer:'' },
    { id:'clockwork', name:'Clockwork Emporium', type:'Events', palette:'lagoon', art:'clockwork', layout:'center', backgroundArtwork:'clockwork',
      defaults:{frameRatio:'16:9', headerPadding:0, titleSize:28, titleGap:0, bodySize:22, bodyGap:0, bodyPadding:0,
        sectionGap:8, sectionPadding:8, sectionSize:17, notesSize:15, footerSize:16, footerPadding:4, footerGap:6, textShadow:'auto'},
      label:'', title:'Clockwork Emporium', body:'Right on time, $nick.', heading:'', notes:'', footer:'' },
    { id:'enchanted', name:'Enchanted Forest', type:'Social', palette:'lagoon', art:'enchanted', layout:'center', backgroundArtwork:'enchanted',
      posterColours:enchantedColours, noteMarker:'✦', markerName:'Fireflies',
      defaults:{frameRatio:'16:9',textShadow:'auto',headerSize:12,headerPadding:0,titleSize:26,titleGap:0,
        bodySize:17,bodyGap:0,bodyPadding:0,sectionSize:17,sectionGap:0,sectionPadding:10,notesSize:15,
        footerGap:0,footerPadding:10,footerSize:16},
      label:'', title:'Enchanted Forest', body:'Follow the fireflies, $nick.', heading:'', notes:'', footer:'' },
    { id:'postcard', name:'Postcard Creator', maxTextSize:56, type:'Social', palette:'azure', art:'postcard', layout:'center', backgroundArtwork:'postcard',
      defaults:{frameRatio:'16:9', textShadow:'off', titleGap:0, headerSize:12, headerPadding:0,
        bodyGap:0, bodyPadding:0, sectionSize:19, notesSize:17, sectionGap:10,
        sectionPadding:6, sectionTransparency:100, footerPadding:3, footerGap:9, footerAlign:'right'},
      label:'', title:'Dear $nick,', body:'Wish you were here.\nOh, you are!', heading:'', notes:'', footer:'$channel' },
    { id:'stained', name:'Stained Glass', type:'Art', palette:'cobalt', art:'stained', layout:'center', backgroundArtwork:'stained', posterColours:stainedColours, noteMarker:'❖', markerName:'Jewels',
      defaults:{frameRatio:'16:10',stained:{},headerPadding:0,titleSize:26,titleGap:0,bodySize:18,bodyGap:2,bodyPadding:0,
        sectionSize:17,sectionGap:8,sectionPadding:8,notesSize:15,footerGap:5,footerSize:16,footerPadding:3,textShadow:'off'},
      label:'',title:'Welcome, $nick',body:'',heading:'',notes:'',footer:'' },
  ];
  // This model has its own application. Keep its original draft and project ID.
  const designerTemplate = { id:'picture', name:'Welcome Designer', type:'Your image', palette:'orchid', art:'sunset-neon-902',
      layout:'split', backgroundArtwork:'sunset-neon-902', wallpaperRatio:'auto', leftPercent:50,
      label:'THE PHOTO CLUB', title:'Welcome, $nick', body:'What caught your eye today?',
      heading:'In focus', notes:'Share a favourite photo and the story behind it.', footer:'$channel',
      defaults:{backgroundTransparency:0,backgroundMode:'fit',headerSize:12,headerPadding:9,headerAlign:'center',
        footerSize:14,footerPadding:9,footerAlign:'center',leftPadding:16,rightPadding:16,
        leftSize:15,rightSize:15,leftHeadingSize:28,rightHeadingSize:22,leftGap:2,rightGap:2,
        leftTransparency:10,rightTransparency:10,leftAlign:'center',rightAlign:'center'} };
  const templates = creatorTemplates;

  // Only IDs are needed to recognise archived backgrounds in saved work.
  const archivedArtwork = new Set([
    'garden','classic-garden','garden-bloom','garden-bloom-902','aurora-902','aurora',
    'wings-902','foxfire-902','autumn','cinema','classic-cinema','orbit',
    'classic-orbit','horizons','classic-horizons','sunset','classic-sunset','sunset-neon',
    'classic-alpine','signal','classic-signal','express','classic-express','meetup',
    'classic-meetup','radio','classic-radio','radio-spectrum','arcade','classic-quiet',
    'classic-archive','classic-help','classic-terminal','ocean','desert','botanical',
    'sakura','tropical','winter','reef','clouds','geometry',
    'orbit-giant-902','alpine','radio-airwaves-902','classic-arcade','quiet','archive','help','terminal'
  ]);
  const artworkGroups = [{label:'Artwork', options:[
    {id:'cafe', label:'Midnight Café — Rainy window'},
    {id:'lantern', label:'Lantern Festival — River of Wishes'},
    {id:'clockwork', label:'Clockwork Emporium — Pocket watch'},
    {id:'enchanted', label:'Enchanted Forest — Firefly Hollow'},
    {id:'postcard', label:'Postcard Creator — Air mail'},
    {id:'garden-spring', label:'Garden Gate — Spring Bloom'},
    {id:'aurora-fjord', label:'Aurora Skies — Northern Lights'},
    {id:'wings-vale', label:'Butterfly Vale — Jewel Wings'},
    {id:'foxfire-woods', label:'Autumn Woods — Foxfire Trail'},
    {id:'cinema-premiere-902', label:'Film Society — Premiere (902)'},
    {id:'sunset-neon-902', label:'Sunset Lounge — Neon Tide (902)'},
    {id:'express-moonlight', label:'Night Express — Moonlit Crossing'},
    {id:'into-blue-902', label:'Ocean Depths — Into the Blue (902)'},
    {id:'mandala2', label:'Mandala Maker 2 — Peacock'},
    {id:'mandala-902', label:'Mandala Creator — Lotus (902)'},
    {id:'stained', label:'Stained Glass — Kingfisher'},
    {id:'glass-902', label:'Stained Glass Studio — Iris Arch (902)'},
    {id:'city', label:'City Lights — Backdrop'},
  ]}];
  const upgradedArtwork = new Set();
  const artworkIds = new Set(artworkGroups.flatMap(group => group.options.map(option => option.id)));

  const htmlLimit = 60000;
  const textLimit = 10000;
  const fields = ['label','title','body','heading','notes','footer'];
  const sliderPairs = {
    headerFooterLocked:['headerTransparency','footerTransparency'],
    panesLocked:['leftTransparency','rightTransparency'],
    fadesLocked:['leftFade','rightFade'],
    sizesLocked:['leftSize','rightSize']
  };
  const borderFields = ['borderHeader','borderTitle','borderBody','borderSection','borderNotes','borderFooter','borderLeftPane','borderRightPane'];
  const escapeText = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const lines = text => escapeText(text).replace(/\r\n?|\n/g, '<br>');
  const div = (style, content) => '<div style="' + style + '">' + content + '</div>';

  function httpUrl(value) {
    if (typeof value !== 'string' || !/^https?:\/\/[^/\s]/i.test(value.trim()) || /[\x00-\x1f\\<>"`]/.test(value)) return '';
    try {
      const url = new URL(value.trim());
      if (url.username || url.password || !/^(?:[a-z\d][a-z\d.-]*|\[[a-f\d:]+\])$/i.test(url.hostname)) return '';
      // Filetopia substitutes these tokens throughout the HTML, including attributes.
      const href = url.href.replaceAll("'","%27");
      return /^https?:\/\/[a-z\d~_.@#$%&;:,?=/+!()\[\]-]+$/i.test(href) && !/\$(nick|channel)/i.test(href) ? href : '';
    } catch { return ''; }
  }

  // Filetopia's cssOffsiteUri rule accepts unquoted url(...) values.
  function imageUrl(value) {
    const href = httpUrl(value);
    if (/^https?:\/\/\[/.test(href)) return '';
    return href.replace(/[()\[\]]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  }

  function svgImageSource(value) {
    return typeof value === 'string' && value.length <= htmlLimit &&
      /^data:image\/svg\+xml;base64,[A-Za-z0-9+/]+={0,2}$/.test(value) ? value : '';
  }

  function paneWidth(value) {
    return Number.isInteger(value) && value > 0 && value < 100 ? value : 60;
  }

  function sectionWidth(value) {
    return Number.isInteger(value) && value >= 40 && value <= 100 && value % 5 === 0 ? value : 100;
  }

  // Filetopia's global stylesheet supplies background-layer opacity in tenths.
  function paneTransparency(value) {
    return Number.isInteger(value) && value >= 0 && value <= 100 && value % 10 === 0 ? value : 0;
  }

  function setSliderValue(draft, key, value) {
    if (sliderPairs.sizesLocked.includes(key)) draft[key] = textSize(value);
    else if (sliderPairs.fadesLocked.includes(key)) draft[key] = paneFade(value);
    else draft[key] = paneTransparency(value);
    for (const [lock, pair] of Object.entries(sliderPairs)) {
      if (draft[lock] === true && pair.includes(key)) {
        for (const field of pair) draft[field] = draft[key];
      }
    }
  }

  function welcomeHeaderTransparency(value) {
    return paneTransparency(value);
  }

  function textSize(value) {
    return Number.isInteger(value) && value >= 10 && value <= 24 ? value : 14;
  }

  const textAlignments = ['left','center','right','justify'];
  function textAlignment(value) {
    return textAlignments.includes(value) ? value : 'left';
  }

  const imageModes = ['tile','fit','stretch','no-repeat','repeat-x','repeat-y'];
  function imageMode(value) {
    return imageModes.includes(value) ? value : 'tile';
  }

  const wallpaperRatios = {'16:9':16/9,'16:10':16/10,'4:3':4/3,'21:9':21/9,'1:1':1,'9:16':9/16};
  function validWallpaperDimension(value) {
    const dimension = Number(value);
    return Number.isInteger(dimension) && dimension > 0 && dimension <= 20000;
  }

  function wallpaperRatio(draft) {
    if (draft.wallpaperRatio === 'custom') {
      const width = Number(draft.customWallpaperWidth);
      const height = Number(draft.customWallpaperHeight);
      return validWallpaperDimension(width) && validWallpaperDimension(height) ? width / height : 16 / 9;
    }
    if (draft.wallpaperRatio === 'auto') {
      const width = Number(draft.backgroundImageWidth);
      const height = Number(draft.backgroundImageHeight);
      return Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0 ? width / height : 16 / 9;
    }
    return wallpaperRatios[draft.wallpaperRatio] || 16 / 9;
  }

  function welcomeWidth(value) {
    return Number.isInteger(value) && value >= 60 && value <= 100 && value % 5 === 0 ? value : 100;
  }

  function welcomeRatio(draft) {
    if (draft.frameRatio === 'custom') {
      const width = Number(draft.customFrameWidth);
      const height = Number(draft.customFrameHeight);
      return validWallpaperDimension(width) && validWallpaperDimension(height) ? width / height : 16 / 9;
    }
    if (draft.frameRatio === 'auto') return 0;
    return wallpaperRatios[draft.frameRatio] || 0;
  }

  function stacksPanes(draft) {
    return draft.adaptPaneLayout !== false && wallpaperRatio(draft) <= 1.05;
  }

  function adaptivePaneWidth(draft) {
    const ratio = wallpaperRatio(draft);
    if (ratio >= 2.15) return 66;
    if (ratio >= 1.55) return 60;
    return 52;
  }

  function paneTextVisible(draft,side) {
    const value = draft[side + 'TextVisible'];
    return value !== undefined ? value !== false : draft[side + 'Enabled'] !== false;
  }

  // Space left in a 291px room after the frame and theme insets.
  const cityInnerWidth = 244;
  function paneLayout(draft, template) {
    const automatic = draft.adaptPaneLayout !== false;
    const width = automatic ? adaptivePaneWidth(draft) : paneWidth(draft.leftPercent);
    const stacked = stacksPanes(draft);
    if (!stacked && template?.id === 'signal' && draft.backgroundArtwork === 'city' &&
        !draft.backgroundSvg && !draft.backgroundUrl?.trim()) {
      // fxPro fixes table layout even after RICH strips our table-layout.
      // Cell min-width is ignored. Protect the narrowest factory share and
      // leave space for a 36px heading even at maximum padding and border.
      const minimum = side => {
        if (draft[side + 'Visible'] === false || !paneTextVisible(draft,side)) return 0;
        const format = elementFormat(template,draft,side);
        const stroke = draft[side === 'left' ? 'borderLeftPane' : 'borderRightPane'] ? format.borderWidth : 0;
        const inset = 2 * ((format.padding ?? 12) + stroke);
        return Math.max(34,Math.ceil(100 * (inset + 38) / cityInnerWidth));
      };
      const fitted = Math.max(minimum('left'),Math.min(width,100 - minimum('right')));
      if (fitted !== width) return {automatic,width:fitted,stacked,requested:width};
    }
    return {automatic, width, stacked};
  }

  function validCustomPalette(key, colors) {
    return /^custom-[0-9]+$/.test(key) && Array.isArray(colors) && colors.length === 5 &&
      typeof colors[0] === 'string' && colors[0].trim().length > 0 && colors[0].length <= 40 &&
      colors.slice(1).every(color => textColor(color, null));
  }

  // The saved City Lights design is the reference for every switch. Mapping
  // from that reference avoids accumulating changes on a round trip.
  function matchSignalColors(draft, saved, next, previous) {
    if (!saved) return;
    const original = palettes[saved.palette];
    const source = draft.palette === saved.palette ? previous : original;
    for (const side of ['header','left','right','footer']) {
      const pane = side === 'left' || side === 'right';
      const roles = {BackgroundColor:pane ? 4 : 1, TextColor:pane ? 3 : 2, BorderColor:2, HeadingColor:2};
      for (const [target, fallback] of Object.entries(roles)) {
        const field = side + target;
        const color = textColor(saved[field],null);
        if (!color) continue;
        const index = source.findIndex((value,i) => i > 0 && value.toLowerCase() === color.toLowerCase());
        const role = index > 0 ? index : fallback;
        // Keep manual edits made since saving, including a reset to automatic.
        if (draft[field] === color || draft[field] === previous[role]) {
          const editingOriginal = previous !== original && draft.palette === saved.palette;
          draft[field] = next === original && !(editingOriginal && index > 0) ? color : next[role];
        }
      }
    }
  }

  function applyPalette(draft, key, previousInk = palettes[draft.palette][3], options = {}) {
    const {signalDefault, previous = palettes[draft.palette]} = options;
    matchSignalColors(draft,signalDefault,palettes[key],previous);
    for (const field of ['leftTextColor', 'rightTextColor']) {
      if (!signalDefault?.[field] && draft[field] === previousInk) draft[field] = palettes[key][3];
    }
    if (Array.isArray(draft.picture?.rows)) {
      for (const row of draft.picture.rows) {
        for (const field of ['leftTextColor','rightTextColor']) {
          if (row?.data?.[field] === previousInk) row.data[field] = palettes[key][3];
        }
      }
    }
    draft.palette = key;
  }

  function textColor(value, fallback) {
    return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value) ? value : fallback;
  }

  function bounded(value, min, max, fallback) {
    return Number.isInteger(value) && value >= min && value <= max ? value : fallback;
  }

  function contrastShadow(color) {
    const [red, green, blue] = color.slice(1).match(/../g).map(hex => parseInt(hex,16));
    return 0.299 * red + 0.587 * green + 0.114 * blue >= 128 ? 'dark' : 'light';
  }

  // All values reaching inline CSS are bounded numbers or allowlisted choices.
  function elementFormat(template, draft, area) {
    const split = template.layout === 'split';
    const pane = area === 'left' || area === 'right';
    const get = suffix => draft[area + suffix];
    const screeningNotes = template.id === 'cinema' && area === 'notes';
    const defaultAlign = screeningNotes ? 'left' : ['center','lounge'].includes(template.layout) ? 'center' : 'left';
    const align = textAlignments.includes(get('Align')) ? get('Align') : defaultAlign;
    const baseSize = split ? textSize(draft.textSize) : area === 'title' ? (template.titleSize ?? 25) : area === 'header' ? 11 : 14;
    const posterSize = template.id === 'postcard' ? postcardTypeSize(draft.postcard,area) :
      premierePoster(template,draft) && {title:36,footer:18,section:12}[area];
    const size = bounded(get('Size'),10,pane ? 24 : template.maxTextSize ?? 36,posterSize || baseSize);
    const position = ['left','right'].includes(get('Position')) ? get('Position') : 'center';
    const width = pane ? 100 : sectionWidth(get('Width'));
    const borderStyle = ['dashed','dotted','double'].includes(get('BorderStyle')) ? get('BorderStyle') : 'solid';
    const thickness = bounded(get('BorderWidth'),1,8,1);
    const borderWidth = borderStyle === 'double' ? Math.max(3,thickness) : thickness;
    const padding = bounded(get('Padding'),0,32,null);
    const gap = bounded(get('Gap'),0,40,null);
    const shadow = ['auto','dark','light','off'].includes(get('Shadow')) ? get('Shadow') : 'inherit';
    const textStyle = (color, override) => {
      const choice = ['auto','dark','light','off'].includes(override) ? override : shadow;
      const mode = choice === 'auto' ? contrastShadow(color) : choice;
      const shadowCSS = mode === 'inherit' ? '' : ';text-shadow:' +
        (mode === 'off' ? 'none' : '0 1px 2px ' + (mode === 'dark' ? '#000000' : '#ffffff'));
      return (size === baseSize || pane || (!split && ['header','title'].includes(area)) ? '' : ';font-size:' + size + 'px') +
        (!split && (screeningNotes || align !== defaultAlign) ? ';text-align:' + align : '') + shadowCSS;
    };
    const widthCSS = 'width:' + width + '%;margin-left:' + (position === 'left' ? '0' : 'auto') +
      ';margin-right:' + (position === 'right' ? '0' : 'auto');
    return {
      size, align, width, widthCSS, position, padding, gap, shadow, borderStyle, borderWidth, textStyle,
      visible:get('Visible') !== false, showText:get('TextVisible') !== false,
      stroke:color => borderWidth + 'px ' + borderStyle + ' ' + color,
      wrap:content => content && width < 100 ? div(widthCSS,content) : content
    };
  }

  const singleAreas = ['header','title','body','section','notes','footer'];
  function setElementValue(template, draft, area, kind, value) {
    const targets = template.layout === 'split' ? ['header','footer'] : singleAreas;
    for (const target of targets) {
      if (area !== target && !(draft[area + kind + 'Linked'] && draft[target + kind + 'Linked'])) continue;
      const key = kind === 'Size' ? target + 'Size' : fillKey(template,target);
      if (value === undefined) delete draft[key];
      else draft[key] = kind === 'Size' ? bounded(value,10,template.maxTextSize ?? 36,14) : paneTransparency(value);
    }
  }

  function accentBorder(enabled, stroke, padding) {
    return enabled ? ';border:' + stroke + (padding ? ';padding:' + padding : '') : '';
  }

  function paneFade(value) {
    return Number.isInteger(value) && value >= 0 && value <= 100 && value % 5 === 0 ? value : 0;
  }

  function paneDirection(draft, side) {
    // Legacy axis choices shaded opposite edges of the two panes.
    const value = draft[side + 'Direction'] ?? draft.shadeDirection;
    if (value === 'horizontal') return side;
    if (value === 'vertical') return side === 'left' ? 'top' : 'bottom';
    return ['left','right','top','bottom','centre'].includes(value) ? value : 'auto';
  }

  function setPaneDirection(draft, side, value) {
    draft[side + 'Direction'] = value;
    if (draft.directionsLocked) {
      const other = side === 'left' ? 'right' : 'left';
      draft[other + 'Direction'] = value;
    }
  }

  function paneShade(color, transparency, fade, edge) {
    if (!fade || transparency === 100) return '';
    // JavaFX 8 needs explicit user-space coordinates.
    const vertical = edge === 'top' || edge === 'bottom';
    const start = edge === 'right' || edge === 'bottom' ? 100 : 0;
    const end = 100 - start;
    const axis = vertical ? `x1="0" y1="${start}" x2="0" y2="${end}"` : `x1="${start}" y1="0" x2="${end}" y2="0"`;
    // Centre splits the requested fade equally between the two sides.
    const stop = (offset,clear = false) => '<stop offset="' + offset + '%" stop-color="' + color + '"' +
      (clear ? ' stop-opacity="0"' : '') + '/>';
    const stops = edge === 'centre'
      ? stop(0,true) + stop(fade/2) + (fade < 100 ? stop(100-fade/2) : '') + stop(100,true)
      : stop(100-fade) + stop(100,true);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">' +
      '<linearGradient id="s" gradientUnits="userSpaceOnUse" ' + axis + '>' +
      stops + '</linearGradient>' +
      '<rect width="100" height="100" fill="url(#s)" opacity="' + (100 - transparency) / 100 + '"/></svg>';
    return '<img src="data:image/svg+xml;base64,' + btoa(svg) + '" alt="" class="POSITIONABSOLUTE" ' +
      'style="top:0;left:0;width:100%;height:100%;min-height:100%;max-height:100%">';
  }

  function paneSurface(content, color, transparency, alignment, stroke, shade, padding) {
    const opacity = 10 - paneTransparency(transparency) / 10;
    const border = stroke ? 'border:' + stroke : '';
    if (opacity === 10 && !shade) {
      const foreground = div('padding:' + padding + 'px;text-align:' + alignment, content);
      return stroke
        ? '<div class="POSITIONRELATIVE" style="height:100%;' + border + '">' + foreground + '</div>'
        : foreground;
    }

    // The table cell owns the background layer so it can fill the row height.
    let background = shade;
    if (!background && opacity > 0) {
      background = '<div class="POSITIONABSOLUTE OPACITY' + opacity +
        '" style="top:0;left:0;width:100%;height:100%;background-color:' + color + '">&nbsp;</div>';
    }
    const foreground = '<div class="POSITIONRELATIVE" style="padding:' + padding + 'px;text-shadow:0 1px 2px ' +
      color + ';text-align:' + alignment + '">' + content + '</div>';
    return stroke
      ? '<div class="POSITIONRELATIVE" style="height:100%;' + border + '">' + background + foreground + '</div>'
      : background + foreground;
  }

  function colorSurface(content, color, transparency, foregroundStyle, stroke, shade = '') {
    const opacity = 10 - paneTransparency(transparency) / 10;
    const border = stroke ? ';border:' + stroke : '';
    if (opacity === 10 && !shade) {
      return '<div class="POSITIONRELATIVE" style="' + foregroundStyle + ';background-color:' + color + border + '">' + content + '</div>';
    }

    const background = shade || (opacity === 0 ? '' : '<div class="POSITIONABSOLUTE OPACITY' + opacity +
      '" style="top:0;left:0;width:100%;height:100%;background-color:' + color + '">&nbsp;</div>');
    const shadow = transparency > 0 && !foregroundStyle.includes('text-shadow:') ? ';text-shadow:0 1px 2px ' + color : '';
    const foreground = '<div class="POSITIONRELATIVE" style="' + foregroundStyle + shadow + '">' + content + '</div>';
    return '<div class="POSITIONRELATIVE"' + (stroke ? ' style="border:' + stroke + '"' : '') + '>' + background + foreground + '</div>';
  }

  function sectionSurface(content, color, transparency, format, stroke) {
    const checkedTransparency = paneTransparency(transparency);
    const widthStyle = format.widthCSS;
    const border = stroke ? ';border:' + stroke : '';
    if (checkedTransparency === 0) {
      return '<div style="margin-top:' + (format.gap ?? 16) + 'px;' + widthStyle + '">' +
        div('padding:' + (format.padding ?? 10) + 'px;background-color:' + color + border, content) + '</div>';
    }

    const opacity = 10 - checkedTransparency / 10;
    const background = opacity === 0 ? '' : '<div class="POSITIONABSOLUTE OPACITY' + opacity +
      '" style="top:0;left:0;width:100%;height:100%;background-color:' + color + '">&nbsp;</div>';
    const foreground = '<div class="POSITIONRELATIVE" style="padding:' + (format.padding ?? 10) + 'px;text-shadow:0 1px 2px ' +
      color + '">' + content + '</div>';
    return '<div class="POSITIONRELATIVE" style="margin-top:' + (format.gap ?? 16) + 'px;' + widthStyle + border + '">' + background + foreground + '</div>';
  }

  function noteSurface(content, color, transparency, stroke) {
    const checkedTransparency = paneTransparency(transparency);
    const border = stroke ? ';border:' + stroke : '';
    if (checkedTransparency === 0) {
      return div('margin-top:3px;padding:6px;background-color:' + color + border, content);
    }

    const opacity = 10 - checkedTransparency / 10;
    const background = opacity === 0 ? '' : '<div class="POSITIONABSOLUTE OPACITY' + opacity +
      '" style="top:0;left:0;width:100%;height:100%;background-color:' + color + '">&nbsp;</div>';
    const foreground = '<div class="POSITIONRELATIVE" style="padding:6px;text-shadow:0 1px 2px ' +
      color + '">' + content + '</div>';
    return '<div class="POSITIONRELATIVE" style="margin-top:3px' + border + '">' + background + foreground + '</div>';
  }

  // These tables start in the second of two equal cells. Filetopia 905
  // limits rich tables to the cell width unless the span has its own maximum.
  // Keep cellspacing="0" on every spanning table for RICH and legacy views.
  const spanningTableStyle = 'right:100%;width:200%;height:100%;table-layout:fixed;max-width:200%';

  function chatFrame(percent, padding, content, poster = null, textFallback = false) {
    // Filetopia's WebView needs an explicit table height for nested 100% heights.
    // The first cell sets the row's minimum height and survives chat paste.
    // RICH removes border-spacing and zero font sizes. Keep the HTML
    // spacing attributes and a nonzero spacer font for full-bleed overlays.
    const spacing = poster ? ' cellspacing="0" cellpadding="0"' : '';
    // Firefox otherwise reuses the spacer's previous percentage padding on resize.
    const responsive = ['stained','lantern','clockwork','enchanted','picture','city','express','glass','garden','butterfly','autumn','aurora',
      'postcard','cinema','ocean','mandala','mandala2','cafe'].includes(poster);
    const row = poster === 'radio' || responsive ? '<tr style="height:100%">' : '<tr>';
    // WebView can reuse the previous padding when a tiny percentage rounds
    // to the same cell width. Responsive layouts span two equal cells.
    const spacerWidth = responsive ? '50%' : '0';
    // 904 CHAT drops inline widths and positioning but keeps HTML widths.
    // Give the text the whole row there. CSS keeps the two equal cells in the illustrated sample.
    const width = textFallback ? ' width="100%"' : '';
    const cellWidth = textFallback ? 'width:50%;' : '';
    return '<table class="POSITIONRELATIVE"' + width + spacing + ' style="width:100%;height:1px;table-layout:fixed;border-spacing:0"><tbody>' + row +
      '<td style="width:' + spacerWidth + ';font-size:' + (poster ? '1px' : '0') + ';line-height:0;padding-bottom:' + percent + '%">&nbsp;</td>' +
      '<td' + width + ' style="' + cellWidth + 'padding:' + padding + 'px;vertical-align:top">' + content + '</td></tr></tbody></table>';
  }

  function selectedArtwork(template, draft) {
    if (artworkIds.has(draft.backgroundArtwork)) return draft.backgroundArtwork;
    if (archivedArtwork.has(draft.backgroundArtwork) || archivedArtwork.has(template.art)) return 'none';
    return template.layout !== 'split' && draft.artworkBackground === true ? template.art : 'none';
  }

  function premierePoster(template, draft) {
    return template.id === 'cinema' && selectedArtwork(template,draft) === 'cinema-premiere-902' &&
      !draft.backgroundSvg && !draft.backgroundUrl?.trim() && draft.backgroundTransparency !== 100;
  }

  // Use a little more colour and automatic contrast for the detailed backdrops.
  const vividBackdrops = new Set(['stained','cafe','lantern','clockwork','enchanted','postcard','garden-spring','wings-vale','foxfire-woods','aurora-fjord','express-moonlight','sunset-neon-902','orbit-giant-902','aurora-902','wings-902','foxfire-902','into-blue-902','mandala-902','mandala2','glass-902']);

  function textShadow(template, draft) {
    if (['auto','dark','light','off'].includes(draft.textShadow)) return draft.textShadow;
    if (draft.backgroundSvg || draft.backgroundUrl?.trim()) return 'off';
    const kind = selectedArtwork(template, draft);
    const springBloom = kind === 'garden-bloom' || kind === 'garden-bloom-902';
    if (vividBackdrops.has(kind) || (template.id === 'garden' && springBloom) ||
        (kind === 'radio-airwaves-902' && template.id !== 'radio') ||
        (kind === 'cinema-premiere-902' && template.id !== 'cinema')) return 'auto';
    return 'off';
  }

  function backgroundTransparency(template, draft) {
    const value = draft.backgroundTransparency;
    if (paneTransparency(value) === value) return value;
    // The Airwaves header and greeting have no fill over a replacement photo.
    if (template.id === 'radio' && draft.airwaves && draft.backgroundUrl?.trim()) return 70;
    if (draft.backgroundSvg || draft.backgroundUrl?.trim() || (template.id === 'picture' && draft.photo)) return 0;
    const kind = selectedArtwork(template, draft);
    if (kind === 'none') return 0;
    if (kind === 'city' && template.id === 'signal') return 0;
    if (kind === 'express-moonlight' && template.id === 'express') return 0;
    if (kind === 'garden-spring' && template.id === 'garden') return 0;
    if (kind === 'garden-bloom-902' && draft.springBloom && template.id === 'garden') return 0;
    if (kind === 'radio-airwaves-902') return template.id === 'radio' ? 0 : 60;
    if (kind === 'cinema-premiere-902') return template.id === 'cinema' ? 0 : 60;
    if (kind === template.art && kind === template.backgroundArtwork) return 0;
    if (vividBackdrops.has(kind)) return 60;
    if (kind === 'classic-arcade') return 70;
    if (template.layout === 'split') return 50;
    return templateArt.has(kind) ? 10 : 70;
  }

  function wallpaper(template, draft) {
    const transparency = backgroundTransparency(template, draft);
    if (transparency === 100) return {css:'',imageLayer:'',active:true,tint:''};
    const tint = transparency ? ' OPACITY' + (10 - transparency / 10) : '';
    const embeddedSvg = svgImageSource(draft.backgroundSvg);
    const image = embeddedSvg ? '' : imageUrl(draft.backgroundUrl);
    if (image && template.id === 'picture' && draft.pictureCover === true) {
      const position = bounded(draft.focusX,0,100,50)+'% '+bounded(draft.focusY,0,100,50)+'%';
      const layer = '<div class="POSITIONABSOLUTE'+tint+'" style="top:0;left:0;right:0;bottom:0;background-image:url('+
        escapeText(image)+');background-repeat:no-repeat;background-size:cover;background-position:'+position+'"></div>';
      return {css:'',imageLayer:layer,active:true,tint};
    }
    const mode = imageMode(draft.backgroundMode);
    let css = '';
    let imageLayer = '';
    if (embeddedSvg) {
      imageLayer = '<img src="' + embeddedSvg + '" alt="" width="208" height="84" class="POSITIONABSOLUTE' + tint + '" style="top:0;left:0;width:100%;height:100%;min-height:100%;max-height:100%">';
    } else if (image && mode === 'fit') {
      imageLayer = '<img src="' + escapeText(image) + '" alt="" class="POSITIONABSOLUTE' + tint + '" style="top:0;left:0;width:100%">';
    } else if (image && mode === 'stretch') {
      imageLayer = '<div class="POSITIONABSOLUTE' + tint + '" style="top:0;left:0;right:0;bottom:0"><img src="' +
        escapeText(image) + '" alt="" style="display:block;width:100%;height:100%;min-height:100%;max-height:100%"></div>';
    } else if (image) {
      const repeat = mode === 'tile' ? 'repeat' : mode;
      css += ';background-image:url(' + escapeText(image) + ');background-repeat:' + repeat;
      if (mode === 'no-repeat') css += ';background-position:center center';
    }
    // Repeating wallpapers need their own layer so opacity never affects the text.
    if (css && tint) {
      imageLayer = '<div class="POSITIONABSOLUTE' + tint + '" style="top:0;left:0;right:0;bottom:0' + css + '"></div>';
      css = '';
    }
    return {css, imageLayer, tint, active: Boolean(image || embeddedSvg)};
  }

  // Unmodified titles retain their template's shared header panel. Giving a
  // title a box of its own should never leave it trapped inside a narrower one.
  function detachedTitle(draft) {
    return draft.headerVisible === false || draft.borderTitle || draft.titlePadding != null ||
      draft.headerPadding != null || sectionWidth(draft.titleWidth) < 100 ||
      sectionWidth(draft.headerWidth) < 100 || draft.titleFillTransparency != null;
  }

  function welcomePalette(draft) {
    const palette = palettes[draft.palette];
    const background = textColor(draft.welcomeBackground,null);
    if (!background) return palette;
    const colours = palette.slice();
    colours[1] = background;
    return colours;
  }

  function paneColor(template, draft, side, target) {
    const [,bg,accent,ink,panel] = welcomePalette(draft);
    const isPane = side === 'left' || side === 'right';
    const inverse = (side === 'header' || side === 'title') && template.layout === 'broadcast';
    const body = isPane || side === 'body' || side === 'notes';
    const usePanel = isPane ? template.paneBackground === 'panel' : template.layout !== 'split';
    const defaults = {
      TextColor:inverse ? bg : body ? ink : accent,
      HeadingColor:inverse ? bg : accent,
      BorderColor:inverse ? bg : accent,
      BackgroundColor:inverse ? accent : usePanel ? panel : bg
    };
    if (side === 'notes') {
      defaults.MarkerColor = accent;
      defaults.HighlightColor = accent;
      defaults.HighlightTextColor = textColor(draft.notesTextColor,bg);
    }
    if (draft.oceanOverlay && template.id === 'ocean' && ['header','footer'].includes(side)) defaults.BackgroundColor = bg;
    // Pick up the brass lining and moonlight on the ticket. Keep the
    // palette's contrast on light stationery and respect explicit swatches.
    if (template.id === 'express' && draft.backgroundArtwork === 'express-moonlight') {
      const dark = contrastShadow(bg) === 'light';
      const brass = dark ? mixColor('#ffbe61',accent,.23) : accent;
      const ivory = dark ? mixColor('#ffefd0',ink,.27) : ink;
      if (side === 'header' || side === 'title') defaults.HeadingColor = ivory;
      if (side === 'title') defaults.TextColor = ivory;
      if (side === 'header' || side === 'section') defaults.TextColor = brass;
      if (side === 'footer') defaults.TextColor = ink;
      if (side === 'notes') defaults.MarkerColor = brass;
      if (side === 'section') {
        defaults.BorderColor = mixColor(brass,bg,.29);
        defaults.BackgroundColor = mixColor(panel,brass,.08);
      }
      if (defaults[target] && ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
        const area = target === 'HeadingColor' ? 'title' : side;
        defaults[target] = readableInk(textSurface(template,draft,area),defaults[target]);
      }
      if (target === 'HighlightTextColor' && !textColor(draft.notesTextColor,null)) {
        defaults[target] = readableInk(textColor(draft.notesHighlightColor,accent),bg);
      }
    }
    if (template.id === 'cafe' && ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      const area = target === 'HeadingColor' ? 'title' : side;
      const ground = textSurface(template,draft,area);
      const dark = luminance(ground) < .18;
      const paper = dark ? mixColor('#ffecc4',ink,.19) : ink;
      const gold = dark ? mixColor('#ffbe49',accent,.18) : mixColor('#8e450e',accent,.54);
      defaults[target] = readableInk(ground,body && target === 'TextColor' ? paper : gold);
    }
    if (template.id === 'mandala2' && ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      const area = target === 'HeadingColor' ? 'title' : side;
      const {metal,light,ivory} = mandala2Colours(bg,accent,draft.mandala2);
      const preferred = ['title','section','header'].includes(area) || target === 'MarkerColor' ? metal :
        mixColor(light ? '#24102c' : ivory,ink,.29);
      defaults[target] = readableInk(textSurface(template,draft,area),preferred);
    }
    if (template.id === 'clockwork' && ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      const area = target === 'HeadingColor' ? 'title' : side;
      const dark = luminance(bg) < .18;
      const gold = dark ? '#ffcc72' : '#773c0b';
      const preferred = area === 'body' ? mixColor(dark ? '#fff1cf' : '#29170c',ink,.15) :
        mixColor(gold,accent,.08);
      defaults[target] = readableInk(textSurface(template,draft,area),preferred);
    }
    if (template.id === 'postcard' && ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      const area = target === 'HeadingColor' ? 'title' : side;
      const surface = textSurface(template,draft,area);
      defaults[target] = postcardInk(surface,accent,side === 'footer' || target === 'MarkerColor');
    }
    if (template.posterColours) {
      const colours = template.posterColours(bg,accent);
      if (side === 'header' || side === 'title') defaults.HeadingColor = colours.title;
      if (side === 'title') defaults.TextColor = colours.title;
      if (side === 'header' || side === 'section') defaults.TextColor = colours.label;
      if (side === 'footer') defaults.TextColor = colours.signoff;
      if (side === 'notes') defaults.MarkerColor = colours.signoff;
    }
    if ((template.id === 'stained' || template.id === 'lantern' || template.id === 'enchanted' || template.id === 'butterfly' || template.id === 'autumn' || template.id === 'aurora') && draft.backgroundArtwork === template.backgroundArtwork &&
        ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      const area = target === 'HeadingColor' ? 'title' : side;
      const ivory = template.id === 'lantern' && side === 'body' && target === 'TextColor' && contrastShadow(bg) === 'light';
      defaults[target] = readableInk(textSurface(template,draft,area),ivory ? mixColor('#fff0ce',ink,.2) : defaults[target]);
    }
    if (template.id === 'garden' && draft.backgroundArtwork === 'garden-spring' &&
        ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      // Match the petals and lamplight. Explicit swatches still win below.
      const area = target === 'HeadingColor' ? 'title' : side;
      const dark = contrastShadow(bg) === 'light';
      const colours = dark ? {title:'#fff2ca',footer:mixColor('#ffb89b',accent,.3)} : {title:ink};
      defaults[target] = readableInk(textSurface(template,draft,area),colours[area] || defaults[target]);
    }
    if (template.id === 'enchanted' && side === 'body' && target === 'TextColor') {
      const colour = luminance(bg) < .18 ? mixColor('#fff4d6',ink,.28) : ink;
      defaults.TextColor = readableInk(textSurface(template,draft,side),colour);
    }
    if (draft.springBloom && template.id === 'garden' && draft.backgroundArtwork !== 'garden-spring' && draft.palette === 'phosphor' &&
        (side === 'header' || side === 'title')) {
      defaults.HeadingColor = '#fff2ca';
      if (side === 'title') defaults.TextColor = defaults.HeadingColor;
    }
    // Match the brass reel in Coral. Explicit swatches still win, and changing
    // palettes restores that palette's own contrast, including on light paper.
    if (draft.premiereGold && draft.palette === 'coral' && premierePoster(template,draft)) {
      if (side === 'header' || side === 'title') defaults.HeadingColor = '#ffedbe';
      if (side === 'header' || side === 'section') defaults.TextColor = '#ffce81';
      if (side === 'title') defaults.TextColor = defaults.HeadingColor;
      if (side === 'notes') defaults.MarkerColor = '#ffce81';
      if (side === 'footer') defaults.TextColor = '#ffdb9a';
      if (side === 'section') {
        defaults.BorderColor = '#ca924f';
        defaults.BackgroundColor = '#110d1e';
      }
    }
    if (inverse && (side === 'header' || side === 'title')) {
      const transparency = side === 'title' && detachedTitle(draft)
        ? paneTransparency(draft.titleFillTransparency ?? 100)
        : welcomeHeaderTransparency(draft.welcomeHeaderTransparency);
      // Broadcast text normally uses the page background as ink on a solid
      // accent. Swap those defaults when the underlying page dominates.
      if (transparency > 50) defaults.TextColor = defaults.HeadingColor = defaults.BorderColor = accent;
    }
    if (template.id === 'radio' && draft.airwaves && !isPane && ['TextColor','HeadingColor','MarkerColor'].includes(target)) {
      const {hot,cool,gold} = radioColours(bg,accent);
      const area = target === 'HeadingColor' ? 'title' : side;
      const colour = target === 'MarkerColor' ? hot : {header:hot,section:cool,footer:gold}[area] || ink;
      defaults[target] = readableInk(textSurface(template,draft,area),colour);
    }
    if (template.id === 'picture' && ['TextColor','HeadingColor'].includes(target)) {
      const surface = textColor(draft[side+'BackgroundColor'],defaults.BackgroundColor);
      defaults[target] = readableInk(surface,defaults[target]);
      if (isPane && target === 'TextColor' && draft[side+target] === ink && !draft[side+'BackgroundColor']) return defaults[target];
    }
    if (side === 'title' && target === 'TextColor') return textColor(draft.headerHeadingColor, defaults.TextColor);
    return textColor(draft[side + target], defaults[target]);
  }

  // Existing sliders retain their saved values. Other single-pane areas start clear.
  function fillKey(template, area) {
    if (template.layout === 'split') return area + 'Transparency';
    if (area === 'header' && template.layout === 'broadcast') return 'welcomeHeaderTransparency';
    if (area === 'notes' && template.layout === 'broadcast') return 'notesTransparency';
    if (area === 'section' && ['center','timetable'].includes(template.layout)) return 'sectionTransparency';
    return area + 'FillTransparency';
  }

  function areaStyle(template, draft, area) {
    const key = fillKey(template,area);
    const fade = paneFade(draft[area + 'Fade']);
    const background = paneColor(template,draft,area,'BackgroundColor');
    const direction = draft[area + 'Direction'];
    const edge = ['left','right','top','bottom','centre'].includes(direction) ? direction : (area === 'footer' ? 'bottom' : 'top');
    const transparency = key === 'welcomeHeaderTransparency' ? welcomeHeaderTransparency(draft[key])
      : paneTransparency(draft[key] ?? (key.endsWith('FillTransparency') ? 100 : 0));
    return {
      ...elementFormat(template,draft,area), background, transparency, fade, edge,
      text:paneColor(template,draft,area,'TextColor'),
      border:paneColor(template,draft,area,'BorderColor'),
      shade:paneShade(background,transparency,fade,edge)
    };
  }

  // Welcome Designer keeps the selected block in the familiar pane fields.
  // Only those fields travel with it. Sources, palette and bars belong to the welcome.
  const pictureZones = ['before','top','middle','bottom','float','after'];
  const pictureKinds = ['text','pair','stack','divider','space','image'];
  const pictureFonts = ['arial','georgia','monospace','verdana','serif'];
  const paneKey = key => /^(?:left[A-Z]|right[A-Z]|border(?:Left|Right)Pane$|(?:title|body|heading|notes|adaptPaneLayout|shadeDirection|panesLocked|fadesLocked|sizesLocked|directionsLocked)$)/.test(key);
  function pictureCopy(source) {
    const copy = {title:'',body:'',heading:'',notes:''};
    for (const [key,value] of Object.entries(source || {})) {
      if (paneKey(key) && (fields.includes(key) ? typeof value === 'string' : ['number','string','boolean'].includes(typeof value))) copy[key] = value;
    }
    return copy;
  }

  function pictureRow(kind = 'text', zone = 'bottom') {
    return {kind,zone,width:100,placement:'center',gap:0,gutter:8,font:'arial',visible:true,name:'',
      line:'solid',thickness:1,space:20,colour:'accent'};
  }

  // Styles belong to stretches of plain text. Only these values can reach the
  // message. The editor never serialises contenteditable or clipboard markup.
  function pictureStyle(input) {
    const style = {};
    if (!input || typeof input !== 'object') return style;
    for (const key of ['bold','italic','underline','strike']) {
      if (typeof input[key] === 'boolean') style[key] = input[key];
    }
    if (pictureFonts.includes(input.font)) style.font = input.font;
    if (bounded(input.size,8,64,0)) style.size = input.size;
    for (const key of ['color','highlight']) {
      if (textColor(input[key],'')) style[key] = input[key];
    }
    if (typeof input.href === 'string' && input.href.length <= 2048 && httpUrl(input.href)) style.href = httpUrl(input.href);
    return style;
  }
  function pictureRuns(runs) {
    const result = [];
    if (!Array.isArray(runs)) return result;
    let last = null;
    for (const r of runs) {
      if (!r || typeof r.text !== 'string' || !r.text) continue;
      const style = pictureStyle(r), id = JSON.stringify(style);
      if (id === last) result[result.length-1].text += r.text;
      else result.push({...style,text:r.text});
      last = id;
    }
    return result;
  }
  function pictureRich(source) {
    const rich = {};
    for (const key of fields) {
      const runs = pictureRuns(source?.[key]);
      if (runs.length) rich[key] = runs;
    }
    return rich;
  }
  function pictureTextRuns(row,key,copy) {
    const runs = row.rich?.[key];
    if (runs?.length && runs.map(r=>r.text).join('') === copy) return runs;
    return copy ? [{text:copy}] : [];
  }
  function pictureInline(input,editing=false,width=0,size=14,linkColor='') {
    const runs = pictureRuns(input);
    // Keep placeholders contiguous even when only part of one was selected.
    const value = runs.map(r=>r.text).join('');
    const tokens = [...value.matchAll(/\$(?:nick|channel)/gi)];
    let offset = 0, skip = 0;
    return runs.map(run=>{
      const start = offset;
      offset += run.text.length;
      let end = offset;
      if (!editing) {
        const token = tokens.find(t=>t.index < end && t.index+t[0].length > end);
        if (token) end = token.index+token[0].length;
      }
      const raw = value.slice(Math.max(start,skip),end);
      skip = end;
      if (!raw) return '';
      const props = [];
      if (run.font) props.push('font-family:'+run.font);
      if (run.size) props.push('font-size:'+run.size+'px');
      if (run.bold != null) props.push('font-weight:'+(run.bold ? 'bold' : 'normal'));
      if (run.italic != null) props.push('font-style:'+(run.italic ? 'italic' : 'normal'));
      if (run.color) props.push('color:'+run.color);
      if (run.highlight) props.push('background-color:'+run.highlight);
      if (run.underline || run.strike) props.push('text-decoration:'+(run.underline ? 'underline' : 'line-through'));
      let body = editing ? escapeText(raw) : wrappableText(raw,run.size || size,Math.max(40,width),.64);
      if (run.underline && run.strike) body = '<s>'+body+'</s>';
      if (props.length) body = '<span style="'+props.join(';')+'">'+body+'</span>';
      const linkStyle = textColor(linkColor,'') ? ' style="color:'+linkColor+';text-decoration:underline"' : '';
      return run.href ? '<a href="'+escapeText(run.href)+'"'+linkStyle+'>'+body+'</a>' : body;
    }).join('');
  }
  function pictureImage(src) {
    return typeof src==='string' && src.length <= htmlLimit &&
      /^data:image\/(?:jpeg;base64,\/9j\/|png;base64,iVBORw0KGgo)[A-Za-z0-9+/]+={0,2}$/.test(src) ? src : '';
  }

  // Only the static geometry subset used by outlined sidebars is admitted.
  // Other images retain the host's raster fallback, including on project load.
  let lastSidebar='',checkedSidebar='';
  function sidebarVector(value){
    if(!svgImageSource(value)||typeof DOMParser==='undefined')return '';
    if(value===lastSidebar)return checkedSidebar;
    lastSidebar=value;checkedSidebar='';
    try{
      const xml=atob(value.split(',')[1]);
      if(/<!|<\?|&/.test(xml))return '';
      const root=new DOMParser().parseFromString(xml,'image/svg+xml').documentElement;
      if(root.localName!=='svg')return '';
      for(const node of [root,...root.querySelectorAll('*')]){
        if(node.namespaceURI!=='http://www.w3.org/2000/svg'||!['svg','rect','path'].includes(node.localName))return '';
        for(const a of Array.from(node.attributes)){
          if(a.name==='xmlns'&&a.value===node.namespaceURI)continue;
          if(!/^(width|height|viewBox|preserveAspectRatio|fill|fill-opacity|transform|d|x|y)$/.test(a.name))return '';
          if(a.name==='fill'&&!/^(black|white|none|#[0-9a-f]{3,8})$/i.test(a.value))return '';
        }
      }
      checkedSidebar=value;
    }catch{/* Use the converted PNG. */}
    return checkedSidebar;
  }

  // Original image geometry is data, never an imported style string. Project
  // files and saved blocks pass through the same checks as live edits.
  function pictureImageLayout(input) {
    if(!input || typeof input!=='object')return null;
    const clean=style=>{
      const result={};
      for(const [name,v] of Object.entries(style||{})){
        if(typeof v!=='string'||v.length>64)continue;
        const valid=/^(?:width|height|min-width|max-width|min-height|max-height|left|top|bottom|right|margin(?:-(?:top|bottom|left|right))?|padding(?:-(?:top|bottom|left|right))?|border-(?:left|right|top|bottom)-width)$/.test(name)
          ? /^(?:auto|0|\d{1,4}(?:\.\d{1,4})?(?:px|%))$/.test(v)
          : /^(?:background-color|color|border-(?:left|right|top|bottom)-color)$/.test(name)
          ? /^(?:#[0-9a-f]{3,8}|[a-z]+|rgba?\([\d., %]+\))$/i.test(v)
          : /^border-(?:left|right|top|bottom)-style$/.test(name)
          ? /^(?:solid|none|double|dashed|dotted)$/.test(v)
          : name==='opacity'?/^(?:0?\.\d+|0|1)$/.test(v)
          : name==='display'?/^(?:block|inline|inline-block|none)$/.test(v)
          : name==='overflow'?/^(hidden|auto|visible)$/.test(v)
          : name==='vertical-align'?/^(middle|top|bottom|baseline)$/.test(v)
          : name==='text-align'&&/^(left|center|right|justify)$/.test(v);
        if(valid)result[name]=v;
      }
      return result;
    };
    const text=v=>typeof v==='string'?v.slice(0,256):'';
    return {image:clean(input.image),box:clean(input.box),beside:bounded(input.beside,0,500,0),
      inline:['before','after'].includes(input.inline)?input.inline:'',
      vector:sidebarVector(input.vector),lighten:input.lighten===true,
      shade:clean({'background-color':input.shade})['background-color']||'',
      ratio:typeof input.ratio==='string'&&/^\d{1,3}(?:\.\d+)?%$/.test(input.ratio)?input.ratio:'',
      leading:bounded(input.leading,0,12,0),trailing:bounded(input.trailing,0,12,0),
      title:text(input.title),alt:text(input.alt)};
  }

  // Files are untrusted. Tolerant workspace migration must never turn a
  // malformed hidden flag into a visible layer, or move copy to another row.
  function validPictureProject(input) {
    const {rows,active}=input.picture||{};
    if(!Array.isArray(rows)||rows.length>500||!Number.isInteger(active)||active<0||active>=rows.length||
       !['header','footer'].every(k=>rows.filter(r=>r?.kind===k).length===1))return false;
    const record=v=>v&&typeof v==='object'&&!Array.isArray(v);
    const flags=v=>Object.keys(v).every(k=>!/(Visible|Locked)$/.test(k)||typeof v[k]==='boolean');
    return flags(input)&&rows.every((row,index)=>{
      if(!record(row)||!['header','footer',...pictureKinds].includes(row.kind)||
         ['visible','locked'].some(k=>Object.hasOwn(row,k)&&typeof row[k]!=='boolean'))return false;
      const block=['text','pair','stack'].includes(row.kind);
      const stored=block&&index!==active;
      if(stored!==Object.hasOwn(row,'data'))return false;
      const data=stored?row.data:input;
      if(!record(data)||!flags(data)||['title','body','heading','notes'].some(k=>
        Object.hasOwn(data,k)&&typeof data[k]!=='string'))return false;
      if(row.rich===undefined)return true;
      return record(row.rich)&&Object.entries(row.rich).every(([field,runs])=>
        fields.includes(field)&&Array.isArray(runs)&&runs.every(run=>typeof run?.text==='string')&&
        (!runs.length||runs.map(r=>r.text).join('')===data[field]));
    });
  }

  function pictureSettings(source) {
    const initial = [pictureRow('header','before'),pictureRow(),pictureRow('footer','after')];
    const rows = Array.isArray(source?.rows) ? source.rows : [];
    const valid = ['header','footer'].every(kind => rows.filter(r=>r?.kind === kind).length === 1) &&
      rows.every(r=>['header','footer',...pictureKinds].includes(r?.kind));
    if (!valid) return {rows:initial,active:1,inset:0,clearance:104};
    const active = bounded(source.active,0,rows.length-1,0);
    return {active,inset:bounded(source.inset,0,32,0),clearance:bounded(source.clearance,0,320,104),rows:rows.map((r,index) => ({
      kind:r.kind,zone:pictureZones.includes(r.zone) ? r.zone : 'bottom',
      width:r.kind==='image' ? bounded(r.width,5,100,50) : sectionWidth(r.width),placement:['left','right'].includes(r.placement) ? r.placement : 'center',
      ...(r.rich && {rich:pictureRich(r.rich)}),
      ...(r.kind==='image' && {image:pictureImage(r.image)}),
      ...(r.kind==='image' && r.imageLayout && {imageLayout:pictureImageLayout(r.imageLayout)}),
      ...(Number.isInteger(r.offset) && {offset:bounded(r.offset,0,100,0)}),
      ...(r.locked===true && {locked:true}),
      ...(typeof r.group==='string' && /^[a-z0-9-]{1,36}$/.test(r.group) && {group:r.group}),
      ...(r.zone==='float' && {top:bounded(r.top,0,95,15)}),
      ...(r.leading && {leading:bounded(r.leading,10,24,14)}),
      ...(r.indent && {indent:bounded(r.indent,0,32,0)}),
      ...(r.corner && {corner:bounded(r.corner,0,60,0)}),
      ...(r.overlap && {overlap:bounded(r.overlap,0,240,0)}),
      gap:bounded(r.gap,0,320,0),gutter:bounded(r.gutter,0,32,8),
      font:pictureFonts.includes(r.font) ? r.font : 'arial',visible:r.visible !== false,
      name:typeof r.name === 'string' ? r.name.slice(0,60) : '',
      line:['double','dotted','dashed'].includes(r.line) ? r.line : 'solid',
      thickness:bounded(r.thickness,1,8,1),space:bounded(r.space,1,160,20),
      colour:['accent','ink','panel','background'].includes(r.colour) ? r.colour : 'accent',
      ...(index !== active && ['text','pair','stack'].includes(r.kind) ? {data:pictureCopy(r.data)} : {})
    }))};
  }

  function pictureRows(draft) {
    const {rows,active} = pictureSettings(draft.picture);
    return rows.map((row,i) => ({...row,index:i,data:i === active ? pictureCopy(draft) : row.data}))
      .sort((a,b)=>pictureZones.indexOf(a.zone)-pictureZones.indexOf(b.zone));
  }

  function editPictureRows(draft,rows,selected) {
    for (const key of Object.keys(draft)) if (paneKey(key)) delete draft[key];
    Object.assign(draft,pictureCopy(selected.data));
    draft.picture = pictureSettings({rows,active:rows.indexOf(selected),inset:draft.picture?.inset,clearance:draft.picture?.clearance});
  }

  function pictureFields(draft) {
    const result = [];
    for (const row of pictureRows(draft)) {
      if (!row.visible) continue;
      const add = (source,area,key,label,target='TextColor') => {
        if (source[area+'Visible'] !== false && source[area+'TextVisible'] !== false && source[key].trim())
          result.push({area,key,copy:source[key],label,target,section:row.index});
      };
      if (row.kind === 'header') add(draft,'header','label','Header');
      if (row.kind === 'footer') add(draft,'footer','footer','Footer');
      if (!['text','pair','stack'].includes(row.kind)) continue;
      const name = row.name || 'Block '+(row.index+1);
      for (const [side,title,body] of [['left','title','body'],['right','heading','notes']]) {
        if (side === 'right' && row.kind === 'text') continue;
        const prefix = name + (row.kind === 'text' ? '' : ' · '+side);
        if (row.data[side+'HeadingVisible'] !== false) add(row.data,side,title,prefix+' heading','HeadingColor');
        if (row.data[side+'BodyVisible'] !== false) add(row.data,side,body,prefix+' text');
      }
    }
    return result;
  }

  // Only canvas-produced JPEGs are stored in photo slots. The editable master
  // never enters the HTML. URL and SVG imports use their normal validation.
  function picturePhoto(source) {
    const jpeg = (value,max) => typeof value === 'string' && value.length <= max &&
      /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(value) ? value : '';
    const master = jpeg(source?.master,420000), image = jpeg(source?.image,htmlLimit);
    if (!master || !image) return null;
    return {master,image,name:typeof source.name === 'string' ? source.name.slice(0,160) : 'Photo',
      width:bounded(source.width,1,2400,1),height:bounded(source.height,1,2400,1),
      x:bounded(source.x,0,100,50),y:bounded(source.y,0,100,50),zoom:bounded(source.zoom,100,300,100),
      effect:['mono','sepia','vivid','cool','warm'].includes(source.effect) ? source.effect : 'original',
      budget:[16,26,36].includes(source.budget) ? source.budget : 26,
      rotation:[90,180,270].includes(source.rotation) ? source.rotation : 0,flip:source.flip === true};
  }

  function pictureLayout(draft,row) {
    const data = row.data;
    const single = row.kind === 'text';
    const stacked = row.kind === 'stack' || (!single && stacksPanes({...draft,adaptPaneLayout:data.adaptPaneLayout}));
    const automatic = single || stacked || data.adaptPaneLayout !== false;
    // Keep the secondary column wide enough for short words on panoramas.
    const requested = automatic ? Math.min(54,adaptivePaneWidth(draft)) : paneWidth(data.leftPercent);
    const inset = ['before','after'].includes(row.zone) ? 0 : bounded(draft.picture?.inset,0,32,0);
    const room = 271 - 2*inset;
    const minWidth = side => {
      if (data[side+'Visible'] === false) return 0;
      const border = side === 'left' ? data.borderLeftPane : data.borderRightPane;
      return 48 + 2*(bounded(data[side+'Padding'],0,32,12)+(border ? bounded(data[side+'BorderWidth'],1,8,3) : 0));
    };
    const left = minWidth('left'), right = single ? 0 : minWidth('right');
    // Allow the two columns to stack when even a full row would be too narrow.
    const columns = !single && !stacked && left+right+row.gutter <= room;
    const minimum = columns ? left+right+row.gutter : Math.max(left,right);
    const available = Math.max(minimum,room*row.width/100);
    const inner = available - (columns ? row.gutter : 0);
    const width = columns ? Math.max(Math.ceil(left*100/inner),Math.min(requested,Math.floor(100-right*100/inner))) : 100;
    return {single,automatic:automatic || !columns,stacked:!columns,width,available,minimum,inner,
      ...(columns && width !== requested ? {requested} : {})};
  }

  function pictureWelcome(template,draft,chat,editing=false) {
    const [,bg,accent,ink,panel] = welcomePalette(draft);
    const {inset,clearance} = pictureSettings(draft.picture);
    const zone = {before:'',top:'',middle:'',bottom:'',float:'',after:''};
    const items=pictureRows(draft);
    const icons=new Map(),attached=new Set();
    const cssOf=styles=>Object.entries(styles).map(([k,v])=>k+':'+v).join(';');
    const attr=v=>escapeText(v).replaceAll('"','&quot;');
    function layoutImage(row,inline=false){
      const layout=row.imageLayout;
      const tags=editing&&inline?' data-object="'+row.index+'" data-layer="'+row.index+'" data-zone="'+row.zone+'"':'';
      const css=cssOf({display:inline?'inline-block':'block',width:'100%',height:'auto',...layout.image});
      return '<img'+tags+' alt="'+attr(layout.alt)+'"'+(layout.title?' title="'+attr(layout.title)+'"':'')+
        ' src="'+(layout.vector||row.image)+'" style="'+css+'">';
    }
    for(const [i,item] of items.entries()){
      const placement=item.imageLayout?.inline;
      if(!placement||!item.visible||!item.image)continue;
      const adjacent=items[i+(placement==='before'?1:-1)];
      if(adjacent?.kind!=='text'||!adjacent.visible||adjacent.zone!==item.zone||!adjacent.data.body||
         adjacent.data.leftVisible===false||adjacent.data.leftTextVisible===false||adjacent.data.leftBodyVisible===false)continue;
      if(!icons.has(adjacent))icons.set(adjacent,{before:'',after:''});
      icons.get(adjacent)[placement]=layoutImage(item,true);
      attached.add(item);
    }
    let block;
    const editingField = key=>editing && (editing===true || editing.index===block.index && editing.key===key);
    const text = (key,copy,size,width) => {
      const value = pictureInline(pictureTextRuns(block,key,copy),editing,width-(block.indent||0),size,accent);
      const inline = block.indent ? 'padding-left:'+block.indent+'px' : '';
      const linked=key==='body'&&icons.get(block);
      if(linked){
        const copy=editing?'<span data-field="body" role="textbox" aria-multiline="true" contenteditable="'+(!block.locked)+'" style="'+inline+'">'+value+'</span>':value;
        return (linked.before?linked.before+' ':'')+copy+(linked.after?' '+linked.after:'');
      }
      if (editing) return '<div data-field="'+key+'" role="textbox" aria-multiline="true" contenteditable="'+
        (!block.locked)+'" style="'+inline+'">'+value+'</div>';
      return inline ? div(inline,value) : value;
    };
    // WebView paints its scrollbar inside this box after token expansion.
    // Count the space here, inside the scrollport, towards the requested inset.
    const field = (html,tokens) => div('width:0;min-width:100%;overflow:auto'+(tokens ? ';padding-bottom:16px' : ''),html);
    const padding = (pad,tokens) => 'padding:'+pad+'px'+(tokens ? ' '+pad+'px '+Math.max(0,pad-16)+'px' : '');
    const names = value => /\$(nick|channel)/i.test(value);
    const table = (rows,style='width:100%;table-layout:fixed;border-spacing:0') =>
      '<table class="POSITIONRELATIVE" cellspacing="0" cellpadding="0" width="100%" style="'+style+'"><tbody>'+rows+'</tbody></table>';

    function bar(side,room) {
      const a = areaStyle(template,draft,side);
      const header = side === 'header';
      const value = header ? draft.label : draft.footer;
      if (!a.visible || (!value && !editingField(header?'label':'footer'))) return '';
      const stroke = (header ? draft.borderHeader : draft.borderFooter) ? a.stroke(a.border) : '';
      const pad = a.padding ?? 8;
      const minimum = 48 + 2*(pad+(stroke ? a.borderWidth : 0));
      const width = Math.max(minimum,room*a.width/100);
      const tokens = a.showText && names(value);
      const copy = a.showText ? field(text(header ? 'label' : 'footer',value,a.size,width-minimum+48),tokens) : '&nbsp;';
      const style = 'color:'+a.text+';text-align:'+a.align+';'+padding(pad,tokens)+a.textStyle(a.text);
      const band = colorSurface(copy,a.background,a.transparency,style,stroke,a.shade);
      const placed = a.width < 100 ? div(a.widthCSS+';min-width:'+minimum+'px',band) : band;
      return a.gap ? div('padding-'+(header ? 'bottom' : 'top')+':'+a.gap+'px',placed) : placed;
    }

    function panes(row) {
      const d = {...row.data,palette:draft.palette,welcomeBackground:draft.welcomeBackground,textSize:draft.textSize};
      const {single,stacked,width,minimum,inner} = pictureLayout(draft,row);
      function cell(side,percent,title,body,border) {
        const gap = stacked || !percent ? 0 : side === 'left' ? Math.floor(row.gutter/2) : Math.ceil(row.gutter/2);
        const box = 'width:'+percent+'%;height:100%;vertical-align:top;padding:0';
        const td = html => '<td class="POSITIONRELATIVE" style="'+box+'">'+html+'</td>';
        if (d[side+'Visible'] === false) return td('&nbsp;');
        const a = elementFormat(template,d,side);
        const pad = a.padding ?? 12;
        const color = key => paneColor(template,d,side,key+'Color');
        const bg = color('Background'), heading = color('Heading'), ink = color('Text');
        const available = inner*percent/100 - 2*(pad+(border ? a.borderWidth : 0)) - gap;
        const size = bounded(d[side+'HeadingSize'],10,36,Math.round(a.size*1.3));
        const align = textAlignments.includes(d[side+'HeadingAlign']) ? d[side+'HeadingAlign'] : a.align;
        const showHeading = a.showText && d[side+'HeadingVisible'] !== false && (title || editingField(side==='left'?'title':'heading'));
        const showBody = a.showText && d[side+'BodyVisible'] !== false && (body || editingField(side==='left'?'body':'notes'));
        const headingText = showHeading ? div('font-size:'+size+'px;font-weight:bold;text-align:'+align+';color:'+heading+
          a.textStyle(heading,d[side+'HeadingShadow']),text(side==='left'?'title':'heading',title,size,available)) : '';
        const bodyText = showBody ? div('font-size:'+a.size+'px;color:'+ink+';margin-top:'+(headingText ? a.gap ?? 4 : 0)+
          'px'+a.textStyle(ink),text(side==='left'?'body':'notes',body,a.size,available)) : '';
        const tokens = (showHeading && names(title)) || (showBody && names(body));
        const content = headingText || bodyText ? field(headingText+bodyText,tokens) : '&nbsp;';
        const transparency = paneTransparency(d[side+'Transparency']);
        let edge = paneDirection(d,side);
        if (edge === 'auto') edge = stacked ? (side === 'left' ? 'top' : 'bottom') : side;
        const shade = paneShade(bg,transparency,paneFade(d[side+'Fade']),edge);
        const surface = colorSurface(content,bg,transparency,padding(pad,tokens)+';text-align:'+a.align,
          border ? a.stroke(color('Border')) : '',shade);
        return td(gap ? div('padding-'+(side === 'left' ? 'right' : 'left')+':'+gap+'px',surface) : surface);
      }
      const left = cell('left',width,d.title,d.body,d.borderLeftPane);
      const right = single ? '' : cell('right',stacked ? 100 : 100-width,d.heading,d.notes,d.borderRightPane);
      const cells = stacked && right ? left+'</tr><tr><td style="padding:0;height:'+row.gutter+'px"></td></tr><tr>'+right : left+right;
      return place(row,table('<tr>'+cells+'</tr>'),minimum);
    }

    function place(row,html,min=0) {
      const round = row.corner ? ';border-radius:'+row.corner+'px;overflow:hidden' : '';
      if (editing) html = '<div data-object="'+row.index+'">'+html+'</div>';
      if (row.width === 100 && !round) return html;
      const room = 271 - (['before','after'].includes(row.zone) ? 0 : 2*inset);
      const end = Math.max(0,Math.floor(100-min*100/room));
      const offset = Number.isInteger(row.offset) ? Math.min(end,row.offset,100-row.width)+'%' :
        row.placement === 'left' ? '0' : 'auto';
      return div('width:'+row.width+'%;min-width:'+min+'px;margin-left:'+offset+
        ';margin-right:'+(row.placement === 'right' && !Number.isInteger(row.offset) ? '0' : 'auto')+round,html);
    }
    const {css,imageLayer,tint,active} = wallpaper(template,draft);
    const photo = picturePhoto(draft.photo);
    const local = !active && photo && !artworkIds.has(draft.backgroundArtwork);
    const illustration = active ? imageLayer : local ?
      '<img src="'+photo.image+'" alt="" class="POSITIONABSOLUTE'+tint+'" style="top:0;left:0;width:100%;height:auto">' :
      artworkIds.has(draft.backgroundArtwork) ? artworkImage(draft.backgroundArtwork,bg,accent,panel,tint,draft,false,chat) : '';
    let sidebar;
    function closeSidebar(){
      if(!sidebar)return;
      zone[sidebar.zone]+='<br>'.repeat(sidebar.trailing)+'</div><div style="clear:both;font-size:0;line-height:0">&#8203;</div></div>';
      sidebar=null;
    }
    for (const row of items) {
      if(sidebar){
        if(sidebar.zone!==row.zone||!sidebar.left||row.imageLayout?.beside||['header','footer'].includes(row.kind))closeSidebar();
        else sidebar.left--;
      }
      if (!row.visible||attached.has(row)) continue;
      let html;
      block = row;
      if (row.kind === 'header' || row.kind === 'footer') {
        html = bar(row.kind,271-(['before','after'].includes(row.zone) ? 0 : 2*inset));
        if (html && editing) html = '<div data-object="'+row.index+'">'+html+'</div>';
      } else if (row.kind === 'image') {
        const layout=row.imageLayout;
        if(row.image&&layout){
          const img=layoutImage(row);
          if(layout.beside&&layout.box.width&&row.zone!=='float'){
            const box=cssOf({top:'0',left:'0',height:'100%',...layout.box});
            const reserve=cssOf(Object.fromEntries(Object.entries(layout.box).filter(([k])=>
              ['width','min-width','max-width'].includes(k)||k.startsWith('border-right-'))));
            const tags=editing?' data-layer="'+row.index+'" data-zone="'+row.zone+'" data-object="'+row.index+'"':'';
            const shade=layout.shade?'background-color:'+layout.shade+';'+(layout.lighten?
              'background-image:linear-gradient(rgba(255,255,255,.5),rgba(255,255,255,0));':''):'';
            const spacer=layout.ratio?div('padding-top:'+layout.ratio,'&#8203;'):'&#8203;';
            zone[row.zone]+='<div class="POSITIONRELATIVE" style="position:relative;'+shade+'padding-top:'+row.gap+'px">'+
              '<div class="POSITIONABSOLUTE"'+tags+' style="position:absolute;'+box+'">'+img+'</div>'+
              div('float:left;min-height:1px;font-size:0;line-height:0;'+reserve,spacer)+'<div style="overflow:hidden">'+'<br>'.repeat(layout.leading);
            sidebar={zone:row.zone,left:layout.beside,trailing:layout.trailing};
            continue;
          }
          html=place(row,div(cssOf(layout.box),img));
        }else html = row.image ? place(row,'<img alt="" width="100%" src="'+row.image+'" style="display:block;width:100%;height:auto">') : '';
      } else if (row.kind === 'space') html = place(row,div('height:'+row.space+'px',''));
      else if (row.kind === 'divider') {
        const color = {accent,ink,panel,background:bg}[row.colour];
        html = place(row,div('border-top:'+row.thickness+'px '+row.line+' '+color,''));
      } else html = panes(row);
      // Keep Space above inside the scrollable content. Padding on the
      // positioned box extends its maximum height past the picture edge.
      const floating = row.zone==='float' && (illustration || css);
      if (floating && row.gap) html = div('padding-top:'+row.gap+'px',html);
      const rules = (floating ? '' : 'padding-top:'+row.gap+'px;')+'font-family:'+row.font+
        (row.leading ? ';line-height:'+(row.leading/10) : '') +
        (row.overlap ? ';margin-top:-'+row.overlap+'px' : '');
      // Floating objects come after the complete background table, so DOM
      // order also defines their paint order without relying on z-index.
      if (!html) continue;
      const placement = floating ? ' class="POSITIONABSOLUTE"' : '';
      const pin = floating ? ';width:100%;left:0;top:'+row.top+'%;max-height:'+(100-row.top)+'%;overflow:auto' : '';
      const edit = editing ? ' data-layer="'+row.index+'" data-zone="'+row.zone+'"' : '';
      zone[row.zone] += '<div'+placement+edit+' style="'+rules+pin+'">'+html+'</div>';
    }
    closeSidebar();
    const band = (value,align) => '<tr style="height:'+(align === 'middle' ? '100%' : '1px')+'"><td style="padding:0;vertical-align:'+align+'">'+value+'</td></tr>';
    // Let the outer table grow around real content. A clear band protects
    // the picture when overlay copy wraps in a narrow room. CHAT removes
    // the padding when it flattens the overlaid blocks into reading order.
    const centre = clearance ? div('padding-top:'+Math.floor(clearance/2)+'px;padding-bottom:'+Math.ceil(clearance/2)+'px',zone.middle) : zone.middle;
    const layers = (zone.top ? band(zone.top,'top') : '') + band(centre,'middle') + (zone.bottom ? band(zone.bottom,'bottom') : '');
    const frame = table(layers,spanningTableStyle+';padding:'+inset+'px');
    const picture = illustration || css ? '<div class="POSITIONRELATIVE"'+(editing?' data-wall="true"':'')+' style="overflow:hidden'+css+'">'+illustration+
      chatFrame(+((100/wallpaperRatio(draft)).toFixed(6)),0,frame,'picture',chat)+zone.float+'</div>' :
      zone.top+zone.middle+zone.bottom+zone.float;
    return div('background-color:'+bg+';color:'+ink+';font-family:arial;font-size:14px;font-weight:normal;line-height:1.4;text-align:left',
      zone.before+picture+zone.after);
  }

  function splitWelcome(draft, template, forChat) {
    const [,bg,accent,ink,panel] = welcomePalette(draft);
    const {width, stacked} = paneLayout(draft,template);
    const size = textSize(draft.textSize);
    const headerAlignment = textAlignment(draft.headerAlign ?? draft.textAlign);
    const leftAlignment = textAlignment(draft.leftAlign ?? draft.textAlign);
    const rightAlignment = textAlignment(draft.rightAlign ?? draft.textAlign);
    const footerAlignment = textAlignment(draft.footerAlign ?? draft.textAlign);
    const ratioPadding = String(Number((100 / wallpaperRatio(draft)).toFixed(6)));
    let surface = 'background-color:' + bg + ';color:' + ink + ';font-family:arial;font-size:' + size + 'px;font-weight:normal;line-height:1.5;text-align:' + leftAlignment;
    const {css, imageLayer, active, tint} = wallpaper(template, draft);
    // On narrow displays let the picture follow the greeting past the
    // minimum height. Fixed, absolutely positioned copy can overrun it.
    const city = template.id === 'signal' && draft.backgroundArtwork === 'city' && !imageLayer && !css;
    const cityRoom = city && !forChat;
    if (!forChat && !cityRoom) surface += ';padding-bottom:' + ratioPadding + '%';
    surface += css;
    const illustration = !active && artworkIds.has(draft.backgroundArtwork)
      ? artworkImage(draft.backgroundArtwork, bg, accent, panel, tint, draft) : '';

    // RICH removes table-layout and word wrapping. Keep intrinsic text widths
    // out of table sizing, including names Filetopia inserts after cleaning.
    const cityField = (html, clearance) => div('width:0;min-width:100%;overflow:auto' +
      (clearance ? ';padding-bottom:' + clearance + 'px' : ''),html);
    const hasName = value => /\$(nick|channel)/i.test(value);
    function band(area,value,bordered,style) {
      if (!area.visible || !value) return '';
      const inset = 2 * ((area.padding ?? 6) + (bordered ? area.borderWidth : 0));
      const available = cityInnerWidth * area.width / 100 - inset;
      let copy = '&nbsp;';
      if (area.showText) {
        copy = city ? cityField(wrappableText(value,area.size,Math.max(48,available),.64),
          hasName(value) ? 16 : 0) : lines(value);
      }
      const html = colorSurface(copy,area.background,area.transparency,style,
        bordered ? area.stroke(area.border) : '',area.shade);
      return city && available < 48 ? div(area.widthCSS + ';min-width:' + (inset + 48) + 'px',html) : area.wrap(html);
    }

    function cell(side, percent, title, body, alignment, bordered) {
      const cellStyle = 'width:' + percent + '%;height:100%;vertical-align:top;padding:0';
      // Keep the empty cell so hiding a pane never moves its neighbour.
      if (draft[side + 'Visible'] === false) {
        return '<td class="POSITIONRELATIVE" style="' + cellStyle + '">&nbsp;</td>';
      }
      const background = paneColor(template,draft,side,'BackgroundColor');
      const headingColor = paneColor(template,draft,side,'HeadingColor');
      const bodyColor = paneColor(template,draft,side,'TextColor');
      const format = elementFormat(template,draft,side);
      const showText = paneTextVisible(draft,side);
      const borderColor = bordered ? format.stroke(paneColor(template,draft,side,'BorderColor')) : '';
      const paneSize = textSize(draft[side + 'Size'] ?? size);
      const fontSize = 'font-size:' + paneSize + 'px';
      const transparency = paneTransparency(draft[side + 'Transparency']);
      let edge = paneDirection(draft, side);
      if (edge === 'auto') edge = stacked ? (side === 'left' ? 'top' : 'bottom') : side;
      const shade = paneShade(background, transparency, paneFade(draft[side + 'Fade']), edge);
      const headingSize = bounded(draft[side+'HeadingSize'],10,36,null);
      const headingAlign = draft[side+'HeadingAlign'];
      const headingStyle = textAlignments.includes(headingAlign) ? ';text-align:' + headingAlign : '';
      const padding = format.padding ?? 12;
      const inset = 2 * (padding + (bordered ? format.borderWidth : 0));
      const available = cityInnerWidth * percent / 100 - inset;
      const write = (value,px) => city ? wrappableText(value,px,available,.64) : lines(value);
      const heading = showText && title && draft[side+'HeadingVisible'] !== false
        ? div('color:' + headingColor + ';font-weight:bold;font-size:' + (headingSize ? headingSize + 'px' : '1.3em') +
          headingStyle + format.textStyle(headingColor,draft[side+'HeadingShadow']), write(title,headingSize || paneSize * 1.3)) : '';
      const text = showText && body && draft[side+'BodyVisible'] !== false
        ? div('margin-top:' + (format.gap ?? 6) + 'px;color:' + bodyColor + format.textStyle(bodyColor), write(body,paneSize)) : '';
      const backgroundColor = !shade && transparency === 0 ? ';background-color:' + background : '';
      const copy = heading + text || '&nbsp;';
      const words = paneSize === size ? copy : div(fontSize, copy);
      const field = city && (heading || text);
      let content = words;
      if (field) {
        // Pad inside the scroll area for fallback fonts and shadows. JavaFX
        // can paint a scrollbar over the last 15px after name substitution.
        const names = (heading && hasName(title)) || (text && hasName(body));
        content = cityField(div('padding:' + padding + 'px',words),names ? Math.max(0,16 - padding) : 0);
        // Keep the scrollbar beside the copy, clear of the harbour below it.
        if (cityRoom && illustration && (!stacked || draft.rightVisible === false)) {
          content = div('padding-bottom:92px',content);
        }
      }
      const empty = city && !field ? ';overflow:hidden' : '';
      return '<td class="POSITIONRELATIVE" style="' + cellStyle + backgroundColor + empty + '">' +
        paneSurface(content, background, transparency, alignment, borderColor, shade, field ? 0 : padding) + '</td>';
    }
    const head = areaStyle(template,draft,'header');
    const foot = areaStyle(template,draft,'footer');
    const header = band(head,draft.label,draft.borderHeader,'font-family:monospace;color:' + head.text +
      ';padding:' + (head.padding ?? 6) + 'px;text-align:' + headerAlignment + head.textStyle(head.text));
    const leftCell = cell('left', stacked ? 100 : width, draft.title, draft.body, leftAlignment, draft.borderLeftPane);
    const rightCell = cell('right', stacked ? 100 : 100 - width, draft.heading, draft.notes, rightAlignment, draft.borderRightPane);
    const paneRows = stacked ? '<tr>' + leftCell + '</tr><tr>' + rightCell + '</tr>' : '<tr>' + leftCell + rightCell + '</tr>';
    // In a City Lights room the greeting starts in chatFrame's second
    // half. Span both halves and apply the inset once at the full width.
    const table = spanFrame => '<table' + (spanFrame ? ' class="POSITIONRELATIVE"' : '') +
      (cityRoom ? ' cellspacing="0" cellpadding="0"' : '') + ' style="' +
      (spanFrame ? spanningTableStyle + ';padding:16px' : 'width:100%;height:100%;table-layout:fixed;border-spacing:0') +
      '"><tbody>';
    const panes = table(false) + paneRows + '</tbody></table>';
    const footer = band(foot,draft.footer,draft.borderFooter,'padding:' + (foot.padding ?? 6) +
      'px;font-style:italic;color:' + foot.text + ';text-align:' + footerAlignment + foot.textStyle(foot.text));
    const headingRow = header
      ? '<tr style="height:1px"><td colspan="2" style="padding:0 0 ' + (head.gap ?? 10) + 'px 0;vertical-align:top;text-align:' + headerAlignment + '">' + header + '</td></tr>'
      : '';
    const footerRow = footer
      ? '<tr style="height:1px"><td colspan="2" style="padding:' + (foot.gap ?? 10) + 'px 0 0 0;vertical-align:top;text-align:' + footerAlignment + '">' + footer + '</td></tr>'
      : '';
    const content = table(cityRoom) + headingRow + '<tr><td colspan="2" style="height:100%;padding:0">' + panes + '</td></tr>' + footerRow +
      '</tbody></table>';
    // A minimum ratio lets the frame grow with wrapping text.
    if (forChat || cityRoom) {
      return '<div class="POSITIONRELATIVE" style="' + surface + ';overflow:hidden">' + imageLayer + illustration +
        chatFrame(ratioPadding, cityRoom ? 0 : 16, content, cityRoom ? 'city' : null) + '</div>';
    }
    return '<div class="POSITIONRELATIVE" style="' + surface + '">' + imageLayer + illustration +
      '<div class="POSITIONABSOLUTE" style="top:0;left:0;right:0;bottom:0;padding:16px">' +
      '<div class="POSITIONRELATIVE" style="height:100%">' + content + '</div></div></div>';
  }

  // The standard collection contains no legacy greeting scenes.
  const templateArt = new Set();

  function equalizerSettings(value) {
    const v = value || {};
    return {
      bars:bounded(v.bars,24,96,64),
      bass:bounded(v.bass,0,150,100), mid:bounded(v.mid,0,150,100), treble:bounded(v.treble,0,150,100),
      style:['solid','round'].includes(v.style) ? v.style : 'led',
      colours:['duo','accent','custom'].includes(v.colours) ? v.colours : 'spectrum',
      low:textColor(v.low,'#ff548c'), high:textColor(v.high,'#44ebf4'),
      mirror:v.mirror !== false, microphone:v.microphone !== false
    };
  }

  // A shared title sits on the header. Notes can have their own fill on top
  // of the request panel. Account for both when choosing automatic ink.
  function textSurface(template,draft,area) {
    const [,base,accent] = welcomePalette(draft);
    const bg = template.id === 'postcard' && selectedArtwork(template,draft) === 'postcard'
      ? mixColor(postcardPaper(base,accent,postcardSettings(draft.postcard).paper),base,backgroundTransparency(template,draft)/100) : base;
    if (area === 'title' && !detachedTitle(draft)) area = 'header';
    const under = area === 'notes' && draft.sectionVisible !== false ? textSurface(template,draft,'section') : bg;
    const fill = paneColor(template,draft,area,'BackgroundColor');
    const key = fillKey(template,area);
    const transparency = paneTransparency(draft[key] ?? (key.endsWith('FillTransparency') ? 100 : 0));
    return mixColor(fill,under,transparency/100);
  }

  function luminance(hex) {
    return hex.slice(1).match(/../g).reduce((total,part,i) => {
      const v = parseInt(part,16)/255;
      return total + [.2126,.7152,.0722][i] * (v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4);
    },0);
  }

  // Keep the palette hue and adjust brightness only when contrast is low.
  function readableInk(surface,preferred) {
    const base = luminance(surface) + .05;
    const end = 1.05/base > base/.05 ? '#ffffff' : '#000000';
    for (let i=0;i<10;i++) {
      const color = i ? mixColor(preferred,end,i/10) : preferred;
      const ink = luminance(color) + .05;
      if (Math.max(base/ink,ink/base) >= 4.5) return color;
    }
    return end;
  }

  function radioColours(background,accent) {
    const tint = accentTints(accent);
    const light = contrastShadow(background) === 'dark';
    const beam = offset => light ? tint(offset,18,194) : tint(offset,62);
    const print = offset => light ? tint(offset,12,129) : tint(offset,123);
    return {light, tint, beam, hot:print(-23), cool:print(167), gold:print(36),
      night:tint(-111,8,35), shadow:tint(-116,17,68), steel:tint(-157,117,179)};
  }

  // Percentage viewports are resolved against the image's actual painted area.
  // Terrain fills its bounds. Objects use their own aspect ratio and anchor.
  function viewport(x, y, width, height, box, fit, body) {
    return `<svg x="${x}%" y="${y}%" width="${width}%" height="${height}%" viewBox="${box}" preserveAspectRatio="${fit}">${body}</svg>`;
  }

  function field(body) {
    return viewport(0, 0, 100, 100, '0 0 208 84', 'none', body);
  }

  function responsiveSvg(body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="100%" height="100%">${body}</svg>`.replace(/>\s+</g,'><');
  }

  // Neon Tide. The horizon stays at 62% and the light track at 54% of
  // the width. The sun, sails and palm crowns scale within their own frames.
  function neonTide(background, accent, panel) {
    const plane = body => viewport(0,0,100,100,'0 0 600 300','none',body);
    const repeat = (n,draw) => Array.from({length:n},(_,i) => draw(i)).join('');
    const stops = colors => colors.map(([offset,color,alpha]) =>
      `<stop offset="${offset}%" stop-color="${color}"${alpha == null ? '' : ' stop-opacity="'+alpha+'"'}/>`).join('');
    const gradient = (id,top,bottom,colors) =>
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${top}" y2="${bottom}">${stops(colors)}</linearGradient>`;
    // JavaFX WebView can leave hard edges on object-bounding-box gradients.
    // Stretch a unit circle with its paint, keeping the edge transparent.
    const glow = (id,colors) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">${stops(colors)}</radialGradient>`;
    const midnight = '#0e0b2d';
    const defs = `<defs>` +
      gradient('sky',0,186,[[0,'#120f48'],[21,'#312285'],[43,'#8628c1'],[65,'#ff319f'],[84,'#ff5f70'],[100,'#ffa550']]) +
      gradient('sun',10,54,[[0,'#fffde0'],[21,'#fff57a'],[53,'#ffdd2c'],[73,'#ff9a0c'],[90,'#ff5420'],[100,'#ff0757']]) +
      gradient('sea',186,300,[[0,'#ff9483'],[8,'#d849a7'],[23,'#7535af'],[47,'#253ca4'],[71,'#0977a5'],[85,'#16c0ca'],[100,'#4230a6']]) +
      gradient('gold',186,290,[[0,'#fffde5'],[17,'#fff284'],[42,'#ff9262'],[75,'#ff72aa'],[100,'#ff65bd']]) +
      gradient('ridge',142,187,[[0,'#762998'],[100,'#f87982']]) +
      gradient('mist',149,187,[[0,'#602294'],[100,'#b54c99']]) +
      glow('halo',[[0,'#e81582'],[28,'#f72d91'],[51,'#ff4294',.84],[81,'#ff497f',.35],[100,'#ff2871',0]]) +
      glow('heat',[[0,'#fff7ae'],[42,'#ff9142',.71],[100,'#ff7151',0]]) +
      glow('wake',[[0,'#fff279'],[38,'#ff6157',.86],[73,'#fa318c',.69],[100,'#ab329a',0]]) +
      glow('aura',[[0,'#ffdc44'],[22,'#ffb12c',.62],[49,'#ff5336',.38],[100,'#ff365e',0]]) +
      `</defs>`;
    const sky = plane(`
      <path fill="url(#sky)" d="M0 0H600V187H0z"/>
      <path fill="${background}" opacity=".1" d="M0 0H600V187H0z"/>
      <circle r="100" transform="translate(324 123) scale(2.29 1.07)" fill="url(#halo)"/>
      <circle r="100" transform="translate(324 187) scale(1.9 .24)" fill="url(#heat)"/>
      <path d="${repeat(67,i=>'M'+(i*131%599)+' '+(2+(i*i*37+11*i)%91)+'h1')}" stroke="#fbdeff" opacity=".67"/>
      <path d="M42 36h2m16 20h1m78-43h1M377 20h2m90 46h1m53-39h2m53 43h1" stroke="${accent}" stroke-width="1.6"/>
      <path d="M204 42l78-32-74 33zM404 54l60-26-56 26z" fill="#fbc6ff" opacity=".52"/>
      <path d="M204 43l17-7m183 18 10-4" stroke="white"/>
      <path d="M0 81q32 12 71 12l-13 4 88 11-89-3 25 6-82-7zM600 61q-45 16-93 18l11 2-105 13 102-6-29 5 114-10z" fill="#ffa5c4" opacity=".28"/>
      <path d="M0 121l87 2-18 3 105 6-88 1 12 3-98-5zM600 113l-103 4 16 2-86 7 111-3-31 5 93-6z" fill="#ffd2ab" opacity=".44"/>
      <path d="M77 112l136 6-56 1zM389 103l89-5-64 6zM447 136l86-4-55 5zM30 143l130-4-53 5z" fill="#ffdb98" opacity=".68"/>`);
    // Give the glow twice the disc's width and height around the same
    // bottom centre so the two scale together, including in a tall room.
    const aura = viewport(0,-34,108,96,'-44 -88 88 88','xMidYMax meet',
      '<circle r="100" transform="translate(0 -38) scale(.42 .33)" fill="url(#aura)"/>');
    const disc = viewport(27,14,54,48,'91 10 44 44','xMidYMax meet',
      `<path fill="url(#sun)" d="${sunBands(22,[[10,31],[31.55,34.3],[35.1,37.6],[38.65,40.9],[42.25,44.25],[45.85,47.5],[49.25,50.55],[52,52.95]])}"/>`);
    const islands = plane(`
      <path d="M0 138l33-4 19 8 12-3 42 18 25-10 4 2 15-5 15 11 14 1 8 5 9-2 18 8 9-1 9 7 18 2 22 9 25 2H0zM600 122l-42 24-12-7-30 15-7-3-10 5-22-12-6 1-9-7-22 17-7-1-15 12-14 1-13 9-15 2-21 8h245z" fill="url(#ridge)"/>
      <path d="M121 152l29-8-6 6 18 8-16-3-7 3 4-6zM416 168l27-14 19-16-8 13 9 2-20 3-17 13z" fill="#ff9691" opacity=".57"/>
      <path d="M0 118l18 12 14-2 28 22 19-4 28 14 11-1 21 7 14-2 23 9 15-1 26 6 27 7 18 1H0zM600 137l-21-6-32 25-13-3-19 15-40-6-17 8-12 1-11 6-23 3-10 6h198z" fill="url(#mist)"/>
      <path d="M0 150q12-3 29 4l14 11 20-1 14 7 29-1 27 7 26 1 14 5 25 3H0zM600 151l-18 13-13-2-21 9-16-2-18 8-33 2-10 4-28 3h157z" fill="#402078"/>
      <path d="M0 179l23 1 30-6 17 5 13-1 14 4 28 1 26 3H0zM600 160l-10 3-10 9-18 2-25 8-32 4h95z" fill="#241358"/>
      <path d="M0 162l11-2 29 8 20-3 17 6 26-2 15 5-34-1-14 2-18-5-17 2zM461 182l21-4 17-1 14-4 29-6 24 2-16 1-10-1-18 5-13 2z" fill="#65288d"/>
      <path d="M0 156l17 1 26 10 17-3 18 6 22-1 16 3 17 5 28 1 14 5-14-3-30-2-19-5-13-2-21 1-19-6-22 3zM491 179l27-4 17-7 18 2 15-9 12 2 20-13v4l-18 11-15-2-14 9-19-2-15 6z" fill="#f1619d" opacity=".66"/>
      <path d="M16 177h2m5 1h3m23-6h2m4 1h1m3-1h3m12 6h6m5-2h3m8 3h2m6 0h5m3 1h2m10 1h1m7 0h2m10 2h4m11 0h2M476 184h3m6-2h1m5-1h2m9 2h1m6-3h4m8 0h2m3-2h4m7 0h1m7-4h3m15 1h2m4-3h2m8 0h4" stroke="#ffdb91"/>`);
    // Short strokes at the horizon give way to wider ripples in the foreground.
    const ripples = repeat(3, n => {
      const marks = repeat(37,i => {
        const x = (i*97 + n*43 + i*i*17) % 599;
        const y = 188 + n*24 + (i*5 + i*i*3) % (23+n*5);
        return 'M'+x+' '+y+'h'+(3+(i*7%13)+n*4);
      });
      return `<path d="${marks}" stroke="${['#ffc0d9','#bc84ff','#77f4ff'][n]}" stroke-width="${[.7,1,1.4][n]}" opacity=".62"/>`;
    });
    const light = repeat(24,i => {
      const y = 187 + Math.round(i*1.8+i*i*.096);
      const w = 12 + (i*17%26) + Math.floor(i*.65);
      const x = 324 - w + (i*29%19) - 9;
      return 'M'+x+' '+y+'l'+(w*2)+' 1-'+Math.floor(w*.36)+' 1h-'+w+'z';
    });
    const water = plane(`
      <path d="M0 186H600V300H0z" fill="url(#sea)"/>
      <path d="M0 186h197l-55 2 11 1-61 2 40 1-82 3 24 2-74 2zM600 186H445l94 3-36 2 82 3-42 3 57 2z" fill="#60289e"/>
      <path d="M0 201l175-4-94 7 65 1-146 6zM600 204l-114-3 28 3-101 5 135-1-81 5 133 2zM0 231l234-8-109 9 38 2-163 7zM600 239l-163-9-31 2 194 14z" fill="#472481" opacity=".59"/>
      ${ripples}
      <path d="M-100 0h200v100h-200z" transform="translate(324 186) scale(1.22 1)" fill="url(#wake)"/>
      <path d="M246 189l141-2-11 3-35 2 26 2-110 3 40-4zM226 203l128-4 66 2-104 4zM276 209l108-1-40 4 16 1-70-1zM236 221l176-4-39 4-93 3zM282 231l93-5-29 5 53 2zM224 235l128 3-85 1zM270 249l88-6 49 4zM224 256l121-3-27 5zM311 268l125-1-105 5z" fill="#ff8768" opacity=".85"/>
      <path d="${light}" fill="url(#gold)"/>
      <path d="M237 193h21m-42 7h25m120-5h9m3 1h13m-2 9h13m-146 3h11m-3 5h21m85 1h13m12 6h39m-189 6h15m-33 6h47m58 9h56m-121 10h13m95 8h21m7-1h11m-152 6h41" stroke="url(#gold)" stroke-width="1.5"/>
      <path d="M0 186h600" stroke="#ffe592" stroke-width=".8"/>
      <path d="M0 244q57 6 106 0t99-1q-75 3-97 7T0 253M600 225q-40 8-76 4t-72-2q63 1 70 6t78-2M600 250q-47-5-110 1t-108 0q67 1 103-5t115-2" fill="#2253aa"/>
      <path d="M0 243q57 6 106 0t99-1q-75-2-110-1t-95-1M600 243q-47-5-110 1t-108 0q56-1 103-4t115-3" fill="#49cedf"/>
      <path d="M0 261q58-11 119 1t135 0q-70 21-135 9T0 278M600 263q-37-12-98 1t-136 4q77 17 126 6t108 1" fill="#1764a6"/>
      <path d="M0 254q39-7 118 6t137 0q-39 20-134 6T0 267M600 255q-34-8-93 5t-141 6q71 14 145 0t89 1" fill="#4bfbe4"/>
      <path d="M0 254q39-7 118 6t137 0M600 255q-34-8-93 5t-141 6" stroke="#b6ffff" stroke-width="1.6" fill="none"/>
      <path d="M0 254Q93 286 200 282t139-6q82-7 144-2l117-13v39H0z" fill="#252d89"/>
      <path d="M0 255Q94 285 200 282t139-6q82-7 144-2l-138 6Q106 302 0 255" fill="#8effff"/>
      <path d="M90 271l74 5-34 1zM185 286l139-6-90 7zM269 272l105-3-50 4zM392 255l91-1-75 4z" fill="#75e7ff"/>
      <path d="M22 254l60-1-36 2zM99 258l31 2-8 1zM117 274l50 3-18 1zM177 267l36-2-15 3zM377 265l43 3-21 1zM499 258l45-7-22 6zM533 269l42-1-15 2z" fill="#bcffff"/>
      <path d="M0 300v-31q96 5 153 16t231 1q99-10 216-20v34" fill="${panel}" opacity=".23"/>`);
    const boat = viewport(65.5,45,11,24,'0 0 84 90','xMidYMax meet',`
      <path d="M33 0h1v72h-1zM6 71l73-1-9 6H17z" fill="#231040"/>
      <path d="M31 5L11 66l20-2zM36 13v51l40 3Q48 53 36 13" fill="#36145d"/>
      <path d="M30 9L9 66l4-1zM36 13q11 37 40 54L61 60Q43 44 36 13" fill="#ffaca0"/>
      <path d="M33 2L21 5l12 1M17 70h24l4-4 11 1 2 3H17" fill="#fb497e"/>
      <path d="M36 49q6 6 18 8l5 4-23-6zM14 58l17-5v4l-18 4z" fill="#b9338c"/>
      <path d="M15 79h52l-26 3H20m9 3h26l-16 3z" fill="#421573" opacity=".78"/>
      <path d="M0 77h77m-56 6h18" stroke="#ffb1a3"/>`);
    const birds = viewport(37,26,9,12,'0 0 72 30','xMidYMid meet',`
      <path fill="#35144c" d="M0 13q8-3 13 3 5-10 16-9-10 1-16 13-6-7-13-7M34 4q6-1 9 2 4-6 11-6-7 2-11 9-4-4-9-5M48 24q5-5 12-2 4-6 11-5-7 1-11 8-5-4-12-1"/>`);
    const glint = (x,y,w,color) => viewport(x-w/2,y-w,w,2*w,'-10 -10 20 20','xMidYMid meet',
      `<path d="M0-10L1-1 8 0 1 1 0 10-1 1-8 0-1-1z" fill="${color}"/>`);
    const glints = glint(34,14.25,2.5,'white') + glint(49,7,1.55,accent) +
      glint(77,21,2,'white') + glint(4,6,1.75,'#8cfcff') +
      glint(46,69,2.6,'#fffacc') + glint(62,73,1.7,'white') +
      glint(24,81,1.6,'#baffff') + glint(54,79,2.9,'#fff7cd') + glint(77,88,1.5,'#dbffff');
    // Anchor the crowns at the trunk tips. A separate, centred viewport
    // keeps the leaves proportioned even when the trunks bend across a banner.
    const leaf = 'M0 0Q37-67 109-19Q97-24 86-25l15 8-26-9 12 9-21-8 9 8-16-9 4 6-15-6 4 7-9-5-1 4-12-2 2 6-9-2z';
    const arch = 'M0 0Q53-42 112 22L92 12l13 11-25-15 10 12Q72 4 62 2l13 12-21-15 10 12-16-11 5 8-16-10 7 8-15-8 6 5z';
    const fall = 'M0 0Q56-20 71 60L60 43l4 16-14-31 3 18-10-23 2 17-12-24 3 14-9-14-1 5-7-12-1 7-6-10z';
    const spear = 'M0 0Q3-64 57-77L42-66l8-2-18 15 10-3-15 12 10-3-14 12 9-2-12 12 5-1z';
    const skirt = 'M0 0Q36 9 15 86l-2-22-5 11 1-28-5 15 2-24-5 11 3-25-5 10z';
    function crown(right) {
      const frond = (d,transform) => `<path transform="${transform}" d="${d}"/>`;
      return `<g fill="${midnight}" transform="${right ? 'scale(-1 1) rotate(8)' : 'rotate(-5)'}">
        ${frond(spear,'scale(-1.2 .86)')}${frond(spear,right ? 'rotate(-17)' : 'rotate(4)')}
        ${frond(leaf,'scale(-1 1) rotate(6)')}${frond(leaf,'rotate(-6)')}
        ${frond(arch,'scale(-1 .93) rotate(4)')}${frond(arch,'rotate(1)')}
        ${frond(fall,'scale(-1 1) rotate(9)')}${frond(fall,'rotate(3)')}
        ${frond(skirt,'scale(-1 .82) rotate(-7)')}${frond(skirt,'rotate(-10)')}
        <path d="M-17 5Q-4-18 14-7L7 8-6 12zM-1 0Q-26-33-40-28L-22-22M1-3Q40-55 89-45Q42-54 1 1"/>
        <path d="M4-6Q24-42 54-51Q31-47 4-6M-33-23Q-51-28-65-20Q-53-29-33-23M-9-8Q-33-41-76-46Q-24-45-9-8M-19 1Q-52 26-64 65Q-50 31-19 1M11 8Q36 35 25 71Q41 29 11 8M25-6Q53-4 76 14Q58-6 25-6M-18-4Q-57-5-74 19Q-51-3-18-4M-37 1Q-86-1-119 37Q-87-5-37 1M15-7Q88-35 116 2Q81-31 15-7M3-4Q11-55 32-74Q5-51 3-4"/>
        <path d="M10-16Q57-53 106-31Q57-55 10-16M13-6Q70-24 111 23Q71-27 13-6M20 4Q57 9 67 57Q61 13 20 4" fill="#f760a5"/>
        <path d="M-9-13Q-60-54-105-13Q-61-51-9-13M-2-5Q-21-63-65-62Q-24-59-2-5" fill="#6640bd"/>
      </g>`;
    }
    const trunks = plane(`
      <path d="M26 282Q38 148 96 72L101 76Q48 160 46 282zM587 287Q580 184 528 113L524 120Q568 194 570 288z" fill="${midnight}"/>
      <path d="M46 282Q48 160 101 76Q51 169 50 282M570 288Q568 194 524 120Q566 197 567 288" fill="#ff5189"/>
      <path d="M34 229l11 5-12-2m4-17 9 4-10-2m5-20 9 4-9-2m3-13 8 3-8-1m5-20 9 4-10-2m7-16 7 3-8-1m9-18 7 4-8-2m504 80 10-5-9 7m-6-23 11-4-10 6m-8-26 7-4-6 6m-7-19 6-4-5 6" fill="#65327c"/>`);
    const palms = trunks +
      viewport(-4,-2,40,54,'-120 -90 240 180','xMidYMid meet',crown(false)) +
      viewport(72,18,32,42,'-120 -90 240 180','xMidYMid meet',crown(true));
    const shore = plane(`
      <path d="M0 245l14 9 25-2 21 14 28-1 8 6 22 1 9 7 17 4 10 7 36 1 43 9H0zM600 249l-16 8-11-1-11 10-24 4-14 8-19 2-4 4-23 3-11 6-61 7h194z" fill="#321866"/>
      <path d="M0 254l29 13 29-2 18 9 14 2 19 10 36 4 20 6 81 4H0zM600 252l-11 9-22 4-18 14-21 1-14 9-38 4-36 7h160z" fill="${midnight}"/>
      <path d="M39 252l20 12 28 1-30 2zM98 271l20 1 7 5-10-3zM510 282l26-13 13 1-15 2zM460 295l26-7-10 5zM127 279l19 4 10 7-16-6z" fill="#fb608e"/>`);
    const leaves = 'M0 80V10q8 8 12 30Q11 23 18 2q1 23 6 39 9-17 28-25-18 16-19 34 13-17 33-17-15 5-23 22 29-17 45-11-31 3-36 22 25-14 51-6-26 1-33 14 25-7 40 6z';
    const plants = viewport(0,74,25,26,'0 0 110 80','xMinYMax meet',`
      <path d="${leaves}" fill="${midnight}"/>
      <path d="M32 52Q42 32 65 33Q45 34 32 52M49 65Q64 42 88 44Q61 46 49 65M69 74Q84 56 103 60Q73 49 69 74" fill="#9644a8"/>`) +
      viewport(78,77,22,23,'0 0 110 80','xMaxYMax meet',`
      <path d="${leaves}" transform="translate(110 0) scale(-1 1)" fill="${midnight}"/>`);
    return responsiveSvg(defs + sky + aura + disc + islands + water + boat + birds + glints + palms + shore + plants);
  }

  // Draw circular bands directly so the gaps reveal the sky without a clipPath.
  function sunBands(radius, bands) {
    const edge = y => Math.sqrt(Math.max(0,radius*radius - (y-32)**2));
    const round = n => +n.toFixed(3);
    return bands.map(([top,bottom]) => {
      const a = Math.max(top,32-radius), b = Math.min(bottom,32+radius);
      if (a >= b) return '';
      const arc = 'A' + radius + ' ' + radius + ' 0 0 1 ';
      return 'M' + round(113-edge(a)) + ' ' + a + 'H' + round(113+edge(a)) +
        arc + round(113+edge(b)) + ' ' + b + 'H' + round(113-edge(b)) +
        arc + round(113-edge(a)) + ' ' + a + 'Z';
    }).join('');
  }

  function mixColor(a,b,t) {
    return '#' + [1,3,5].map(i => {
      const channel = color => parseInt(color.slice(i,i+2),16);
      return Math.round(channel(a)*(1-t) + channel(b)*t).toString(16).padStart(2,'0');
    }).join('');
  }

  // Premiere. The sky and drapes fill the frame. The film reel and the city
  // scale with its width, anchored to opposite ends of the reading area.
  function premiere(background, accent, panel) {
    const repeat = (n, f) => Array.from({length:n}, (_,i) => f(i)).join('');
    const pair = art => art + '<g transform="translate(1000 0) scale(-1 1)">' + art + '</g>';
    const mix = mixColor;
    const light = contrastShadow(background) === 'dark';
    const sky = mix(background,light ? '#ffffee' : '#040b21',.65);
    const dusk = mix(panel,light ? '#fff8dd' : '#111039',.45);
    // Deepen the palette's own hue for the fabric. A neutral palette gets silver velvet.
    const rgb = accent.slice(1).match(/../g).map(c => parseInt(c,16));
    const low = Math.min(...rgb), range = Math.max(...rgb)-low;
    const dye = '#' + rgb.map(c => {
      const saturation = (c-low)/Math.max(range,32);
      return Math.round(138 + (saturation*212-112)*Math.min(range/32,1)).toString(16).padStart(2,'0');
    }).join('');
    // Give warm reds a wine-coloured shadow without tinting cool palettes.
    const warmth = Math.max(0,rgb[0] - Math.max(rgb[1],rgb[2]))/Math.max(32,range);
    const velvet = mix(mix(dye,'#c2003c',warmth*.72),background,.12);
    const black = mix('#06041a',velvet,.09), fold = mix(black,velvet,.28);
    const silk = mix(velvet,'#ffecce',.33);
    const brass = mix('#ed9f47',accent,.22), shine = mix('#fffac4',accent,.09);
    const line = light ? mix('#8e531e',accent,.5) : mix('#ffca70',accent,.28);
    const stops = colors => colors.map(([offset,color,opacity]) =>
      `<stop offset="${offset}%" stop-color="${color}"${opacity == null ? '' : ' stop-opacity="'+opacity+'"'}/>`).join('');
    const gradient = (id,x1,y1,x2,y2,colors) =>
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(colors)}</linearGradient>`;
    const radial = (id,colors) =>
      `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">${stops(colors)}</radialGradient>`;
    const glow = (id,x,y,w,h=w) => `<circle r="100" fill="url(#${id})" transform="translate(${x} ${y}) scale(${w/100} ${h/100})"/>`;
    const spark = (x,y,r) => `<path transform="translate(${x} ${y}) scale(${r/10})" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10"/>`;
    const plane = content => viewport(0,0,100,100,'0 0 1000 600','none',content);
    const defs = '<defs>' +
      gradient('sky',0,0,0,600,[[0,dusk],[32,sky],[64,sky],[100,dusk]]) +
      gradient('rays',0,75,0,565,[[0,accent,0],[44,accent,.054],[84,brass,.18],[100,shine,.34]]) +
      gradient('alloy',0,-46,24,46,[[0,shine],[24,brass],[49,'#fffbd5'],[68,'#ec983f'],[84,'#9c4f1e'],[100,shine]]) +
      gradient('drape',0,0,0,600,[[0,fold],[13,velvet],[49,fold],[55,black],[80,velvet],[100,black]]) +
      gradient('pile',0,0,0,600,[[0,velvet],[20,silk],[35,velvet],[56,fold],[73,silk],[100,fold]]) +
      gradient('cord',0,0,78,0,[[0,'#965121'],[26,brass],[70,shine],[92,brass],[100,'#a86026']]) +
      radial('glint',[[0,shine],[12,brass,.63],[100,brass,0]]) +
      radial('halo',[[0,accent,.42],[100,accent,0]]) +
      radial('flare',[[0,'#fff5ae'],[27,'#ffad5d',.97],[53,mix('#ff5e66',velvet,.44),.82],[100,dusk,0]]) +
      gradient('moon',0,67,0,201,[[0,'#fffde0'],[45,'#ffe990'],[100,'#ff9660']]) +
      gradient('beam',0,0,0,222,[[0,shine,0],[63,shine,.18],[100,shine,.74]]) +
      gradient('tower',0,50,0,250,[[0,mix(velvet,black,.58)],[70,black],[100,'#050516']]) +
      '</defs>';
    const stars = repeat(106,i => {
      const x = 92 + i*263%819, y = 30 + (i*97+i*i*13)%474;
      if (x > 146 && x < 854 && (i%3 || (x > 267 && x < 733))) return '';
      return `M${x} ${y}h.3`;
    });
    const backdrop = plane(`
      <path fill="url(#sky)" d="M0 0H1000V600H0z"/>
      ${glow('halo',500,-116,540,324)}
      <path stroke="${line}" stroke-width="2" stroke-linecap="round" opacity=".55" d="${stars}"/>
      ${glow('halo',500,712,560,340)}
      <g fill="url(#rays)">${pair(`
        <path d="M185 600L345 106H435L196 600M268 600L33 138H105L274 600"/>
        <path d="M218 600L139 195H153L228 600M219 600L553 170H605L226 600" opacity=".52"/>`)}</g>`);
    const glints = [[13,40,7],[13,64,9]].map(([x,y,r]) =>
      [x,100-x].map(cx => viewport(cx-1,y-2,2,4,'-10 -10 20 20','xMidYMid meet',
        `<g fill="${line}">${spark(0,0,r)}</g>`)).join('')).join('');

    // Film perforations follow the same curves as the emulsion and edging.
    const strip = 'M249 62C315 23 370 123 470 64';
    const wing = `
      <path d="M252 49C329-9 369 91 471 44M277 80C338 67 397 144 467 82" fill="none" stroke="${line}" stroke-width="1.6"/>
      <path fill="${line}" d="M325 31q48 9 78 24l-47-30 72 28-14-22 55 27-75 10zM309 91q109 59 160-3l-35 38 1-10q-42 20-126-25"/>
      <g fill="none" stroke="${shine}">
        <path d="${strip}" stroke="${black}" stroke-width="32"/>
        <path d="${strip}" stroke="${brass}" stroke-width="30"/>
        <path d="${strip}" stroke="${black}" stroke-width="28"/>
        <path d="${strip}" stroke-width="26" stroke-dasharray="4 3"/>
        <path d="${strip}" stroke="${black}" stroke-width="20"/>
        <path d="${strip}" stroke="${velvet}" stroke-width="16" stroke-dasharray="22 3" stroke-dashoffset="7"/>
        <path d="${strip}" stroke="${accent}" stroke-width="16" stroke-dasharray="17 35" opacity=".32"/>
      </g>
      <g fill="${line}">${spark(229,67,14)}${spark(202,67,6)}${spark(347,111,5)}${spark(199,117,8)}${spark(261,95,4)}</g>`;
    const spokes = repeat(5,i => `<g transform="rotate(${i*72})">
        <circle cy="-27" r="12" stroke="${shine}" fill="${black}"/>
        <path d="M-10-22A11 11 0 0 1 9-33Q-3-42-10-22" fill="${velvet}"/>
        <circle cx="12" cy="-16" r="1.8" fill="${black}"/></g>`);
    const crest = viewport(0,0,100,100,'0 0 1000 140','xMidYMin meet',`
      <g stroke="${line}" fill="none" opacity=".86">${pair(`
        <path d="M500 13H274L256 31H146M500 21H277L259 39H140" stroke-width="2"/>
        <path d="M500 28H293L275 46H156" opacity=".55"/>`)}
      </g>
      ${glow('glint',500,57,171,90)}
      ${pair(wing)}
      <g transform="translate(500 67)">
        <circle r="57" fill="${black}" stroke="${line}" stroke-width="2"/>
        <circle r="52" fill="none" stroke="${shine}" stroke-width="3" stroke-dasharray="1 4.1"/>
        <circle r="48" fill="url(#alloy)" stroke="${brass}"/>
        <circle r="43" stroke="${black}" fill="none" stroke-width="2"/>
        <circle r="40.5" stroke="${shine}" fill="none"/>
        ${spokes}
        <circle r="11" fill="${black}" stroke="${shine}"/><circle r="7" fill="url(#alloy)"/>
        <circle r="3.1" fill="${black}"/>
        ${glow('glint',-33,-33,28)}<g fill="#fffef5">${spark(-33,-33,15)}</g>
      </g>`);
    const drapes = plane(pair(`
      <path d="M0 0H167C132 74 153 240 72 337Q144 466 157 600H0" fill="${black}"/>
      <path d="M0 0H157C122 74 143 240 63 335Q122 447 149 600H0" fill="url(#drape)"/>
      <g fill="${black}" opacity=".78">
        <path d="M149 0C114 85 145 212 60 335Q128 207 110 0M108 0Q111 211 46 335Q82 148 87 0M75 0Q77 166 26 335Q47 201 29 0M13 0Q35 169 0 289V0"/>
        <path d="M59 337Q93 477 123 600H91Q86 434 59 337M38 337Q57 482 63 600H29Q45 466 38 337M16 337Q21 482 0 576V452"/>
      </g>
      <path d="M135 0C116 88 154 184 80 289Q130 173 131 48M116 0Q119 209 57 296Q98 177 116 0M86 0Q91 137 41 286Q78 130 86 0M21 0Q44 117 16 236Q32 110 21 0M64 352Q111 463 132 591Q103 477 64 352M44 353Q74 474 77 582Q62 458 44 353M25 355Q33 473 15 588Q22 457 25 355" fill="url(#pile)" opacity=".72"/>
      <path d="M159 0C124 74 145 240 65 335Q124 447 151 600" fill="none" stroke="url(#cord)" stroke-width="3"/>
      <path d="M151 0C116 74 137 240 58 335Q116 447 143 600" fill="none" stroke="${shine}" stroke-width="2" stroke-dasharray="2 5"/>
      <path d="M0 301Q24 335 68 331V344Q21 344 0 325Z" fill="url(#cord)" stroke="${black}"/>
      <path d="M0 311Q21 338 67 336M0 320Q19 342 67 341" stroke="${fold}" fill="none" stroke-width="2"/>`));
    const valance = viewport(0,0,100,100,'0 0 1000 170','xMidYMin meet',pair(`
      <path d="M0 0H258Q180 104 0 146" fill="${black}"/>
      <path d="M0 0H254Q181 91 0 139" fill="url(#pile)"/>
      <path d="M0 0H249Q168 96 0 133" fill="url(#drape)"/>
      <path fill="${fold}" d="M0 15Q114 37 224 0Q98 59 0 44M0 79Q113 73 241 0Q119 88 0 105M0 109Q112 98 216 32Q117 99 0 128"/>
      <path fill="url(#pile)" d="M0 0Q108 27 193 0Q99 34 0 13M0 50Q105 62 222 0Q117 73 0 68M0 110Q111 90 178 54Q89 105 0 119"/>
      <path d="M0 139Q181 91 254 0M0 132Q174 87 246 0" stroke="${brass}" stroke-width="3" fill="none"/>
      <path d="M0 145Q184 96 263 0" stroke="${shine}" stroke-width="4" stroke-linecap="round" stroke-dasharray=".3 9" fill="none"/>`));
    const tassel = right => viewport(right ? 89.4 : 2.6,55,8,44,'0 0 80 128','xMidYMin meet',`
      <g transform="${right ? 'translate(80 0) scale(-1 1)' : 'translate(0 0)'}">
        <path d="M40 3q3 20 16 33" stroke="${brass}" stroke-width="4" fill="none"/>
        <path d="M56 28Q35 49 48 105Q49 92 53 86L51 111L57 108L59 93L61 111L76 106Q59 62 67 45Z" fill="url(#cord)"/>
        <path d="M56 48Q51 66 53 80M60 48Q57 73 65 106M63 48Q61 70 70 101" stroke="#995024" fill="none"/>
        <circle cx="40" cy="8" r="8" fill="url(#cord)"/><circle cx="57" cy="32" r="10" fill="url(#cord)"/>
        <path d="M46 44H68" stroke="${brass}" stroke-width="6"/>
      </g>`);

    // The stars and searchlights are part of the skyline so every beam starts
    // on a roof, even when the message grows to several screen heights.
    // Trace a single roofline across each block instead of closing every building.
    const rooftops = (n,base,step) => 'M100 250' + repeat(n,i =>
      'V' + (base - (i*41 + i*i*13)%step) + 'H' + (100 + Math.floor(800*(i+1)/n))) + 'V250Z';
    const windows = repeat(31,i => {
      const x = 107 + i*26, y = 226 - (i*31%19);
      return `M${x} ${y}v19m6-16v19m6-21v16`;
    });
    const tower = (x,y,w,h,spire) => `<g transform="translate(${x} ${y}) scale(${(w/60).toFixed(2)} ${(h/140).toFixed(2)})">
      <path fill="url(#tower)" d="M-30 140V66H-24V43H-17V27H-11V18H-6V9H6V18H11V27H17V43H24V66H30V140"/>
      <path d="M0 9V-9M-10 22H10M-16 30H16M-17 35H17M-24 45H24M-26 69H26" stroke="${brass}" stroke-width="2"/>
      <path d="M-20 49V126M-12 41V135M-4 41V128M4 41V138M12 41V119M20 49V124" stroke="${shine}" stroke-width="3" stroke-dasharray="4 5 2 6" opacity=".79"/>
      <path d="M-25 72V140M25 72V140M-8 48V140M8 48V140" stroke="${velvet}" stroke-width="2"/>
      ${spire ? `<path fill="${black}" stroke="${brass}" d="M-17 44Q-17 11 0-2Q17 11 17 44L0 34Z"/>
      <path d="M0-23V8M-16 35L0 24L16 35M-12 24L0 14L12 24M-6 13L0 7L6 13" stroke="${shine}" stroke-width="2" fill="none"/>
      ${glow('glint',0,-23,14)}` : ''}</g>`;
    const skyline = `
      <path d="${rooftops(61,214,42)}" fill="${fold}" opacity=".49"/>
      ${tower(316,123,51,116,true)}${tower(646,137,55,114,false)}
      ${tower(713,75,60,167,true)}${tower(232,62,67,177,false)}
      ${tower(178,119,46,126,false)}${tower(803,108,79,134,false)}
      <path d="${rooftops(39,224,34)}" fill="${black}"/>
      <path d="${windows}" stroke="${brass}" stroke-width="3" stroke-dasharray="3 5 2 4" opacity=".74"/>`;
    const city = viewport(0,0,100,100,'0 0 1000 250','xMidYMax meet',`
      ${glow('flare',500,218,512,212)}
      <path d="M203 228L394 0H510L208 228M245 210L0 23V0H27L250 210M745 212L889 0H1000L751 212M808 236L479 0H628L815 236" fill="url(#beam)"/>
      <circle cx="500" cy="146" r="76" fill="url(#moon)"/>
      <path d="M286 146l72-4 25-9h48l39 6h-61l-10 5zm241 18 46-8 12-9h68l26 6-67-1-15 8zm-164-45 32-4h82l-42 4zm132-14 48-3 19-9h21l40 6-49 2-23 4z" fill="${shine}" opacity=".62"/>
      <g transform="translate(501 136) rotate(-14)" fill="${black}">
        <path d="M-57-2l11-1-7-16 5-1 16 16 22-1-14-26 6-1L9-6l20 1q9-1 14 4l6 1q4 3-3 5l-36 1-32 28-8-1 18-27-23-2-16 9-4-1 9-10z"/>
        <path d="M-9-15h11v5H-9zM-12 12h11v5h-11z"/>
        <path d="M-6-13v-4m-5 2h10M-8 14v-4m-5 2h10" stroke="${black}" stroke-width="1.2"/>
        <path d="M-26 0h.1M-20 0h.1M-14 0h.1M-8 0h.1M-2 0h.1M4 0h.1M10 0h.1M16 0h.1M22 0h.1M36-2l4 1" stroke="${shine}" stroke-width="2.1" stroke-linecap="round"/>
      </g>
      ${skyline}
      <path d="M0 238H1000V250H0Z" fill="${black}"/>`);
    return responsiveSvg(defs + backdrop + glints + city + crest + drapes + valance + tassel(false) + tassel(true));
  }

  // Rotate the selected accent around the colour wheel. Even pale swatches
  // produce saturated artwork. Neutral accents use a blue starting hue.
  function accentTints(accent) {
    const [r,g,b] = accent.slice(1).match(/../g).map(c => parseInt(c,16));
    const high = Math.max(r,g,b);
    const range = high - Math.min(r,g,b);
    const hue = range < 12 ? 220 : 60 * (high === r ? (g-b)/range :
      high === g ? 2 + (b-r)/range : 4 + (r-g)/range);
    return function tint(offset, low, peak = 255) {
      const channel = phase => {
        const k = ((hue + offset + 720) / 60 + phase) % 6;
        const value = Math.max(0,Math.min(k,4-k,1));
        return Math.round(peak - (peak-low)*value).toString(16).padStart(2,'0');
      };
      return '#' + channel(5) + channel(3) + channel(1);
    };
  }

  function auroraColours(background, accent) {
    const tint = accentTints(accent);
    const light = contrastShadow(background) === 'dark';
    const ink = offset => light ? tint(offset,13,94) : tint(offset,138);
    return {
      ray:tint(-62,32), edge:tint(-82,141), blue:tint(-20,18), violet:tint(42,53),
      pink:tint(91,55), blush:tint(102,164), shade:tint(9,14,74), deep:tint(17,5,31),
      label:ink(-59), title:light ? tint(14,10,77) : tint(-39,185), signoff:ink(93)
    };
  }

  const stops = colours => colours.map(([at,colour,opacity]) =>
    `<stop offset="${at}%" stop-color="${colour}"${opacity == null ? '' : ' stop-opacity="' + opacity + '"'}/>`).join('');
  const gradient = (id,x1,y1,x2,y2,colours) =>
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(colours)}</linearGradient>`;
  const glow = (id,colour) =>
    `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">${stops([[0,colour],[100,colour,0]])}</radialGradient>`;
  const haze = (id,x,y,w,h,opacity) =>
    `<circle r="100" fill="url(#${id})" opacity="${opacity}" transform="translate(${x} ${y}) scale(${w/100} ${h/100})"/>`;

  // The same option lists drive validation, the editor and the comparison.
  const gardenOptions = {
    light:{dawn:'Sunrise',day:'Blue sky',sunset:'Sunset',night:'Moonlight'},
    view:{cottage:'Rose cottage',mill:'Windmill',meadow:'Meadow'},
    arch:{rose:'Climbing roses',wisteria:'Wisteria',ivy:'Ivy',bare:'Bare iron'},
    bed:{poppy:'Poppies',sunflower:'Sunflowers',tulip:'Tulips',lavender:'Lavender',fern:'Ferns'}
  };

  function gardenSettings(design) {
    const choice = (key,fallback,options=key) => {
      const value = design?.[key];
      return typeof value === 'string' && Object.hasOwn(gardenOptions[options],value) ? value : fallback;
    };
    return {
      light:choice('light','dawn'), view:choice('view','cottage'), arch:choice('arch','rose'),
      left:choice('left','poppy','bed'), right:choice('right','lavender','bed'),
      open:design?.open !== false, lamps:design?.lamps !== false,
      butterflies:design?.butterflies !== false, bees:design?.bees === true,
      swallows:design?.swallows !== false, dragonflies:design?.dragonflies === true,
      fireflies:design?.fireflies === true
    };
  }

  // Spring Bloom. Stretch the valley, keep each specimen in proportion and
  // let a few native pixels of offset separate the planes at a locked ratio.
  function springGarden(bg,accent,panel,design) {
    const g = gardenSettings(design);
    const night = g.light === 'night';
    const tint = (colour,n=.2) => mixColor(colour,accent,n);
    const shade = (colour,n=.2) => mixColor(colour,bg,n);
    const [upper,sky,horizon,far,water,grass] = {
      dawn:['#326c92','#ff9679','#fff0a4','#9e7197','#476987','#b9d676'],
      day:['#157aaa','#80dfff','#fffbda','#7ba3b8','#387e89','#cadf62'],
      sunset:['#543967','#ff6966','#ffd773','#a85371','#6c456c','#da955a'],
      night:['#121535','#3b5396','#9da5e7','#535586','#293966','#548a8f']
    }[g.light];
    const ink=shade('#071626'), forest=shade(night?'#10233f':'#093937'),
      pine=tint(night?'#16445e':'#176455',.12), green=tint(night?'#35718c':'#499657',.18),
      lime=tint(night?'#65b8b0':'#b8df64',.24), gold=night?'#ffd378':'#ffda85',
      ivory=night?'#dfedff':'#fff9d4', peach=tint('#ff8274',.12),
      mauve=tint('#bc89ee',.14), stone=mixColor('#735169',panel,.23);
    const path = (c,d,o) => '<path fill="'+c+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>';
    const line = (c,w,d,dash) => '<path stroke="'+c+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+' d="'+d+'"/>';
    const group = (pose,s) => '<g transform="'+pose+'">'+s+'</g>';
    const move = (x,y,s) => group('translate('+x+' '+y+')',s);
    const twice = s => s+group('scale(-1 1)',s);
    const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
    const span = s => '<svg viewBox="0 0 1000 480" preserveAspectRatio="none">'+s+'</svg>';
    const layer = (x,y,w,h,box,dx,s,fit='xMidYMid meet') =>
      move(dx,0,viewport(x,y,w,h,box,fit,s));
    const vertical = (id,y,end,...colors) => gradient(id,0,y,0,end,colors);
    const defs = '<defs>'+
      vertical('sky',0,251,[0,bg],[20,tint(upper,.1)],[58,tint(sky,.09)],[100,horizon])+
      vertical('lawn',240,460,[0,grass],[34,green],[76,forest],[100,ink])+
      vertical('walk',255,480,[0,horizon],[35,night?'#b4c7ef':'#ffe1a1'],[64,night?'#708aad':'#d39669'],[100,stone])+
      vertical('hem',458,480,[0,bg,0],[100,bg])+
      vertical('grove',176,376,[0,green],[47,pine],[100,ink])+
      vertical('hills',159,245,[0,tint(far,.12)],[100,horizon])+
      (g.arch==='bare'?'':vertical('arch',-335,0,[0,green],[42,pine],[100,ink]))+
      (g.left==='poppy'||g.right==='poppy'?vertical('petal',-21,21,[0,'#fff7cb'],[33,peach],[70,'#eb3860'],[100,'#92275d']):'')+
      glow('sun',night?'#aceaff':'#fff098')+(g.lamps||g.fireflies?glow('lamp','#ffbb41'):'')+'</defs>';
    const clouds = path(ivory,
      'M24 158q74-6 112-21 13-31 49-24 32-43 79-16 28-5 43 14l101 13-153-1-60 12-7 7Z'+
      'M435 82l72-15q37-27 68-4 30-14 51 2l54 5-129 3ZM598 159l91-9q17-31 55-18 54-54 117-10 53-4 78 13l95 8-227-2-47 9Z',night ? .13 : .52)+
      path(horizon,'M85 175l188-18 68 3-156 6ZM453 133l94-9 115 3ZM556 179l206-12-47 6Z',.68);
    const air = viewport(0,0,100,100,'0 0 1000 480','none',path('url(#sky)','M0 0H1000V480H0Z')+
      haze('sun',277,161,362,188,night ? .35 : .95))+
      layer(-5,0,110,48,'0 0 1100 230',11,clouds,'none')+
      layer(5,-6,46,76,'-172 -172 344 344',-6,haze('sun',0,0,165,165,.78)+
        (night ? path(ivory,'M19-35A40 40 0 1 0 37 15A36 36 0 0 1 19-35') :
          '<circle r="38" fill="#fffede"/>')+
        path(ivory,'M-103 29l71-9 21 3ZM14 12l67-7 53 1Z',.63));
    // Both verges turn at the same depths. The gap grows from the cottage
    // to the foreground, including through the bends above the arch.
    const sunlit = 'M746 255C616 262 420 268 420 289S502 312 502 333C502 352 458 364 441 390S388 443 315 480';
    const shaded = 'C612 443 576 416 559 390S566 352 566 333C566 312 444 310 444 289';
    const walk = path('url(#walk)',sunlit+'H685'+shaded+'S628 262 746 255Z')+
      path(ivory,sunlit+'C411 443 438 416 455 390S521 352 521 333C521 312 430 310 430 289S621 262 746 255',.48)+
      path(stone,'M685 480'+shaded+'C444 310 554 312 554 333C554 352 528 364 545 390S585 443 685 480',.32)+
      path(ivory,'M435 282l7-3 9 1-5 2M448 302l11 2 5 2-12-2M516 323l19-1 9 3-24 1M523 341l27-3-7 4-22 2'+
        'M486 363l27-3 18 2-7 4-37 1M473 376l16-4 14 2-5 5-32 1',.62)+
      path(night?'#ccc9f2':gold,'M457 394l11-7 41-1 7 6-11 5-43 1ZM525 388l17 1 8 8-27-2Z'+
        'M424 414l15-11 32 1 6 12-35 3ZM488 406l48-5 27 6-6 11-62 2-12-6Z'+
        'M401 442l16-15 75-4 12 11-24 14-67 1ZM518 430l46-6 20 14-17 8-50-4Z'+
        'M387 460l59-4 16 15-95 4ZM472 458l96-6 38 18-27 9H472Z',.46)+
      path(ivory,'M445 405l25 1-2 3-31 2M491 409l46-6 10 3-51 7M419 429l70-4-33 5-43 4M521 432l41-6-3 4-37 5',.54);
    const valley = span(
      (!night?'':line(ivory,2,repeat(36,i=>'M'+(i*137%975+13)+' '+(i*i*39%158+16)+'h2')))+
      path('url(#hills)','M0 162l89 13 78 31 57-6 53 10 79-28 43 4 63 20 71-9 43 11 89-24 58-27 58 20 93-32 126 10V310H0Z')+
      path(horizon,'M170 206l120 5 64-27 50 6-42-1-48 20 100 4-139 7ZM534 222l133-32 57-30-52 36 115 10-107-2Z',.57)+
      path(tint(water,.15),'M0 219Q98 172 291 221T628 220Q796 160 1000 218V305H0Z')+
      path('url(#lawn)','M0 249Q122 210 348 242T652 241Q836 213 1000 247V480H0Z')+
      path(grass,'M0 270Q83 226 294 257L154 255ZM619 255Q787 217 961 259Q778 234 619 255Z')+
      path(ivory,'M251 281Q329 263 447 266Q335 270 251 281M64 248Q145 219 318 247Q147 224 64 248M538 296Q656 268 782 274Q704 275 538 296',.5)+
      path(forest,'M0 263Q116 280 204 303Q375 301 449 338Q289 313 440 370L0 415ZM1000 285Q634 305 569 348Q690 343 578 387L1000 461Z',.49)+
      path(ivory,'M332 290l14-2-7 3M365 291l14 1-6 2M383 299l14-2-9 4M576 307l18-3-6 4M604 301l24-3-13 4M380 313l20-3-9 5',.56)+walk+
      path(ivory,'M209 104L0 219V365L240 112ZM246 128L0 444V480H43L254 141ZM312 136L710 337 718 320ZM323 121L751 239 647 189Z',night ? .03 : .095));
    const cypress = (x,h) => 'M'+x+' 0q-18-'+Math.round(h*.27)+' 0-'+h+'q19 '+Math.round(h*.8)+' 0 '+h;
    const grove = (x,dx,heights) => layer(x,14,26,39,'0 -180 260 180',dx,
      path(tint(water,.2),heights.map((h,i)=>h?cypress(13+i*21,h):'').join(''))+
      path(pine,'M0 0Q14-33 51-25T106-23Q129-43 158-15Q209-32 260 0Z'),'xMidYMax meet');
    const trees = grove(4,-5,[46,81,145,106,74,49,101,57,0,0,27])+
      grove(72,7,[62,91,37,0,0,0,0,58,101,82,59]);
    const cottage = path('#824057','M-36-39v-34h14v32M10-67l59 5 32 34H-8Z')+
      path(night?'#b99ba7':'#ffd594','M-65 0v-40l32-32 32 32v40M0 0v-28h89V0')+
      path(stone,'M-4-34h96V0H-4ZM-43 0v-24q10-16 20 0V0')+
      path('#bc5050','M-83-32l48-50 61 4 34 44H0L-33-67Z')+
      line(ink,5,'M-79-31l46-42 39 41h90M-9-9h95')+
      line(gold,3,'M-80-35l44-45 60 4 33 39M-35-58v16M6-55h29M29-44h16')+
      path(g.lamps?gold:ink,'M-40-56h12v12h-12ZM-58-25h9v13h-9ZM-20-25h9v13h-9ZM8-25h70v12H8Z')+
      line(stone,3,'M-34-57v15M13-26v14M35-26v14M57-26v14M72-26v14')+
      line('#8a403c',2,'M-63-4v-35l31-31 29 28M-56-41h45M-45-72h62M-30-65h49M13-56h17')+
      line('#fa9871',2,'M-29-64h49M-22-60h45M18-39h31M19-44h28M16-49h27M14-53h24')+
      path('#8b3847','M-19-63v-28h12v31h-12M-20-91h16v4h-16Z')+
      path(ivory,'M-14-94q-10-8 17-15t10-18q27 10-3 18t-24 15',.65);
    const mill = path(ivory,'M-40 0l13-98h52L40 0Z')+path(stone,'M3-98H25L40 0H8Z')+
      path('#af4051','M-36-90L-6-121 36-90Z')+line(ink,4,'M-35-91h71M-39-37h76')+
      path(ink,'M-13 0v-15q0-14 11-11v26M-12-59h8v12h-8')+
      move(0,-88,group('rotate(26)',repeat(4,i=>group('rotate('+i*90+')',
        path(ink,'M-2 0v-79h19v51H2V0Z')+path(gold,'M2-76h12v44H2Z')+
        line(stone,1,'M2-64h13M2-54h13M2-43h13'))))+'<circle r="8" fill="'+gold+'"/>');
    const house = g.view==='meadow'?'':layer(67,13,22,41,'-101 -185 202 185',4,
      (g.view==='mill'?mill:cottage)+path(pine,'M-99 0q15-28 29-19 14-14 36 13l54 3q14-26 33-13 20-11 44 16Z')+
      path(lime,'M-91-10q12-19 28-9l-14 1M29-11q7-13 20-7Z'),'xMidYMax meet');
    // A spreading tree frames the left edge. The lower hedges are continuous
    // even when the tree and the gate scale down to fit a very wide room.
    const bank = span(
      path('url(#grove)','M0 225Q37 188 85 210T158 246Q172 218 220 260Q272 237 357 354L0 382ZM1000 173Q944 140 912 240Q883 232 849 295Q769 254 646 345L1000 406Z')+
      path(pine,'M11 312Q57 255 99 281Q122 234 184 270Q222 237 271 291Q314 277 382 341L199 315ZM982 325Q920 238 854 288Q810 265 766 310Q696 278 623 356Z')+
      path(green,'M110 271q22-34 72-5l-29-6-7 8M205 267q41-8 59 28l-30-15-22 4ZM726 295q31-2 49-25l-9 25ZM781 298q26-40 68-6l-34-4-12 8Z')+
      path(ink,'M0 282Q147 288 258 346Q334 339 409 422L318 480H0ZM1000 262Q946 253 887 332Q758 300 592 423L735 480H1000Z'));
    const trunk = span(path(ink,'M0 365V-1H94L3 94Q53 199 25 273L60 337Z')+
      path(forest,'M0 69Q40 207 1 303L11 212Z')+
      path(ink,'M1000 58Q941 170 989 232L939 301 1000 322Z')+
      path(forest,'M1000 70Q969 90 962 176L984 129 982 181 1000 141ZM1000 12L942 2Q908 14 926 52Q937 83 984 65L1000 96Z')+
      path(pine,'M1000 19L918 0H854L897 15Q942 12 944 40L962 32 984 67Z')+
      path(green,'M923 3l-40 27 31-6 32 27 2-26 30 42-9-41Z'));
    const canopy = layer(-5,-4,40,75,'0 0 399 359',-4,
      path(ink,'M0 317Q63 213 42 139L0 112V0H395Q326 55 233 61L139 119Q96 210 0 317')+
      path(forest,'M8 292Q84 172 29 107L86 144Q119 110 168 99L290 34 218 94Q121 111 97 192L70 216Z')+
      path('#8d5b4c','M57 241Q103 148 164 117L117 161 99 191ZM114 160L176 99 261 83 188 104Z')+
      path(pine,'M0-15H392Q344 46 288 37Q283 74 226 66Q200 108 163 85Q124 126 97 98Q42 149 0 118Z')+
      path(green,'M17 96Q66 41 115 69Q155 40 181 55Q220 22 264 38Q300 9 386 10Q342 50 290 37Q248 80 220 60Q199 105 158 79Q106 86 82 112Z')+
      path(lime,'M84 112l34-33-9 22 32-24Q131 104 84 112M163 78q23 11 56-15l-11 23-2-9-16 17 1-8ZM252 58l49-37-13 19 36-5-36 12Z')+
      path(gold,'M83 90l20-14 15 1M119 86l32-10 7-10M206 72l29-23-6 13M168 60l20-11-8 12M48 104l38-22-31 23Z',.79)+
      line(pine,3,'M145 78q-9 40 6 92M263 50q12 37-8 62M179 68q-12 16-7 65')+
      path(green,'M145 109q10-24 21-23M145 130q-19-5-17-24M149 154q-22-14-19-22M149 146q-2-18 17-23M151 168q8 8 2 18M172 113q8-14 17-13M264 75q-17-6-17-17M261 99q18-6 20-25M256 107l3 21 7-14Z'),
      'xMinYMin meet');
    const arch = line(ink,16,'M-142-80v-76a142 142 0 1 1 284 0v76')+
      line('#b07c47',4,'M-151-129v-27a151 151 0 0 1 302 0v27M-133-129v-27a133 133 0 0 1 266 0v27')+
      line(gold,2,'M-146-149a146 146 0 1 1 292 0M-130-156a130 130 0 0 1 260 0')+
      line(gold,5,'M-142-156a142 142 0 1 1 284 0','3 9')+
      path(ink,'M-7-298L0-306 7-298 0-290Z')+path(gold,'M-4-298L0-304 4-298 0-292Z');
    // Draw a leaf in its own perspective. Its hinge never moves, the latch
    // reaches the centre when closed and comes towards us when open.
    const gateLeaf = g.open ?
      line(ink,5,'M-119-109Q-97-88-60-74V22L-119-6M-106-98V0M-91-88V4M-76-83V12')+
      line(ink,9,'M-118-101Q-97-80-59-66M-118-16L-60 10')+
      line(gold,2,'M-118-105Q-97-84-60-70V22M-118-18L-60 8M-118-6L-60 21')+
      path(ink,'M-114-106l8-16 7 20-7 7M-97-94l6-18 7 20-7 7M-82-85l6-18 7 20-7 7M-70-77l10-26 10 24-10 9')+
      path(gold,'M-109-107l3-10 3 13-3 5M-94-97l3-10 3 14-3 5M-79-88l3-10 3 14-3 5M-65-80l5-14 4 15-4 5')+
      line(ink,4,'M-114-43q16-22 24-1t25 5M-114-54q16 27 24 9t25 12')+
      line('#fbb759',3,'M-112-53q20-34 46 22Q-86-6-109-52M-95-48l6-10 8 20-8 11Z') :
      line(ink,6,'M-122-102Q-62-56-3-121V-6H-121M-105-96V-8M-86-89V-8M-66-90V-8M-45-96V-8M-24-106V-8')+
      line(ink,10,'M-122-92Q-62-46-3-111M-122-19H-2')+
      line(gold,2,'M-122-95Q-62-49-3-114V-7H-122M-122-20H-2')+
      path(ink,'M-111-99l6-18 7 18-7 6M-93-93l7-18 7 18-7 6M-73-94l7-18 7 18-7 6M-52-99l7-18 7 18-7 6M-31-108l7-18 7 18-7 6M-13-119l10-25 5 26-5 7')+
      line('#eaa74e',3,'M-122-35q14-49 44-16t39 3Q-29-99-4-84M-109-40q16 22 28-4t25 3Q-33-19-19-47T-7-60');
    const post = path(ink,'M-176 2v-18h6v-106h-6v-12l9-8h43l10 8v12h-5v106h6V2Z')+
      path(stone,'M-166-121h42V-14h-42Z')+
      path('#aa6e5b','M-145-120h21v100h-21ZM-170-137h45l7 6h-56Z')+
      path('#ffbd75','M-131-120h7v100h-7ZM-172-137h52l-8-7h-36Z')+
      line(ink,3,'M-168-103h43m-43 22h43m-43 21h43m-43 21h43M-157-103v21m18 1v21m-18 1v20')+
      line(gold,3,'M-175-132h60M-171-124h53M-171-16h54')+
      path(ink,'M-161-142l6-9-6-33 13-9 3-12 4 12 13 9-6 33 6 9Z')+
      path(g.lamps?'#ffe89e':pine,'M-156-180h23l-5 27h-14Z')+
      line('#c58545',2,'M-145-181v30M-162-183h34M-159-146h28')+
      (!g.lamps?'':haze('lamp',-145,-166,58,58,.91)+path('#fffbd6','M-151-161l6-14 6 14-6 5ZM-146-168l-28 3 28 1 24-1Z'));
    // Group petals by colour. A short round stroke makes the stamens and
    // the beads of hanging blossom without symbols or external references.
    const dots = (c,w,points) => '<path stroke-linecap="round" stroke="'+c+'" stroke-width="'+w+'" d="'+
      points.map(([x,y])=>'M'+x+' '+y+'h0').join('')+'"/>';
    const vine = g.arch==='bare'?'':line('url(#arch)',24,'M-144-140Q-174-176-139-233C-92-289-107-264-66-294Q-44-310 0-304T97-273Q153-250 158-172L144-148')+
      twice(path(pine,'M-165-151Q-181-190-181-201L-151-177Q-171-220-160-246L-138-215Q-148-267-116-287L-111-262Q-98-301-87-295L-91-275Q-59-323-31-327L-53-296Q-29-321-8-311L-25-290Q-68-278-96-250L-106-214-108-228Q-147-159-165-151')+
        path(lime,'M-162-210l-13-29 19 10M-151-249l4-23 12 19M-122-259l-14-32 28 19M-101-257l20-12-10 22M-85-284l20-32 2 23M-64-279l31-10-18 19M-42-302l24-24-7 21M-174-172l-20-15 15 29Z'));
    const roses = [[-171,-199],[-147,-233],[-118,-274],[-80,-289],[-38,-306],[1,-302],[48,-303],[82,-280],[122,-266],[148,-230],[161,-197]];
    const flowers = g.arch==='rose'?
      dots('#ac2855',31,roses)+dots(peach,27,roses.map(([x,y])=>[x,y-3]))+
      dots('#eb4668',18,roses)+dots('#ffdc99',7,roses)+
      path('#fff0ba',roses.map(([x,y])=>'M'+(x-13)+' '+(y-2)+'q-3-16 20-14-16 6-13 14 3 8 16 4-16 12-23-4').join(''))+
      path('#ffd0aa',roses.map(([x,y])=>'M'+(x-4)+' '+y+'q2-15 13-4l6-5q6 17-18 22 19-12 7-16Z').join(''))+
      dots('#ffedde',15,[[-177,-225],[-140,-263],[-96,-309],[-60,-281],[-15,-320],[24,-293],[68,-313],[100,-261],[146,-248],[168,-216]]) :
      g.arch==='wisteria'?repeat(3,i=>'<g stroke-linecap="round">'+line(['#5b4396',mauve,'#eee4ff'][i],[19,13,6][i],
        roses.map(([x,y],j)=>'M'+(x-i*3)+' '+(y+i*4)+'l-4 '+(23+i*10+j*31%51)).join(''),['1 10','1 9','1 10'][i])+'</g>'):'';
    const border = path(forest,'M-185 21q-42-26-27-76l22 17q-9-45 12-56l7 38q13-38 23-31l-12 67q36-42 40-19l-21 36q24-14 43-5-22 26-64 21Z')+
      path(green,'M-176 9q-34-39-25-55M-177-32l28-45-10 36M-174-6l29-34 2 15M-195-40l13-33 7 23M-146 9q18-21 44-18-18 15-44 18')+
      dots(peach,11,[[-178,-22],[-157,-54],[-170,-62],[-145,-35],[-188,-45]])+
      dots(ivory,5,[[-174,-23],[-155,-57],[-170,-64],[-143,-38],[-186,-46]]);
    const gate = layer(22,5,56,84,'-246 -350 492 388',0,
      arch+vine+flowers+twice(path(ink,'M-166 2q49-7 83 4-31 10-84 4Z',.54)+gateLeaf+post+border),'xMidYMax meet');
    // Mix beds independently. Coordinates in the plant list are the exact
    // tips of the curved stems, including the shorter ones along the path.
    function bed(kind,right) {
      const plants=right?[[40,84],[102,16],[157,76],[208,41],[269,77],[328,115]]:
        [[42,77],[89,15],[154,65],[211,38],[264,100],[326,86]];
      const stems = plants.map(([x,y],i)=>'M'+(x+36-i*15)+' 211Q'+
        (x+[28,23,-8,-33,24,-8][i])+' '+(y+54)+' '+x+' '+y).join('');
      const leaves =
        path(pine,'M0 212V65q43 0 79 79 13-71 66-101l-20 94q33-71 110-54l-35 43q84-27 88 32 39-34 83-20l-47 75Z')+
        path(green,'M88 162Q78 64 1 48q14 56 87 114M132 153q-4-42 55-86-5 53-55 86M200 159q-24-74-83-66 9 45 83 66M234 157q22-86 75-93-12 67-75 93M323 166q2-43 70-57-17 53-70 57')+
        path(lime,'M75 136L3 49q57 9 72 87M137 141l49-71-27 57M169 119l-48-23 29 22M250 133l56-66-19 48M341 148l47-36-25 33');
      const fern = path(forest,'M0 218V108q64 7 89 73-6-66 25-102 26 42 5 101 68-69 106 15-1-49 24-70 17 35-10 77 55-54 88-27l63-25-58 69Z')+
        path(green,'M11 175q44-2 68 34-55-11-68-34M109 160q1-44 23-65-1 45-23 65M143 180q21-48 61-35-24 33-61 35M196 191q32-3 47 17M261 205q8-39 67-46-26 40-67 46M332 183q-12-43-44-50 11 35 44 50')+
        path(pine,'M63 191q-31-35-21-67 22 16 21 67M192 210q0-47 39-59-3 38-39 59M217 212q44-54 66-32-31 3-66 32M317 201q13-55 78-58-17 36-78 58');
      const foliage = kind!=='fern'?'':repeat(4,i=>group('translate('+(53+i*82)+' '+[121,89,142,128][i]+') rotate('+(i%2?31:-19)+')',
        path(green,'M0 42Q-7 5-54-28l39 12q-48-31-35-53l37 29-13-74 23 46 27-44-13 70 37-24q-7 32-36 44l37-7Q16-2 0 42')+
        line(lime,3,'M0 30V-74M0 3l35-24M0-19l29-27M0-22l-34-24M0 2l-30-17')));
      const heads = kind==='fern' ? '' : plants.map(([x,y],i)=>{
        const size=[.94,1.34,1,1.12,.83,.73][i];
        const pose='translate('+x+' '+y+') rotate('+[-14,-19,11,24,-16,34][i]+') scale('+size+')';
        let head;
        if (kind==='lavender') {
          head=path(mauve,'M0 42q-17-1-17-22l15 9q-18-15-11-28l11 9q-15-13-9-29l10 9L0-34 6-3l11-9Q17 2 5 9l13-7Q13 21 2 24l12-4Q9 38 0 42')+
            path('#ffe3fc','M-15 23l9 5-1 7M-10 4l9 7-1 6M-9-14l10 7v4M-1-29l6 16-5-2M5 23l10-3-8 8');
        } else if (kind==='tulip') {
          head=path(i%2?'#f84266':'#ff962f','M0 5Q-29 0-22-40L-9-33 0-49 10-32 24-44Q26 1 0 5')+
            path(i%2?'#ffacc5':'#ffe584','M0 4Q-21-3-21-39Q4-31 0 4M-3 1Q-2-33 23-43Q7-31-3 1')+
            path('#fffbe1','M-19-36l9 8-5 19M-4-22L0-44 7-31Z');
        } else if (kind==='sunflower') {
          head='<circle r="19" stroke="#ffa127" stroke-width="23" stroke-dasharray="6 2"/>'+
            '<circle r="22" stroke="#ffe666" stroke-width="14" stroke-dasharray="3 6"/>'+
            '<circle r="15" fill="#542536"/>'+
            '<circle r="10" stroke="'+gold+'" stroke-width="3" stroke-dasharray="1 4"/>';
        } else if (i===0 || i===4) {
          // Two cupped poppies show their backs between the open faces.
          head=path('url(#petal)','M0 14Q-24 9-26-17Q-12-27-3-15Q11-32 26-21Q26 10 0 14')+
            path('#ffb994','M2 6Q-5-22 24-21Q6-18 2 6');
        } else {
          head=path('url(#petal)','M-18 1Q-35-6-23-22Q-18-26-9-23Q5-36 15-19Q34-25 28-4Q34 5 17 14Q7 28-9 16Q-24 22-26 8Z')+
            path('#ffb994','M-4 1Q-23-3-20-20M9-4Q12-21 26-17L15-4M-6 8l13 13-4-14')+
            '<circle r="9" stroke="'+gold+'" stroke-width="7" stroke-dasharray="2 3" fill="'+ink+'"/>';
        }
        return group(pose,head);
      }).join('');
      const body=leaves+foliage+(kind==='fern'?'':line(lime,4,stems))+heads+fern;
      return layer(right?55:-2,39,47,62,'0 -66 409 274',right?5:-5,
        right?group('translate(409 0) scale(-1 1)',body):body,right?'xMaxYMax meet':'xMinYMax meet');
    }
    // The sloping hedge continues behind the beds all the way to the foot
    // of the picture. Stagger the shorter flowering sprays on either side.
    const drifts = span(move(500,0,twice(
      path(pine,'M-510 363Q-453 298-381 339Q-342 305-289 331Q-213 331-162 385Q-122 365-59 390C-76 416-112 443-185 480H-510Z')+
      path(green,'M-459 359q47-45 109 1-55-20-109-1M-343 342q37-32 78 3-50-16-78-3M-262 376q47-34 86 3-45-13-86-3')+
      path(forest,'M-510 388q33-44 105-36-41 9-44 27 81-42 141 8-3-29-39-38 63-4 94 43 46-44 106 10 25-21 72-4Q-100 441-186 480H-510Z')+
      path(ink,'M-506 469q88-75 181-42-15-21-48-26 93 4 97 45 41-26 63-33l-28 36 95-24-58 55h-302Z',.48)+
      path(pine,'M-374 480q65-32 110-18-78-28-77-61 63 3 95 57-25-47 12-74 23 33 5 65 36-42 113-46-61 19-85 45l41-9-54 41Z')+
      path(green,'M-252 446q-35-38-84-42 51 28 84 42M-233 426l-1-39q-16 15 1 39M-209 429q32-24 80-24-16 12-80 24')
    )));
    const scatter = (x,dx,mirror) => {
      const clumps = [
        [78,166,[40,77],[65,53],[84,91]], [113,181,[110,78],[134,115]],
        [176,148,[157,51],[166,85],[183,65]], [200,179,[196,92],[226,132]],
        [273,191,[244,102],[270,89],[277,126]], [305,206,[305,114],[316,141]],
        [348,219,[344,137],[362,161],[382,147]]
      ];
      const blossoms = [];
      const stems = clumps.map(([x,y,...tips])=>tips.map(([u,v])=>{
        if (mirror) v+=blossoms.length*19%45-19;
        blossoms.push([u,v]);
        return 'M'+u+' '+v+'L'+x+' '+y;
      }).join('')).join('');
      const red=blossoms.filter((_,i)=>!(i%3));
      const sprigs = line(mixColor(green,lime,.52),3,stems)+
        path(pine,'M78 173Q37 164 32 119Q68 132 78 173Q86 115 156 111Q126 142 78 173M113 188q-7-49 51-67-13 42-51 67M197 186q-59-20-56-73 43 19 56 73 14-54 62-44-23 31-62 44M274 196q-38-27-36-65 36 31 36 65 8-49 64-47-16 23-64 47M350 224q-66-10-76-67 63 19 76 67 9-35 48-47-1 26-48 47')+
        path(lime,'M74 145Q25 136 20 88Q60 102 74 145M87 135q9-43 47-55-8 35-47 55M181 129q-25-9-43-47 32 7 43 47M208 143q-7-43 27-66-2 41-27 66M274 181q0-56 47-70-14 46-47 70M357 200q-4-30 46-42-20 28-46 42')+
        dots('#ed4a6f',17,red)+dots(gold,13,blossoms.filter((_,i)=>i%3===1))+
        dots(ivory,10,blossoms.filter((_,i)=>i%3===2))+dots('#fff9b7',7,red);
      return layer(x,52,42,43,'0 0 420 294',dx,mirror?group('translate(420 0) scale(-1 1)',sprigs):sprigs,
        mirror?'xMinYMax meet':'xMaxYMax meet');
    };
    const planting = '<g id="sprigs">'+scatter(0,4,false)+scatter(58,-4,true)+'</g>'+
      gate+bed(g.left,false)+bed(g.right,true);
    const flight = !g.swallows?'':layer(29,3,14,10,'0 0 200 73',-6,
      path(night?ivory:ink,'M0 10q28 1 39 20Q62-2 86 3L50 28l-13 17-9-15ZM97 52q13-3 25 3 7-11 20-10l-20 19ZM145 26q12-16 28-10 11-6 24-3l-25 13-6-4Z'));
    const wings = !g.butterflies?'':layer(84,5,13,22,'-68 -61 136 122',-7,
      group('rotate(18)',twice(path('#19122b','M0 12Q-56 63-54 17L-38 1Q-69-16-60-50Q-12-44 0-4Z')+
        path('#17b8da','M-4 2Q-39 18-44 32L-32 33ZM-4-3Q-43-3-56-43Q-22-37-4-3')+
        path('#94f6e6','M-5-4L-49-37Q-22-36-5-4M-10 9L-24 29-32 26Z')+
        path('#ff9b42','M-12-4L-32-9-52-29-27-12ZM-15 4L-36 7-42 19Z')+
        dots(ivory,4,[[-58,-35],[-54,-23],[-48,-15],[-42,-10],[-47,18],[-47,25],[-36,35]])+
        line(ink,2,'M0 2Q0-23-12-24'))+
        path(ink,'M0-12q10 4 0 35-10-31 0-35')));
    const bees = !g.bees?'':layer(6,36,21,26,'0 0 213 140',9,
      [[48,91],[124,37],[179,113]].map(([x,y],i)=>group('translate('+x+' '+y+') rotate('+(i===1?22:-16)+')',
        path(ivory,'M1 0q-30-25-5-23l5 11Q16-28 14-16L3 0')+
        path(ink,'M-20 0q10-18 27-8 14-4 13 11t-29 6Z')+
        line(gold,6,'M-8-6V6M2-8V9'))).join(''));
    const dart = !g.dragonflies?'':layer(66,52,14,13,'-93 -40 186 80',8,
      group('rotate(-19)',twice(path('#ddffda','M0 0Q-50-34-64-18T0 0Q-60 31-51 6L-17-1Z',.89)+
        line('#70b6cb',2,'M-2 0L-59-17M-7 1L-45 10'))+line(ink,7,'M0-12v49')+
        line('#42ffe2',5,'M0-11V35','7 3')+dots(forest,7,[[-4,-10],[4,-10]])));
    const lights = [[53,60],[108,122],[253,151],[289,88],[348,198],[403,94],
      [482,49],[560,163],[689,94],[764,213],[893,167],[982,44]];
    const sparks = !g.fireflies?'':layer(-3,42,106,50,'0 0 1050 264',6,
      '<g fill="url(#lamp)" transform="scale(.25)">'+lights.map(([x,y])=>'<circle r="100" transform="translate('+4*x+' '+4*y+')"/>').join('')+'</g>'+
      dots('#ffff9f',6,lights));
    const hem=span(path('url(#hem)','M0 458H1000V480H0Z'));
    return responsiveSvg(defs+'<g fill="none">'+air+valley+trees+house+bank+trunk+canopy+flight+
      drifts+planting+wings+bees+dart+sparks+hem+'</g>');
  }

  function expressSettings(design) {
    return {
      livery:['scarlet','green','blue'].includes(design?.livery) ? design.livery : 'scarlet',
      number:typeof design?.number === 'string' && /^[0-9]{0,5}$/.test(design.number) ? design.number : '07',
      phase:['full','half','crescent','hidden'].includes(design?.phase) ? design.phase : 'full',
      aurora:design?.aurora !== false,
      steam:design?.steam !== false,
      lights:design?.lights !== false,
      snow:design?.snow === true
    };
  }

  // Keep the original hand-lettered 07. Other numbers use a fixed pitch
  // centred on the tender, widening the gold trim instead of scaling the type.
  function expressPlate(number) {
    if (number === '07') return {
      trim:'M278-57h26l17-7h16l14 7h29m-92 5h17l16 6h16l13-6h21',
      digits:'M319-60H326V-50H319ZM330-60H338L332-49'
    };
    if (!number) return {trim:'M278-56h34l16-8 16 8h34m-34 0-16 8-16-8',digits:''};

    // Each numeral starts at a fixed offset inside an 8 × 12 cell.
    // One compound path keeps the snow and long-message export compact.
    const glyphs = [
      [0,'-62h8v12h-8Z'], [0,'-59l4-3v12m-4 0h8'], [0,'-62h8v6h-8v6h8'],
      [0,'-62h8v12h-8m1-6h7'], [0,'-62v7h8m0-7v12'], [8,'-62h-8v6h8v6h-8'],
      [8,'-62h-8v12h8v-6h-8'], [0,'-62h8l-6 13'], [0,'-62h8v12h-8Zv6h8'],
      [0,'-50h8v-12h-8v6h8']
    ];
    const span = 14 * number.length;
    const left = 328 - span/2;
    const trim = 'M274-58H'+(left-12)+'l12-9h'+span+'l12 9H382M'+(left-12)+'-54l12 9h'+span+'l12-9';
    const digits = Array.from(number,(digit,i) => {
      const [offset,path] = glyphs[digit];
      return 'M'+(left+3+14*i+offset)+path;
    }).join('');
    return {trim,digits};
  }

  // Moonlit Crossing. The scenery spans the whole valley. Landmarks ride
  // separate percentage anchors with a little native-pixel parallax. The
  // train has a single local coordinate system with the rail at y = 0.
  function moonlitCrossing(background, accent, panel, design) {
    const {livery,number,phase,aurora,steam,lights,snow} = expressSettings(design);
    const pale = contrastShadow(background) === 'dark';
    const hue = pale ? accent : mixColor(panel,accent,.22);
    const tint = pale ? mixColor(accent,background,.55) : accent;
    const ink = mixColor('#03091c',pale ? accent : background,.34);
    const dusk = mixColor('#182451',hue,.26);
    const ridge = mixColor('#343e80',hue,.42);
    const blue = mixColor('#2666ae',hue,.38);
    const lilac = mixColor('#a49cf9',tint,.28);
    const mint = mixColor('#29ffd2',tint,.28);
    const ice = mixColor('#8bdfff',tint,.4);
    const rose = mixColor('#ff789c',tint,.25);
    const gold = mixColor('#ffad38',tint,.17);
    const pearl = '#fff7d8', brass = '#c37837', lamp = '#ffda86';
    const [paint,enamel,shadow] = {
      scarlet:['#ff6843','#bb1d30','#510d28'], green:['#70f0c1','#06866e','#073035'],
      blue:['#69c6ff','#2664cf','#142856']
    }[livery];
    const fill = (c,d,a) => '<path fill="'+c+'"'+(a ? ' opacity="'+a+'"' : '')+' d="'+d+'"/>';
    const line = (c,s,d,dash,a) => '<path stroke="'+c+'" stroke-width="'+s+'"'+
      (dash ? ' stroke-dasharray="'+dash+'"' : '')+(a ? ' opacity="'+a+'"' : '')+' d="'+d+'"/>';
    const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
    const group = (transform,body) => '<g transform="'+transform+'">'+body+'</g>';
    const layer = (x,y,w,h,box,fit,dx,body) =>
      group('translate('+dx+' 0)',viewport(x,y,w,h,box,fit,body));
    // Full-size layers use the nested SVG defaults of 0, 0, 100%, 100%.
    const span = body => '<svg viewBox="0 0 1000 500" preserveAspectRatio="none">'+body+'</svg>';
    const vertical = (id,from,to,colours) => gradient(id,0,from,0,to,colours);
    const moonUp = phase !== 'hidden';
    const defs = '<defs>' +
      vertical('sky',0,293,[[0,background],[14,ink],[34,dusk],[53,blue],[68,lilac],[82,rose],[100,lamp]]) +
      (aurora ? vertical('veil',0,152,[[0,mint,0],[38,mint,.15],[80,mint,.91],[100,ice,0]]) : '') +
      (moonUp ? vertical('moon',-52,53,[[0,'#ffffff'],[100,lamp]]) : '') +
      vertical('hills',143,331,[[0,blue],[42,ridge],[78,dusk],[100,ink]]) +
      vertical('lake',351,500,[[0,ice],[15,blue],[43,ridge],[79,dusk],[100,ink]]) +
      vertical('edge',440,500,[[0,background,0],[100,background]]) +
      vertical('paint',-87,-38,[[0,shadow],[12,paint],[22,enamel],[71,shadow],[93,enamel],[100,ink]]) +
      vertical('iron',-94,-42,[[0,ink],[19,ridge],[26,ice],[33,dusk],[83,ink],[100,brass]]) +
      vertical('tyre',-54,0,[[0,ice],[21,'#485772'],[49,'#25334b'],[76,'#8a9eb2'],[100,'#34415b']]) +
      gradient('beam',734,0,1007,0,[[0,pearl,.96],[26,lamp,.5],[100,lamp,0]]) +
      (steam ? vertical('steam',-264,-119,[[0,ice,.15],[46,lilac,.68],[100,pearl,.96]]) : '') +
      glow('light',pearl) + glow('amber',gold) + glow('cold',mint) + '</defs>';

    const sky = span(fill('url(#sky)','M0 0H1000V500H0Z') +
      haze('light',660,225,469,79,.44) + haze('cold',347,166,387,136,.35)) +
      (aurora ? layer(-6,0,112,45,'0 0 1100 225','none',-4,
        fill('url(#veil)','M0 0H1100V50C945 93 877 35 715 67S567 192 277 123Q145 84 0 149Z',.93) +
        fill('url(#veil)','M0 0H991C721 1 620 73 535 111S319 83 201 68Q114 57 0 104Z',.56) +
        fill(mint,'M0 149Q146 80 277 123C500 176 552 120 647 86C538 134 501 188 268 128Q144 92 0 149Z',.52) +
        fill(ice,'M266 42l20 82 7 4Zm48 12 14 84 14 2Zm35 15 11 72 8 1Zm26-53 7 127 13 1Zm37 71-1 57 11-1Zm62-41-16 94 7-2Zm63-11-33 95 13-4Zm87-1-61 87 19-11Z',.13)) : '') +
      layer(-8,0,116,40,'0 0 1300 290','xMidYMid slice',2,
        '<g stroke-linecap="round">' +
        line(pearl,2,repeat(69,i=>'M'+(i*139%1297)+' '+(i*i*77%269+16)+'h1'),'',.83) +
        line(ice,1,repeat(36,i=>'M'+(i*251%1300)+' '+(i*181%235+29)+'h1')) + '</g>' +
        fill(pearl,'M115 123l2 7 6 2-6 1-2 8-1-8-7-1 7-2ZM401 35l2 6 5 1-5 1-2 7-1-7-6-1 6-1ZM761 97l1 5 7 1-7 2-1 6-2-6-5-2 5-1ZM1115 56l2 8 5 1-5 1-2 7-1-7-7-1 7-1ZM247 106L362 51 252 107Z')) +
      layer(-5,0,110,55,'0 0 1100 275','none',4,
        fill(dusk,'M0 121l174 35 86 3-134 5 37 7L0 153ZM1100 77 995 111l-64 9 19 3-123 29 126-11-26 9 173-31Z',.45) +
        fill(ice,'M23 129l165 23-70-1Zm310 43 243-3-50 8Zm313-23 177-18-42 10Zm162 10 188-28-52 15Zm11 24 230-19-83 13Z',.49));
    // Use the same horizontal anchor and translation for the disc and
    // broken light path, including when the disc becomes width-limited.
    const moonX = 72, moonShift = -4;
    const moon = !moonUp ? '' : layer(moonX-37,-20,74,76,'-174 -190 348 380','xMidYMid meet',moonShift,
      haze('amber',0,0,165,165,.36) + haze('light',0,0,105,105,phase === 'full' ? .52 : .27) +
      group('translate('+({full:0,half:-20,crescent:-34})[phase]+' 0)',
        fill('url(#moon)','M0-52A52 52 0 1 1 0 52' +
          ({full:'A52 52 0 1 1 0-52Z',half:'Z',crescent:'C48 34 49-32 0-52Z'})[phase])) +
      (phase === 'full' ? fill(gold,'M-43-14q4-19 19-23l15 1 6 7-8 8 3 8-13 4-4 14-11-2Zm18 31 20-5L4 24-6 36l-9-4ZM18-31l14 1 7 14-7 5-14-4-7-8Z',.17) : ''));

    // Relative segments keep the original contours while leaving room for the running gear.
    const peaks = layer(-8,0,116,69,'0 0 1160 345','none',3,
      fill(lilac,'M0 140l75-19 56 37 112-55 109 72 36-34 41 35 16-7 61 45 69-39 36 26 56-49 57 33 47-22 51 26 123-60 156 55 59-70V316H0Z',.7) +
      fill(blue,'M0 170l98-63 96 61 107-1 91 47 68-26 51 42 38-24 16 5 87-49 32 22 18-4 54 39 59-37 17 9 110-52 218 81v91H0Z') +
      fill(ice,'M396 213l64-25 23 19-23-9-12 12 2-8Zm171-2 85-49 32 22 16-4 37 26-36-19-14 7-27-16 8 13-17-8-16 15 5-16-17 13-1-5Z') +
      fill('url(#hills)','M0 90l116 83 53-24 18 3 81-79 21 19 19 8 39 41 10-6 99 75 50 22 77-17 48 27 92-41 64 17 134-68 27 4 75-62 43 47 94-54V329H0Z') +
      fill(lilac,'M78 188l91-39 18 3 81-79-13 45 8 9-62 66-52 26Zm200-47 30-41 39 41-16-4 34 43-44-29-21 41Zm493 92 150-83 27 4 75-62-15 68-54 56 20-49-46 24-2-27-39 42Z',.74) +
      fill(ice,'M134 170l35-21 18 3 81-79 21 19 19 8 39 41 10-6 61 45-56-28 12 21-50-34-16-30-30 34 9-20-16-7-16 32 5-34-24 22 7-18-38 38-33 4-32 35 15-27Zm713 20 74-40 27 4 75-62 43 47 45-26-48 44-36-35 14 35-23-22-37 39 10-29-38 26-33-14-22 28 4-19Z') +
      fill(pearl,'M166 150l21 2 81-79 17 17-17-8-10 27 1-17-41 47 7-11-38 29Zm139-50 40 39-28-21Zm560 81 56-31 27 4 75-62 14 19-14-9-18 28 6-19-63 50-28-7Z') +
      fill(blue,'M115 203l101-53-42 45 80-31-43 56Zm139 1 30-63 1 32 20-27-40 63Zm73-52 35 33-23-8 47 38Zm458 84 120-61-32 28 52-12-83 38Zm195-45 43-46-5 30 40-16-58 47Z',.74) +
      fill(lilac,'M116 199l60-37-31 29 45-25-26 28Zm156-47 13-25-5 24Zm38-31 17 27-14-13Zm551 78 57-31-19 16Zm152-71-30 41 22-40Zm74 5-29 28 6-14Z',.85) +
      fill(ridge,'M0 139l88 69 57-24 99 48 51-25 77 16 79-5 81 40 151-21 79 10 118-48 49 16 147-65 84-3V331H0Z') +
      haze('light',610,247,447,42,.48));
    const banks = span(
      fill(dusk,'M0 175l116 49 85-11 106 38 64-9 117 26 89-22 106 22 120-28 122-23 75-54V367H0Z') +
      fill(ridge,'M0 183l82 35 23-1 62 17 36-1 71 14 141 17-64 10-135-27L87 236Zm1000-4-77 40-16-2-120 38-59 6 144-32 48 4Z',.7) +
      fill(ink,'M0 212l207 44 134-3 81 29 190 14 93-17 84-13 115-22 96-29V352H0Z') +
      haze('cold',396,328,553,56,.69) +
      fill(ridge,'M0 188l135 34H123l54 13-92-15Zm808 54 117-25 75-44-52 41 23-2-63 20Z') +
      line(lilac,2,'M811 247L923 223M0 200L147 237','19 5 3 5 14 9',.7) +
      fill(ink,'M0 242l59-20 58 13 50-18 123 1 109 47L0 279Zm712 36 23-6 19 1 21-12 42 6-25 24Z')) +
      layer(11,19,28,25,'0 0 280 125','xMinYMax meet',3,
        fill(dusk,'M0 125l22-9 17 1 19-16 22-5 15 5 39 9 17-8h15l12 9 31-1 27 11 44 4Z') +
        fill(ink,'M43 120V109L58 97l18 7v16Zm29 5V98L83 85 95 98h18v24Zm63-6V108l13-11 13 10v17Zm34 4V111l20-8 18 11v11Z') +
        fill(ice,'M38 109 56 94l22 8-19-3ZM68 99 82 83h21l13 15-29-7-5-3Zm62 10 17-15 15 10-13-5Zm37 1 20-10 17 10-16-5Z') +
        (lights ? line(lamp,5,'M51 108H68m12-8H95M74 111h34m35-1h16m17 6h25','3 4') +
          haze('amber',89,110,50,28,.63) + haze('amber',174,113,56,28,.66) : ''));

    // A little alpine station with a slate belfry, a clock and snow-laden roofs.
    const village = layer(72,28,30,27,'0 0 300 135','xMaxYMax meet',-5,
      fill(dusk,'M0 135V113L27 94l25 16L86 87l19-1 5-8h23V57h40V86h32l29-23 44 26 22-10v56Z') +
      fill(ink,'M2 135V118L29 97v38H43V112H60v-7L88 88v47h27V89l22-13 10 14v45h10V48l17 12v75h32V87l28-22v70h25V96l26-17 15 11v45Z') +
      fill(ridge,'M132 99V54l21-13 5 11V99Zm30-4h52v40H162ZM69 111h53v24H69ZM235 87h42v48H235Z') +
      fill(ink,'M125 62l15-24L152 6l14 34 14 22-28-10ZM47 112 82 84h36l19 28ZM159 98l13-20h29l21 20Zm35-6 35-31h31l26 29H239l-8-16-20 18Z') +
      fill(ice,'M123 63l18-28L152 6l-5 34-6 10 12-6 26 17-28-11ZM42 113 80 82h37l9 12-38-6ZM155 94l14-16h32l11 9-34-3Zm40-1 34-33h32l21 20-28-11H233ZM0 113 27 91l24 17L28 98Z') +
      fill(blue,'M137 64l7-2 8-9V64Zm27 6h7V83h-7ZM90 94h26l9 13H96Z') +
      line(brass,2,'M152 9V0M134 67H172M131 100H177M61 115H124M230 94H279') +
      (lights ? haze('amber',148,112,154,49,.7) + haze('light',151,73,35,35,.38) : '') +
      '<circle cx="149" cy="76" r="9" fill="'+(lights ? pearl : lilac)+'"/>' +
      line(ink,2,'M149 70V76L155 79') +
      line(lights ? gold : blue,8,'M9 124H37m27-1h57m15-30h25m-24 16h73m-41 12h36m5-23h64m-56 15h60m12-20h15','5 6') +
      line(lights ? pearl : ridge,6,'M23 124H38m30-1h46m32-30h13m-13 16h43m29 4h47M236 98h34','3 8') +
      (lights ? haze('amber',230,111,50,36,.54) : '') +
      fill(ink,'M0 131q96-11 156-4l84-8 60 5v12H0Z') +
      fill(ice,'M11 130l78-6 49 3H104l16 2-49-2Zm157-4 65-8 55 4-45-1Z'));

    // The plume starts inside the chimney. Its curls and cinders leave
    // with it when steam is switched off.
    const plume = !steam ? '' :
      fill('url(#steam)','M670-122c-2-30-38-11-50-43q-29 11-55-12-20 8-49-8c-28 7-49 6-70-14q-31 13-59-13-26 13-66-13c-43 10-47-27-106-12q39-32 95-16 35-28 68-3 43-13 70 12c34-14 53 14 60 16q47-13 58 15c35-8 58 1 66 23q27-7 32 15 32 9 26 53Z') +
      fill(pearl,'M683-128q-5-35-34-33-14-28-42-20-26-23-42-13-5-19-31-25 25-9 32 9c29-9 55 0 62 23q31-9 33 16 27 2 22 43ZM515-202q-14 17-44 5c-12-8-22-2-38-10q18-9 27-4-1-12 18-14-8 15 14 10l-5 7q11 14 28 6ZM381-227c-19 9-55 0-71-15q22 7 32 1 8 20 39 14Z',.56) +
      fill(ice,'M636-160q-30 2-48-18-20 8-42-6 31 6 39-7 11 20 38 16-18 7 13 15ZM463-191q-45 1-66-21-39 11-52-11 33 15 43-10 25 28 54 22Z',.54) +
      line(gold,2,'M671-157l-5-4M649-150l-6-2M642-179l-3-2M609-154h5M629-157h4M604-168h2M580-156h3M560-169h6M520-177h2M485-171h5');
    // The coaches, tender and both engine trucks ride on paired axles.
    // Round dashes give the nested rims and recesses the same axle centres.
    const trucks = [-218,-57,34,195,277,353,422,673];
    const wheels = trucks.flatMap(x=>[x,x+31]);
    const gaps = wheels.slice(1).map((x,i)=>'0 '+(x-wheels[i])).join(' ')+' 0 2';
    const pairs = (offset,y,d) => trucks.map(x=>'M'+(x+offset)+'-'+y+d).join('');
    const tyres = 'M'+wheels[0]+'-13H'+(wheels.at(-1)+1);
    const bogies =
      fill(ink,'M92-23H165V-10H92ZM400-25H724V-18H400ZM276-20H382L364-9H296Z') +
      line('#18253a',12,pairs(0,16,'h31')) +
      '<g stroke-dasharray="'+gaps+'" stroke-linecap="round">' +
      line('#2b3548',26,tyres) + line('url(#tyre)',24,tyres) + line(ink,19,tyres) +
      line('#3a495a',14,tyres) + line('#111a29',11,tyres) + '</g>' +
      line('#3d5067',7,pairs(-5,16,'h41')) +
      line('#192335',10,pairs(-5,13,'h42'),'10 21') +
      line('#889aac',7,pairs(-3,14,'h38'),'6 25') +
      line('#303c50',3,pairs(-2,14,'h36'),'4 27') +
      line('#8196a7',2,pairs(-5,20,'h41m-27 7h13')) +
      line('#996349',2,pairs(8,17,'q8 4 15 0')) +
      line('#253046',3,'M-241-23H398M414-24H460M662-23H714') +
      line('#637488',2,'M263-20H397M397-29v19h13v-18m-13 12h13M323-16H337M96-16H161') +
      fill(ink,'M459-32H709v16H665l-9 6H470l-10-6Z');
    // Sixteen cast spokes per driver. The balance weight on the inner
    // rim sits opposite the crank, with the same phase on every axle.
    const axles = [496,553,610];
    const drivers = '<g fill="url(#tyre)">' + axles.map(x=>group('translate('+x+' 0)',
      '<circle cy="-27" r="25" fill="'+ink+'" stroke="url(#tyre)" stroke-width="4"/>' +
      '<circle cy="-27" r="14" fill="none" stroke="#495974" stroke-width="16" stroke-dasharray="2.3 3.2"/>' +
      '<path d="M-22-33a23 23 0 0 1 35-13l-5 6q-14-4-24 11ZM-7-25l13-5 5 16-11 3Z"/>' +
      '<path fill="none" stroke="#a4b8c7" d="M-16-29q10-15 24-11M-22-24a22 22 0 0 0 44 0M-25-36a27 27 0 0 1 43-11"/>' +
      '<circle cy="-27" r="7" stroke="#a2b0bd" stroke-width="2"/>' +
      '<path fill="#141d30" d="M-4-27l2-3h4l2 3-2 3h-4Z"/>')).join('') + '</g>';
    // The main rod rides outside the coupling rod and meets the piston
    // rod at the crosshead. Both rods turn on the middle crankpin.
    const cranks = axles.map(x=>x+5);
    const coupling = 'M'+cranks[0]+'-14H'+cranks[2];
    const pins = cranks.map(x=>'M'+x+'-14h.1').join('')+'M644-27h.1';
    const gear =
      fill(ink,'M466-27q4-29 30-29 18 0 29 17 28-34 57 0 10-17 28-17 25 0 30 29Z') +
      line('#4c5a70',4,'M462-28l6 15M525-37v25M582-37v25M649-23l-9 12') +
      line(gold,2,'M412-28H467M470-50H481L494-55H615L636-46H686') +
      drivers +
      fill(ink,'M621-36l9-8H692v27H621Z') +
      line('#637b92',3,'M620-36H661M620-19H659M625-36l5-7h19') +
      line(brass,2,'M634-42h17M638-35h17') +
      line(ice,3,'M644-27H672') +
      fill('#485774','M635-34h19v13h-19l-4-6Z') +
      fill('url(#tyre)','M661-43H693V-18H661Z') +
      line(ink,6,'M663-42V-18M691-42V-18M666-24H688') +
      line(brass,2,'M659-42H696M659-19H696M666-41V-20M688-41V-20') +
      line(lamp,1.5,'M663-39V-22M691-39V-22M667-36H687M667-30H687') +
      line(ink,8,coupling) +
      line('#718296',5,coupling) + line(ice,1.5,'M501-16H615') +
      line('#414f63',1.5,'M510-14h39m17 0h39') +
      fill(ink,'M550-19l5-3 16 1 74-10v7L564-7h-10l-4-4Z') +
      fill('#b4c7d3','M551-18l5-3 11 2 77-11v5L569-12l-5 4h-9l-4-3Z') +
      line(pearl,1.5,'M563-17L642-29') + line('#485772',2,'M568-15L639-26') +
      '<g stroke-linecap="round">' + line(ink,12,pins) + line('#b0b7bc',9,pins) +
      line('#2b3448',6,pins) + line('#d7ac77',3,pins) + '</g>';
    const coaches = repeat(2,i=>group('translate('+(8-i*252)+' 0)',
      fill(ink,'M-8-27H253v11H-8ZM0-88q4-9 19-9H222q14 0 20 9v67H0Z') +
      fill('url(#paint)','M3-87H239V-30H3Z') +
      line(gold,2,'M0-88H242M4-50H239M4-34H239M11-86V-35M230-86V-35') +
      line(lamp,23,'M17-69H227','16 5') + line(pearl,16,'M17-72H227','15 6') +
      line(ink,2,'M15-74H226M15-56H226') +
      fill(shadow,'M38-58v-5l5-2q-3-12 7-8l-1 7 4 4v4Zm51 0 5-9 8 3 2 6Zm60 1v-6l7-5-1-6h6l2 10 3 6Z') +
      line(ice,2,'M3-91H235M0-26H240')));
    const plate = expressPlate(number);
    const tender =
      fill(ink,'M252-23V-81h19l14-8 12 3 16-9 14 2 9-5 15 8 20-1 24 11h7v52h16v11H253Z') +
      fill('url(#paint)','M258-80H397V-32H258Z') +
      line(gold,2,'M252-81H404M264-74H391v35H264ZM250-30H407'+plate.trim) +
      (plate.digits ? line(lamp,3,plate.digits) : '') +
      line(ice,2,'M280-85l7-4 15 3 13-7 13 2m13-3 13 5 14-1');
    const cab =
      fill(ink,'M398-103l5-8 19-5h59q16 0 22 12l-9 4v72H409v-75Z') +
      fill(enamel,'M413-103H487V-38H413Z') +
      fill(shadow,'M415-101H484V-59H415ZM419-52H482V-40H419Z') +
      fill(lamp,'M420-64V-91q5-9 19-2v29Zm27 0V-92q15-10 33 0v28Z') +
      fill(pearl,'M423-71V-90q4-6 14-1v17Zm26-4V-91q12-7 29 0v11Z') +
      fill(ink,'M450-62l3-11 6-4-3-7-2-2v-3h14v3h4l-4 2 1 4 2 2-3 1-1 3h-4l2 3 13 3v5Z') +
      line(gold,2,'M396-104H502m-87 4h71v63H415Zm0 43h69M443-99v42m-14 5h45v11H429m6-6h33') +
      line(ice,2,'M402-111l22-4h55l14 3M406-91v50m-5 17h27m-27 9h26');
    const boiler =
      fill(ink,'M475-35V-89h21v-5h24l3-13q10-11 24-2l4 14h22l3-8q5-5 15 0l5 7h26v-21h7v20h40v-11l-10-13v-12h43v12l-10 12v14h16l11 6v45l11 7v14H464Z') +
      fill('url(#iron)','M493-88H695v45H493Zm31-18q12-10 22 0v14H524Zm140-17h34l-9 15v13H673v-13Z') +
      fill('url(#paint)','M492-87H638V-41H492Z') +
      line(brass,5,'M506-88V-42M550-88V-42M594-88V-42M636-88V-41M704-89V-43') +
      line(lamp,2,'M508-87v30m44-30v32m44-32v31m42-31v41m68-38v34M490-89H699M486-66H689M522-99h28m27 1h16m32-18v17m-7-14h14m35 4h27m-34-15h41') +
      line(ice,2,'M486-83H631M515-96h95m45-34h49m-34 17h20m-8 6v10m-41 5h56') +
      line(lamp,1.3,'M507-76H636M507-50H626M671-80H701M671-48H700','2 5') +
      line(gold,4,'M507-59H641L659-41H722M491-39H735M411-33H675') +
      line(ink,3,'M505-70H676M480-55H637L654-36M663-83V-44') +
      fill(ink,'M403-29H739L763-3H720L710-17H406ZM711-86H733V-63H711Z') +
      fill(enamel,'M720-29H739L762-5H732ZM406-31H713V-25H406Z') +
      line(gold,2,'M707-34H741M721-28L735-7M728-28L745-7M736-28L756-7M729-5H767M717-87H736V-64H719') +
      bogies + gear;
    const headlamp =
      fill('url(#beam)','M732-79L1007-135V-4L732-70Z') +
      haze('amber',735,-75,85,85,.84) + haze('light',736,-75,33,34,.9) +
      '<circle cx="734" cy="-75" r="8" fill="#fff"/>';
    const train = layer(-8,0,116,66,'126 -295 812 295','xMidYMax meet',-14,
      plume + coaches + tender + cab + boiler + headlamp);

    const lake = span(
      fill(ink,'M690 278L816 274 1000 271V322H725Z') +
      fill(blue,'M752 284l90-7 71 4-50-1-69 9Zm163 10 72-23 13 2-12 8Z',.72) +
      (lights ? line(gold,2,'M771 286L855 275M876 277L981 269','3 6 2 4 1 9') +
        haze('amber',910,273,101,17,.45) : '') +
      fill('url(#lake)','M0 351H1000V500H0Z') +
      haze('cold',461,361,348,140,.48) +
      line(ice,1.4,repeat(20,i=>'M'+(90+i*37%126)+' '+(355+i*5)+'h'+(663+i*41%129)),'19 16 5 2 16 33 7 5 4 41',.53) +
      line(gold,2,'M177 365H375m-131 7h97M240 382H372m-114 7H358m-105 9H394M275 409h67m-60 7h68m-58 12h94','2 8 7 3 15 5 4 7 2 4',lights ? .65 : .12) +
      line(ink,3,'M45 387H963M72 407H812M108 422H887M180 442H855M246 463H760M295 479H721','28 6 4 22 23 36 16 12 11 8',.5));
    const shimmer = !moonUp ? '' : layer(moonX-17,70,34,30,'-170 0 340 150','none',moonShift,
      haze('amber',0,49,129,134,phase === 'full' ? .84 : .4) +
      line(lamp,3,repeat(20,i=>'M-'+(48+i*49%51)+' '+(4+i*6)+'h'+(92+i*63%98)),'5 11 21 2 15 8 6 15 24 2 9 6',phase === 'full' ? .8 : .45) +
      line(pearl,2,'M-38 9H49M-48 14H31M-30 21H35M-32 28H39M-31 35H21M-17 42H46M-24 48H21M-29 55H35M-9 62H22M-20 69H15M-11 79H18M-24 91H13M-12 101H6','15 5 24 2 6 4'));

    // The continuous steel arch can span any width. Its truss members
    // and the masonry abutments follow the very same curve.
    const arch = (x,inner) => Math.round(366 + (inner ? 18 : 0) + (x-500)**2*(inner ? .00102 : .00083));
    const braces = repeat(18,i=>{
      const x = 140+40*i;
      const next = x+40;
      const diagonal = i < 9 ? x+' 348l40 '+(arch(next,0)-348) : next+' 348l-40 '+(arch(x,0)-348);
      const bottom = arch(x,1);
      return 'M'+x+' 347V'+bottom+'l40 '+(arch(next,0)-bottom)+'M'+diagonal;
    });
    const bridge = viewport(0,66,100,34,'0 330 1000 170','none',
      fill(ink,'M0 330H1000V350H0Z') +
      line(ink,7,braces) + line(ridge,2,braces) +
      line(ink,9,'M140 474Q500 258 860 474M140 516Q500 252 860 516') +
      line(ridge,2,'M140 476Q500 260 860 476M140 518Q500 254 860 518','2 7') +
      line(ice,2,'M140 470Q500 254 860 470M140 512Q500 248 860 512M0 330H1000M0 348H1000') +
      line(brass,2,'M0 334H1000M0 351H1000M140 479Q500 263 860 479') +
      line(ridge,8,'M0 341H1000','12 4') +
      line(lamp,2,'M0 340H1000','3 13') +
      fill(dusk,'M116 349H189L202 468H101ZM811 349H884L903 464H792Z') +
      fill(ink,'M100 349H167L155 467H92ZM831 349H892L904 486H838Z') +
      line(ice,4,'M98 359H189M810 359H901M110 380H190M809 380H898') +
      line(brass,3,'M98 364H189M810 364H901'));
    const shore = span(
      fill(dusk,'M0 297l115 55 23 42 32 5 4 18 48 3 31 27 104 9 74 44H0Zm1000 18-99 45-28 40-54 32-28-3-44 38-127 14-59 19h439Z') +
      fill(ink,'M0 332l82 24 45 31 14 29 66 17 3 16 88 16 19 13 141 21H0Zm1000-6-114 71-29 43-70 3-39 40-142 9-37 8h431Z') +
      fill(ice,'M115 352l23 42 32 5 4 18 48 3 31 27 104 9-56 11-56-13-24-22-29 1-37-14-5-19-18 4Zm808 12-50 36-54 32-28-3-44 38-126 14 111-1 32-10 25-28 43 3 43-34 50-16Z'));
    const fir = (x,y,s,side) => group('translate('+x+' '+y+') scale('+(side*s)+' '+s+')',
      fill(ink,'M0-213-17-163l9-4-20 35 14-5-26 43 17-7-29 47 23-8-35 49L-6-27-4 5H5L7-26 64-11 32-62 53-52 23-102 43-90 15-138l16 9L9-166l11 7Z') +
      fill(blue,'M0-213l21 54-12-7 22 37-16-9L43-90 23-102 53-52 32-62 64-11 18-38l8-2L5-70l27-1-21-29 12 1L3-145H14L3-173Z') +
      fill(ice,'M0-213l19 54L5-171l7 3Zm9 47 22 37-21-13 12 4Zm6 28L43-90 12-108l21 7Zm9 37L53-52 23-67l20 6Zm8 39L64-11 21-33 53-22Z'));
    const pines = layer(-.5,27,39,66,'0 0 260 330','xMinYMax meet',6,
      fir(1,288,1.28,1)+fir(52,308,.9,1)+fir(98,323,.57,1)+fir(148,327,.39,1)) +
      layer(61.5,26,39,68,'0 0 260 340','xMaxYMax meet',-6,
        fir(250,294,1.23,-1)+fir(198,319,.84,-1)+fir(132,337,.53,-1));
    const signal = layer(.5,33,18,33,'-90 -210 180 210','xMidYMax meet',3,
      fill(ink,'M-9 0V-19h4V-150l-7-5v-36q12-19 24 0v36l-7 5V-19H9V0Z') +
      line(ice,2,'M-6-18V-146H5V-18M-11-176V-193Q0-207 12-192V-157M21-153V-24M-17-154H24') +
      line(brass,2,'M6-150V-10M11-146V-10M16-145V-23','3 6') +
      fill('#ca3744','M-9-147H4L-37-191-46-181Z') +
      line(pearl,6,'M-38-174L-29-183') +
      '<circle cy="-186" r="6" fill="#94333e"/><circle cy="-166" r="7" fill="'+mint+'"/>' +
      haze('cold',0,-166,46,46,.65)+haze('light',0,-166,14,14,1));
    const flurries = !snow ? '' : layer(-5,0,110,100,'0 0 1100 500','xMidYMid slice',8,
      '<g stroke-linecap="round">' +
      line('#fff',2.8,repeat(91,i=>'M'+(i*317%1099)+' '+(i*i*47%491+3)+'h.1'),'',.78) +
      line(ice,5,repeat(29,i=>'M'+(i*151%1091)+' '+(i*87%481+16)+'h.1'),'',.63) + '</g>');
    const hem = span(fill('url(#edge)','M0 440H1000V500H0Z'));
    return responsiveSvg(defs+'<g fill="none">'+sky+moon+peaks+banks+village+lake+
      shimmer+train+bridge+shore+signal+pines+flurries+hem+'</g>');
  }


  // A further step left starts to cover the wake at narrow room widths.
  // At +5 both viewports still end inside the artwork (27% + 72%).
  const cityFerryLimit = 5;
  function citySettings(design) {
    const ferryX = bounded(design?.ferryX,-cityFerryLimit,cityFerryLimit,0);
    return {
      time:['dusk','sunset','midnight'].includes(design?.time) ? design.time : 'dusk',
      phase:['full','crescent','hidden'].includes(design?.phase) ? design.phase : 'full',
      train:design?.train !== false,
      boat:design?.boat !== false,
      // Keep the factory position implicit in existing v1 projects.
      ...(ferryX && {ferryX})
    };
  }

  // Pin the skyline, track and waterline at different heights. Draw in
  // a 500-unit vertical space, with some extra streets beyond either edge.
  function cityLights(background, accent, panel, design) {
    const {time,phase,train,boat,ferryX=0} = citySettings(design);
    const night = time === 'midnight', sunset = time === 'sunset';
    const pale = contrastShadow(background) === 'dark';
    const navy = mixColor('#09112b',pale ? accent : background,.43);
    const shade = mixColor('#172344',pale ? accent : panel,.43);
    const tint = mixColor(pale ? background : accent,pale ? accent : panel,.32);
    const hue = pale ? accent : mixColor(panel,accent,.27);
    const ice = mixColor(night ? '#52dbec' : '#84d6ff',tint,.56);
    const gold = mixColor(night ? '#ffba68' : '#ffaf56',tint,.14);
    const lamp = mixColor('#fff0a4',pale ? background : accent,.19);
    const snow = night ? '#e3ffff' : '#fff9d9';
    const rose = mixColor(night ? '#ca769b' : '#ff7566',tint,.18);
    const blue = mixColor(night ? '#124178' : sunset ? '#99366f' : '#3148b8',hue,.31);
    const violet = mixColor(night ? '#11888f' : sunset ? '#ff4d61' : '#e57191',tint,.10);
    const low = mixColor(night ? '#6ddac8' : sunset ? '#ffbb4c' : '#ff9951',tint,.12);
    const rim = night ? ice : '#ffda8d';
    const glass = mixColor('#203f81',hue,.24);
    const dusk = mixColor(blue,shade,.44);
    const ink = mixColor('#03081b',navy,.48);
    const defs = '<defs>' +
      gradient('sky',0,0,0,307,[[0,navy],[25,mixColor(blue,navy,.47)],[47,blue],[67,violet],[82,low],[100,rim]]) +
      (phase === 'hidden' ? '' : gradient('moon',0,-40,0,40,[[0,snow],[100,night ? ice : lamp]])) +
      gradient('mist',0,140,0,280,[[0,blue],[70,mixColor(blue,violet,.6)],[100,low]]) +
      gradient('quay',0,220,0,350,[[0,mixColor(violet,shade,.24)],[28,dusk],[62,navy],[100,blue]]) +
      gradient('east',-38,0,26,0,[[0,glass],[59,dusk],[60,shade],[100,navy]]) +
      gradient('river',0,338,0,500,[[0,low],[17,blue],[36,glass],[72,navy],[100,ink]]) +
      gradient('stone',0,0,0,118,[[0,glass],[37,shade],[100,ink]]) +
      (train ? gradient('metal',0,-30,0,0,[[0,snow],[53,gold],[86,rose],[100,shade]]) : '') +
      glow('light',lamp) + glow('amber',gold) + glow('horizon',rim) + glow('neon',ice) + glow('pink',rose) + '</defs>';

    // These translations are outside the viewBoxes, in native pixels.
    // Objects at different distances also change overlap at a locked ratio.
    const slide = (dx,content) => `<g transform="translate(${dx} 0)">${content}</g>`;
    const layer = (x,y,w,h,box,fit,dx,content) => slide(dx,viewport(x,y,w,h,box,fit,content));
    const span = content => viewport(0,0,100,100,'0 0 1000 500','none',content);
    const fill = (colour,path,opacity) => `<path fill="${colour}"${opacity == null ? '' : ' opacity="'+opacity+'"'} d="${path}"/>`;
    const line = (colour,width,path,dash,opacity) =>
      `<path stroke="${colour}" stroke-width="${width}"${dash ? ' stroke-dasharray="'+dash+'"' : ''}${opacity == null ? '' : ' opacity="'+opacity+'"'} d="${path}"/>`;
    const repeat = (n,part) => Array.from({length:n},(_,i)=>part(i)).join('');
    const sky = span(fill('url(#sky)','M0 0H1000V500H0Z') +
      haze('horizon',728,251,306,136,.82) + haze('neon',148,164,334,182,.27) +
      fill(background,'M0 0H1000V500H0Z',pale ? .09 : .06)) +
      layer(-6,0,112,44,'0 0 1900 220','xMidYMin slice',-3,
        line(snow,1.8,repeat(65,i=>'M'+(i*127%1891)+' '+(i*i*47%197+6)+'h2'),'',night ? .85 : .52) +
        fill(snow,repeat(10,i=>'M'+(123+i*183)+' '+(i*71%117+21)+'l1 5 4 1-4 1-1 5-1-5-4-1 4-1Z'),.89)) +
      layer(-10,0,120,58,'0 0 1200 290','none',6,
        fill(ice,'M184 116Q302 113 374 93L522 88 435 105 308 119ZM653 84L847 63 789 76ZM991 122L1090 92 1183 93 1080 108ZM467 168L622 135 749 134 679 148Z',.13) +
        fill(navy,'M0 143L152 157Q217 150 257 170L385 184 244 180 285 186 90 180 0 169ZM426 160L542 156 646 167 729 170 622 174ZM823 189L925 170Q983 142 1041 153L1200 105V181L1031 176 1101 180Z',.26) +
        fill(rim,'M57 180L222 191 335 205 89 188ZM212 208L515 209 403 215ZM559 189L678 200 719 199 640 202ZM680 227L828 205 970 201 848 210ZM980 191L1170 162 1126 178Z',.56));

    const moonX = 75, moonShift = -5;
    const moon = phase === 'hidden' ? '' : layer(moonX-45,-21,90,90,'-145 -225 290 450','xMidYMid meet',moonShift,
      haze('horizon',0,0,139,139,.39) + haze('light',0,0,74,74,.53) +
      (phase === 'full' ?
        `<circle r="40" fill="url(#moon)"/>` +
        fill(low,'M-37-6Q-35-20-26-25L-19-24-15-32-7-35-1-29-6-22-1-15-9-12-8-5-21-8-25 4-34 1ZM-14 15L-6 10 2 13 0 24-8 25ZM16-16L24-22 30-15 28-10 22-8Z',.15) :
        fill('url(#moon)','M26-34A43 43 0 1 0 30 31A36 36 0 0 1 26-34Z')) +
      fill(snow,'M-114 29L-54 21-47 18-21 22 23 24ZM6 11L72 5 98 9 53 9ZM-32 41L29 34 56 35 83 32 99 34Z',.47));

    const flight = layer(14,6,35,13,'0 0 274 68','xMidYMid meet',8,
      fill(ice,'M0 67L186 24 193 24ZM56 59L193 28 181 32Z',.6) +
      fill(snow,'M180 31l13-6-9-9 5-1 16 6 14-4-17-13 6-2 28 11 13-3q12 1 4 5l-18 5-16 18-6 1 6-15-16 4-12 9-4 1 5-9Z') +
      fill(gold,'M219 24L236 20 219 38 213 38ZM201 28L192 37 189 37 193 31Z') + line(rose,3,'M184 16h6M213 39h6') + haze('light',254,12,11,11,1));

    // A broken roofline through the haze, followed by a second waterfront.
    // Both extend well past the frame to reveal new streets in a panorama.
    const district = near => {
      let x = -1200, roofs = 'M-1200 355', aerials = '', windows = '';
      for (let i=0;x<1200;i++) {
        const width = (near ? 12 : 23) + i*31%38;
        const top = (near ? 203 : 155) + (i*i*23+i*37)%72;
        roofs += 'V'+top+'h'+width;
        if (i%3 === 1) aerials += 'M'+(x+2)+' '+top+'v-9h6v9';
        if (i%5 === 2) aerials += 'M'+(x+6)+' '+top+'v-23h2v23';
        if (near && top < 248 && Math.abs(x)<900) {
          windows += 'M'+(x+6)+' '+(top+6)+'V273';
          if (width > 34) windows += 'M'+(x+13)+' '+(top+12)+'V273';
        }
        x += width;
      }
      const buildings = fill(near ? 'url(#quay)' : 'url(#mist)',roofs+'V355Z'+aerials,near ? 1 : .48);
      // Deep rows can share one stroke below the shortest roof on each street.
      const lights = near ?
        line(lamp,3,windows,'2 3 5 4 2 8',.51) +
        line(ice,2,'M-1200 281H1200M-1200 305H1200M-1190 313H1200M-1200 321H1200','4 3 8 4 3 4 6 13',.5) +
        line(gold,3,'M-1193 304H1200M-1200 313H1200M-1187 321H1200M-1196 328H1200','2 5 7 3 3 4 3 12 7 42 4 11',.9) :
        line(rim,2,'M-1200 229H1200M-1163 236H1200M-1183 245H1200','3 6 3 2 3 13 4 5 3 19 5 2',.54);
      return layer(-8,22,116,49,'-1200 110 2400 245','xMidYMax slice',near ? -9 : 3, buildings + lights);
    };
    const far = district(false) + span(haze('horizon',704,237,339,102,.75)) + district(true) +
      span(haze('pink',407,281,272,90,.51) + haze('amber',742,288,168,88,.65) + haze('neon',95,326,194,41,.5));

    // Keep antennas, glass walls and windows on the same scale. The tall
    // buildings can move in front of one another without flattening.
    const tower = (x,dx,w,art) => layer(x-45,0,90,62,[-w/2,0,w,310].join(' '),'xMidYMax meet',dx,art);
    const offices = (x,y,w,h,step=8) => {
      const courses = repeat(Math.floor(h/step),i=>{
        const offset = (i*7+step)%6;
        return 'M'+(x+offset)+' '+(y+i*step)+'h'+(w-offset);
      });
      return line(ice,3,courses,'3 2 8 3 3 2 2 5 6 4',.72) +
        line(lamp,3,courses,'7 16 3 9 3 2 3 20 8 3 3 17',.86);
    };
    const needle = tower(49,5,330,
      fill(dusk,'M-19 310L-7 164H7L19 310ZM-25 139H25L18 163H-18ZM-17 138L-3 124H3L17 138Z') +
      fill(shade,'M-12 310L-3 163H5L8 310ZM-2 140V104H2V140Z') +
      line(shade,2,'M0 108V63M-20 135H20M-28 143H28M-22 157H22') +
      line(rose,4,'M-23 147H23M-13 164H13M-2 64H2') +
      line(snow,3,'M-20 152H20M-2 89H2M-1 70H1','3 2') +
      line(accent,2,'M-5 171L-14 286M5 171L14 286') + haze('amber',0,65,14,14,.9));

    const west = tower(13,-9,321,
      fill(shade,'M-51 310V138L18 77 39 92V310Z') +
      fill('url(#east)','M-50 139L18 77V310H-50Z') +
      fill(dusk,'M-48 167L16 93V114L-48 210ZM-50 215L16 126V134L-50 230Z') +
      fill(ink,'M-50 310V190L-3 166V310ZM25 310V125L63 142V310Z') +
      line(ice,3,'M-51 167V138L18 77V273M-45 140L11 93V168M-39 144L5 107V166') +
      line(ice,2,'M-43 151L1 118M-43 157L1 124M-43 163L1 130M-43 169L1 136M-43 175L1 142','5 2 12 2',.48) +
      line(lamp,2,'M18 70V46M23 94V124M32 140L58 151M32 149L58 160M-45 197L-8 178') +
      line(ice,3,'M29 166V288M37 167V288M45 172V288M53 175V288','8 2 16 4 4 3',.67) +
      offices(-44,208,35,78) + haze('amber',18,46,12,12,.91) +
      line(rose,4,'M16 46H20M18 66V58'));

    const crown = tower(90,5,357,
      fill(shade,'M-47 310V155H-38V122H-28V99H-18V82L0 54 18 82V99H28V122H38V155H47V310Z') +
      fill('url(#east)','M-47 310V155H-38V122H-28V99H-18V82L0 54V310Z') +
      fill(navy,'M-29 310V150H-21V126H-13V104H13V126H21V150H29V310ZM28 122H38V155H47V310H32V165H28Z') +
      fill(gold,'M-18 94V82L0 54 18 82V94L0 69ZM-11 98L0 78 11 98 0 91Z') +
      fill(snow,'M-18 82L0 52V66ZM-3 66L0 19 3 66Z') +
      line(gold,2,'M-45 235V155H-36V123H-26V99H26V123H36V155H45V235M-16 112H16M-24 139H24M-32 164H32') +
      line(lamp,3,'M-34 152V130M-27 150V124M-21 121V104M21 121V104M27 150V124M34 152V130M-10 103V191M10 103V191M0 94V187') +
      line(ice,3,'M-5 107V192M5 107V192M-16 130V248M16 130V248M-23 158V258M23 158V258','5 3 18 2') +
      offices(-10,200,21,76) + offices(-42,170,12,105,10) + offices(31,170,12,84,9) +
      haze('amber',0,78,46,51,.53) + haze('amber',0,21,14,14,.89) + line(rose,4,'M-2 22H2'));

    const terraces = tower(62,-7,403,
      fill(shade,'M-103 310V216H-63V193H-45V174H-20V155L16 131 34 140V212H63V310Z') +
      fill('url(#east)','M-20 285V155L16 131V285ZM-93 229H-51V277H-93Z') +
      fill(navy,'M-66 310V200H-16V310ZM-6 310V242H31V224H67V310Z') +
      line(rose,4,'M-21 156L16 131L35 140M-66 201H-16M31 227H67') +
      line(lamp,2,'M-41 180V197M-35 180V197M-29 180V197M-94 235V275M-85 235V275M-76 235V275','4 3') +
      line(ice,3,'M-14 159V193M-6 155V208M2 150V235M10 144V242M22 144V210M29 146V210','14 3 6 4') +
      line(lamp,3,'M-63 209H-18M-63 217H-18M-63 225H-18M-63 233H-18M-63 241H-18M-63 249H-18M-63 257H-18','11 4 7 6 4 2') +
      offices(35,237,27,47));

    const flats = tower(30,12,400,
      fill(shade,'M-83 310V225H-61V182H-34V150H-28V138H9V143H21V220H68V310Z') +
      fill(navy,'M-28 308V150H15V310ZM-73 310V238H-14V310ZM35 310V207H83V310Z') +
      line(ice,2,'M-32 151H20M-26 138H10M34 209H83M-20 138V117M-15 138V125M-50 192V226') +
      line(rose,2,'M18 153V214M27 223V280M-59 183H-37M-37 183V222') +
      line(ice,3,'M-55 189H-34M-55 197H-34M-55 205H-34M-55 213H-34M-55 221H-34','3 2 9 2',.65) +
      offices(-24,160,35,85) + offices(41,218,37,55) + offices(-66,246,42,28));

    // Rooftop plant and a few taller blocks break up the outer districts.
    // The low row drifts past the towers, especially at the edge of a poster.
    const blocks = layer(-9,38,118,20,'-1200 0 2400 100','xMidYMax slice',-16,
      fill(shade,repeat(16,i=>'M'+(i*150-1190)+' 100v-'+(23+i*13%52)+'h17v-6h9v6h8V94h14V100Z')) +
      line(ice,2,'M-1187 83H1200M-1187 90H1200','5 2 4 7 7 125',.8) +
      line(lamp,5,'M-1172 77H1200','6 144',.8));
    const shore = span(fill(shade,'M0 331H1000V347H0Z') +
      line(gold,3,'M0 335H1000','2 6 11 4 5 3 3 12 3 4 7 11',.82) +
      line(snow,1.5,'M0 341H1000','12 3 7 10 1 1 2 3',.88));


    // The leading end of the train sits in the open part of the welcome.
    // The wheels stay on the rail even when the whole train is width-limited.
    const express = !train ? '' : layer(11,46,80,11.2,'-414 -56 486 56','xMaxYMax meet',15,
      haze('light',10,-8,57,9,.73) +
      fill(ink,'M-400-15H-11V-3H-400Z') +
      line(ink,6,'M-392-3H-12','15 57 15 12') +
      fill('url(#metal)','M-410-6Q-404-23-383-29H-110Q-61-29-38-22L-5-12Q8-6-6-5H-410Z') +
      fill(rose,'M-408-9H-1L-6-5H-410ZM-399-21L-382-29H-57L-40-23H-386Z') +
      fill(shade,'M-398-13L-388-23H-78L-67-13ZM-65-23H-40L-20-16H-43Q-59-16-65-23Z') +
      fill(ice,'M-57-22H-42L-26-17H-41ZM-384-29L-377-32H-321L-313-29ZM-185-29L-179-32H-131L-125-29Z') +
      line(snow,2,'M-404-11H-52L-23-14M-380-26H-64') +
      line(lamp,6,'M-383-18H-82','9 3 6 3 7 3 5 3 9 3') +
      line(gold,7,'M-367-18H-88','3 24 2 47') + line(ice,3,'M-382-4H-120','12 59 19 9') +
      line(ink,4,'M-305-29V-4M-206-29V-4M-107-29V-4') +
      line(gold,2,'M-298-21V-8M-199-21V-8M-100-21V-8') +
      haze('light',-5,-9,23,16,.92) + line(snow,4,'M-10-10H-3'));

    // A very wide drawing, cropped from the centre. The rail, stone arches,
    // lamps, footings and their reflections share a single uniform scale.
    // Step the pen across the river with relative commands to keep it small.
    const bays = (start,step) => start+step.repeat(17);
    const bridge = layer(-7,57.2,114,30,'-1071 0 2142 150','xMidYMin slice',-13,
      fill(ink,bays('M-1071 1V85','h14V70a49 49 0 0 1 98 0V85h14')+'V1Z') +
      fill('url(#stone)',bays('M-1071 3V83','h11V68a52 52 0 0 1 104 0V83h11')+'V3Z') +
      line(gold,3,bays('M-1060 69','a52 52 0 0 1 104 0m22 0'),'',.95) +
      line(ice,3,bays('M-1064 69','a56 56 0 0 1 112 0m14 0'),'4 2 13 2',.44) +
      fill(ink,bays('M-1071 19','l7 5v38h-7zm126 0')) +
      line(glass,18,'M-1080 72H1080','18 108') +
      line(ink,8,'M-1087 81H1087','32 94') +
      line(gold,3,'M-1084 67H1084M-1087 76H1087','26 100') +
      line(ink,5,'M-1080 2H1080M-1080 9H1080') +
      line(ice,4,'M-1080 6H1080','2 5',.65) +
      line(gold,1.5,'M-1080 3H1080M-1080 11H1080') +
      line(ice,2,'M-1076 49H1080M-1075 55H1080M-1076 61H1080','10 116',.42) +
      line(rose,2,'M-1073 15H1080','4 122') +
      line(lamp,4,'M-1077 20H1080','12 114') +
      line(gold,13,'M-1075 31H1080','8 118',.44) +
      line(lamp,19,'M-1072 34H1080','2 124') +
      line(ink,7,'M-1085 87H1085','28 98',.78) +
      line(gold,2,'M-1080 86H1080M-1078 91H1080M-1084 96H1080','18 108',.8) +
      line(lamp,2,'M-1070 90H1080M-1076 101H1080M-1073 107H1080M-1074 117H1080','7 119',.87));


    // The reflection of the moon follows the same bearing as its light
    // source. Shorter and longer strokes break up the sky on the water.
    const water = span(fill('url(#river)','M0 342H1000V500H0Z') +
      fill(navy,'M0 345H1000V351H0ZM0 380L100 376 54 382 188 389 169 399 296 409 106 407 180 422 0 415ZM1000 375L919 384 944 391 849 402 913 403 749 453 1000 427ZM191 392L244 360 317 373 294 381 354 383 328 386 402 389 335 394 377 406Z',.46) +
      line(ice,1.6,repeat(11,i=>'M'+(-87+(i*37%86))+' '+(348+7*i+Math.round(i*i*.67))+'H1000'),'13 6 8 3 29 10 7 21 4 7 18 33 11 67',.39) +
      fill(ice,'M47 435L175 430 122 438ZM141 476L353 458 268 471ZM240 399L320 395 273 402ZM420 412L559 406 489 414ZM498 476L726 458 621 474ZM344 488L406 484 431 486ZM750 396L910 382 855 394ZM858 426L1000 409 982 422ZM764 475L970 447 906 462Z',.14) +
      line(lamp,2,'M0 346H1000M-18 350H1000M-12 358H1000M-29 367H1000M-9 374H1000','15 6 9 18 7 8 3 15 24 26 4 40',.71));
    const glints = (x,dx,col) => layer(x-17,69,34,31,'-130 0 260 155','none',dx,
      fill(col,'M-32 1H30L17 7 21 10 6 13 21 21 1 28 19 31-8 35 16 41 9 47 23 53 4 57 11 64-25 74-12 63-31 54-14 49-23 45-12 39-18 36-8 26-26 22-14 17-35 13Z',.27) +
      line(col,3,'M-25 5H27M-33 12H10M-15 17H35M-46 24H12M-14 31H31M-23 39H15M-36 44H5M-15 54H36M-23 60H2M-20 71H13M9 82H22M-24 90H4M-41 109H-12M-11 128H10','17 4 2 5 9 3',.78));
    const reflections = glints(13,-9,ice) + glints(49,5,rose) + glints(90,5,gold) +
      (phase === 'hidden' ? '' : layer(moonX-35,68,70,32,'-175 0 350 160','xMidYMin meet',moonShift,
        haze('horizon',0,10,109,118,.63) +
        fill(lamp,'M-68 11L47 6 69 10ZM-61 21L13 14 53 19ZM-22 24L39 23 76 27 23 28ZM-71 32L13 29-2 34ZM-16 36L51 37 3 40ZM-54 51L19 43-6 49ZM-28 78L39 76 13 82ZM6 91L54 88 20 92ZM-44 103L17 99-5 105ZM-15 127L43 122 0 129Z',.84) +
        line(snow,2,'M-45 17H26M-7 31H77M-47 40H18M-29 57H49M-9 71H40M-24 86H8M-17 108H26M-46 134H-12','17 5 6 3')));


    // A small harbour ferry, closer to the viewer than the railway.
    // Anchor the wake to the keel, even in a very tall welcome.
    const anchor = 22 + ferryX;
    const ferry = !boat ? '' : slide(-21,
      viewport(anchor,64,72,20,'-192 -100 304 100','xMaxYMax meet',
        fill(ice,'M-192-2L-97-6-70-4-56 0H-152L-121-2ZM38 0L76-8 110-6 84-5 104-2Z',.77) +
        line(ink,2,'M22-82V-37M-48-44V-20M-11-32V-64M-76-17V-29H-47M58-28H84V-22') +
        line(snow,1,'M-62-25L22-73 80-27M11-64H33M-83-22H81M-77-26H-42') +
        line(snow,2,'M-55-37V-44H-14M-47-44V-37M-17-44V-37') +
        fill(rose,'M21-82L-7-78-2-74-11-70H21ZM-33-32L-41-62H-23L-14-32Z') +
        fill(ink,'M-43-65H-22L-21-60H-42ZM-39-53H-20L-19-49H-38Z') +
        fill(snow,'M-63-17L-55-36H-9V-44H10L13-57H40L45-40H50L57-36 63-17Z') +
        fill(shade,'M-56-23L-53-33H54L58-23ZM-8-36V-44H44L49-36ZM14-47L16-55H37L40-47Z') +
        line(lamp,7,'M-51-28H57M-4-40H46M17-51H38','8 3') +
        line(gold,3,'M-50-27H55M-4-39H46','6 5') +
        line(rose,3,'M-61-36H64M8-57H46') +
        line(ink,2,'M-69-20H73M5-59H46M-13-45H48') +
        fill(ink,'M-89-21Q-19-14 91-26L65 0H-70Z') +
        fill(glass,'M-84-17Q-50-9 80-21L65-11-72-6Z') +
        fill(rose,'M-79-10Q-22-2 77-13L65 0H-70Z') +
        line(snow,2,'M-89-22Q-20-14 91-26M-78-10Q-23-3 74-13') +
        line(lamp,3,'M-49-12L34-15','4 6') +
        haze('light',22,-75,11,11,.93) + haze('light',63,-24,22,15,.8) +
        line(snow,4,'M20-75H24M61-24H65')) +
      viewport(anchor,84,72,20,'-192 0 304 100','xMaxYMin meet',
        fill(ink,'M-80 0H77L45 6 59 9-10 14-46 11-21 9-71 7Z') +
        fill(rose,'M-75 4H63L17 9-18 8ZM-55 15H38L-4 19ZM14 19H59L27 22Z',.82) +
        line(lamp,3,'M-47 13H65M-61 20H48M-39 26H41M-25 32H56M1 38H43M-11 48H29','8 5 3 3 7 6 13 9',.75) +
        fill(ice,'M-177 2H-68L-106 6ZM-142 12L-92 7-63 11ZM-85 19L-49 17-61 21ZM49 5L88 1 102 4 81 5 105 8ZM52 15L74 11 109 14Z')));

    // Ropes and timber at the near landing frame the opposite bank.
    const landing = layer(-32,59,83,41,'-270 0 540 205','xMidYMax meet',25,
      line(ink,6,'M-270 79Q-154 166-51 93Q41 202 166 144') +
      line(gold,1.5,'M-270 76Q-154 163-51 90Q41 199 166 141') +
      fill(ink,'M-270 205V164L-68 117 211 195V205ZM-77 205V87H-31V205ZM143 205V139H176V205Z') +
      fill(shade,'M-76 111H-58V164H-76ZM144 150H155V188H144ZM-27 137L180 187 52 168Z') +
      line(glass,1.5,'M-76 116V164M-69 120V137M-65 115V153M-47 118V168M-40 122V148M150 156V176M158 161V182') +
      line(glass,3,'M-81 96H-27M-81 100H-27M-81 104H-27M138 144H181M138 148H181M138 152H181') +
      line(gold,3,'M-78 87H-30M140 138H177M-29 127L137 171') +
      fill(ink,'M-74 87L-67 78-74 43-80 40-56 22H-52L-28 40-34 43-41 78-33 87Z') +
      fill(gold,'M-68 44H-40L-46 76H-62Z') +
      fill(lamp,'M-60 45H-49L-52 74H-57Z') +
      line(gold,2,'M-78 39H-30M-70 80H-38') +
      haze('amber',-53,56,81,81,.62) + haze('light',-54,58,31,31,.85));
    // The numerous stroked paths inherit one clear fill to leave room for text.
    return responsiveSvg(defs + '<g fill="none">' + sky + moon + flight + far + needle + west + terraces + flats + crown +
      blocks + shore + water + reflections + express + bridge + ferry + landing + '</g>');
  }

  const auroraOptions = {
    intensity:{bright:'Bright curtains',soft:'Soft glow',off:'No aurora'},
    colour:{jade:'Arctic green',violet:'Ice violet',rose:'Wild rose',palette:'Palette accent'},
    moon:{crescent:'Crescent',full:'Full moon',hidden:'No moon'},
    sky:{meteor:'Shooting stars',stars:'Starlight',snow:'Falling snow'},
    shore:{lit:'Lit cabins',dark:'Unlit cabins',pine:'Pine forest'}
  };

  function auroraSettings(design) {
    const result={boat:design?.boat!==false};
    for (const [key,options] of Object.entries(auroraOptions)) {
      const value=design?.[key];
      result[key]=typeof value==='string' && Object.hasOwn(options,value) ? value : Object.keys(options)[0];
    }
    return result;
  }

  // The broad planes share a 1000 x 600 field. Local objects pivot about their
  // waterlines in centred, proportional viewports. Native offsets on the root
  // move the planes past one another even during a locked-ratio resize.
  function winterFjord(bg,accent,design) {
    const a=auroraSettings(design);
    const tint=accentTints(accent);
    const ink='#060d25', navy='#0b1a3d', ice='#e5fcff', lamp='#fff3b4';
    const blue=mixColor('#164999',tint(7,25,175),.36);
    const rock=mixColor('#17285e',tint(14,19,99),.4);
    const frost=mixColor('#88d5ff',tint(-24,142),.43);
    const dusk=mixColor('#cf7ddb',tint(68,91),.45);
    const [green,cyan,purple]={
      jade:['#5aff88','#05ffe5','#bb62ff'],violet:['#68dfff','#807dff','#ff56eb'],
      rose:['#fff08a','#ff6596','#c04fff'],palette:[tint(-32,63),tint(0,27),tint(64,49)]
    }[a.colour];
    const bright=a.intensity==='bright', aurora=a.intensity!=='off', lit=a.shore==='lit';
    const p=(fill,d,o)=>'<path fill="'+fill+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>';
    const stroke=(color,d,w=1,o=1,more='')=>'<path fill="none" stroke="'+color+'" stroke-width="'+w+
      '"'+(o===1?'':' opacity="'+o+'"')+more+' d="'+d+'"/>';
    const group=(attr,body)=>'<g '+attr+'>'+body+'</g>';
    const fade=(o,body)=>group('opacity="'+o+'"',body);
    const layer=(id,x,y,w,h,box,fit,shift,body)=>{
      const svg='<svg id="'+id+'"'+(x?' x="'+x+'%"':'')+(y?' y="'+y+'%"':'')+
        (w===100?'':' width="'+w+'%"')+(h===100?'':' height="'+h+'%"')+
        ' viewBox="'+box+'" preserveAspectRatio="'+fit+'">'+body+'</svg>';
      return shift?group('transform="translate('+shift+')"',svg):svg;
    };
    const field=(id,body,dx=0)=>layer(id,0,0,100,100,'0 0 1000 600','none',dx,body);
    const vertical=(id,top,bottom,colours)=>gradient(id,0,top,0,bottom,colours);
    const defs=vertical('n',0,394,[[0,'#040822'],[27,'#0b1a4a'],[59,blue],[82,dusk],[100,'#ffd7a6']])+
      vertical('sea',388,600,[[0,frost],[13,blue],[50,rock],[88,ink],[100,bg]])+
      vertical('crags',195,390,[[0,rock],[68,blue],[100,'#8982d2']])+
      gradient('snow',0,230,0,380,[[0,ice],[49,frost],[100,accent]])+
      glow('h',ice)+glow('l','#ff963a')+
      (aurora ? vertical('night',0,173,[[0,'#050827',.92],[36,'#071037',.42],[100,'#0a1541',0]])+glow('j',green)+glow('v',purple)+glow('c',cyan)+
        gradient('silk',10,0,965,0,[[0,purple],[24,cyan],[39,green],[52,cyan],[69,purple],[91,cyan],[100,green]])+
        gradient('echo',220,0,830,0,[[0,purple],[37,cyan],[77,green],[100,purple]]) : '');
    const base=field('polar',p('url(#n)','M0 0H1000V398H0Z')+
      haze('h',473,344,345,113,.46)+haze('l',523,358,440,40,.56));
    // Use tiny round pen marks for scattered lights. The pattern is fixed.
    let seed=731;
    const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
    function flecks(n,top,depth,size,o) {
      let d='';
      for (let i=0;i<n;i++) d+='M'+rand(1000)+' '+(top+rand(depth))+'h.1';
      return stroke(ice,d,size,o,' stroke-linecap="round"');
    }
    const stars=field('stars',flecks(93,3,285,1.5,.68)+flecks(31,10,250,2.6,.95)+
      p('#fff','M66 64l1 5 5 1-5 1-1 6-1-6-5-1 5-1M302 96l2 8 6 1-6 1-2 9-1-9-6-1 6-1M572 28l1 5 5 1-5 1-1 6-1-6-5-1 5-1M911 165l1 8 6 1-6 1-1 8-1-8-6-1 6-1')+
      (a.sky==='meteor'?p(ice,'M231 90L370 4 235 90M271 79L331 41 274 79',.84)+
        haze('h',234,89,11,9,.72)+p('#fff','M230 92l4-6 3 4'):''));
    const moon=a.moon==='hidden'?'':layer('moon',3,-2,23,32,'-90 -90 180 180','xMidYMid meet',7,
      haze('h',0,0,90,90,.26)+haze('h',0,0,51,51,.35)+
      (a.moon==='crescent'?p('#fff9d8','M6-28A29 29 0 1 0 26 12A27 27 0 0 1 6-28'):
        '<circle r="28" fill="#fff9d9"/>'+p('#ffd38e','M-23 3l5-12 10-1 5 6-4 8-12 5M8-23l10 6 3 8-7 3-9-10M2 9l13 2-3 8-10 3-5-7',.55)));
    // Trace each fold in both directions. The upper edge of a pleat fans
    // towards the zenith. Thin rays and the bright lower rim share the curve.
    function curtain() {
      if (!aurora) return '';
      const arcs=[[-45,108,174,278,214,155,383,94],
        [383,94,551,33,442,150,387,217],
        [387,217,312,308,503,177,600,148],
        [600,148,795,90,662,195,608,217],
        [608,217,474,272,892,150,1045,-31]];
      const rim='M-45 108'+arcs.map(c=>'C'+c.slice(2).join(' ')).join('');
      let light=haze('v',716,180,348,168,.91)+haze('c',275,174,271,143,.48)+
        haze('j',423,136,177,141,.96)+haze('c',864,137,175,152,.75)+
        p('url(#echo)','M-20 165Q174 298 401 236T744 226Q877 242 1030 109V82Q825 231 762 195T380 209T-20 122',.31)+
        p(purple,'M-20 184Q166 309 368 253T720 234Q834 253 1030 101Q820 278 724 246T368 257T-20 184',.71);
      const silk='url(#silk)';
      for (const [height,o] of [[115,.08],[65,.14],[36,.26],[17,.32],[5,.63]]) {
        let back='';
        for (let i=arcs.length-1;i>=0;i--) {
          const c=arcs[i];
          const above=j=>Math.round(c[j]+(490-c[j])*height/810)+' '+(c[j+1]-height);
          back+=(back?'':'L'+above(6))+'C'+above(4)+' '+above(2)+' '+above(0);
        }
        light+=p(silk,rim+back+'Z',o);
      }
      const rays=['','',''];
      arcs.forEach(([x,y,b,c,d,e,u,v],index)=>{
        const count=[50,19,26,16,34][index];
        for (let i=0;i<count;i++) {
          const t=i/count,s=1-t;
          const at=(a,b,c,d)=>Math.round(s*s*s*a+3*s*s*t*b+3*s*t*t*c+t*t*t*d);
          const X=at(x,b,d,u),Y=at(y,c,e,v),h=29+rand(125);
          const dx=Math.round((490-X)*h/810);
          rays[i%3]+='M'+X+' '+Y+'h'+(2+rand(7))+'l'+dx+'-'+h+'Z';
        }
      });
      for (const [i,d] of rays.entries()) light+=p(i===0?ice:silk,d,[.16,.31,.51][i]);
      const edge=stroke(silk,rim,11,.24)+stroke('#effff1',rim,2,.87)+
        p(ice,'M-22 188Q96 267 268 165Q91 262-22 188M337 158Q518 50 442 143Q516 58 337 158M436 227Q566 163 634 154Q562 167 436 227M616 235Q832 165 1006 36Q825 179 616 235',.48);
      return layer('curtains',-4,0,108,100,'0 0 1000 600','none',-6,fade(bright?1:.48,light)+
        p('url(#night)','M0 0H1000V174H0Z')+fade(bright?1:.34,edge));
    }
    const peaks=layer('summits',-4,0,108,100,'0 0 1000 600','none',4,
      p('#696fc3','M0 386l288-129 64 39 47-11 13 10 30-8 30 24 58-34 25 7 25-20 61 9 87-62 272 115V395H0')+
      p('#ffdbf2','M336 313l63-28 13 10 30-8 30 24-26-10 4 8-24-8-28 7 5-9-15-1M494 312l36-35 25 7 25-20 61 9-54-1-9 14-12 1-9 12-23-12-13 13 2-9')+
      p('url(#crags)','M0 220l88 39 25-14 59 23 73-80 23 16 10 21 21 13 20 26 22 1 63 41 30 3 51 37 20-2 70-39 25-4 20-20 32-13 17-21 20-8 41-49 25 12 37 44 32 5 18-17 19 4 67-62 93 79V397H0')+
      p('url(#snow)','M78 290l35-45 59 23 73-80 23 16 10 21 21 13 20 26 22 1 63 41 30 3 51 37-55-27-40-1-42-26 11 14-60-41-19 1-18-32-7 9 3 21-12-15-21 31 7-43-24 23-23 31-32 11 9-19-32-12 6 12-19-13M505 344l70-39 25-4 20-20 32-13 17-21 20-8 41-49 25 12 37 44 32 5 18-17 19 4 67-62 93 79-68-34-29-26-7 31-42 45-14-25-8 9-18 1-19 27-49-28-7-18-17-8-13-23-10 31-26 32-10-8-20 19-29 5-15 25-20 1')+
      p('#fff4ef','M188 258l57-70 23 16 10 21 21 13 20 26-30-21-26-10-14-31-12 15-9 2M392 298l42 11 51 37-57-31M547 327l63-34 10-12 32-13 17-21 20-8 41-49-22 46-18 11-20 22-20 2-24 20-24 15M808 253l34-19 19 4 67-62-50 62-23 12-14-7')+
      p(rock,'M0 243L106 288 113 266 154 297 176 294 230 239 209 289 164 322 232 286 248 258 253 304 266 294 261 261 293 301 317 312 305 291 348 315 334 286 388 323 447 332 515 378 594 357 649 313 636 315 695 265 684 288 723 236 717 273 742 224 765 260 804 308 841 260 854 274 919 201 920 248 956 216 1020 269V399H0',.78)+
      p(frost,'M128 269l55 45-42-23M213 277l-41 47 68-35-37 12M261 265l4 33 32 28M288 270l49 54-27-18M657 293l-87 64 36-21M738 217l-2 35 33 30M724 244l-46 83 29-35M822 263l37 30-24-12M924 208l-56 90 45-49',.72)+
      p(ice,'M217 261L243 218 237 241 229 244 227 256M280 261l50 55-31-25 7 11M249 257l-5 28-17 16M323 273l38 31-25-15M389 313l24 7-9 1M671 266l-35 43 14-27M715 237l-28 40 10-23M740 221l8 38 15 11M782 258l12 22 13 8M874 250l31-25-17 24',.72)+
      p(blue,'M381 303l24 19 21-3 16-12 13 2 41 17 28-25 11 4 43-28-11 21-28 25-33 36-36-16',.58)+
      p(ice,'M441 307l14 2 41 17 28-25 11 4 43-28-36 34-24 8-15 17-12-8-22-5',.62)+
      haze('h',497,380,280,42,.64));
    const bank=layer('headlands',-7,0,114,100,'0 0 1000 600','none',-9,
      p(navy,'M0 275l76 11 124 46 70 2 92 26 30 14 68 10 51 6 115-25 49-28 70-16 118-32 54-54 83-14v180H0')+
      p(rock,'M0 275l76 11 124 46 70 2 92 26 30 14-91-19-98-7-105-32M543 386l83-21 49-28 70-16 118-32-148 56-28 3-52 25',.95)+
      p(frost,'M45 281l64 20 48 16-50-10M220 334h50l92 26-52-7-25-10M582 383l45-18 10 3 45-30-34 28M742 325l139-55-14 15-77 33',.71)+
      (lit?villageLights():''));
    function villageLights() {
      return p(rock,'M277 369l10-8 8 7 11 2 7-5 13 6v5l-49-3M628 372v-7l7-6 9 5 13-6 7 9v9h-36')+
        p(frost,'M276 369l11-10 12 9-12-6M626 367l9-10 11 8 11-9 8 9-8-5-12 8-10-7')+
        stroke('#ffcd76','M282 368h11m12 3l23 3m9 2 24 5m15 0 46 6M584 380l45-7m6-1 34-4',3,.96,' stroke-dasharray="2 3 4 5 2 8"');
    }
    const sea=layer('water',0,65,100,35,'0 390 1000 210','none',0,p('url(#sea)','M0 390H1000V600H0Z')+
      (aurora?fade(bright?1:.42,haze('c',358,423,165,122,.71)+haze('j',443,420,95,133,.79)+
        haze('v',643,425,161,118,.87)+p('url(#echo)','M199 390H848L660 453 638 452 671 466 551 457 572 488 532 470 482 496 501 455 351 461 377 436 221 437Z',.12)):'')+
      p(navy,'M0 390H439L331 400l42 2-83 10 42 4-82 12 23 6-44 5-37 39-33-21L0 514M554 390H1000V510L879 475 821 493 781 439 730 450 744 436 669 421 693 418 648 412 675 406 603 403 625 399',.85)+
      p(rock,'M0 390H304L107 412 0 450M326 390H549L511 396 470 394 437 413 389 402 408 401M687 393H879L818 425 785 419 723 417',.62)+
      p(ice,'M0 390H1000L438 393M348 397H681L537 400M122 417H386L241 420M514 413H849L711 416',.76));
    // Group short ripples by colour. Longer, darker strokes break up the
    // vertical shafts of reflected light towards the near shore.
    let ripples='';
    for (const [color,count,width,o] of [[navy,44,2.4,.69],[frost,44,1.7,.62],[ice,29,1.1,.91]]) {
      let d='';
      for (let i=0;i<count;i++) d+='M'+rand(965)+' '+(394+rand(139))+'h'+(5+rand(65));
      ripples+=stroke(color,d,width,o);
    }
    if (aurora) ripples+=stroke('url(#echo)','M399 409h128m5 0h62M307 427h83m53-5h68m8 0h69M410 449h73m7-7h121M332 476h41m29 9h52m42-15h88M436 506h32m52-5h59m-26 28h24',3,bright?.83:.4)+
      stroke(green,'M397 400h79m21 1h26M373 413h34m11 0h58m7 2h21M385 426h53m9 4h34M408 439h61m-74 6h35m13 11h46m-75 8h29m-13 10h20m-39 20h22m3 22h14',2.4,bright?.83:.4)+
      stroke(purple,'M553 400h91m-108 5h73m14 5h41M573 415h38m8 9h27m-80 4h33m-20 9h54M580 453h16m-39 4h29m4 15h17m-27 24h23',2.5,bright?.87:.4);
    // Anchor the shore trees at the water, with the tips free to move
    // against the ridges. A single compound path contains the snow shelves.
    function spruces(right) {
      // Each snow patch follows the tip of the bough below it.
      let trees='',snow='';
      for (const [x,y,h] of (right?[[6,184,178],[51,186,134],[90,191,78],[119,193,53],[155,198,28]]:
          [[8,181,176],[45,184,119],[76,188,88],[109,193,61],[144,197,39],[171,199,22]])) {
        const k=h/100, pt=(u,v)=>Math.round(x+u*k)+' '+Math.round(y+v*k);
        trees+='M'+pt(0,-100);
        for (const side of [-1,1]) {
          const limbs=[[-78,6],[-60,11],[-46,15],[-31,18],[-13,22],[0,26]];
          const edge=limbs.flatMap(([yy,w])=>[pt(side*w,yy),pt(side*(w*.34),yy-3)]);
          trees+='L'+(side===1?edge.reverse():edge).join(' ')+(side===1?'Z':' '+pt(0,3));
          if (side===1 && h>40) for (const [yy,w] of limbs.slice(0,5))
            snow+='M'+pt(w,yy)+'L'+pt(1,yy-16)+' '+pt(w*.43,yy-4)+' '+pt(w*.22,yy-5);
        }
      }
      return p(ink,trees+'M0 146Q59 176 123 182L208 201H0')+p(frost,snow,.82)+
        p(rock,'M0 164L57 178 133 185 205 200H124L101 194 69 194')+
        p(ice,'M0 160L114 181 145 186 91 182 48 181M123 190L178 193 199 198',.86);
    }
    const coast=field('coast',p(ink,'M0 345L172 400 271 413H0M1000 326L779 394 710 408H1000')+
      p(navy,'M0 413H271L159 430 0 484M1000 408H710L866 434 1000 495',.76))+
      layer('west',-3,13,38,56,'0 0 210 201','xMinYMax meet',5,spruces(false))+
      layer('east',59,8,43,60,'0 0 210 201','xMaxYMax meet',-7,group('transform="translate(210) scale(-1 1)"',spruces(true)));
    const village=a.shore==='pine'?'':layer('quay',56,48,48,50,'0 -150 418 300','xMaxYMid meet',-6,quay());
    function quay() {
      const glow=lit?lamp:'#385583', glass=lit?'#ffb43c':'#20375e';
      // Both gables sit on one deck. The windows, broken highlights and
      // submerged ends of the piles share the same waterline (local y=0).
      return p(ink,'M11 0L129 7 162 48 194 28 212 80 252 41 293 76 322 20 420 37V-38L317-18 103-19Z',.85)+
        (lit?haze('l',210,20,94,69,.63)+haze('l',83,13,62,45,.61)+
          stroke('#ffad49','M34 4h72m7 0h11M49 9h35m10 1h11M63 16h27m-38 6h17m3 7h11M173 10h64m12 0h53M180 16h25m11 0h20m17 1h23M195 25h32m20-2h27M188 33h21m6 0h7m-8 9h15m21-10h21M199 51h29m-25 8h10m-21 9h16',3,.94)+
          stroke(lamp,'M53 5h23m1 6h11M188 7h29m2 7h10m-35 6h23m-12 9h19m-23 9h9M252 10h18m-10 7h12',2.5):'')+
        p(ink,'M22-20H420V-9H22M33-15h6V4h-6M74-12h6V4h-6M112-16h5V5h-5M158-12h8V6h-8M196-17h8V7h-8M246-15h8V6h-8M298-13h7V4h-7M356-17h7V2h-7')+
        stroke('#915347','M38-11V1M80-10V0M164-10V3M203-11V3M252-10V2M304-9V1M360-10V2',2)+
        p('#af3543','M39-18V-56L69-84 98-57 147-53V-18')+
        p('#6b2243','M96-59H147V-18H96')+
        p(rock,'M67-83L129-84 159-52H95')+
        p(ice,'M28-50L68-89H129L162-52 142-57 132-55 99-60 68-82 36-51')+
        p(frost,'M69-86L129-86 147-63 111-70 131-64 98-64')+
        p(glow,'M49-47h14v16H49M75-47h14v16H75M107-46h10v13h-10M123-46h9v13h-9M64-61h10v9H64')+
        stroke('#70223a','M56-47v16m26-16v16M49-40H89',2)+
        p('#be3c38','M157-20V-76L202-121 249-75 321-69V-20')+
        p('#762239','M247-77L324-71V-20H247')+
        stroke('#d9513a','M165-25V-76M174-23V-85M183-23V-94M192-23V-98M201-23V-109M210-23V-102M219-23V-90M228-23V-81M237-23V-78M258-22V-70M272-22V-70M287-22V-70M304-22V-70',3,.8)+
        p(ink,'M143-69L202-132 289-126 341-70 248-68 202-115 153-65M264-101V-140H280V-98')+
        p(frost,'M204-126L288-121 335-74 247-78')+
        p(ice,'M140-68L201-133 288-128 338-75 326-80 307-79 286-89 305-86 274-103 249-107 265-100 217-116 251-75 243-77 202-122 151-69M261-143h21v6h-21')+
        p(rock,'M264-132h15v22l-15-1')+
        p(ice,'M264-135h4v23h-4M159-74h6v54h-6M242-74h6v54h-6M166-70h73v3h-73')+
        p(ink,'M193-19V-59H215V-19M260-60h21v29h-21M294-60h19v29h-19M168-60h21v26h-21M219-60h20v26h-20')+
        p(glass,'M170-58h17v21h-17M221-58h16v21h-16M262-58h17v24h-17M296-58h15v24h-15M193-92h19v18h-19')+
        p(glow,'M170-56h17v14h-17M221-56h16v14h-16M262-57h15v16h-15M296-57h13v16h-13M195-90h15v14h-15M197-55h14v15h-14')+
        stroke('#792a35','M179-59v23M229-59v23M271-59v26M303-59v26M202-92v18M193-84H212M168-50H239M261-50H312',2)+
        stroke(ice,'M165-35H190M217-35H241M259-33H282M292-33H314M186-21H221',3)+
        (lit?haze('l',204,-51,85,73,.48)+haze('l',69,-41,47,42,.43)+haze('l',288,-48,52,49,.52):'')+
        p(ice,'M6-19L51-23 135-21 175-25 221-22 293-26 348-24 420-40V-19L204-17 72-18')+
        p(navy,'M328-21L350-38 386-46 420-48V0H319L289-6')+
        p(frost,'M324-23L350-40 420-50V-39L368-37 353-28')+
        stroke(ink,'M24-15V-37M116-15V-37M145-15V-67M319-16V-41M24-32Q66-18 116-32L145-32',4)+
        (lit?haze('l',145,-67,41,41,.86)+p(lamp,'M139-71h12l-2 10h-8'):p(rock,'M139-71h12l-2 10h-8'))+
        p(ink,'M136-71l9-7 9 7M138-61h14v3h-14');
    }
    function cutter() {
      return p(ink,'M5 4L38 22 97 27 160 24 197 36 233 3Z',.85)+
        haze('l',147,16,58,27,.54)+
        stroke('#e59154','M44 6h41m22 0h67m7 0h27M122 12h52m-39 6h21m-30 7h34m-20 5h9M170 18h18m-15 9h12m-8 10h8m-11 10h7',3)+
        stroke(ice,'M7 1h67m8 0h124m5 0h38M20 8h19m68 0h48m31 0h36M89 15h23m24 0h19',1.6)+
        stroke(ink,'M20-32L87-114 189-32M111-68L184-135 228-43M21-21L48-51 70-26M57-31L87-140 108-52',1.8)+
        stroke('#f7c694','M88-115L186-135 200-50M111-69L184-135',1.1)+
        p(ink,'M79-26L85-138H89L87-26M179-26L181-145H186L189-26M45-95H111V-91H45M155-108H207V-104H155')+
        p('#ff6342','M182-142L145-131 182-127M86-130L61-124 86-119')+
        p('#fdf1d0','M85-124h2l-3 91h-2M182-123h2v62h-2M45-95H111V-94H45M155-108H207V-107H155')+
        p(ink,'M93-35V-56H116L119-83H163L170-66H182V-30M133-80V-99H148V-81')+
        p('#f54c3d','M134-98h13v13h-13')+
        p(ice,'M92-34V-54H119V-78H162L166-60H178V-31M110-84H169L165-78H109')+
        p(navy,'M121-76H162L165-60H121M100-50h13v9h-13M124-53h14v20h-14M144-53h25v12h-25')+
        p(lamp,'M124-74h9v11h-9M136-74h9v11h-9M149-74h10l3 11h-13M146-51h9v7h-9M158-51h9v7h-9M102-48h9v5h-9')+
        haze('l',145,-68,46,36,.57)+
        stroke(ink,'M16-26L15-43H92M26-41v13m18-13v13m20-13v13m18-13v13M177-54L233-65V-43M195-58v24m20-28v22',2.5)+
        p(ink,'M7-36Q124-22 246-54L218-11 199 2H40L19-6Z')+
        p('#08718c','M11-33Q132-20 240-49L221-23Q146-4 21-13')+
        p('#21b7be','M15-30Q134-19 234-46L205-36 173-26 81-20 21-23')+
        p('#ed5338','M25-8Q138-5 217-17L199-2H41Z')+
        p('#ffde86','M5-38Q131-24 247-56L244-50Q127-20 7-34M31-12Q135-8 218-21L216-18Q138-6 31-10')+
        stroke(ink,'M51-20v1M84-19v1M177-29v1',17,1,' stroke-linecap="round"')+
        stroke(frost,'M51-20v1M84-19v1M177-29v1',6,1,' stroke-linecap="round"')+
        haze('l',184,-138,12,12,.9)+p(lamp,'M181-145h6v6h-6');
    }
    const boat=a.boat?layer('boat',7,58,34,42,'0 -150 254 300','xMidYMid meet',16,cutter()):'';
    const shore=field('shingle',p(ink,'M0 470L116 514 264 542 445 563 595 574 732 547 804 544 1000 470V600H0')+
      p(rock,'M0 466L107 509 206 523 288 550 80 525 0 518M748 550L855 516 904 510 1000 460V504L886 533')+
      p(frost,'M0 464L127 511 156 513 241 541 88 513 41 498 0 506M758 548L909 505 933 486 1000 461V482L961 484 922 515 857 522')+
      p(ice,'M0 464L125 509 51 490 16 481M851 522L913 502 966 470 1000 462 961 482 917 510')+
      p(navy,'M0 484l46 18 31 19 106 21L0 520M925 519l28-24 47-4v42L805 566')+
      p(frost,'M18 500l46 12-21-11M85 514l32 5 43 10-57-7M197 539l72 5 11 5-34-6M750 554l88-17-42 11M918 510l36-22 29-2-16 6-19 3')+
      p(bg,'M0 524Q236 580 435 578T1000 520V600H0'));
    const flurry=a.sky==='snow'?field('flurry',flecks(68,7,540,3.6,.83)+flecks(26,21,537,6,.79)):'';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><defs>'+defs+'</defs>'+
      base+curtain()+stars+moon+peaks+bank+sea+field('ripples',ripples)+coast+village+boat+shore+flurry+'</svg>';
  }

  function wingColours(background, accent) {
    const tint = accentTints(accent);
    const paper = contrastShadow(background) === 'dark';
    const lettering = offset => paper ? tint(offset,8,94) : tint(offset,143);
    return {
      ink:tint(66,6,36), pine:tint(22,6,59), fern:tint(-10,12,152), mint:tint(-24,107),
      aqua:tint(4,14), blue:tint(49,27), violet:tint(94,61), pink:tint(150,37),
      poppy:tint(186,64), sun:tint(234,57), silk:tint(222,186),
      title:paper ? tint(22,6,73) : tint(220,184), label:lettering(-3), signoff:lettering(160)
    };
  }

  const wingTypes = {
    ulysses:'Ulysses swallowtail',monarch:'Monarch',morpho:'Blue morpho',peacock:'Peacock',
    kite:'Paper kite',emerald:'Emerald swallowtail',admiral:'Red admiral',orange:'Orange-tip',
    zebra:'Zebra longwing',luna:'Luna moth'
  };
  const visitorMixes = {
    mixed:['ulysses','monarch','admiral','emerald','kite','peacock','morpho','orange','zebra'],
    cool:['morpho','emerald','ulysses','kite','zebra'],
    warm:['monarch','peacock','orange','admiral'],
    moon:['luna','kite','morpho','zebra']
  };
  // Each entry is an anchor in the picture, a wingspan viewport and a bank
  // angle. The two flights leave different openings for the lake and sun.
  const openFlight = [
    [29,41,24,22],[71,29,21,-27],[62,63,15,-14],[47,19,13,33],[7,49,13,-28],
    [43,48,9,17],[88,13,8,34],[22,65,10,41],[91,32,11,-19],
    [53,36,8,-24],[6,14,10,19],[77,76,9,25],[36,12,7,-35],
    [54,71,8,-33],[18,39,6,21],[81,46,8,-27],[58,10,7,-17],[5,68,8,15],
    [34,76,10,24],[93,62,7,-13],[38,29,6,-18],[60,48,6,42],[95,10,7,-31],
    [22,13,6,32],[73,54,6,-39],[14,74,7,-42],[48,82,7,28],[7,33,6,25],
    [76,9,6,34],[27,25,5,-33],[51,48,5,-14],[86,72,6,36],[39,66,5,39],
    [68,13,5,-21],[31,57,6,21],[96,42,5,-25],[57,25,5,28],[84,87,7,-38],
    [17,55,5,-32],[70,85,6,21],[45,8,5,-15],[46,69,5,34],[25,83,6,-26],
    [94,80,6,33],[5,87,6,-18],[63,78,5,27],[33,21,5,28],[4,48,5,-29]
  ];
  const borderFlight = [
    [10,44,16,26],[91,25,15,-31],[23,83,11,-25],[70,85,11,-19],[7,10,10,35],
    [39,83,8,25],[95,10,7,-18],[54,8,7,18],[5,57,6,-17],
    [86,69,10,36],[26,6,7,-18],[8,77,9,26],[95,61,6,-27],[64,8,6,26],
    [36,7,6,-33],[15,69,7,29],[91,82,8,-21],[4,29,6,24],[80,83,6,35],
    [83,10,6,-27],[47,90,6,31],[30,72,6,21],[96,36,5,-22],[62,89,6,22],
    [16,8,6,-25],[45,12,5,26],[76,72,6,-28],[4,66,5,-25],[76,5,5,24],
    [31,90,5,-37],[5,89,6,27],[96,73,5,31],[13,88,6,-18],[89,7,5,26],
    [38,93,5,-24],[14,34,5,27],[56,94,5,-22],[21,73,5,19],[86,91,5,-26]
  ];
  // Retain the original keys for saved scenes. Numeric labels can then be
  // offered one butterfly at a time up to the capacity of the current room.
  const flightCounts = {solo:0};
  for (let i=1;i<=openFlight.length;i++) {
    const key=({2:'pair',5:'dance',7:'drift',9:'cloud'})[i] || 'n'+i;
    flightCounts[key]=i;
  }
  const butterflyOptions = {
    species:{none:'No centrepiece',...wingTypes},
    colour:{natural:'Natural colours',opal:'Opal',rose:'Rose quartz',gold:'Amber',violet:'Amethyst',jade:'Jade',palette:'Palette accent'},
    visitors:{mixed:'Mixed butterflies',cool:'Blue & green mix',warm:'Sunset mix',moon:'Moonlight mix',...wingTypes},
    flight:{solo:'None',max:'As many as fit',...Object.fromEntries(Object.entries(flightCounts).slice(1)
      .map(([key,n])=>[key,n===1?'1 butterfly':n+' butterflies']))},
    light:{sunrise:'Sunrise',day:'Summer day',sunset:'Sunset',night:'Moonlight',aurora:'Northern lights'},
    valley:{falls:'Twin falls',lake:'Mountain lake',meadow:'Rolling meadow'},
    flowers:{cosmos:'Pink cosmos',bells:'Bluebells',daisy:'Daisies',poppy:'Poppies',lupine:'Lupines',gold:'Buttercups',leaves:'Just leaves'}
  };

  // Native menus can display disabled or hidden options. Build only the
  // choices that fit, keeping a larger saved request out of the menu.
  function butterflyFlightMenu(flight,capacity=0) {
    const options=Object.entries(butterflyOptions.flight).filter(([key])=>
      key==='max' ? capacity>0 : flightCounts[key]<=capacity);
    const value=capacity===0?'solo':flightCounts[flight]>capacity?options.at(-1)[0]:flight;
    return {options,value};
  }

  function butterflySettings(design) {
    function choice(key,fallback,options=key) {
      const value=design?.[key];
      return typeof value==='string' && Object.hasOwn(butterflyOptions[options],value) ? value : fallback;
    }
    const placement=bounded(design?.placement,1,2147483646,0);
    return {
      species:choice('species','none'), colour:choice('colour','natural'),
      rotation:bounded(design?.rotation,-180,180,0),
      flight:choice('flight','drift'), visitors:choice('visitors','mixed'),
      ...(placement?{placement}:{}),
      light:choice('light','sunrise'), valley:choice('valley','falls'),
      left:choice('left','cosmos','flowers'), right:choice('right','bells','flowers'),
      bees:design?.bees===true, bird:design?.bird===true, fireflies:design?.fireflies===true,
      pollen:design?.pollen!==false
    };
  }

  function randomiseButterflies(design) {
    const scene=butterflySettings(design);
    const seed=1+Math.floor(Math.random()*2147483646);
    scene.placement=seed===scene.placement?seed%2147483646+1:seed;
    return scene;
  }

  // Place the wings on a reference picture 100 units wide. At any aspect ratio
  // their centred, proportional viewports scale by at most the smaller
  // axis scale, while the distance between anchors grows by at least that
  // much. A gap between bounding circles therefore survives resizing.
  function butterflyPlacement(scene) {
    let seed=scene.placement;
    const random=()=> (seed=seed*48271%2147483647)/2147483647;
    const integer=(low,high)=>low+Math.floor(random()*(high-low+1));
    const centre=scene.species!=='none';
    // A taller reference picture gives the narrow side banks more room.
    const scaleY=centre ? .8 : .7;
    const occupied=[];
    // Reserve the full centrepiece viewport, including rotated tails.
    if (centre) occupied.push([18,3,82,79]);
    if (scene.bird) occupied.push([78,35,100,62]);
    if (scene.bees) occupied.push([7,56,18,68],[53,82,64,94]);
    const circles=[];
    function place(w) {
      const h=Math.floor(w/scaleY), r=w/2;
      let best, score=-Infinity;
      function consider(left,top) {
        const x=left+r, y=top+h/2;
        for (const [l,t,right,bottom] of occupied) {
          const dx=Math.max(l-x,x-right,0), dy=scaleY*Math.max(t-y,y-bottom,0);
          if (dx*dx+dy*dy<(r+2)**2) return;
        }
        if ((x-14)**2+(scaleY*(y-22.5))**2<(r+6)**2) return;
        let gap=34;
        for (const [cx,cy,radius] of circles) {
          const space=Math.sqrt((cx-x)**2+(scaleY*(cy-y))**2)-radius-r;
          if (space<2.7) return;
          gap=Math.min(gap,space);
        }
        // Prefer open sky and water to the busy flowers on the lower banks.
        const edge=Math.min(left,100-left-w,top*scaleY,(96-top-h)*scaleY,9);
        const flowerLine=80-.8*Math.max(0,Math.abs(x-50)-18);
        const flowers=Math.min(10,Math.max(0,y-flowerLine)*.55);
        const merit=gap*(.75+.25*random())+edge*.55+random()*2-flowers;
        if (merit>score) {
          score=merit;
          best=[left,top,w,h];
        }
      }
      for (let n=0;n<96;n++) {
        // A large centrepiece leaves two narrow banks and a strip below.
        // Sample all three directly so wide wings can still find a home.
        const bank=centre && (h>14 || n%3!==2);
        const inset=bank?integer(1,16-w):integer(1,99-w);
        const left=bank && n%2?100-w-inset:inset;
        const bottom=!centre && circles.length<3?80:95;
        const top=centre && !bank?integer(81,95-h):integer(2,bottom-h);
        consider(left,top);
      }
      // At high densities try the remaining gaps before reducing the size.
      if (!best && w===4) {
        for (let x=1;x<=99-w;x++) for (let y=1;y<=95-h;y++) consider(x,y);
      }
      return best;
    }
    return width=>{
      let box;
      for (let w=Math.min(width,centre?14:24);w>=4 && !box;w--) box=place(w);
      if (!box) return;
      const [left,top,w,h]=box;
      circles.push([left+w/2,top+h/2,w/2]);
      return box;
    };
  }

  function shuffleButterflies() {
    const pick=values=>values[Math.floor(Math.random()*values.length)];
    const settings=butterflySettings();
    for (const key of ['light','valley','left','right','colour','visitors']) {
      settings[key]=pick(Object.keys(butterflyOptions[key] || butterflyOptions.flowers));
    }
    for (const key of ['bees','bird','fireflies','pollen']) settings[key]=Math.random()<.5;
    if (Math.random()<.5) {
      settings.species=pick(Object.keys(wingTypes));
      settings.rotation=Math.floor(Math.random()*81)-40;
    }
    settings.flight=pick(['pair','dance','drift','cloud','n12','max']);
    return settings;
  }

  // Jewel Wings. The wide layers share a horizon. The sun, insects, bird
  // and wildflowers each have their own anchor in the actual painted area.
  function butterflyVale(bg,accent,panel,design,budget=42000) {
    const b=butterflySettings(design);
    const p=(fill,d,o)=>'<path fill="'+fill+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>';
    const s=(stroke,width,d,dash)=>'<path stroke="'+stroke+'" stroke-width="'+width+
      '"'+(dash?' stroke-dasharray="'+dash+'"':'')+' d="'+d+'"/>';
    const pose=(transform,body)=>'<g transform="'+transform+'">'+body+'</g>';
    const move=(x,y,body)=>pose('translate('+x+' '+y+')',body);
    const mirror=body=>body+pose('scale(-1 1)',body);
    const layer=(x,y,w,h,box,dx,body,fit='xMidYMid meet')=>{
      const shape=viewport(x,y,w,h,box,fit,body);
      return dx ? pose('translate('+dx+')',shape) : shape;
    };
    const wide=body=>'<svg width="100%" height="100%" viewBox="0 0 1000 600" preserveAspectRatio="none">'+body+'</svg>';
    const vert=(id,y,end,...colors)=>gradient(id,0,y,0,end,colors);
    const tint=(c,n=.2)=>mixColor(c,accent,n);
    const shade=(c,n=.2)=>mixColor(c,bg,n);
    const dark=b.light==='night'||b.light==='aurora', falls=b.valley==='falls', lake=b.valley!=='meadow';
    const [zenith,sky,cloud,light,far,mid,water]={
      sunrise:['#293468','#ef87a1','#ffb278','#fff4ac','#bb6c91','#476799','#55dbca'],
      day:['#175aaa','#4bcdeb','#fffdf3','#fffac9','#6aa6c9','#347ead','#0cbcc4'],
      sunset:['#401c68','#ef4778','#ff932d','#ffdb61','#b34267','#673775','#e67378'],
      night:['#0a123e','#353185','#9978d7','#c7ecff','#53489f','#292d6a','#3764bc'],
      aurora:['#081136','#1a627d','#45e2bd','#a3edfa','#3b6886','#363283','#177eb0']
    }[b.light];
    const mist=tint(light,.08), white=dark?'#d1fcff':'#fffbd5', ink=shade('#06102b',.12),
      deep=shade(dark?'#0c1231':'#09233b'), pine=shade(dark?'#0e2952':'#144c51'),
      leaf=tint(dark?'#1a5979':'#168362',.16), lime=tint(dark?'#67c8ba':'#b9ed6b',.16),
      shore=mixColor(panel,mid,.55), aqua=tint(water,.25), veil=dark?'#94bfff':'#fff0b2';
    let paints=vert('sky',0,357,[0,shade(zenith)],[32,tint(sky,.09)],[64,cloud],[91,mist],[100,white])+
      vert('peaks',130,395,[0,far],[58,tint(mid,.1)],[100,mist])+
      vert('wall',163,449,[0,mid],[53,shore],[83,pine],[100,aqua])+
      vert('pool',365,596,[0,white],[12,mist],[41,lake?aqua:lime],[69,lake?shore:leaf],[100,deep])+
      vert('bank',365,585,[0,leaf],[56,pine],[100,ink])+
      vert('fern',60,290,[0,lime],[33,leaf],[100,pine])+
      vert('sprout',150,310,[0,lime],[69,leaf],[100,pine])+
      vert('rays',135,498,[0,veil,0],[36,veil,dark ? .09 : .22],[100,veil,0])+
      vert('edge',557,600,[0,bg,0],[100,bg])+
      glow('light',light)+(b.fireflies?glow('fly','#ffe456'):'');
    const heavens=wide(p('url(#sky)','M0 0H1000V600H0Z')+
      haze('light',145,163,512,291,dark ? .5 : 1)+haze('light',522,278,356,239,.78)+
      (b.light==='aurora'?p('#4effba','M0 120Q150-18 360 65T852 0H693Q452 60 363 22T0 47',.47)+
        p('#c4ffcf','M81 67Q217 3 352 61T787 0Q519 97 379 57T81 67',.6)+
        p('#bc5cff','M434 0Q664 129 1000 47V0',.55):''))+
      layer(-6,0,112,52,'0 0 1120 312',9,p(white,
        'M0 142l101-13q19-21 38-16 27-25 69 4l110 13-88 1-52 8Z'+
        'M105 96l161-22q27-23 59-5 15-4 23 3l96 8-158 4ZM634 155l90-8 27-8q23-36 59-22 33-42 93-9 41-21 69 4l139 14-199 5-36 10Z'+
        'M742 59l104-20q24-23 54-3 13-7 35 6l120 8-137 2Z',dark ? .14 : .54)+
        p(white,'M29 212l245-21 95 6-204 4ZM684 169l182-18 98 4-184 8ZM599 71l114-14 66 1Z',.59),'none')+
      layer(-2,-4,34,53,'-143 -143 286 286',-3,haze('light',0,0,142,142,.91)+
        (dark?p(white,'M15-39A42 42 0 1 0 39 15A38 38 0 0 1 15-39'):'<circle r="37" fill="#fffef1"/>')+
        p(white,'M-119 23l76-7 82 3ZM4 29l45-3 70 1Z',.81));
    const mountains=wide(
      p('url(#peaks)','M0 197l68-36 88 82 77-49 75 83 39-17 95 69 41-19 26 10 104-83 41 19 80-80 50 33 86-91 48 46 30-12 52 27V409H0Z')+
      p(veil,'M0 197l68-36 88 82-64-35-24-30-21 24 12-21ZM153 245l80-51 46 51-40-26-3 11-14-14ZM655 256l79-80 50 33-53-16-12 32 1-20ZM785 210l85-92 48 46-49-28 5 24-22-10-27 37 9-24Z',.73)+
      p(mid,'M0 213l66 12 104 77 58-33 104 56 31-4 109 55H0ZM1000 219L876 191 759 296l-37-15-109 61-23-4-86 40h496Z',.61)+
      p(veil,'M118 355l200-11 85 8 184 2 82-7 113 3-156 10-177 2Z',.42)+
      p('url(#pool)','M0 365H1000V600H0Z')+
      (lake?p(white,'M264 381h469l-194 5 90 3-41 1-127 2-178-7ZM270 399h182l46 6 104-6 127 5-223 4ZM204 424l220-5 74 5ZM493 436l200-14 81 5ZM337 463l168-7 56 4ZM306 489l149-6 37 3ZM573 474l163-7-47 5Z',.65)+
        p(veil,'M439 377l37 4-69 2 85 6-58 5 34 6-53 3 27 4-48 3 69 5-37 3 55 5-109 2 55 6-14 3-68 5 73 3-102 2 161 1-24-4 73-3-88-10 77-10-44-4 38-5-33-9 70-5-64-11 24-7Z',.79):
        p(leaf,'M0 442C484 427 662 301 1000 320V600H0Z')+
        p(lime,'M0 432C465 441 638 309 1000 323V364C648 338 463 441 0 454Z')+
        p('url(#pool)','M0 362C316 335 379 427 1000 475V600H0Z')+
        p(leaf,'M0 392C542 392 387 481 1000 487V600H0Z')+
        p(lime,'M0 392C542 392 387 481 1000 487V525C400 492 435 403 0 413Z')+
        p(pine,'M0 509Q491 516 1000 395V600H0Z')+
        p(leaf,'M0 509Q491 511 1000 395Q502 537 0 531Z')+
        p(white,'M294 390Q427 407 459 428Q363 403 294 390M471 406Q561 427 611 445L543 428Z',.6)+
        s(mist,4,'M274 426q170 24 319 62M421 498l204-20','1 13 1 8 1 21'))+
      p('url(#wall)','M0 163l44 31 25 64 59 14 12 33 74 8 19 47 52 13 27 32 14 45-326 4ZM1000 146l-48 61-15 29-42 3-32 37-15 54-63 9-21 29-78 15-24 24-5 35h343Z')+
      p(ink,'M7 221l60 39 6 60 56-47-25 104 37-71 19 25 51-17-15 85-149 9ZM975 218l-75 29-8 82-21-28-29 42-52 3 5 51 160 11Z',.35)+
      p(leaf,'M0 153l47 35 28 72 53 6 8 13-71-10-25-53ZM138 301l71 4 20 16-94-11ZM945 223l-57 8-29 50 46-35 40-5ZM858 312l-73 19-11 13 84-10Z')+
      (falls?p('#7eefe7','M77 268q9 35-6 133h83q-22-111-39-130ZM823 336q-11 29-24 72h66q-20-50-11-73ZM897 244l-19 145 46-3 4-145Z')+
        p(white,'M79 268l14 134 9-132 7 65 1-64ZM115 273l13 111 14 6ZM825 335l-14 71 19-31 3-40ZM907 244l-11 93 22-94ZM932 240l-7 117 14-115Z')+
        p(white,'M32 400q9-28 33-19 17-34 54-2 30-11 64 14l122 12-305 1ZM670 404l104-10q10-21 39-18 25-30 63-6 31-13 55 7l69 24Z',.82):''));
    const banks=wide(
      p('url(#bank)','M0 287Q40 312 46 356L95 396 132 394Q161 389 187 404L241 398 306 416 331 441 401 463 248 480 0 518ZM1000 280Q959 316 964 363L933 393 837 392Q817 382 775 394L693 404 641 432 568 447 788 455 1000 513Z')+
      p(lime,'M34 374Q73 399 140 393L182 407 241 398 305 416 219 407 153 401 84 403ZM609 442L698 402 775 394 832 392 771 400 702 408Z',.6)+
      haze('light',489,369,321,100,dark ? .23 : .49)+
      p('url(#rays)','M128 135L349 519 549 519 148 135ZM160 135L805 509 650 492ZM119 135L209 509 322 512Z'));

    // Visitors always wear their own colours, even when the large wings
    // have been painted with a jewel colour or the room's accent.
    const colours={
      ulysses:['#baffed','#08eeff','#0c8aff','#5430ea','#ba55ff'],
      monarch:['#fff395','#ffb02c','#ff6516','#cf2815','#ff9a14'],
      morpho:['#e2ffff','#55faff','#189ffa','#245bea','#1d35bb'],
      peacock:['#ffb347','#fe6b28','#e42b25','#a31230','#ef635a'],
      kite:['#fffffe','#fffdea','#ffecca','#b9ddd6','#dbeaff'],
      emerald:['#ffffb6','#b5ff56','#15eb92','#00968d','#62faff'],
      admiral:['#ffda80','#ff753b','#ff3928','#bb1238','#ff934b'],
      orange:['#fffbb7','#ffcb42','#ff8f13','#ec4621','#ffb63b'],
      zebra:['#fffef4','#fffed2','#fff19b','#ebb84d','#ffea91'],
      luna:['#ffffbc','#d6ff8a','#77e3a2','#309795','#f5da66'],
      opal:['#fff6ce','#5fffe1','#56b9ff','#9b51ff','#ff6cac'],
      rose:['#ffe6b8','#ff9992','#ff3680','#b51262','#ff9ede'],
      gold:['#fff9b4','#ffdb2b','#ff9126','#d93725','#ff6275'],
      violet:['#ffdeff','#ef94ff','#c744ff','#6927cf','#529cff'],
      jade:['#f6ff8e','#74ff9f','#13dca9','#0a6991','#29ebfc'],
      palette:['#ffffe3',tint('#ffffe3',.59),accent,tint('#281047',.43),tint('#fb5187',.41)]
    };
    // Forewing and hindwing markings are painted in the local coordinates
    // of a single half, then reflected with their veins and rim lights.
    function specimen() {
      const kind=b.species;
      if (kind==='none') return '';
      const swallow=kind==='ulysses', luna=kind==='luna', eyes=kind==='peacock',
        kite=kind==='kite', morpho=kind==='morpho', monarch=kind==='monarch';
      let [hi,ice,base,low,tip]=colours[b.colour==='natural'?kind:b.colour];
      if (b.colour==='natural') { ice=tint(ice,.11); low=tint(low,.1); tip=tint(tip,.12); }
      const border=luna?'#552042':kite?'#172133':'#090e24', cream='#fff3bf';
      paints+=gradient('prism',168,-124,74,11,[[0,hi],[23,ice],[56,base],[90,low],[100,tip]])+
        gradient('silk',12,0,83,109,[[0,low],[41,base],[76,ice],[100,tip]])+
        gradient('rim',5,90,192,-81,[[0,border],[28,shade('#32164f')],[51,border],[100,shade('#1a1633')]]);
      const emerald=kind==='emerald', admiral=kind==='admiral', orange=kind==='orange', zebra=kind==='zebra';
      const hind=emerald?
        'M4 3L146-12Q179 19 159 35Q165 51 146 57Q145 76 130 75C127 102 160 140 146 150C131 158 115 106 105 92Q93 105 78 94Q64 107 47 88Q16 91 4 3Z':
        admiral?'M4 0L151-14Q182 19 158 51Q161 70 142 73Q136 94 118 91Q104 109 86 100Q66 111 50 96Q14 90 4 4Z':
        orange?'M4 0L145-20C189 43 131 116 69 101Q17 98 4 0Z':
        zebra?'M3 4Q109-20 153-18Q157 51 88 84Q24 105 3 4Z':
        swallow?
        'M4 1Q69-10 154-17L167 6Q184 41 161 46Q161 64 144 65Q144 82 125 86C122 108 156 144 142 152C129 161 119 112 106 94Q92 107 82 98Q69 110 59 98Q46 106 37 89Q9 85 4 12Z':
        luna?'M4 0L155-7Q189 49 115 82C88 91 119 146 159 121C168 153 108 176 86 121Q78 83 55 82Q9 77 4 17Z':
        eyes?'M2 0L154-19Q185 28 163 51Q170 74 141 78Q136 104 115 96Q105 115 86 102Q62 115 51 96Q17 100 4 21Z':
        'M4 4L163-21C183 38 143 104 105 106Q52 122 24 82Q9 61 4 4Z';
      const fore=emerald?
        'M3-7C56-107 139-137 202-156Q218-157 212-138Q193-86 197-69L181-37Q184-17 169-11Q162 21 126 13Q76 20 3 7Z':
        admiral?'M4-5Q91-132 187-144Q211-143 210-122L206-93Q218-75 200-61Q201-37 182-37L174-13Q163-13 161 3Q115 29 4 8Z':
        orange?'M4-4C47-85 114-144 172-138Q215-134 201-82Q176-4 116 12Q61 17 4 8Z':
        zebra?'M3-5C47-79 144-153 198-148Q226-141 206-101Q165-12 4 6Z':
        swallow?
        'M3-5C45-104 130-148 201-153Q217-154 211-137C193-98 209-84 197-67Q202-45 188-39Q192-19 179-15Q178 6 163 7Q159 22 139 17Q122 32 4 7Z':
        luna?'M4-4C41-97 144-151 199-145Q211-145 213-127Q176-108 180-59C181 11 159 32 93 26Q29 18 4 8Z':
        eyes?'M3-4C72-115 146-140 181-135Q197-145 209-129L206-107Q220-94 205-83Q213-56 195-52Q193-27 180-27Q178 0 162 1Q156 28 123 22L4 10Z':
        monarch?'M4-7C56-93 163-158 200-144Q226-132 201-59Q188-31 165-4C144 23 117 23 4 9Z':
        kite?'M2-8C52-109 152-145 193-131Q226-119 195-60Q167 2 124 14Q101 23 4 8Z':
        'M3-6C45-105 124-145 180-132Q217-124 209-73Q206-56 200-43C183-1 144 38 4 7Z';
      const outline=d=>'<path fill="url(#rim)" stroke="'+white+'" stroke-width="1.8" d="'+d+'"/>';
      const spot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
      const eye=(x,y,r)=>move(x,y,pose('scale('+r+')',
        p(cream,'M-24-7Q3-32 25-4Q12 28-12 18Q-22 15-24-7')+
        spot(0,0,19,border)+spot(0,3,14,luna?'#e1b250':'#387bff')+spot(1,0,10,luna?hi:border)+
        (eyes?p('#65f3ff','M-19 3Q-10-24 12-13Q-9-11-19 3M-14 0l6 12-3-8ZM-10 1l8 12-3-7ZM-2 3l6 8-1-6Z'):'')+
        p(white,'M-15 1Q-6 18 14 6Q-3 24-15 1')+(eyes?p(cream,'M-10-6Q2-17 13-11L3-9 8-5Z'):spot(-5,-4,4,'#fff'))));
      const sparks=s(white,3.1,swallow?'M22-31C68-105 135-141 194-146':
        monarch?'M29-31Q120-127 191-139':'M26-34Q96-128 188-139','1 6');
      const edge=s(cream,4,'M197-115l-5 31-10 32-18 29-19 20','1 7');
      // Broad bands follow the wings, not the screen. The veins cut back
      // through the colour, with different edges on the tailed and round species.
      const lower=outline(hind)+(emerald?
        p('#07373c','M9 7L148 0Q163 38 127 61L107 66 91 86 75 79 54 85Q23 83 9 7')+
        p('url(#silk)','M15 10L138 3Q115 49 47 73L33 57Q77 32 81 14Z')+
        p(border,'M13 9L46 75 18 11M23 12Q44 18 66 68Q52 19 23 12M43 12L90 56 50 12M62 12L117 39 73 11M91 12L131 25 100 10')+
        p(hi,'M36 57L48 55 39 60ZM52 62L63 52 59 60ZM72 50L89 37 84 45ZM97 34L111 19 105 30ZM116 25L129 8 127 19Z')+
        p(tip,'M116 87Q131 138 144 145L135 130ZM52 84l14-7-6 9ZM99 73l11-13 4 5ZM130 50l17-16-4 12Z')+
        eye(86,79,.59)+p('#ff782e','M108 82q9-4 12-15l5 6ZM130 61l15-10-6 10Z')+
        s(ice,2.5,'M45 88Q67 99 106 88M127 68L152 45','1 5'):
        admiral?
        p('#342942','M9 8L154 1Q156 68 76 85Q32 81 9 8')+
        p('url(#silk)','M20 55Q88 100 158 18Q157 52 139 65Q121 91 92 94Q43 105 20 55')+
        p(border,'M12 9L60 96 18 13M23 10L89 93 30 13M40 10L119 84 48 10M66 8L143 57 73 7M92 5L158 35 97 4')+
        s(border,9,'M48 80Q100 103 149 40','1 19')+
        p('#76ceff','M49 91l8 5-9-1ZM74 97l10-4-4 6ZM99 96l18-10-5 7ZM136 72l13-16-4 11ZM36 52l15 6-5 4Z')+
        s(cream,3,'M35 79Q101 137 156 51','1 7'):
        orange?
        p('#fffdf0','M8 6L144-9C177 39 127 104 71 96Q21 93 8 6')+
        p('#aac8af','M13 9L39 71 23 55M14 6L60 79 57 58 74 82 70 68 87 85 91 69 110 77 110 64 127 64 135 44 148 37 151 18 136 38 129 35 116 55 98 43 101 55 75 44 77 54 53 42 54 51Z')+
        p('url(#silk)','M19 29L37 61 44 55 55 78 82 91Q34 94 19 29M91 92l16-17 3 8ZM124 70l6-13 6 1Z',.66)+
        p('#607879','M19 13Q52 40 69 94Q56 37 19 13M22 8Q71 37 105 86Q82 40 22 8M26 10L135 61 59 23M63 9L151 32 71 8',.7)+
        s(border,3,'M47 92Q125 124 156 32','1 11'):
        zebra?
        p('url(#silk)','M11 11Q49 57 143 6L131 26Q58 62 27 46ZM26 53Q79 81 131 37Q93 90 39 68Z')+
        p(border,'M16 9L56 77 22 12M29 9L81 79 35 10M46 12L108 63 53 12M70 9L132 39 77 8')+
        p('#ff443d','M23 26L36 32 29 37ZM28 45l11 5-6 4ZM47 48l12 3-7 4Z')+
        s(cream,4,'M51 80Q107 88 146 21','1 10'):
        p('url(#silk)',luna?'M6 6L151-5Q172 52 99 80C87 99 107 161 152 132Q140 164 105 142Q93 130 85 102Q79 83 54 79Q9 73 6 6':
          swallow?'M6 5L150-2Q151 20 140 36L126 43 118 55 99 58 81 71 62 71 48 81Q19 74 6 5':
          'M7 4L152-4Q167 41 120 82Q83 106 46 81Q20 65 7 4')+
        p(luna?'#448079':border,
          'M7 8Q27 28 54 89Q30 49 7 8M12 11Q51 36 76 97Q56 39 12 11M17 12Q85 34 104 91Q80 29 17 12M27 14Q103 24 136 75Q107 19 27 14M55 11Q122 16 161 43Q123 11 55 11',luna ? .57 : .94)+
        p(hi,'M14 19Q25 61 41 68Q24 44 14 19M40 27L70 69Q61 49 40 27M60 27Q90 52 91 60Q74 36 60 27M89 26L122 44Q110 31 89 26',.52)+
        (swallow?p('#ff7843','M44 83q4 1 12-5l-6 12ZM66 87l15-10q-1 13-15 10M111 77q11 2 16-12 4 14-16 12M137 56l14-11q0 13-14 11')+
          p(ice,'M115 92Q131 143 140 146L136 133ZM141 26l20-8-9 12ZM85 69q12-13 22-8l-10 7Z')+
          eye(94,78,.62)+s(cream,3,'M49 95l13-1 7 5 14-6M116 85l14-5 7-12 13-8 9-22','1 5'):
          luna?eye(96,53,.68):eyes?eye(105,59,1.25)+p('#fecc56','M32 72l35 17-18-24ZM131 31l19-7-5 18Z'):
          s(cream,4,'M31 77Q71 122 124 92Q150 74 162 31','1 7')+
            (kite?p(border,'M49 80l-6-32 15 19 2 20ZM78 92L62 56 87 86 89 97ZM99 92L84 43 113 74l1 18ZM133 76l-22-34 32 16Z'):
            p(ice,'M49 81l10 4-6 4ZM67 92l11-1-5 5ZM91 92l14-4-7 7ZM113 83l11-7-4 8ZM134 65l7-14 2 9Z'))));
      const upper=outline(fore)+(emerald?
        p('#063544','M8-4Q81-118 199-144Q156-85 180-55Q165-6 130 2L8 5')+
        p('url(#prism)','M20-17Q72-97 189-138L148-102 147-94 122-77 124-70 103-46 105-27 85 9 46 8Q92-38 111-85Q66-61 20-17')+
        p(border,'M17-5L126-98 111-88M30-9L151-95 141-90M29-7L130-66 119-64M21 2L123-41 115-41M26 5L116-18 111-20M43 8L92 3 96 1')+
        p(hi,'M68-63L135-112 120-97ZM107-76L144-104 132-91ZM94-44L119-69 107-50ZM73-11L103-39 85-14ZM59 4l26-11-7 8Z',.8)+
        p(ice,'M176-123l18-11-10 12ZM169-93l14-14-7 15ZM166-70l18-12-6 10ZM170-54l11-7-6 13ZM147-23l17-9-9 14ZM125-4l20-7-10 9Z')+
        s(tip,3,'M194-131Q174-97 190-70L165-17 139 9','1 7')+sparks:
        admiral?
        p('#392b44','M6 3Q103-124 193-135L156-95 176-44 140 3Z')+
        p('url(#prism)','M66-65Q92-96 106-96Q113-49 161-3L130 11Q96-6 66-65')+
        p(border,'M12-3L119-108 106-101M13 0L144-87 139-88M41-4L163-62 159-64M28 4L167-32 165-34M64 6L165-13 156-15')+
        p(hi,'M71-66l27-21-18 20ZM86-49l24-15-16 13ZM99-32l24-12-12 10ZM115-15l20-7-11 7Z',.75)+
        p('#fff9df','M119-103l29-17 14 3-16 24-19 7ZM168-122l14-8 8 4-10 12ZM157-93l22-10-3 12-14 6ZM170-76l21-8-6 10-12 4ZM175-54l12-5-4 9Z')+
        p('#7bbdfa','M34-32L70-60 60-48ZM150-73l10-4-6 9ZM155-47l12-8-4 12ZM171-28l6-2-10 12Z')+edge:
        orange?
        p('#ffffef','M6 2Q73-126 165-131Q203-119 189-80Q163-9 112 6L9 6')+
        p('url(#prism)','M95-102Q144-141 177-130L194-104 183-94 186-83 173-78 175-64 163-60 161-46 151-44Q129-87 95-102')+
        p('#64848b','M6 2Q77-100 168-130Q91-98 6 2M13 0L109-71 106-73M102-69L185-103 180-104M105-70L163-116 160-116M97-64L178-78 177-80M11 5L169-58 165-59M13 6L146-31 144-33M9 3Q45-30 62-21L28-2',.67)+
        p(border,'M86-64Q98-80 106-66L96-56ZM151-36l10-8-4 10ZM129-14l9-7-3 8ZM107 3l9-7-3 7Z')+
        s(cream,3,'M176-133Q212-106 173-44','1 7'):
        zebra?
        p('url(#prism)','M7 1Q60-79 124-112L101-83Q53-56 7 1M11 1L136-81 117-58Q57-19 11 1M17 2L151-64 144-52 119-36ZM124-110l21-14 12 2-13 30-23 23 9-24ZM159-85l24-48 10-1-6 23-19 28Z')+
        p(border,'M63-49L163-105 159-106M84-62L162-122 157-121M88-34L167-86 158-85M127-53L185-75 176-75')+
        p(hi,'M195-118l9-11-2 12ZM183-95l13-9-7 11ZM167-74l15-11-6 11ZM54-24l44-33-28 24Z')+
        s(cream,3,'M203-132Q206-61 84-17','1 9'):
        p('url(#prism)',swallow?'M6-4Q75-130 182-141Q127-116 135-94L150-81 151-63 170-55 167-39 155-25 156-10 139-7 131 6 116 6 100 13Q66 14 6 5':
          luna?'M6-1Q63-123 192-134Q167-110 175-57C174 11 147 30 90 19L5 6':
          eyes?'M6-3Q90-127 187-124L183-63 171-28 142 2 122 12 10 7':
          monarch?'M7-3Q86-115 166-128L133-101 146-88 152-61 172-53Q168-32 133 3Q116 16 7 5':
          kite?'M7-5Q73-119 177-121Q213-109 170-51Q134 15 101 9L7 6':
          'M6-6Q65-118 168-116Q207-112 179-50Q144 20 6 5')+
        p(border,'M7 0Q79-103 167-128Q85-102 7 0M9 0Q91-71 136-86Q76-69 9 0M18-6Q64-28 85-62Q63-34 18-6'+
          'M81-55Q105-65 158-61Q92-69 81-55M92-59L127-99 85-60ZM12 2Q98-13 178-52Q109-15 12 2M80-15Q117-40 136-65Q108-36 80-15M38 1Q99 4 163-18Q98-1 38 1M93-1L144-37 103-2Z',
          luna ? .26 : morpho ? .45 : 1)+
        p(hi,'M19-16Q74-102 149-121Q68-89 19-16M21-7Q74-63 115-74Q63-48 21-7M37-6L109-41 88-23ZM33 4Q92 10 130 1Q114 15 33 4',.68)+
        p(white,'M19-8L81-52 59-34ZM35-3L107-27 84-21ZM73-3L137-14 114-9ZM83-83L122-110 98-96ZM66-7l12-7-4 4Z',.62)+
        (luna?eye(119,-43,.81)+p('#e45375','M11-11Q97-131 188-136Q92-137 11-11'):
          eyes?eye(147,-77,1.51)+p('#ffe479','M47-61l54 15-18 11ZM74-89l29 6-5 11ZM127-23l49-23-17 23Z')+edge:
          kite?p(border,'M79-88l13 36 12-56ZM123-115l-9 22 27-25ZM169-124l-26 35 35-22ZM183-93l-42 23 39-7ZM159-60l-33 23 41-8ZM142-22l-32 10 19 8ZM98-4L68-12 93 9Z')+edge:
          morpho?p(white,'M164-119l24-1 5 12ZM183-106l15 6-2 9ZM187-89l10 7-5 10ZM180-54l9-12-2 12ZM161-19l12-11-4 9Z')+
            s(hi,2.7,'M176-123Q220-102 179-27Q153 7 119 12','1 6'):
          p(cream,'M139-101l21-20 17-3-22 21ZM156-92l17-24 10 7-16 18ZM169-78l15-22 1 18ZM175-68l11-5-5 12ZM175-50l8-6-6 12Z')+
            p(ice,'M140-92l13-5-4 15ZM155-80l9-4-5 16ZM176-36l-12 15 1-11ZM157-9l8-3-5 9ZM137 9l12-11-2 9Z')+edge)+
        (morpho||eyes||kite?'':sparks));
      const body=mirror(s(border,1.8,'M3-22Q11-53 31-65')+s(border,4,'M30-65l4-3')+
          (luna?p('#e8a854','M6-34Q7-64 32-66Q29-48 6-34'):'')+
          p(border,'M0-28Q10-28 7-17Q15-7 10 7Q8 52 0 61')+
          p(cream,'M0-22l5-3-3 7ZM7-15Q13 1 6 6ZM1 12l6-4-4 5ZM0 22l7-5-3 5ZM0 30l6-4-2 4ZM0 39l4-4-2 4Z')+
          p(ice,'M1-13Q5-7 2 7Q8-2 1-13'));
      // Turn the entire specimen about the thorax. Enclose its rotated
      // corners so the tips and tails clear all four viewport edges.
      const wings=mirror(lower+upper)+body;
      const angle=Math.abs(b.rotation)*Math.PI/180;
      const c=Math.abs(Math.cos(angle)), sn=Math.abs(Math.sin(angle));
      const x=Math.ceil(220*c+165*sn-1e-6), y=Math.ceil(165*c+220*sn-1e-6);
      return layer(18,3,64,76,[-x,-y,2*x,2*y].join(' '),0,
        b.rotation?pose('rotate('+b.rotation+')',wings):wings);
    }
    const hero=specimen();

    // Conifers keep upright on the two rocky shelves. They are rooted
    // below the lip so their small horizontal offsets stay over the bank.
    const trees=(x,y,dx,flip)=>layer(x,y,21,32,'0 0 180 196',dx,
      pose(flip?'translate(180 0) scale(-1 1)':'translate(0 0)',
        p(pine,'M6 172L18 88 14 90 33 13 51 78 46 76 67 167 98 79 111 132 132 92 152 175 164 137 179 183 10 191Z')+
        p(deep,'M0 188L13 98 32 157 46 129 39 133 60 79 55 81 75 27 92 82 87 80 103 121 96 118 111 165 121 117 128 140 144 88 152 131 148 129 165 183Z')+
        p(leaf,'M33 13L50 80 39 68 51 107 33 84ZM75 27L92 82 79 70 98 116 80 100 94 151 73 135ZM143 89l9 41-6-7 12 36-17-15Z')),
      'xMidYMax meet');
    const woods=trees(9,40,2,false)+trees(69,39,-3,true);
    const meadow=wide(p('url(#bank)',
      'M0 351Q94 361 135 448Q222 451 259 481T411 528Q459 533 491 562Q524 527 603 528Q664 506 683 498Q744 447 839 446Q939 369 1000 380V600H0Z')+
      p(leaf,'M0 357Q117 396 133 465Q181 437 319 514Q198 480 173 511L0 436ZM1000 373Q900 385 838 457Q796 431 673 508Q749 486 818 490Z')+
      p(lime,'M0 392Q62 408 99 472Q85 434 54 403Q123 431 121 492Q147 445 205 447Q157 467 150 513Q67 453 0 433ZM1000 386Q927 416 911 477Q894 441 929 408Q860 431 871 479Q849 444 788 457Q836 469 849 514Q934 438 1000 441Z')+
      p(ink,'M0 382Q91 429 103 524Q96 478 52 445Q164 487 160 540Q164 471 248 463Q195 488 190 539Q234 487 281 521Q337 491 385 579L364 513 411 571 443 543 512 593Q553 552 610 546Q657 479 692 496L751 521Q748 459 825 445L789 526Q876 470 903 475Q901 402 1000 387V600H0Z')+
      p(lime,'M182 492Q318 455 339 561Q318 484 182 492M644 564Q650 488 795 464Q701 477 644 564')+
      s(mist,4,'M58 428q60 38 126 39t137 32M652 522q52-47 146-54t169-53','1 17 1 6 1 9 2 20'));
    // Each spray keeps its flowers and stems in one coordinate system.
    // The final leaves overlap the root or continue beyond the picture.
    const flowerPaint={
      cosmos:['#fff4c7','#ff70ac','#ba0c65'], bells:['#e4f6ff','#978efc','#3c38b1'],
      daisy:['#fffde4','#fffdf5','#95b7ed'], poppy:['#ffdb74','#ff563d','#b50944'],
      lupine:['#ffe5f5','#cf79ff','#652bb1'],gold:['#fffccb','#ffe43e','#fc762e']
    };
    for (const kind of new Set([b.left,b.right])) {
      if (kind==='leaves') continue;
      const [a,c,d]=flowerPaint[kind];
      paints+=vert(kind,-39,37,[0,a],[43,tint(c,.08)],[100,d]);
    }
    function bloom(kind,x,y,angle,size) {
      const pink='url(#'+kind+')', gold='#ffbc35';
      const cup=kind==='poppy', bell=kind==='bells';
      let flower;
      if (kind==='lupine') {
        flower=s(lime,3,'M0 46V-49')+
          p(pink,'M0-61Q-11-47 0-39Q10-49 0-61M0-31Q-6-48-17-46Q-18-31 0-23Q19-28 15-43Q5-43 0-31M0-13Q-10-30-23-31Q-24-11 0-3Q25-11 21-29Q12-28 0-13M0 9Q-9-7-29-10Q-25 10 0 18Q26 16 26-10Q7-6 0 9M0 33Q-13 14-32 12Q-31 36 0 42Q31 37 31 10Q8 16 0 33')+
          p('#ffd8ec','M0 37l-6-15 8 3 4-7ZM0 12l-7-16 7 3 6-5ZM0-10l-6-12 6 4 6-6Z');
      } else if (bell) {
        flower=s(lime,3,'M0 44Q12-54-25-32M7 1Q32-25 33-3M1 27Q-20-3-29 12')+
          p(pink,'M-51 3Q-43-35-23-34T-9 8Q-16-1-23 9Q-26-1-36 7Q-39-2-51 3M16 32Q11-4 31-6Q49-7 54 23Q47 18 45 31Q35 21 32 33Q22 24 16 32M-52 46Q-44 8-26 10Q-12 12-17 49Q-24 42-30 50Q-37 42-40 50Q-43 40-52 46')+
          p('#c8eeff','M-43-4Q-37-25-24-28L-32-21ZM22 22Q19 0 30-2L26 9ZM-45 39Q-40 17-29 15Z')+
          s(gold,4,'M-35 7l-1 4M38 31l1 4M-36 50v4');
      } else {
        const petals=kind==='cosmos'?
          'M0 0Q-43-9-40-28L-30-27Q-22-40 0 0Q-18-30-9-40L0-37 9-41Q17-28 0 0Q17-36 33-32L36-26 43-21Q35-5 0 0Q28-10 44-2L39 5 42 12Q27 21 0 0Q30 18 28 32L18 30 14 36Q3 31 0 0Q1 32-12 38L-16 31-28 32Q-30 20 0 0Q-34 25-42 12L-39 5-45-2Q-38-11 0 0':
          cup?'M-42-28Q-34-36-23-32Q-5-46 18-30Q34-39 43-25Q45 35 0 36Q-42 30-42-28':
          kind==='gold'?'M-4-2Q-43-24-25-39Q-7-50 0-8Q7-49 30-36Q47-22 6-2Q48-16 43 11Q35 30 4 6Q29 42 0 42Q-26 40-5 6Q-42 31-45 6Q-50-18-4-2':
          'M0 0Q-14-46 0-48Q16-44 0 0Q14-46 27-38Q37-31 0 0Q39-34 43-19Q49-5 0 0Q48-5 47 7Q46 21 0 0Q43 18 34 30Q24 42 0 0Q22 38 9 42Q-6 45 0 0Q-8 43-23 38Q-33 31 0 0Q-33 36-43 19Q-50 8 0 0Q-43 9-47-8Q-47-21 0 0Q-46-23-33-34Q-20-41 0 0';
        flower=p(pink,petals)+
          (cup?p('#ff9845','M-41-22Q-28-29-9-15L-22-18-8 9ZM42-19Q21-27 3-2L21-14 16 10Z'):'')+
          p(cup?ink:flowerPaint[kind][2],cup?'M0 2L-22-9-17 14 0 21 18 15 20-7Z':
            'M0-6L-17-18-9-4-29-1-9 5-17 20-1 10 9 22 9 8 25 9 11-1 22-16 6-8 3-26Z')+
          '<circle r="10" fill="'+(cup?'#42102b':gold)+'"/>'+
          s('#fff2a2',4,'M-8 2Q-6-10 5-5L10 1','1 4');
      }
      return pose('translate('+x+' '+y+') rotate('+angle+') scale('+size+')',flower);
    }
    function spray(kind,right) {
      const leafy=kind==='leaves', tall=kind==='bells'||kind==='lupine';
      const spots=right?[[46,149,-17,.96],[123,75,12,1.05],[213,178,14,.9],[298,231,-11,.69]]:
        [[45,95,-21,.92],[133,164,16,1.15],[222,142,11,.79],[292,239,-4,.73]];
      const plants=p('url(#fern)','M0 308V56Q38 79 31 149Q44 124 98 112L49 185Q120 141 158 248Q183 162 253 161Q234 226 205 260Q249 241 269 199Q290 260 252 321Z')+
        p(lime,'M0 86Q55 176 68 236Q-3 175 0 86M75 254Q79 141 146 104Q127 200 75 254M161 280Q181 205 234 185Q236 232 161 280M225 303Q300 281 321 211Q324 297 225 303')+
        (leafy?'':s(leaf,3,'M94 326Q52 165 74 61M168 326Q144 147 179 104M194 326Q227 180 264 154M237 326Q287 263 338 255'))+
        p('url(#fern)','M78 137Q35 107 55 76Q84 92 78 137M150 184Q153 101 206 73Q196 145 150 184M252 235Q242 185 301 145Q301 214 252 235')+
        (leafy?'':s(lime,11,'M75 63v0M178 104v0M263 154v0M336 255v0')+
          s(white,6,'M72 61v0M177 101v0M264 151v0M336 252v0')+
          s(lime,5,spots.map(([x,y],i)=>'M'+(91+44*i)+' 321Q'+(x+(i%2?31:-12))+' 244 '+x+' '+(tall?y+14:y)).join('')))+
        p(pine,'M0 340V164Q43 163 66 245Q63 206 123 191Q125 260 81 280Q140 220 170 266Q194 226 245 214Q231 279 201 298Q248 266 298 262L280 335Z')+
        p('url(#sprout)','M66 316Q45 207 2 198Q-4 282 66 316M91 296Q92 207 115 208Q150 271 91 296M155 318Q117 279 149 226Q189 281 155 318M204 301Q258 247 263 224Q290 291 204 301')+
        (leafy?'':spots.map(([x,y,a,z])=>bloom(kind,x,tall?y+14:y,a,z)).join(''))+
        p(deep,'M0 335V249Q24 255 52 299Q42 254 79 238Q111 272 93 318Q100 264 181 257Q171 291 135 320Q202 248 230 272L199 318Q236 283 327 270L297 306Q322 280 370 299L362 336Z');
      return layer(right?55:-2,48,47,53,'0 0 370 320',right?3:-3,
        right?pose('translate(370 0) scale(-1 1)',plants):plants,right?'xMaxYMax meet':'xMinYMax meet');
    }
    const fringe=wide(
      move(500,0,mirror(
        p(pine,'M12 612Q81 532 164 544Q179 493 199 480L190 538Q225 474 302 470Q262 482 232 534Q301 500 380 519L350 612Z')+
        p(leaf,'M85 581Q102 537 174 552Q144 538 105 506Q169 513 197 559Q219 478 270 476Q239 503 221 552Q257 517 321 511Q272 542 247 577Z')+
        s(lime,3,'M155 587Q142 524 99 510M154 587Q143 523 158 498M226 568Q257 497 294 500')+
        s(white,7,'M99 510v0M158 498v0M294 500v0')+
        p(deep,'M74 602Q110 559 163 569Q142 548 112 544Q154 537 205 578Q212 554 245 530L230 576Q266 540 334 533L313 602Z'))));
    const planting=fringe+spray(b.left,false)+spray(b.right,true);

    // Each miniature has its own silhouette, coloured scales, light markings
    // and veins. Use absolute coordinate pairs so one wing can fold towards
    // the viewer without distorting the body or the surrounding viewport.
    const miniatures={
      ulysses:[
        'M1-1Q21-40 53-40Q48-29 51-20Q53-14 47-12Q49-5 41-3Q46 6 39 9Q39 15 33 16Q39 41 34 39L26 21Q9 30 1 4Z',
        'M3-1Q19-32 45-36L33-26 36-20 43-15 34-5 23-1ZM3 2L37-3Q36 9 18 15Q7 19 3 2',
        'M34-26L44-34 39-26ZM39-22L46-29 44-21ZM44-17L48-21 46-15ZM8-6L26-26 22-18ZM12 5L22 12 18 6Z',
        'M5-2L36-23 32-23M7-1L42-14 38-15M2 2L39-3 31-4M5 3L15 17 8 4M9 3L26 14 14 3M18 1L34 7 27 1',
        'M12 19L17 16 15 21ZM27 16L33 10 31 16ZM34 10L40 4 38 10Z'
      ],
      monarch:[
        'M1-2Q22-37 48-38Q59-35 49-14Q46-6 39-2Q44 10 34 20Q12 37 1 5Z',
        'M3-1Q19-26 39-33L32-25 36-16 43-13 34-3 20 0ZM3 2L36-1Q39 9 27 18Q12 26 3 2',
        'M32-25L43-34 40-28ZM37-22L46-30 44-22ZM41-18L48-23 46-16ZM7-6L22-21 17-12ZM11 6L21 14 19 9Z',
        'M3 0L33-25 28-24M5 0L38-17 33-17M15-6L31-29 25-22M7 0L43-12 38-9M1 1L39-1 37-3M6 3L13 21 9 3M9 3L24 20 14 4M12 2L35 12 31 8',
        'M40-10L46-12 43-7ZM24 21L31 18 28 22ZM35 15L39 10 38 15Z'
      ],
      morpho:[
        'M1-1C12-35 48-43 52-26Q55-9 41 0Q42 28 20 28Q6 28 1 5Z',
        'M3-1Q22-39 44-28Q55-8 29-3ZM3 2L36-1Q38 21 20 23Q8 21 3 2',
        'M5-4Q19-28 38-29L21-20ZM7 4L21 19 16 9ZM37-32L45-33 49-26Z',
        'M4-2Q19-15 35-23L23-19M8 0Q39-9 46-19L34-12M2 2L40-1 32-3M6 3L20 26 11 4M11 3L33 19 19 4M21 1L37 10 31 1',
        'M42-19L48-23 46-17ZM38-10L46-14 41-8ZM16 24L23 23 21 26Z'
      ],
      peacock:[
        'M1-1Q23-36 44-36L52-31 50-25Q56-20 49-16Q50-8 41-7L39-1Q46 8 39 13Q39 22 31 21Q28 29 19 25Q8 29 1 5Z',
        'M3-1Q22-31 44-31L41-13 35-4 12 0ZM3 2L35-1Q42 16 23 21Q9 22 3 2',
        'M22-21Q35-40 46-25L44-19Q36-32 22-21M15 10Q22-3 34 7L35 12Q27 3 15 10M12-13L24-10 18-7Z',
        'M4-2L27-23 22-22M2 1L40-2 33-4M11 1L31-11 21-9M7 3L16 22 12 4',
        'M14-14L19-23 27-16ZM32-7L38-12 36-6ZM10 10L17 19 11 16Z'
      ],
      kite:[
        'M1-2Q15-36 43-34Q63-29 38-2Q41 27 20 26Q4 25 1 4Z',
        'M3-1Q17-32 41-31Q55-26 34-4ZM3 2L35-2Q35 23 19 22Q6 20 3 2',
        'M39-30L47-29 48-25ZM12-9L25-25 22-17ZM11 4L25 8 13 9Z',
        'M5 0L38-30 31-27M5 0L47-22 43-25M7 0L44-14 37-15M1 2L39-1 31-4M6 3L13 22 11 4M9 3L24 23 15 4M14 2L33 15 25 4',
        'M18-21L26-27 27-16ZM30-28L39-32 34-21ZM46-27L38-19 48-20ZM43-15L29-12 40-10ZM33-8L22-5 29-3ZM21 23L16 13 26 22ZM31 20L24 9 35 13Z'
      ],
      emerald:[
        'M1-2Q19-31 53-40L48-22 50-15 42-4Q45 6 38 9L33 16Q41 39 35 38L26 21Q9 29 1 3Z',
        'M6-6Q22-29 47-35L31-19 22 0 11 1 26-20ZM6 16L24 1 36-3Q32 12 11 20Z',
        'M13-14L35-30 26-21ZM25-13L34-21 29-14ZM9 17L19 8 15 15ZM30 20L36 35 34 26Z',
        'M9-2L38-24 34-23M12 0L33-13 29-12M5 2L28-5 25-6M6 3L17 18 10 3M11 2L25 14 16 2M22 1L32 8 29 1',
        'M23 16L29 12 26 18ZM32 11L38 5 36 11ZM11 21L17 18 15 22Z'
      ],
      admiral:[
        'M1 0Q19-33 48-36Q56-32 52-24Q55-16 47-13L40-2Q45 10 36 16Q33 25 24 24Q8 29 1 4Z',
        'M15-17L26-26Q28-13 40-5L32 0Q23-4 15-17M5 9Q20 24 39 1Q33 31 11 19Z',
        'M29-25L42-31 38-24 32-21ZM38-18L47-25 45-19ZM42-13L48-16 46-12ZM11 19L16 21 13 22Z',
        'M6-1L33-25 29-24M11 0L38-16 34-16M8 2L42-8 35-8M10 2L27 24 24 15M19 0L36 14 34 9',
        'M13-11L19-16 17-11ZM33-5L37-10 37-6ZM17 21L26 20 22 23Z'
      ],
      orange:[
        'M1 0C14-31 51-48 52-25Q52-11 37-1Q43 24 20 25Q5 24 1 4Z',
        'M19-25Q38-41 48-28Q52-21 40-10Q32-23 19-25Z',
        'M3-1Q12-18 23-26L31-20 39-9 31-3ZM3 2L34-1Q37 19 20 21Q8 21 3 2',
        'M5-2L37-29 34-28M10 0L49-22 43-21M4 1L39-3 27-3M8 3L25 20 21 12M15 2L34 12 26 5',
        'M18-14L23-20 26-15 20-12ZM10 11L16 14 18 10 21 16 27 13 23 20 14 18Z'
      ],
      zebra:[
        'M1-1Q22-32 49-39Q62-34 45-16L37-10Q37 16 17 21Q5 23 1 3Z',
        'M3-2L33-30 26-19ZM7 0L32-17 29-10ZM32-23L42-34 39-24ZM5 3L34-6 31 0 11 6ZM10 10Q19 16 31 4L26 12 16 17Z',
        'M40-19L48-33 51-32 46-23ZM14-5L32-14 29-12ZM10 3L23 0 19 3Z',
        'M12-9L48-34 47-36M13-3L40-19 39-20M8 2L16 10 12 1M14 0L26 13 23 3',
        'M8 6L15 7 11 9ZM17 7L24 5 21 9Z'
      ],
      luna:[
        'M1-1Q19-40 53-36Q45-27 45-11L39-2Q43 14 26 21Q21 38 40 30Q32 48 21 32L13 21Q2 16 1 4Z',
        'M3 0Q21-33 48-34L41-19 40-7 35-1ZM3 2L36 0Q39 12 24 19Q20 36 33 34Q25 39 20 27L13 18Q5 14 3 2',
        'M7-7Q26-34 44-32L26-24ZM9 5L24 14 20 9ZM21 28L25 35 22 30Z',
        'M6-1L37-25 29-21M6 0L43-13 34-12M4 2L39 0 30-2M7 2L20 23 12 4M10 2L33 14 22 4',
        'M3-5Q23-38 51-36Q27-36 3-5'
      ]
    };
    function companion(i,[x,y,w,angle],kind,paint) {
      const [silhouette,scales,marks,veins,jewels]=miniatures[kind];
      const close=w>=16, middle=w>=10 && i<9;
      const [ice,,base,,tip]=colours[kind];
      const darkEdge=kind==='luna'?'#582843':'#0a112c';
      const fold=[1,.9,.75,1,.67,.84,1,.62][i%8];
      const side=(d,k)=>{
        let horizontal=false;
        return d.replace(/-?\d+/g,n=>(horizontal=!horizontal)?Math.round(k*n):n).replaceAll(' -','-');
      };
      const both=d=>side(d,angle<0?fold:1)+side(d,angle<0?-1:-fold);
      const pair=(fill,d,o)=>p(fill,both(d),o);
      const rings=(colour,r,d)=>s(colour,r,both(d).replace(/M[-\d ]+/g,'$&v0'));
      const eye=kind==='peacock'?'M35-20M24 12':kind==='luna'?'M29-10M23 12':
        kind==='ulysses'||kind==='emerald'?'M22 18':'';
      const veinColour=kind==='luna'?'#307367':darkEdge;
      const flecks={ulysses:'#ff8847',emerald:'#ff9238',peacock:'#ffcc4b',kite:darkEdge,
        admiral:'#89dfff',orange:'#57604d',zebra:'#ff4b32',luna:'#bf4870'};
      // At a distance the coloured bands and the silhouette do most of
      // the work. Keep high-contrast marks in place of hairline veins.
      const glints={
        ulysses:'M32-23L46-33 40-21ZM17 17L26 13 23 19Z',
        monarch:'M32-23L44-32 40-23ZM40-18L48-23 44-15Z',
        morpho:'M6-5L34-28 23-14ZM12 6L23 16 21 8Z',
        emerald:'M22-17L43-33 32-21ZM13 15L24 5 22 12Z',
        admiral:'M28-24L44-31 37-21ZM38-17L47-24 45-17Z',
        zebra:'M40-19L48-33 51-32 46-23Z',
        luna:'M8-7L33-28 24-15Z'
      };
      const body=p(darkEdge,both(silhouette)+(middle?'':'M0-8L4 0 0 16-4 0Z'))+
        pair(paint || base,scales)+
        (!middle?
          pair(kind==='kite'?darkEdge:'#fffcec',kind==='kite'?'M5 0L37-31 27-26M9 0L47-19 39-21M7 2L22 23 15 5':glints[kind]||marks)+
          (kind==='peacock'?rings(darkEdge,13,eye)+rings('#4addff',7,eye):kind==='luna'?rings(darkEdge,7,eye):''):
        pair('#fffcec',marks)+
        pair(veinColour,veins,['morpho','orange','luna'].includes(kind) ? .54 : 1)+
        (close||kind==='kite'||kind==='emerald'?pair(flecks[kind]||ice,jewels):'')+
        (eye?(close?rings('#ffdc81',kind==='peacock'?16:10,eye):'')+
          rings(darkEdge,kind==='peacock'?13:8,eye)+
          rings(kind==='luna'?ice:'#39afff',kind==='peacock'?8:4,eye)+
          (close?rings(kind==='peacock'?darkEdge:'#fff',kind==='peacock'?4:2,eye):''):'')+
        (close?s(kind==='emerald'?tip:'#ffffec',2.1,both(kind==='zebra'?'M50-31Q44-16 24-10M14 19Q31 17 34 1':
          kind==='luna'?'M44-29L42-6M11 16L19 21':'M48-30Q52-18 39-6M14 22Q30 27 39 6'),'1 5'):'')+
        p(darkEdge,'M0-8Q5-8 2-4Q5 3 0 17Q-4 5-2-4Q-5-8 0-8')+
          s(darkEdge,1.4,'M0-5Q-2-14-9-17M0-5Q2-14 9-17')+
          (close?s(ice,1.6,'M0-4V3M0 6V7M0 10V11')+s(darkEdge,2.5,'M-9-17v0M9-17v0'):''));
      // Anchors are in frame percentages. Half-height is bounded so the
      // nearest wings clear the frame even in a shallow panoramic room.
      const h=Math.min(2*w,2*y,200-2*y);
      const shift=i%2?-1:1;
      const wings=pose('rotate('+angle+')',body);
      const at=(left,top,width,height)=>'<svg x="'+left+'%" y="'+top+'%" width="'+width+'%" height="'+height+
        '%" viewBox="-72 -72 144 144">'+wings+'</svg>';
      const image=at(x-w/2,y-h/2,w,h);
      const fixed=middle?pose('translate('+shift*(close?3:1)+')',image):image;
      // Random positions use whole percentages and no pixel offsets. Allow
      // two digits per coordinate so a new arrangement fits the same budget.
      return {fixed,at,cost:Math.max(fixed.length,at(99,99,99,99).length)};
    }
    const bird=b.bird?layer(80,35,19,27,'-81 -66 162 132',-3,
      p(ink,'M-79-5L-37-9Q-25-29-5-9Q20-58 32-62Q31-17 15-3Q43-37 72-32Q60-2 17 9L63 40 41 35 47 46 5 22Q-32 25-34-5Z')+
      p(lime,'M-35-9Q-29-21-12-13L-1-7Q-20-12-21 1ZM-3-4Q7-31 29-54L9-12 22-27 12-5 9-1Z')+
      p('#06d6ce','M0 4Q34-28 66-30L22-7 57-19 23 2 5 8 33 30 0 17Z')+
      p(white,'M-26 6L-6 0 4 18Q-13 22-26 6')+p('#ff416c','M-34-6Q-25-1-13-8L-24 9Z')+
      s('#fff',4,'M-25-10v0')):'';
    const bees=b.bees?[[9,56,-18],[54,82,26]].map(([x,y,a],i)=>layer(x,y,8,12,'-44 -40 88 80',i?4:-3,pose('rotate('+a+')',
      p('#fff','M-5 1Q-50-22-27-26Q-12-27-5 1Q-5-36 8-26Q21-17-5 1',.91)+
      p(ink,'M-30 2Q-12-12 4-3Q21-9 20 6Q19 16 6 11Q-13 23-30 2')+
      s('#ffce38',6,'M-16 1v8M-5-2v14')))).join(''):'';
    const fire=b.fireflies?[[4,61],[25,72],[34,89],[46,78],[62,69],[76,64],[82,39],[94,64]].map(([x,y])=>
      '<svg x="'+(x-4)+'%" y="'+(y-6)+'%" width="8%" height="12%" viewBox="-100 -100 200 200">'+
      '<circle r="100" fill="url(#fly)"/><circle r="13" fill="#fffed8"/></svg>').join(''):'';
    const motes=b.pollen?wide(
      p(white,'M70 155l4 11 10 4-10 3-4 11-3-11-10-3 10-4ZM423 56l3 12 9 4-9 3-3 10-3-10-8-3 8-4ZM843 55l4 12 10 3-10 3-4 13-3-13-9-3 9-3ZM228 317l4 12 8 3-8 2-4 12-3-12-8-2 8-3ZM752 338l3 12 10 4-10 3-3 12-4-12-8-3 8-4ZM514 478l3 12 11 3-11 4-3 11-4-11-10-4 10-3Z')+
      s(white,5,'M85 202v0M37 260v0M437 91v0M469 110v0M916 62v0M815 110v0M144 319v0M31 296v0M244 310v0M359 427v0M455 439v0M620 409v0M703 362v0M821 226v0M970 282v0M341 480v0'))+
      '<g fill="'+white+'" opacity=".23">'+
      [[12,41],[5,36],[21,63],[92,32],[84,45],[72,71],[48,76],[4,52],[96,38],[76,67],[30,71]].map(([x,y],i)=>
        '<circle cx="'+x+'%" cy="'+y+'%" r="'+(i<7?1:1.8)+'%"/>').join('')+'</g>':'';
    const back=heavens+mountains+woods+banks+meadow+planting+motes;
    const front=bird+bees+fire+hero+wide(p('url(#edge)','M0 557H1000V600H0Z'));
    const scene=(dyes,company)=>responsiveSvg('<defs>'+paints+dyes+
      '</defs><g fill="none" stroke-linecap="round" stroke-linejoin="round">'+back+company+front+'</g>');

    // The SVG contains only ASCII. Count each complete insect, including
    // the first use of a shared wing gradient, against the remaining bytes.
    // Only the visible flight is emitted. A longer message never changes the
    // stored request, so shortening the greeting brings its visitors back.
    const types=visitorMixes[b.visitors] || [b.visitors];
    const positions=hero?borderFlight:openFlight;
    const requested=b.flight==='max'?positions.length:flightCounts[b.flight];
    const nextBox=b.placement?butterflyPlacement(b):null;
    const used=new Set();
    let space=budget-scene('','').length, capacity=0, dyes='', company='';
    for (const position of positions) {
      const [x,y,w]=position;
      if (b.bird && x>=79 && y>=34 && y<=62) continue;
      if (b.bees && ((Math.abs(x-13)<6 && Math.abs(y-62)<7) ||
          (Math.abs(x-58)<6 && Math.abs(y-88)<6))) continue;
      const kind=types[capacity%types.length], id='v'+kind;
      const [hi,shine,base,low,tip]=colours[kind];
      const lit=w>=12;
      const extra=lit&&!used.has(kind)?vert(id,-38,25,[0,hi],[25,tint(shine,.08)],
        [50,base],[66,low],[100,tip]):'';
      const guest=companion(capacity,position,kind,lit?'url(#'+id+')':'');
      space-=extra.length+guest.cost;
      if (space<0) break;
      const box=nextBox?.(w);
      if (nextBox && !box) break;
      if (lit) used.add(kind);
      if (capacity<requested) {
        dyes+=extra;
        company=(box?guest.at(...box):guest.fixed)+company;
      }
      capacity++;
    }
    return {svg:scene(dyes,company),capacity,count:Math.min(requested,capacity)};
  }

  function woodColours(background, accent) {
    const tint = accentTints(accent);
    const paper = contrastShadow(background) === 'dark';
    return {
      bark:tint(-56,10,42), plum:tint(-42,19,84), wine:tint(-32,26,141),
      red:tint(-21,36,210), flame:tint(-9,28), rust:tint(-7,46,190),
      amber:tint(6,36), gold:tint(19,61), honey:tint(21,154), cream:tint(22,218),
      title:paper ? tint(-24,10,73) : tint(16,183),
      label:paper ? tint(-16,15,104) : tint(10,119),
      signoff:paper ? tint(-33,18,96) : tint(-6,144)
    };
  }

  const autumnOptions = {
    fox:{curious:'Head tilt',watch:'On watch',doze:'Sleepy smile',curl:'Curled up',none:'Open clearing'},
    coat:{red:'Red fox',gold:'Honey gold',snow:'Arctic white',silver:'Silver fox',black:'Midnight',palette:'Palette accent'},
    scarf:{none:'No scarf',red:'Cranberry',blue:'Cornflower',green:'Evergreen',gold:'Marigold',palette:'Palette accent'},
    light:{gold:'Golden hour',mist:'Cool morning',dusk:'Rose sunset',blue:'Blue hour',moon:'Moonlight'},
    grove:{mixed:'Mixed woods',maple:'Red maples',birch:'Golden birches',pine:'Evergreens'},
    trail:{path:'Winding trail',water:'Woodland brook',moss:'Mossy glade'},
    fall:{still:'None',few:'A few',many:'A flurry'},
    floor:{caps:'Fly agarics',bells:'Glowcaps',gold:'Chanterelles',berry:'Rowan berries',fern:'Ferns',aster:'Purple asters',grass:'Just grass'}
  };

  function autumnSettings(design) {
    function choice(key,fallback,options=key) {
      const value=design?.[key];
      return typeof value==='string' && Object.hasOwn(autumnOptions[options],value) ? value : fallback;
    }
    return {
      // A saved log meant a scene without a fox. Keep the rest of that scene.
      fox:design?.fox==='log'?'none':choice('fox','none'),
      coat:choice('coat','red'),scarf:choice('scarf','none'),light:choice('light','gold'),
      grove:choice('grove','mixed'),trail:choice('trail','path'),fall:choice('fall','few'),
      left:choice('left','caps','floor'),right:choice('right','fern','floor'),
      beams:design?.beams!==false,mist:design?.mist!==false,owl:design?.owl===true,
      hare:design?.hare===true,fireflies:design?.fireflies===true
    };
  }

  // The outer SVG has no viewBox. Shifting a nested viewport here adds
  // native pixels to its percentage anchor, so two layers can change their
  // overlap even when the room keeps exactly the same aspect ratio.
  function woodShift(x,y,body) {
    return `<g transform="translate(${x}${y ? ' '+y : ''})">${body}</g>`;
  }

  // The editable forest has its own drawing. Keep the poster lettering and
  // the archived 902 illustration on the original palette ramp.
  function autumnForest(background,accent,panel,a) {
    const colours=woodColours(background,accent);
    const light={
      mist:['#182039','#303451','#554363','#aa5463','#e18565','#bb755b','#f4bd78','#ffe39e','#fff2ce','#fffee6'],
      dusk:['#200e2b','#491135','#7f1f47','#c92a50','#fa595a','#c44757','#ff8562','#ffb261','#ffdb92','#ffefcc'],
      blue:['#100e32','#242051','#382976','#4b4baf','#796bdb','#6358a3','#a288e1','#f7a1a4','#ffccac','#fff0dc'],
      moon:['#07102a','#101943','#172c60','#204386','#3976b7','#296393','#46a2c9','#80d5e2','#9de9f6','#e0ffff']
    }[a.light];
    if (light) {
      ['bark','plum','wine','red','flame','rust','amber','gold','honey','cream'].forEach((key,i)=>{
        colours[key]=mixColor(colours[key],light[i],.9);
      });
    }
    const {bark,plum,wine,red,flame,rust,amber,gold,honey,cream}=colours;
    const birch=a.grove==='birch',pine=a.grove==='pine',moon=a.light==='moon';
    const water=a.trail==='water',moss=a.trail==='moss',morning=a.light==='mist';
    const [low,leaf,edge,bright]={
      mixed:[wine,red,flame,amber],maple:[plum,wine,red,flame],birch:[rust,amber,gold,honey],
      pine:['#0d333e','#115052',mixColor('#23906a',amber,.25),mixColor('#82af55',honey,.3)]
    }[a.grove];
    const path=(fill,d,o)=>'<path fill="'+fill+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>';
    const plane=(x,y,w,h,box,dx,dy,body,fit='none')=>
      woodShift(dx,dy,viewport(x,y,w,h,box,fit,body));
    const vertical=(id,y,end,...stops)=>gradient(id,0,y,0,end,stops);
    const spray=(colour,shape,points)=>path(colour,points.map(([x,y])=>'M'+x+' '+y+shape).join(''));
    const grass=mixColor('#347653',plum,.29);
    const paints=
      vertical('air',0,395,[0,morning?'#659bb4':mixColor(rust,panel,.3)],[44,morning?'#9ad7df':amber],[100,gold])+
      vertical('far',0,397,[0,morning?'#3f7085':wine],[68,rust],[100,amber])+
      vertical('wood',0,456,[0,plum],[55,birch?cream:wine],[100,birch?rust:flame])+
      vertical('bark',0,484,[0,plum],[45,birch?cream:plum],[82,birch?honey:bark],[100,bark])+
      vertical('earth',373,688,[0,gold],[19,moss?'#bbcb4f':amber],[41,moss?grass:red],[65,moss?'#1b4844':wine],[100,bark])+
      (moss?'':vertical('trail',380,710,[0,cream],[25,water?'#9ffbff':honey],[60,water?'#35becd':gold],[100,water?'#144b79':red]))+
      (a.beams?vertical('shaft',139,532,[0,honey,0],[59,cream,.47],[100,honey,0]):'')+
      glow('halo',cream)+glow('sun',honey);

    // Fine trunks on the far ridge recede into a pocket of light. Lower
    // saplings break the skyline between the two sides of the wood.
    const sky=viewport(0,0,100,100,'0 0 1000 700','none',
      path('url(#air)','M0 0H1000V700H0Z')+haze('sun',430,161,268,341,.76));
    const ridge=plane(-3,0,106,60,'-30 0 1060 420',-4,0,
      path('url(#far)','M115 0h23l23 357h-19zM182 0h14l3 132 46-59-45 75 10 225h-21zM260 0h10l-7 161 35-36-35 51-4 193h-14l13-160-33-50 34 42zM296 0h14l-2 94 25-28-26 43 15 270h-19zM335 0h5l-2 229 35-18-35 27 8 143h-9l-7-212-32-49 32 40zM374 377l6-87-21-49 23 39 7-57-1 152zM406 380l1-61-17-29 18 21 3-72 3 54 23-31-23 42v77zM451 380l-3-115 9 112zM473 373l10-169 3 81 21-25-21 34-3 79zM511 0h6l-3 140 27-39-27 52 8 220h-9zM556 0h16l-4 155 46-45-47 64-10 201h-19l19-148-28-44 28 32zM613 0h9l18 363h-19zM684 0h20l-35 363h-17zM739 0h14l10 126 43-52-42 67 1 214h-23z',.55)+
      path('url(#far)','M0 324l141-51 82 17 44 32 20-4 22 13 15-5 20 11 23 1 12 10 15-3 23 14 24-8 9 3 16-12 18 3 9-10 22 4 25-18 38 1 28-24 22 1 48-24 155 15 169-49v179H0Z',.65)+
      path(gold,'M0 320l155-19 89 17 84 32 19 4-4-17 10 6 9-23 7 16 6-3-1 11 8 1-4 10 16 9 26-3 18 8 7-11 10 5 12-19 9 4-1-11 16 8 7-22 26 18 10-14 16 3 37-27 22 8 143-41 237 43v100H0Z'));
    const firs=pine?
      spray(leaf,'l-16 38 8-3-22 32 11-4-22 34 14-7-25 35 21-6-29 41 56-13v19h8v-19l59 13-32-37 17 6-29-42 14 6-23-38 14 7-21-30 11 3Z',[[134,181],[273,216],[571,202],[709,139]])+
      spray(edge,'l-18 45 10-6-21 33 24-15-5 16 17-14 10 3-23-33 15 5Z',[[134,181],[273,216],[571,202],[709,139]]):
      path(rust,'M353 297l15-16 9 6 14-9 17 13-15-2 7 10-32-4-9 7ZM457 280l25-17 21 15-14-1 5 9-17-5-16 9ZM381 341l15-18 24 7-10 7Z',.36);
    const distant=plane(-4,0,108,63,'-40 0 1080 441',6,0,
      path('url(#far)','M40 0h44l31 373H68ZM164 0h23l-12 99 9 144 38-56-37 74 13 133h-44l14-61-4-155-49-63 50 44zM237 0h14l-13 170 47-67-14-49 18 42 41-41-88 131-12 143 9 53h-40l16-44 10-197-33-45 35 28zM304 0h10l-11 122 8 102 35-29-33 43 4 114 13 40h-39l13-42-4-82-30-44 30 31-7-110zM542 0h13l-18 108 36-50-37 68-6 92-4 125 17 40h-41l12-41 5-99-37-38 38 25zM608 0h28l-22 101-3 121 35-43 22-62-12 54 28-21-73 88-5 109 23 43h-61l22-52 8-167-51-55 52 39zM707 0h36l-25 131 20 234h-60l22-124-48-39 49 27zM815 0h28l27 355h-53z')+
      path(pine?leaf:edge,'M-40 0H384l-12 13-31 6 8 7-17 8 26 13-17 1 6 9-16-2 5 16-12-4-8 15-8-9-19 9 7 8-17 9 17 6-28 11 4 11-14-6 1 12-20-7-17 12 4-16-20 7-6-23-240 96ZM495 0h545v230L729 120l-32 6 9-18-16 8 2-17-35 4 4-14-20 8-15-14-24 16-2-9-26 1 5-11-24-4 14-12-26-11-6 9-23-5 8-21-22 4 12-16-20 3Z')+
      path(pine?bright:gold,'M246 109l19-15 5 8 39-15-10 13 23 6-17 7 12 12-23-1-7 14-14-11-9 5 7-13ZM515 52l29-18-4 15 17-5 20 18-25-2 4 13-14-5-17 10 2-13-19 3ZM590 114l31-19 31 10-15 10 9 12-23-3-11 15-5-13-26 2Z')+
      firs+path(moss?grass:rust,'M-40 297l98-16 92 21 16 15 33-2 30 22 18-5 48 17 19-5 23 17 16-3 22 15 60 11 62-12 48-28 19 9 28-25 22 2 13-18 21 6 14-17 76-23 302 3v160H-40Z'));
    // Keep the corona, the disc and the vanishing point of every ray on
    // the same axis. Mist hangs lower, across the foot of the distant hill.
    const sun=viewport(31,1,24,34,'0 0 180 180','xMidYMid meet',
      '<circle cx="90" cy="90" r="50" fill="'+(moon?'#edffff':'#fffdee')+'"/>'+
      '<circle cx="90" cy="90" r="58" fill="none" stroke="'+cream+'" opacity=".72"/>'+
      (moon?path('#b3e7ee','M46 66q3 46 47 71-66-8-47-71M95 59l8-10 19 12-8 9Z'):''));
    const sunlight=woodShift(2,0,viewport(0,0,100,100,'0 0 1000 700','none',
      haze('sun',430,152,172,207,.7)+haze('halo',430,126,144,148,.72)+
      (a.mist?haze('sun',430,341,292,98,.82)+haze('halo',430,360,132,55,.62):'')+
      (a.beams?path('url(#shaft)','M426 119L-45 542H67ZM427 122L139 540H181ZM430 126L274 540H352ZM430 126L466 536H509ZM430 125L633 536H698ZM434 123L816 535H910Z') : ''))+sun);

    // Both edges use the same depths at every control point. The gaps
    // increase towards the viewer, even on the inside of the hairpin.
    const walk='M419 380C376 387 352 392 359 405C366 419 456 419 455 437C454 461 228 468 235 520C243 579 357 610 352 653Q349 683 180 732H688Q699 683 656 653C599 610 409 579 367 520C331 468 523 461 512 437C501 419 405 419 389 405C375 392 393 387 431 380Z';
    const clearing=moss?
      path(honey,'M312 400l85-11-33 13 148-12-117 40 16-14-122 33 69-40ZM272 489l83-42-28 27 119-27-102 64 13-22ZM356 583l53-46-14 26 54-8-88 42Z',.48)+
      path(grass,'M222 481l53 5-14-28 27 25 8-16 5 18 31-7-24 13ZM323 560l38 2-15-30 27 25 14-34-3 35 37-19-17 26Z'):
      path('url(#trail)',walk)+
      path(cream,'M409 387q-66 14 16 28-111-12-16-28M451 423q81 14-33 37 82-22 33-37M370 463C255 497 282 528 326 575Q164 497 370 463M319 570q158 62 174 91-68-49-174-91',.64)+
      (water?
        path(cream,'M415 437h65l-38 4ZM326 484h39l-25 4ZM265 514h76l-49 6ZM282 535h71l-27 5ZM358 569h61l-19 5ZM352 599h103l-56 6ZM455 621h103l-56 8ZM389 664h174l-76 10ZM487 686h152l-82 7Z'):
        path(flame,'M239 500l78-13-49 16 44 1-73 11ZM255 552l115 30-60-5ZM356 645l80 8-62 12-35-6ZM444 574l26-6 81 27-98-11 35-2ZM293 699l217-20-93 21-15-9Z',.4));
    // The water stretches with the banks. Give the crossing its own
    // scale, with the same horizontal displacement as the water.
    const stones=water?plane(30,79,30,19,'316 570 300 100',12,0,
      path(plum,'M322 597l22-19 33 1 17 19-49 4ZM399 624l23-29 55 3 16 27-66 7ZM506 656l20-34 60 2 29 30-55 9Z')+
      path(honey,'M331 588l14-12 32 1 10 9-29 5ZM411 609l13-15 51 2 9 14-61 3ZM518 637l12-17 53 2 17 14-47 6Z'),'xMidYMid meet'):'';
    const land=plane(-10,0,116,100,'-84 0 1160 700',12,0,
      path('url(#earth)','M-100 304Q120 313 269 367L308 364Q370 379 432 379Q498 380 612 340L669 336Q910 249 1100 268V700H-100Z')+
      path(moss?grass:flame,'M-100 361l185-46 81 46-50-6 137 43-33-2 63 29-101-11 134 55-198-48ZM1100 340l-183-39-156 44 37 5-140 45 48-28-195 87 142-32-77 31 280-24Z')+
      path(moss?grass:wine,'M-100 393l200-6 84 34 49-2 93 44-164-26 33 18 79 22-74 51 96 47-17 6 175 89-239-39-282 33ZM1100 378L860 352 701 407 674 404 501 466 614 446 425 519 556 573 494 572 786 689 1100 654Z')+
      path(plum,'M-100 425l278 40 85 45-110-17 175 99-38-3 118 54-214-1-264 58ZM1100 393l-301 45-58 29-95 8-176 73 118 72 302 80h210Z')+
      path(bark,'M-100 487l243 45 165 85-34 6 88 48-82 29H-100ZM1100 504l-226-10-90 32-108 20-108 24 82 42 66 88h384Z')+
      clearing+
      path(moss?grass:plum,'M-65 369l215 23 84 49L129 423ZM149 397l79 1 106 33-36-3 40 19ZM584 386l138-31-148 63 19-17-108 22ZM604 453l74-28-180 77 23-17-136 23Z',.35)+
      path(honey,'M242 385l106 15-69-4ZM380 421l42 7-64-3ZM527 395l71-19-47 18ZM362 443l62-6-45 8ZM165 445l110 17-89-9ZM416 477l62-10-18 7ZM472 537l49-22-39 28Z',.78));

    // A lower stand grows from the slope on each side. Its scale follows
    // the available height in wide rooms. The trunks extend past the top
    // of the viewBox to keep growing into the canopy in a tall room.
    function copse(right) {
      const timber=right?
        'M109-980l28 900-13 211 20 104 25-42 7-86 3 77 36-33-69 106 7 109 24 35 68 25-104-8-52 16 33-37 3-97-48-100-70-43 70 27-35-66 68 86 12-48-44-133 28 35 7-80Z':
        'M178-980l50 809-32 293 15 118 54-68 2-61 10 52 64-32-62 46-67 84 5 100 19 40 54 24-73-12 23 27-68-17-95 7 87-37 26-44-3-169-58-83-48-20 54 8-22-66 65 118 6-132-32-57 34 36Z';
      const bough=path('url(#wood)',timber)+path(birch?bark:amber,right?
        'M127 388l7-126-52-71 36 77-5 107-21 46ZM122 137l-14 70 10 25Z':
        'M214 257l-13 78 6 59-27 18 37-9-6-47ZM194 253l55-57-42 62Z');
      const leaves=pine?
        path(leaf,'M181 14l-35 65 22-6-72 67 38-8-59 68 48-17-88 96 66-21-37 45 119-51 91 47-21-25 72 11-83-84 31 9-57-74 52 12-57-57 13 3Z')+
        path(bright,'M122 178l68-61 42 45-48-18 8 16-35 2 5-10ZM79 260l77-68-17 27 60-11-34 20 9-13Z'):
        path(edge,'M16 93l27-37 49 2-8-12 30 3-9-25 33 7 4-29 27 13 46-21 10 21 41-3-4 11 29 4-6 10 29 21-13 1 20 23-16 2 32 34-27-10 3 16-27-6 9 20-34-6-15 12-30-9-45 47-11-29-32 14-31-13-81 58Z')+
        path(bright,'M94 61l58-23-7 11 32 4-16 10 12 8-50-3 8 11ZM199 33l31-10 23 11-29-1 5 8ZM56 113l38 12-3-14 24 11 21-6-10 21 41 9-11 15 25 26-17-5-1 21-17-12-22 26-7-16-27 13 9-21-34 5 5-17-34 8 16-26-27-4ZM210 107l37-17 3 13 32 7-15 9 36 5-16 12 26 14-24 1 10 15-41-7-13 14-15-5-22 15 2-29-23-1 25-19-17-7Z')+
        path(gold,'M274 163l31-15-7 13 36-2-9 10 24 5-15 7 12 8-33-3 4 14-22-12-18 6 8-21-14 1ZM119 216l17-14 27 2-10 10-10-1-2 16-14-6-17 7Z');
      return right?
        plane(56,0,44,63,'0 0 370 440',-15,0,bough+'<g transform="translate(370) scale(-1 1)">'+leaves+'</g>','xMaxYMax meet'):
        plane(0,0,37,65,'0 0 370 445',19,0,bough+leaves,'xMinYMax meet');
    }

    // The lip of the slope follows the path. Jagged clumps nearer the
    // viewer move across it, picking up flecks of the light behind them.
    const thicket=plane(-15,0,123,100,'-150 0 1230 700',23,0,
      path(moss?grass:edge,'M-150 259l110 26-6-22q27 3 40 36l5-23 35 30-1-16q39 3 41 26l31-13-2 21 26-4 11 14q0-19 33-17l-9 21 34-1 11 23 26-15 13 15 18-8 16 18 16-7 18 15 44 7-90 7-51-15-48 11-290-31ZM531 384l34-18-4-16 17 5 15-27 30 2 15-27 23 15 17-25 5 13 38-28 27 17 35-22 4 17 63-40-4 18 48-27 1 11 185-48v96l-257 35-79-5-68 20-75 5Z')+
      path(moss?grass:low,'M-150 308l129 3 21 28 27-12 15 27 52-6-6 9 25 6 12-17 21 22 8-6 23 17-7 3 34 9-34 9 45 15-88-12-38 9-216-37ZM688 364l77-29 15 4 22-26 27 7 8-27 34-2-4-18 30 15 33-22 3 7 25-36 41 9 81-50v137l-153 24-36-14-90 36 4-15Z')+
      path(moss?honey:bright,'M38 310l9-13 21 17 8-5 17 24-30-11-13 9-19-9ZM123 338l18-16 30 9-10 4 19 9-31-3-10 9ZM229 366l19-13 8 13 29 7-52 1ZM885 271l37-15-10 21 27-5-21 24-11-16-31 5ZM727 310l20-26 22 19-13-1-10 11Z'));
    // Each near tree is a single piece from its root fan to the fork.
    // The root shadows, the illuminated cambium and the scars on the
    // birches travel with the wood. Extend the bank past the outer edge.
    function tree(right) {
      const base=path('url(#bark)',right?
        'M-260 0H97Q118 122 88 205L157 140 178 57 175 125 260 85 173 151 97 250 111 329 109 383Q124 440 193 474L152 465 152 496 94 462 49 479 79 450-260 536V311L12 359 40 336 60 226-23 94Z':
        'M-245 20L3 197 9 272Q39 329 58 318L49 227 22 0H97L82 161 137 116 191 1 158 107 244 65 142 140 82 209 92 287 81 375Q82 418 121 442L187 466 148 472 112 460 122 491 62 471-13 510-245 543V448L12 416 40 375-9 319-245 227Z');
      const facet=path(birch?rust:wine,right?
        'M71 42l19 126-20 78-12 109-12 11 17-149-20-67 29 19ZM72 423l-85 46 41-39 50-17-7-27 22-44 1 97 43 20-38-8-36 15Z':
        'M47 0l30 127-14 86 12 59-14-22 5 69-12-90ZM-20 464l64-37 22-79 6 79 27 12-42-1ZM-30 277l62 62-42-24Z')+
        path(birch?cream:flame,right?
          'M96 248l62-89-55 91 6 67ZM106 331q-8 83 44 117l74 25-65-15-36-7-27-40Z':
          'M94 17L83 158l49-41-56 65ZM138 145l-59 67 6 42-15-47ZM85 303l-13 93 24 43 84 25-59-24-36-45Z')+
        path(birch?plum:bark,right?
          'M77 184l9-88 1 58ZM71 326q22-77 26-9l-13 32 7-35-5-8ZM76 438l18 2 15 11ZM25 114l59 131-40-62Z':
          'M34 30l16 65-2 37ZM59 116l18 69-18 17 9-21ZM73 287q21 21-5 61l-7-30 7-19 2 28ZM43 393l-18 40 31-22-9 23-56 18Z');
      const scars=!birch?'':path(plum,'M35 67l54 9-33 3M60 118l30-5-12 12M51 178l29-3-21 8M52 236l34 4-26 9M64 279l29-10-5 13M51 350l23 4-18 8M62 392l26-7-5 8');
      const roots=path(bark,'M-245 448l206 3 30-22 21 23 22-7 33 21 44-10 41 23-31-2 13 18-42-8-25 21-51-19-261 51Z')+
        path(leaf,'M88 459l21-3 45 21-32-7ZM-47 448l36-12 16 6 46-5-58 17ZM93 504l-16-17 25 12 13-5 28 19Z');
      const body=base+facet+scars+roots;
      return right?
        plane(73,0,52,80,'-120 0 520 560',-33,0,'<g transform="translate(180) scale(-1 1)">'+body+'</g>'):
        plane(-25,0,52,80,'-250 0 520 560',35,0,body);
    }

    // Centre the branches around the upper canopy. In portrait the extra
    // height above the boughs brings the leaves into view. At a fixed
    // ratio they still move farther than the trunks when the frame grows.
    const ceiling=plane(-6,0,112,100,'-60 0 1120 700',-9,-4,
      path(leaf,'M-60 0H410l-55 29 9 7-49 6 22 16-54 1 2 27-24-13-35 36-7-14-52 9-31 39-53 6-31 38-25-13-87 64ZM460 0h600v248l-53-30-17 10-60-31-16 15-13-39-49 6-28-34-21 9-57-58-17 19-36-26-25 8-34-33-50 11-11-24-56-6 16-13-52-7Z')+
      path(low,'M-60 0H340l-48 39-39-7-42 32-4-20-68 61-38-2-56 48-7-30-98 81ZM539 0h521v220l-95-45-11-40-66 16-23-68-30 12-54-21-18 16-52-52-47 14-42-25-29 9Z'));
    function overhang(right) {
      const mantle=path(plum,'M-305-258l129 93 33-19 59 64-1-49 80 71 46-19 32 48 21-19 35 51 75 4-35 24 56 8-89 46-39 46-51-17-80 68-36-22-88 35-147-18Z')+
        path(leaf,'M-300 32l130-43 83 25 33-17 22 29L4 20l-6 26 60-8-22 34 37 5-27 39 48-6-15 24 32 16-47 5 14 18-49 2 13 27-34-8-10 22-30-21-34 30-234-4Z')+
        path(edge,'M-213 145l147 22 48-10-9 14 30-5-6 17 35 9-22 6 12 17-32-3 4 10-39 11 11 15-32-5-12 24-36-45Z');
      const limb=path(bark,'M-300 316L-142 212Q-52 143 50 103L31 27l39 64 83-35 50-56-17 42 123-39-98 46 62 21-94-10-84 42 70 10 46-24-43 34-71-3-37 12-21 44 3-37Q-29 184-84 263L-300 322Z')+
        path(wine,'M-97 235Q-8 113 143 69L6 143l25-7ZM78 105l76-43 74-24-69 31Z');
      const leaves=pine?
        path(leaf,'M-74 173l61-89-6 34 70-63-3 21 93-72-30 47 63-25-20 24 93-29-59 39 88 14-55 7 15 17-68-21 15 12-67 23 26 36-58-17 7 20-53-7 15 33-47-6 14 36-70-4Z')+
        path(edge,'M0 139l52-13-12 13 40 26-46-9 9 14ZM75 103l56-31-21 23 50-15-19 17 27 8ZM178 59l57-7-13 10 49 9-51 8Z'):
        right?
        path(edge,'M29 104Q-16 94-5 57q37 9 34 47-31-7-58 20 46 6 58-20 2 39-21 57 37-4 21-57M95 72q-17-41 7-69 18 47-7 69 15-31 54-32-8 28-54 32M153 116q26-32 48-9-36 18-48 9-18-3-33 28 35-4 33-28M224 35q46-3 57-28-41 0-57 28')+
        path(bright,'M7 104q-26 8-31 42 36-9 31-42M92 76q-14-29-45-22 13 22 45 22M143 58q8-19 45-16-18 20-45 16M169 117q-1 28 31 36 1-28-31-36M180 59q32-5 34 28-25-6-34-28M240 25q-4-20-44-24 11 23 44 24'):
        path(edge,'M27 104q-27-28-56-25 22 28 56 25-17 10-24 38 27-7 24-38 41 7 56-16-40-7-56 16M113 69q-49-9-55-41 41 4 55 41-13-31 2-54 18 31-2 54 22-41 58-36-14 32-58 36M208 48q-21-26 1-51 12 25-1 51 26-25 51-9-21 13-51 9M163 118q21 17 49 5-25-18-49-5-27 2-35 30 32-4 35-30')+
        path(bright,'M-15 144q-2-38-37-49 1 31 37 49M66 95q-4-39-51-46 17 36 51 46M88 120q12 36 54 44-16-37-54-44M141 57q-41-31-7-61 11 13 7 61M172 57q30 0 40 26-27-3-40-26M222 66q34-10 63 16-37 8-63-16M271 22q20-22 61-16-18 16-61 16')+
        path(gold,'M42 119q-22 13-17 29 16-7 17-29M62 91l-31-28 19 10ZM108 80q22-15 46-4-18 12-46 4M168 118q-4 19-23 24 2-19 23-24M229 50q24-21 39-10-9 11-39 10');
      const body=mantle+limb+leaves;
      return right?
        plane(52,-5,100,46,'0 -42 680 370',-39,-6,'<g transform="translate(390) scale(-1 1)">'+body+'</g>','xMidYMid meet'):
        plane(-36,-6,68,48,'-290 -42 680 370',41,-6,body,'xMidYMid meet');
    }

    const carpet=plane(-8,0,121,100,'-80 0 1210 700',-19,0,
      spray(bright,'l12-6 16 3-18 5Z',[[21,475],[116,485],[183,445],[282,456],[320,544],[241,544],[447,494],[530,526],[368,611],[485,667],[242,626],[899,427],[796,472],[963,504],[743,611],[868,662]])+
      spray(gold,'l7-4 11 1-8 5Z',[[16,492],[170,462],[221,477],[248,451],[299,440],[341,425],[398,464],[475,448],[331,492],[302,531],[237,583],[349,598],[300,623],[405,652],[452,643],[564,682],[656,629],[737,605],[942,456],[969,471],[919,556]])+
      spray(leaf,'l15-6 20 7-19 4Z',[[28,542],[182,503],[268,470],[326,513],[430,629],[376,674],[513,686],[599,651],[748,624],[867,598],[908,479],[937,445]])+
      path(low,'M-80 555q18-71 65-43l-7-35 52 42 22-13 34 55-50-13 24 20-73-8-67 61ZM772 701q38-48 91-39l42-37 18 17 38-39-6 23 190-53 2 130Z')+
      path(bright,'M3 504q39 0 57 30-47-1-57-30M153 489q36-20 73-5-35 13-73 5M846 681q26-27 74-23-32 23-74 23M951 461q7-34 51-34-17 30-51 34')+
      path(honey,'M69 463l41 5-28 2ZM209 496l47-4-19 6ZM247 559l31 11-26-4ZM294 612l38 2-17 6ZM459 680l42-7-18 9ZM548 478l39-9-32 13ZM829 617l29-16-14 15Z'));
    // Trade the glints on the foliage for points of light in the air
    // when fireflies are present.
    const glints=a.fireflies?'':plane(-5,0,110,100,'-50 0 1100 700',-7,0,
      path(bright,'M144 321q10-28 41-21-14 25-41 21M184 299q-3-26 23-36-2 29-23 36M217 321q28-19 48-4-24 14-48 4M841 313q22-38 64-33-18 30-64 33M889 295q21-1 24 24-22-4-24-24')+
      path(gold,'M165 312q0-22-19-29-6 17 19 29M230 336q2-19 24-22-7 22-24 22M327 103q19-18 31-11-10 14-31 11M295 128q0 24-22 26 2-26 22-26M546 92q-3-18 17-23-5 21-17 23M593 116q-24 1-30-17 18-2 30 17M870 287q-2-20 16-25 0 20-16 25')+
      spray(honey,'l5-5 9 2-8 4Z',[[148,328],[202,349],[277,371],[301,323],[259,149],[305,136],[574,101],[624,135],[217,486],[365,533],[259,519],[537,652],[579,669],[488,628],[909,318],[895,337],[958,293]]));
    const motes=plane(-7,-6,114,112,'-70 -42 1140 784',-12,7,
      (a.fireflies?'':spray(cream,'l2-6 2 6-2 6Z',[[71,322],[202,184],[159,388],[320,204],[382,302],[258,320],[567,145],[511,278],[789,139],[887,339],[938,245],[99,522],[316,569],[623,617]]))+
      (a.fall==='still'?'':spray(edge,'q5-13 20-13-4 11-20 13',[[61,246],[106,403],[330,288],[310,120],[335,241],[593,78],[124,464],[273,410],[459,521],[857,259],[964,390]])+
        spray(gold,'q-16 4-22-11 13-5 22 11',[[38,385],[149,228],[245,346],[316,123],[394,269],[554,218],[744,136],[764,399],[929,344],[886,430],[520,579]])));
    function maple(x,y,size,turn,fill,dx,dy) {
      return woodShift(dx,dy,'<svg x="'+(x-size/2)+'%" y="'+(y-size)+'%" width="'+size+'%" height="'+(size*2)+'%" viewBox="-40 -40 80 80"><g transform="rotate('+turn+')">'+
        path(fill,'M0-34l5 16 7-6-4 20 18-14-2 10 11-2-9 10 6 4-17 6 4 7-19-2-21 3 4-8-16-8 7-3-6-13 13 5 2-8 11 13-3-18 5 3Z')+
        path(plum,'M0-34V7l26-25L9 6l17-6-11 10 4 7-19-2Z',.36)+
        path(honey,'M0-28L2 8 24-5 2 11Q1 26 7 34-2 29-1 12L-25-6-1 8Z')+'</g></svg>');
    }
    function smallLeaf(x,y,angle,colour,dx) {
      return woodShift(dx,0,'<svg x="'+x+'%" y="'+y+'%" width="6%" height="12%" viewBox="-18 -18 36 36">'+
        '<path fill="'+colour+'" transform="rotate('+angle+')" d="M0-17l4 13 7-6-1 6 6 1-9 6 2 5-8-2 3 10-5-9-10 2 3-5-8-5 6-1-2-8 9 6 3 8Z"/></svg>');
    }
    const drifting=a.fall==='still'?'':maple(24,40,8,-46,flame,21,-4)+maple(47,89,8,-71,red,-30,4)+
      maple(97,49,7,74,amber,-17,4)+(a.fall==='many'?
        smallLeaf(28,55,122,amber,-8)+smallLeaf(83,10,155,red,14)+smallLeaf(6,45,-107,edge,-7):'');
    const woods=sky+ridge+distant+land+stones+thicket+copse(false)+copse(true)+glints+sunlight+
      tree(false)+tree(true)+ceiling+overhang(false)+overhang(true)+carpet+motes;
    return {colours,paints,woods,drifting};
  }

  // The fox sits just to the right of the sunlit bend. Give each visitor
  // and each planting its own proportional viewport on the forest floor.
  function autumnWoods(bg,accent,panel,design) {
    const a=autumnSettings(design);
    const p=(fill,d,o)=>'<path fill="'+fill+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>';
    const line=(stroke,width,d)=>'<path fill="none" stroke="'+stroke+'" stroke-width="'+width+'" d="'+d+'"/>';
    const group=(transform,body)=>'<g transform="'+transform+'">'+body+'</g>';
    const move=(x,y,body)=>group('translate('+x+' '+y+')',body);
    const layer=(x,y,w,h,box,dx,body,fit='xMidYMid meet',dy=0)=>woodShift(dx,dy,viewport(x,y,w,h,box,fit,body));
    const vert=(id,y,end,...colors)=>gradient(id,0,y,0,end,colors);
    const tint=(c,n=.2)=>mixColor(c,accent,n);
    const dark=a.light==='moon'||a.light==='blue';
    const grove=autumnForest(bg,accent,panel,a);
    const {colours}=grove;
    let paints=grove.paints;
    const ink=mixColor('#140f25',bg,.09),cream=dark?'#fdfbde':'#fff8d6';
    const [fern,grass]={
      gold:['#18605c','#a9c640'],mist:['#147472','#d2ed64'],dusk:['#295064','#eaa74b'],
      blue:['#175777','#52d2b8'],moon:['#104968','#41cbce']
    }[a.light];
    const green=mixColor(tint(fern,.15),panel,.1),lime=tint(grass),cedar=mixColor(fern,colours.plum,.68),moss=mixColor(green,lime,.43);
    function fox() {
      if (a.fox==='none') return '';
      const curled=a.fox==='curl', dozing=a.fox==='doze'||curled;
      const [sun,fur,rust,deep]={
        red:['#ffbe43','#ff711b','#d43516','#7e1f33'],
        gold:['#fff886','#ffba23','#ef7120','#9b3832'],
        snow:['#ffffff','#e1f2fc','#9caad5','#475486'],
        silver:['#d9dfed','#8994af','#4c4b6d','#292139'],
        black:['#9090ba','#433b65','#252040','#120f29'],
        palette:[mixColor(accent,cream,.56),mixColor(accent,'#ff9035',.15),mixColor(accent,'#a72939',.57),mixColor(accent,ink,.76)]
      }[a.coat];
      const ivory=a.coat==='snow'?'#ffffff':cream, wool=a.coat==='snow'?'#b9dfea':'#f9c692';
      paints+=gradient('fur',114,104,334,330,[[0,sun],[35,fur],[84,rust],[100,deep]])+
        gradient('brush',230,323,237,469,[[0,rust],[53,fur],[83,rust],[100,deep]]);
      const shadow='<ellipse cx="252" cy="450" rx="218" ry="22" fill="'+ink+'" opacity=".68"/>';
      const haunch=curled?
        p('url(#fur)','M59 382Q73 218 242 194C363 177 440 243 457 348L418 433H77Z')+
        p(fur,'M209 250q88-74 181-10l-31-12 22 26q-43-33-111-6l20-13Z')+
        p(sun,'M79 331q49-174 270-126-177-22-214 108l-1-25-24 45 4-40Z'):
        p('url(#fur)','M147 209l124-35q32 42 91 80l-15-3q52 29 66 84l-4 87H122q29-33 16-112l-19 13 9-39-17 9Z')+
        p(sun,'M255 180q69 55 107 74l-15-3q52 29 66 84-25-46-77-54l18 10-46-10Z')+
        p(deep,'M137 312l141-52-6 43 44-25-15 23q67-22 100 43l-30 58-232 10Z')+
        p('url(#fur)','M273 395q2-103 74-96 41 3 66 36l-12 65Z')+
        p(rust,'M274 369q9-102 117-46-76-26-117 46M292 377q6-42 58-39l-20 8 14 5-19 4 12 4Z')+
        group('translate(0 -32)',p(ink,'M133 322l49 16-9 60q7 2 10 16-25 11-72 1-3-15 21-18ZM217 331l57-13-23 80q13 5 9 19-24 10-73 2-2-14 23-19Z')+
        p('#664055','M134 337l9 11-7 51 13 2-24 3 12 1-21 6q0-6 16-14ZM219 336l17 21-13 42 16 4-28 1 14 2-33 9q6-10 18-15Z')+
        line('#bf896e',2,'M129 417q0-7 6-9M141 419q0-7 6-9M204 421q1-7 7-10M217 422q0-7 6-10'))+
        p(wool,'M139 178l-15 80 12-12-4 45 10-7 14 41 6-13 30 50 25-32 2 15 31-40 2 14 35-65 4 12 8-70Z')+
        p(ivory,'M140 189l-18 41 14-3-10 40 19-13 1 45 10-15 15 33 1-21 22 41 16-40 4 16 21-43 8 14 24-71Z')+
        p(wool,'M148 207q16 40 54 64l-2-12 19 6 55-50Z');
      // Carry the outside curve of the back into the brush. Only the
      // inside edge turns up, under the tucked chin or around the paws.
      const root=curled?'M449 313Q502 418 392 449':'M406 315C490 334 487 425 392 449';
      const sweep=curled?'Q398 399 449 313':'Q388 402 406 315';
      const outer='C77 449 32 409 26 320';
      const fringe=outer+'Q64 370 137 384l-12-7 72 22';
      const brush=p('url(#brush)',root+'Q280 483 147 462'+fringe+'Q230 403 262 403'+sweep+'Z')+
        p(sun,'M194 399Q330 422 395 369q-19 25-61 33l20-2-69 17 12-7-65 1 12-4Z')+
        p(rust,'M132 426Q278 476 427 399q-54 41-117 43l18 2q-79 17-136 6l26-2Z')+
        p(ivory,'M147 462'+fringe+'l-41 3 41 18-40-2 19 19-35-11 17 21-37-15Z')+
        p(wool,'M147 462'+outer+'Q54 388 138 418l-33-3 51 31-35-14Z');
      // The scarf fits around the ruff. Keep the saved colour when the
      // sleeping fox has tucked its neck under the brush.
      let scarf='';
      if (a.scarf!=='none' && !curled) {
        const dye={red:'#df113d',blue:'#2979ff',green:'#008c72',gold:'#ffb21d',palette:accent}[a.scarf];
        const fold=mixColor(dye,ink,.48);
        scarf=p(fold,'M124 224q64 61 169-6l13 39q-107 54-172 8l-15 5ZM261 232q101 17 81 151l-19-13-22 11q18-88-47-121Z')+
          p(dye,'M118 220q80 43 168-6l17 35q-141 54-183 7ZM276 243q53 58 136 6l-7 26 26 13q-96 45-171-32ZM293 268q62 40 44 99l-30-3Z')+
          p(fold,'M251 239l43-12 15 26-32 24-29-9Z')+
          p(dye,'M251 238l41-18 10 30-30 15Z')+
          line(cream,5,'M381 265l20 35M370 268l20 35M306 348l34 4M308 358l31 4');
      }
      const face=p(ink,'M107 135Q69 95 93 25q45 5 83 58l87-1q36-48 82-57 15 72-20 114Z')+
        p(rust,'M102 40q55 20 69 58l-60 29q-21-34-9-87M269 95q29-41 68-55 4 58-20 91Z')+
        p('#663045','M104 55l49 53-47-3ZM286 100l44-44-12 63Z')+
        p(wool,'M120 121 101 84l21 12-9-26 35 31-14-22 37 15-56 50ZM265 101l41-28-7 15 26-23-13 31 17-11-16 39Z')+
        p('url(#fur)','M105 133q21-57 87-61l-13-9 39 9-9-9q94 5 120 74l20 10-12 2 25 25-30-2 16 16q-58-1-109 46l-26 12-70-42-63-20 18-15-27 4 26-22-14-2Z')+
        p(sun,'M96 145q30-71 96-73l-13-9 39 9-9-9q57 5 77 28L247 80l11 11-42-9 13 11-41-8-27 16 5-10Z')+
        p(deep,'M96 164l49-30 53 35 15 31 28-34 52-34 47 30-88 44-40 17-45-31Z')+
        p(wool,'M212 206q-45-52-125-47l26 8-45 14 42 10-20 4 60 14-11 5 56 16 23 19 18-17 66-19-14-4 55-19-16-4 35-14-43-4 21-14q-69-6-128 52Z')+
        p(ivory,'M209 205q-54-55-122-46l26 8-45 14 73-1-22 6 58 12-17 3 47 21 9 14 42-26-9-1 64-25-30 2 79-14-43-4 21-14q-65-8-124 49Z')+
        p(sun,'M177 130q-30-33-44 0l15-6-6 8q17-11 35-2M252 127q36-31 48-2l-18-4 7 7q-20-9-37-1M194 145l18 25 17-30-16 11-8-21 3 19Z');
      const eyes=dozing?
        p(ink,'M123 145q26 39 62 6-32 21-62-6M244 151q40 30 62-12-29 29-62 12'):
        p(ink,'M116 136q10 6 30 2 23-5 39 19-42 24-55-9ZM241 157q14-25 39-22l34-5-13 11q-17 37-60 16Z')+
        p('#ffab2f','M141 149q8 16 29 9-27 12-29-9M255 157q24 6 33-13-4 21-33 13')+
        p('#fff','M149 147a5 5 0 1 0 10 0 5 5 0 1 0-10 0M261 144a5 5 0 1 0 10 0 5 5 0 1 0-10 0M166 153h4v4h-4M278 150h4v4h-4');
      const muzzle=p(ivory,'M189 191l22-29 27 28 13 22q-31 30-69 2Z')+
        p(ink,'M197 191q3-6 17-6t16 6q-3 10-15 14v5q13 7 33-9-13 18-34 13-19 8-37-10 19 14 35 6v-5q-13-5-15-14Z')+
        p('#ad7480','M201 191q6-6 19-2l-15 4Z')+
        line(deep,1.4,'M180 193l-58-12M176 198l-45 1M248 193l62-16M251 197l46-2');
      const turn=curled?'translate(-15 198) scale(.86) rotate(13 217 160)':
        a.fox==='curious'?'rotate(-11 217 159)':dozing?'translate(0 19) rotate(8 217 160)':'';
      const head=group(turn||'translate(0)',face+eyes+muzzle);
      return layer(49,16,46,69,'0 0 500 480',-4,shadow+haunch+(curled?head+brush:brush+scarf+head),'xMidYMax meet');
    }
    // Both sides can share the same paints. The soil and taller fronds
    // continue off the outside edges, never across the fox's face.
    const autumnLeaves=a.trail==='path' && a.grove!=='pine';
    const [tips,frond,shadeLeaf,soil]=autumnLeaves ?
      [colours.gold,colours.flame,colours.red,colours.wine] : [lime,moss,green,cedar];
    paints+=vert('stem',46,218,[0,tips],[48,shadeLeaf],[100,soil]);
    const plants=new Set([a.left,a.right]);
    for (const [key,cap,base] of [['caps','#ff4932','#910f45'],['bells','#27f8e7','#1950be'],['gold','#ffae13','#cd4221']]) {
      if (plants.has(key)) paints+=vert(key,27,132,[0,key==='bells'?'#e8fffc':'#ffed90'],[32,cap],[100,base]);
    }
    function floor(key,right) {
      let plant='';
      if (['caps','bells','gold'].includes(key)) {
        const glowcap=key==='bells', gold=key==='gold';
        const stalk=glowcap?'#398ebd':gold?'#ed762c':'#bc6061';
        const stem=glowcap?'#acfffa':gold?'#ffe485':cream;
        const tops='M20 99Q17 78 38 56T94 38q43 8 50 50-38 22-124 11ZM122 145q15-41 44-34 25 3 36 36-50 7-80-2ZM1 153q4-29 32-25t32 40q-48-2-64-15Z';
        plant=p(stalk,'M54 204Q99 176 69 78L88 68q30 62 6 119l10 24ZM132 207q31-28 17-78l22 9q7 29-13 69ZM33 204 23 151l20 1 13 45Z')+
          p(stem,'M65 198q33-47 13-95l16-3 10 24-8-2 5 12-7-4-3 45 6 20ZM143 199q22-14 16-55h10l5 17-6-2-13 46ZM38 198l-8-38 11-3 9 34Z')+
          p(stalk,'M19 98Q89 63 144 88 96 132 19 98M122 145q33-17 80 2-42 17-80-2M1 153l64 15Q29 179 1 153')+
          p('url(#'+key+')',gold?
            'M28 87Q-15 6 33 30 60 7 91 36q53-19 48 10 1 31-40 53L82 114ZM119 125q-7-30 23-14 33-30 42-1 38-6 8 25l-28 25ZM6 144q-14-23 19-19 37-11 39 30L31 177Z':tops)+
          (gold?p('#ffdb56','M18 39q50-18 105 6L92 62 65 46 45 55ZM125 119l55-10-30 17ZM9 136l34-7-9 12Z')+
            line('#ffe894',3,'M26 67l63 44 35-41M56 67l32 38 5-31M136 132l27 24 15-20'):
            p(cream,'M45 64Q43 52 60 50T59 62ZM84 52q-5-9 7-9t8 8ZM80 78Q74 63 95 66T92 76ZM32 91Q30 78 46 78T41 88ZM118 71q-11-11 6-6l6 12ZM143 131q0-13 17-9 9 11-17 9M170 141q-6-10 9-10t-1 10ZM17 146q-4-11 11-10t-2 10Z',glowcap ? .58 : 1)+
            line(stem,2,'M34 102l39 3-12-6M84 103l29-7M93 104l37-10M140 148l19 4 21-3'));
        if (glowcap) plant=haze('halo',83,84,115,106,.44)+plant;
      } else if (key==='fern') {
        const spray='M0 0Q-2-32 11-47L8-28Q18-53 35-57L24-34Q47-57 59-58L39-29Q65-49 84-47L60-24q43-20 53-9L90-18q38-6 51-1L120-9l46 8-41 9 9 9-36-5 17 20Q88 33 71 19L83 41 53 26l6 20L29 25l6 25L9 28 7 43Z';
        plant=group('translate(49 187) rotate(-72)',p(shadeLeaf,spray)+p(tips,'M0 0 154-2 65 6Z'))+
          group('translate(33 211) rotate(-34)',p(frond,spray)+p(tips,'M-4 5 4-34 8-14 26-37 22-15 51-44 36-14 68-31 47-8 99-26 66-6 166-1Z'))+
          p(tips,'M42 201q26-39 123-83L94 164ZM37 190Q25 84 71 34L45 121Z');
      } else if (key==='berry'||key==='aster') {
        plant=line(moss,5,'M26 240Q67 97 107 68M47 176 26 98M70 128l81 4 32-29')+
          p('url(#stem)','M78 107Q31 92 42 45q41 16 36 62M88 97q55-52 81-30-18 38-81 30M111 131q20-38 55-35-11 35-55 35M51 147q-6-33-48-39 11 34 48 39M60 165q28-34 83-3-33 25-83 3');
        if (key==='berry') {
          const bunch='h1m18-5h1m17 9h1m-28 13h1m15 1h1m-10 18h1';
          plant+='<g fill="none" stroke-linecap="round">'+line('#a10d4c',23,'M83 46'+bunch+'M140 126'+bunch+'M12 90'+bunch)+
            line('#ff4130',19,('M81 41@M138 121@M10 85@').replaceAll('@',bunch))+
            line('#ffe195',6,('M79 38@M136 118@M8 82@').replaceAll('@',bunch))+'</g>';
        } else {
          const petals='M0 0Q-33-36-4-46L2-16Q26-63 35-31L15-6Q64-31 44 6L21 7q27 25 4 30L5 14Q9 64-11 43l1-23q-35 34-26 1L-17 9Q-67 15-41-9l21 3q-35-44-5-29Z';
          plant+=move(102,58,p('#b85bed',petals))+move(149,137,p('#e68aff',petals))+
            group('translate(25 101) scale(.74)',p('#844ddf',petals))+
            '<path stroke="#ffce32" stroke-width="25" stroke-linecap="round" d="M102 58h1M149 137h1M25 101h1"/>';
        }
      }
      const leaves=p('url(#stem)','M0 252V99q32 18 45 79 1-74 19-62l3 75q35-27 73-12l-38 17q74-40 115-19l-48 25q35-13 69 7l-54 35Z')+
        p(tips,'M5 236q16-39 1-79 28 17 26 52 19-45 54-49L49 205l47-19-43 35ZM97 232q32-43 62-40l-24 17 64-5-31 16 59-2-65 20Z')+
        p(soil,'M0 258V189l36 39-4-27 34 41 9-50 15 31 43-28-18 28 46-9-20 18q72-35 107 13Z');
      // The outer fronds can pass the frame edge. Keep the flower heads
      // and caps a little further in, in the same viewport as their stems.
      const content=(plant ? move(30,0,plant) : '')+leaves;
      return right ?
        layer(79,68,21,32,'0 0 245 260',4,group('translate(245) scale(-1 1)',content),'xMaxYMax meet',3) :
        layer(0,59,31,41,'0 0 245 260',-6,content,'xMinYMax meet',4);
    }
    const border=floor(a.left,false)+floor(a.right,true);

    const softWood='#ffc781';
    const owl=!a.owl?'':layer(-1,11,25,32,'0 0 211 181',-1,
      p(ink,'M0 172l46-38 118-9 39-24-15 25 22-5-36 15-93 9L0 179Z')+
      p('#bf6237','M7 160l40-28 120-8-60 8-56 4Z')+
      p(ink,'M61 178l29-70 31 3-29 55-6-10-11 13v-8ZM76 127Q51 98 86 47L74 7l31 17q14-7 38 0L181 8 164 49q19 59-12 78Z')+
      p('#994134','M77 112Q66 68 88 48L84 20l24 12q19-11 40 0l22-13-11 30 2 50-18 23-40-2Z')+
      p(softWood,'M101 55q-20 59 15 71h28q22-19 7-62Z')+
      p(cream,'M129 53Q95 11 88 54q-4 26 39 38 49-14 35-45-9-20-33 6')+
      p(ink,'M97 58a13 13 0 1 0 26 0 13 13 0 1 0-26 0M135 58a12 12 0 1 0 24 0 12 12 0 1 0-24 0M97 85l-5 22-4-11-5 14q-7-17-1-32ZM102 97l10 4 7-4-7 9ZM122 109l8 3 6-4-6 9ZM134 98l7 2 5-5-4 9Z')+
      p(cream,'M104 53h7v7h-7M142 53h7v7h-7')+
      p('#ffb529','M121 69l8-4 7 4-8 14ZM96 132l7-13h12l-4 15-4-10-5 11-1-9ZM126 132l5-12 14-1-2 12-7-6-5 8v-8Z'),'xMinYMid meet');
    const hare=!a.hare?'':layer(5,43,16,24,'0 0 150 191',-5,
      p(ink,'M6 179q46-21 143-1l-51 8-89-3Z')+
      p('#986049','M28 164Q1 120 58 99L83 88 61 33Q57 1 68 9q19 8 26 56Q106 2 123 6q14 14-10 62 42 31-2 45l-3 53 20 9H44Z')+
      p(softWood,'M47 146q-15-20 22-39L56 117l18-2q-24 9-27 31M84 62Q63 15 69 16q7 0 20 47M103 63q16-53 21-47l-7 34-6-8V61')+
      p(cream,'M33 164Q3 170 6 148t28-3M98 81q9 20 36 12 3 16-22 19l-5 14-5-8v41l19 10-2 7-24-3-15-47M59 162l33 12H34l-7-7Z')+
      p(ink,'M98 84a7 8 0 1 0 14 0 7 8 0 1 0-14 0M126 91l11 1-7 7Z')+
      p(cream,'M105 79h4v4h-4'),'xMidYMax meet',3);
    // Share the two depth offsets while retaining nine circular lights.
    const swarm=(dx,points)=>woodShift(dx,0,points.map(([x,y])=>
      '<svg x="'+x+'%" y="'+y+'%" width="8%" height="12%" viewBox="-100 -100 200 200">'+
      '<circle r="100" fill="url(#halo)"/><circle r="11"/></svg>').join(''));
    const sparks=!a.fireflies?'':'<g fill="#fff9a4">'+
      swarm(-7,[[5,39],[56,10],[87,47],[20,64],[48,3]])+swarm(6,[[26,26],[90,26],[63,85],[30,50]])+'</g>';

    const subject=fox();
    // Leave room for the notes shade and RICH's extra markup at the text
    // limit. The nested SVGs already default to origin (0,0) and centred meet.
    return responsiveSvg('<defs>'+paints+'</defs>'+grove.woods+owl+hare+subject+border+grove.drifting+sparks)
      .replaceAll(' preserveAspectRatio="xMidYMid meet"','').replace(/ [xy]="0%"/g,'');
  }

  function oceanColours(background, accent) {
    const tint = accentTints(accent);
    const light = contrastShadow(background) === 'dark';
    return {
      abyss:tint(13,4,36), navy:tint(6,6,67), blue:tint(-6,8,137), shelf:tint(-17,9,181),
      surf:tint(-31,26,224), foam:tint(-40,115), pearl:tint(-32,226),
      violet:tint(44,84), coral:tint(116,97), gold:tint(167,135),
      title:light ? tint(3,11,77) : tint(-27,195),
      label:light ? tint(-12,8,107) : tint(-38,146),
      signoff:light ? tint(17,22,102) : tint(16,177)
    };
  }

  // The 76% whale viewport has 12 percentage points of travel on either side.
  const oceanWhaleLimit = 12;
  function oceanSettings(design) {
    return {whaleX:bounded(design?.whaleX,-oceanWhaleLimit,oceanWhaleLimit,0)};
  }

  function intoTheBlue(background, accent, panel, design) {
    const {whaleX} = oceanSettings(design);
    const {abyss,navy,blue,shelf,surf,foam,pearl,violet,coral,gold} = oceanColours(background,accent);
    const layer = body => viewport(0,0,100,100,'0 0 1000 500','none',body);
    const defs = '<defs>' +
      gradient('depth',0,0,0,500,[[0,blue],[13,mixColor(surf,shelf,.42)],[38,shelf],[67,blue],[91,navy],[100,background]]) +
      gradient('rays',0,23,0,424,[[0,pearl,.81],[29,foam,.44],[100,surf,0]]) +
      gradient('rock',0,134,0,482,[[0,blue],[52,navy],[100,abyss]]) +
      gradient('rim',0,0,0,500,[[0,background],[8,background,0],[87,panel,0],[100,background,.45]]) +
      gradient('mantle',395,62,423,233,[[9,shelf],[25,blue],[54,navy],[81,abyss],[100,blue]]) +
      gradient('pleats',557,119,610,223,[[0,shelf],[35,mixColor(accent,pearl,.38)],[76,pearl],[100,surf]]) +
      gradient('flipper',325,216,387,321,[[0,navy],[44,shelf],[68,foam],[91,pearl],[100,accent]]) +
      gradient('fan',0,10,0,177,[[0,gold],[27,coral],[62,violet],[100,navy]]) +
      glow('sun',pearl) + glow('aqua',foam) + glow('bloom',coral) + '</defs>';

    // The surface and canyon stretch to the edges. The converging rays stay
    // behind the whale even when the poster grows taller than it is wide.
    // The outer SVG has no viewBox. Its native units remain pixels, while
    // the nested viewports resolve percentages against the painted area.
    // Combining the two gives each distance a distinct rate of movement.
    const shift = (x,y,body) => '<g transform="translate('+x+' '+y+')">'+body+'</g>';
    const sky = body => shift(24,0,viewport(-15,0,119,100,'0 0 1000 500','none',body));
    const water = sky(`
      <path fill="url(#depth)" d="M0 0H1000V500H0Z"/>
      ${haze('aqua',594,53,422,340,.98)}${haze('sun',623,36,231,128,1)}
      <path fill="url(#rays)" opacity=".58" d="M382 32L0 222V309L426 29ZM469 31L35 430H118L512 27ZM537 31L168 419H284L564 30ZM591 34L365 453H501L623 28ZM641 34L584 500H668L670 25ZM710 39L776 469L886 452L739 24ZM807 30L1000 311V239L819 35Z"/>
      <path fill="url(#rays)" d="M413 35L26 315L399 51ZM515 33L98 500H122L527 32ZM567 33L277 500H307L577 28ZM599 30L408 471L506 279L617 33ZM638 24L541 499L652 29ZM672 23L727 397L688 22ZM741 36L924 457L758 31Z"/>
      <path fill="${blue}" opacity=".36" d="M0 69L122 46L251 49L322 38L448 46L327 54L302 67L231 60L162 73L62 68L109 87L0 99ZM200 3L1000 0V81L933 65L850 74L796 58L735 53L840 44L882 53L968 46L864 36L731 42L633 23L403 32L367 21Z"/>
      <path fill="${foam}" opacity=".78" d="M24 57L183 38L227 46L321 32L281 45L225 49L170 45ZM302 66L364 54L394 57L435 46L390 63L365 60ZM376 32L409 22L488 26L548 18L519 31L447 28ZM491 58L547 45L577 49L627 38L588 55L540 51ZM661 41L711 34L780 45L831 40L779 51L724 40ZM803 26L924 42L963 40L903 48ZM730 65L771 56L826 68L884 66L817 73L766 62Z"/>
      <path fill="${pearl}" d="M258 53L349 37L374 40L419 35L377 46L341 42ZM376 55L465 39L489 42L533 32L505 46L455 45ZM478 32L577 19L658 28L718 22L776 32L700 29L632 36L578 29ZM534 41L612 32L676 45L627 43L600 49L623 42L592 38ZM628 63L695 44L726 48L747 46L711 55L692 50ZM780 52L857 46L893 55L943 51L892 59L850 52ZM155 59L215 54L233 58Z"/>
      ${haze('sun',601,38,216,37,1)}
      <path fill="${pearl}" opacity=".68" d="M44 69Q94 55 129 60L79 63ZM129 51L179 48L156 53ZM189 68L234 58L266 60L297 55L268 64L230 62ZM278 41L319 29L343 32ZM351 53L399 46L366 55ZM412 65L467 50L483 54L506 50L477 58L461 56ZM417 30L462 22L443 28ZM480 76L512 65L526 69L555 60L527 73L514 69ZM544 47L580 40L561 47ZM578 63L630 50L662 57L624 56ZM656 73L693 58L721 62L696 62L711 66L682 64ZM709 36L737 36L763 44ZM800 43L859 35L833 42ZM843 85L893 71L916 75L940 66L915 81L890 76Z"/>
      <path fill="url(#rays)" opacity=".63" d="M587 38L212 473L322 447L608 35ZM652 51L699 380L671 40ZM799 40L956 331L806 38ZM440 36L49 313L463 38Z"/>
      <path fill="none" stroke="${pearl}" opacity=".79" stroke-width="1.6" d="M80 76l26-3 12 2 17-3M152 64l22-2M241 71l12-2 7 1 26-5M324 47l16-2M364 71l27-3M445 66l13-4 11 1M547 76l29-6 12 1M631 64l10-2 16 4M731 69l17-4 27 4M879 64l14 2 28-5"/>
      ${haze('sun',615,45,127,34,.93)}`);
    const west = `
      <path fill="${blue}" opacity=".44" d="M0 139L126 142L215 227L249 237L258 270L282 283L290 326L344 338L366 391L435 419L438 500H0Z"/>
      <path fill="${navy}" opacity=".52" d="M0 88L64 103L116 162L121 185L154 202L163 246L188 251L179 274L219 291L237 328L282 341L300 390L383 415L410 500H0Z"/>`;
    const east = `
      <path fill="${blue}" opacity=".44" d="M1000 118L867 185L834 252L778 276L768 298L738 303L724 339L662 355L638 401L578 422L555 500H1000Z"/>
      <path fill="${navy}" opacity=".52" d="M1000 90L904 158L898 216L869 229L855 281L813 308L793 348L741 358L718 391L662 404L619 500H1000Z"/>`;
    const canyon = layer(`
      <path fill="url(#rock)" d="M0 38L53 60L44 82L78 97L69 140L92 174L89 213L122 226L117 251L139 287L172 303L166 339L199 351L210 380L272 392L274 409L374 443L451 500H0ZM1000 28L972 42L945 106L956 129L927 151L928 201L899 234L910 267L889 307L846 312L815 343L824 363L793 392L743 403L705 438L658 439L571 500H1000Z"/>
      <path fill="${shelf}" opacity=".6" d="M0 38L53 60L30 64L45 108L78 97L69 140L92 174L72 162L64 208L89 213L122 226L69 220L31 196L40 143ZM83 223L117 251L139 287L172 303L98 278ZM945 106L972 42L1000 28L970 76L972 126L929 158L952 152L928 201L899 234L910 203L927 195L927 151L956 129ZM910 267L935 240L920 305L854 333L824 363L815 343L846 312L889 307Z"/>
      <path fill="${abyss}" d="M0 112L43 151L26 213L76 234L63 282L109 311L117 351L179 370L197 405L252 420L279 446L377 469L391 500H0ZM1000 125L963 180L971 236L946 267L936 321L908 319L850 354L831 407L794 414L750 452L665 471L645 500H1000Z"/>
      <path fill="${navy}" d="M0 146L42 155L57 186L30 169L27 203L59 236L77 286L31 252L19 287L0 277ZM88 289L148 315L145 351L173 364L132 362L111 323ZM1000 177L971 197L950 242L960 234L957 255L969 249L975 303L984 271L995 276ZM940 329L894 342L901 361L862 383L924 378Z"/>
      <path fill="${shelf}" d="M19 189L34 185L32 178L52 189L26 193ZM40 213L90 210L113 224L76 217ZM97 262L145 249L171 255L140 257L116 267ZM178 321L236 320L263 337L217 329ZM929 186L976 167L960 183L942 183ZM970 235L949 231L903 243L924 241L947 241ZM906 330L878 321L843 329L874 326ZM795 364L736 380L754 377L768 378Z"/>
      <path fill="${foam}" opacity=".55" d="M20 189L43 184L57 190L40 187ZM97 262L145 249L161 254L142 252ZM178 321L204 317L221 322ZM929 186L962 171L943 183ZM903 243L945 229L959 235L947 233ZM843 329L878 321L889 325L879 324Z"/>
      <path fill="${surf}" opacity=".67" d="M32 64L53 60L44 82ZM69 140L78 97L80 118ZM89 213L122 226L81 220L62 205ZM130 279L172 303L151 301ZM247 332L282 341L291 371L278 345ZM275 411L323 429L348 458L316 434ZM973 42L945 106L966 48ZM927 151L956 129L935 152L928 189ZM856 324L819 336L795 354L823 341ZM743 403L791 392L761 403L719 427Z"/>`);

    // Keep both flukes, the long pectoral fins and the throat grooves on one
    // coordinate system. The far fin passes behind the belly.
    const whale = viewport(oceanWhaleLimit+whaleX,13,76,74,'0 0 760 360','xMidYMid meet',`
      <path fill="url(#flipper)" d="M466 215Q501 277 593 307C629 317 640 314 617 300L605 291Q599 291 598 285Q592 285 590 278Q581 277 580 270Q572 270 568 259Q559 255 554 234L548 198Z"/>
      <path fill="${navy}" opacity=".65" d="M477 224Q505 271 599 306Q546 275 541 239L544 218Z"/>
      <path fill="${pearl}" d="M535 247Q564 289 619 308L592 288L599 297L561 264L568 279Z"/>
      <path fill="url(#mantle)" d="M167 165C133 157 151 111 119 78C92 50 53 57 15 27Q5 23 13 37L30 57L34 66L44 70L52 84L61 89L69 103L78 108L83 120L97 130L104 151L114 155L102 160L97 169L85 174L78 186L66 190L54 204L39 209L33 217L18 221Q3 227 10 230C58 232 93 216 127 193Q152 176 179 187Z"/>
      <path fill="${surf}" d="M15 27C53 57 92 50 119 78Q129 89 134 103C90 55 76 81 15 27M104 151L114 155L91 117L85 104L72 94L59 74L43 65L61 89L69 103L78 108L83 120L97 130Z"/>
      <path fill="${foam}" opacity=".64" d="M12 33L59 61L95 86L118 118L94 96L72 85L85 90L67 70L40 60ZM89 184L58 213L16 227L41 210L54 204L66 190L70 198ZM122 169Q99 202 50 219L74 206Z"/>
      <path fill="url(#mantle)" d="M133 141Q161 183 255 145L278 133Q298 122 286 103Q282 95 299 99Q315 101 330 112C364 111 395 81 466 65C497 58 533 58 555 49Q566 43 574 47L584 44Q594 44 602 47L635 47L644 44L661 45L673 42L683 43L699 40Q713 41 722 45Q745 51 744 75L739 83Q741 93 733 101Q735 113 716 126C628 198 531 264 393 252C289 243 247 189 164 184Q136 183 115 200L134 165Z"/>
      <path fill="${abyss}" opacity=".55" d="M109 158C183 199 246 150 298 146Q240 169 210 173Q242 179 301 159C395 126 400 146 477 125Q433 149 405 153Q443 149 505 131L490 145L560 128L521 168L395 208L358 230Q278 218 199 184L154 176L92 207Z"/>
      <path fill="${surf}" opacity=".57" d="M113 88Q139 151 175 162L204 162Q166 175 144 152ZM159 160Q207 168 284 128Q251 158 194 166ZM287 101Q304 99 330 112L367 105Q310 120 278 142Q309 116 287 101ZM329 133Q399 84 469 68L567 51L527 65L567 63Q485 80 465 94L482 80L412 107L447 87ZM489 100Q563 65 621 59L693 52L717 58L655 60L663 63Q583 61 489 100Z"/>
      <path fill="${foam}" d="M284 100Q295 94 325 109L301 103L292 105ZM331 113C372 110 402 77 477 63L552 50L521 61L478 67L452 77L462 71L408 89L369 108ZM553 50Q564 40 574 47L584 44L603 47L634 47L644 44L661 45L673 42L683 43L699 40Q725 39 740 59L713 49L682 48L678 52L658 50L610 54L616 50L584 54L590 50Z"/>
      <path fill="${accent}" opacity=".5" d="M51 220Q136 172 169 174Q224 174 282 194L250 188L318 211L266 199L303 215Q228 185 167 181Q117 184 53 217Z"/>
      <path fill="url(#pleats)" d="M295 216Q354 233 421 206L546 147L632 125L710 90L739 79Q740 93 733 101Q735 113 716 126C628 198 531 264 393 252Q341 246 295 216Z"/>
      <path fill="${pearl}" opacity=".76" d="M306 220Q337 239 394 243L385 235L405 238L438 225L427 235Q483 234 545 205L539 214Q587 184 614 182Q570 221 490 241L458 244L466 238L434 247L383 248Z"/>
      <path fill="${pearl}" d="M589 158Q688 117 739 80L731 102Q713 106 704 118L707 111L681 128L689 119L666 130L673 123Z"/>
      <path fill="none" stroke="${blue}" stroke-width="1.8" opacity=".68" d="M731 105Q664 167 572 210M727 102Q627 190 492 243M714 107Q609 197 438 245M697 115Q575 204 406 242M668 128Q565 195 403 233M635 138Q551 189 427 215M604 144Q550 175 437 203M583 146L440 192"/>
      <path fill="${abyss}" d="M744 70Q737 77 716 85C654 107 593 101 562 134Q549 148 532 152Q557 153 574 140C612 110 713 123 744 75Z"/>
      <path fill="${shelf}" d="M733 73Q679 99 637 96Q590 92 557 133Q602 99 660 100Q708 94 733 73"/>
      <path fill="${foam}" d="M739 83C682 122 617 105 564 148Q580 130 610 122Q693 103 739 83Z"/>
      <path fill="${pearl}" d="M734 82Q685 104 638 106L670 105L706 96Z"/>
      <path fill="${navy}" d="M499 137Q518 111 553 126L578 105Q551 140 540 143Q528 150 494 143L520 141Z"/>
      <path fill="${surf}" d="M513 130Q531 108 556 126Q537 119 513 130M509 138Q533 151 549 131Q541 156 509 138"/>
      <path fill="${abyss}" d="M502 136Q535 111 551 131Q543 142 528 141Z"/>
      <circle cx="534" cy="133" r="6" fill="${gold}"/><circle cx="535" cy="132" r="4.8" fill="${abyss}"/>
      <circle cx="537" cy="130" r="2" fill="${pearl}"/>
      <path fill="${foam}" opacity=".63" d="M503 111Q523 102 552 100L519 110L545 107L532 112ZM451 129L494 109L467 126L485 119L473 128L433 140ZM331 158L389 146L358 160L367 155L320 168Z"/>
      <path fill="${abyss}" opacity=".8" d="M310 222Q358 231 420 175Q470 137 505 157Q466 154 456 192Q432 247 351 239Z"/>
      <path fill="url(#flipper)" d="M478 159C438 152 416 173 384 191C334 219 312 278 240 318Q227 329 198 339Q170 350 206 349L228 347Q245 350 251 343Q271 343 275 335Q291 336 298 326Q315 328 322 317Q342 319 350 306Q371 307 380 291Q401 290 407 272Q430 266 431 245Q447 243 452 217Q453 186 478 178Z"/>
      <path fill="${navy}" d="M482 159Q434 145 373 200C317 249 312 288 226 329Q315 294 346 253L337 272Q392 208 418 209L401 229Q437 207 458 175L506 154Z"/>
      <path fill="${foam}" d="M419 174C344 198 324 276 254 307Q302 277 336 234Q359 197 419 174"/>
      <path fill="${pearl}" d="M202 345Q258 332 293 303L281 318L305 309L302 314L349 285L340 300L379 279L370 290L398 272L392 282Q331 315 288 328L250 340Z"/>
      <path fill="${shelf}" d="M219 348L244 339L237 345L257 340L249 345ZM260 340L283 330L275 335ZM297 326L316 314L319 319ZM337 314L350 303L359 305ZM368 303L381 286L392 289ZM393 287L407 266L418 267ZM421 260L430 235L438 241ZM435 234L449 209L450 222Z"/>
      <path fill="none" stroke="${foam}" stroke-width="1.6" opacity=".46" d="M58 59Q78 62 96 89Q105 89 117 107M92 66Q86 78 106 99L114 117M116 165L91 188L77 190L70 203M134 171L110 179L95 198M215 163Q246 157 272 141Q284 151 319 130Q362 123 376 110Q397 115 431 106Q455 84 485 83Q532 87 557 70L592 67L619 56M344 121Q376 123 405 124Q430 113 452 116L486 97L516 101Q541 86 575 87Q595 78 627 75L646 64L667 66M401 94Q414 95 431 106L405 124L378 142M472 67L485 83L486 97L473 112M555 52L557 70L530 80L516 101L498 108M595 51L592 67L575 87L576 93M635 48L619 56L627 75L615 83M661 48L646 64L665 77M288 297L319 278L328 258L366 243L372 231L398 216M337 282Q348 257 366 243Q375 250 394 238L413 239"/>
      <path fill="${pearl}" opacity=".83" d="M305 132L327 127L355 118L332 128ZM376 110L398 112L390 116ZM425 111L453 89L437 106L454 102ZM448 81L477 64L485 65L474 71L492 81L479 76L461 81ZM477 88L499 82L527 81L488 86L484 92ZM512 61L538 54L524 61ZM530 80L556 67L589 66L557 72ZM578 87L606 76L616 76ZM616 57L632 48L627 55ZM668 49L700 42L721 47L695 46ZM347 251L364 241L382 233L365 246ZM282 299L319 276L315 282Z"/>
      <path fill="${navy}" d="M548 62Q567 48 583 56L566 58ZM547 71L570 62L565 67Z"/>
      <g stroke-linecap="round" fill="none">
        <path stroke="${navy}" stroke-width="6" d="M581 108h1M600 95h1M626 88h1M649 82h1M674 78h1M699 73h1M722 68h1M609 71h1M633 63h1M660 58h1M687 54h1M710 53h1"/>
        <path stroke="${foam}" stroke-width="4" d="M580 106h1M599 93h1M625 86h1M648 80h1M673 76h1M698 71h1M721 66h1M608 69h1M632 61h1M659 56h1M686 52h1M709 51h1"/>
        <path stroke="${pearl}" stroke-width="2" d="M580 105h1M599 92h1M625 85h1M648 79h1M673 75h1M698 70h1M721 65h1M608 68h1M632 60h1M659 55h1M686 51h1M709 50h1"/>
        <path stroke="${foam}" stroke-width="3" opacity=".7" d="M67 81h1M85 87h1M97 102h3M99 113h1M120 138h2M71 205h2M89 189h1M111 178h1M210 168h1M235 164h2M242 159h1M262 159h3M289 144h1M298 140h1M320 153h2M331 148h1M309 164h4M354 142h2M378 133h1M393 135h2M398 131h1M417 126h1M422 130h2M432 122h1M401 173h1M435 159h2M467 148h1M475 151h1M490 140h2M509 127h1M559 116h2M565 109h1M584 89h1M615 89h1M641 74h2M660 79h1M685 67h2M711 61h1M318 285h2M329 279h1M356 267h2M363 264h1M382 251h2M403 227h1"/>
        <path stroke="${blue}" stroke-width="3.5" opacity=".78" d="M250 337h1M260 332h1M299 316h2M311 311h1M333 305h3M341 299h1M363 291h2M361 286h1M382 278h3M396 263h1M406 260h2M414 249h1M407 253h1M446 224h1M453 217h1M467 223h3M481 212h1M480 218h1M504 206h2M565 166h1M577 157h2M591 159h1M620 138h2M634 138h1M674 121h1M696 111h2M722 100h1M729 95h2"/>
      </g>
    `);

    // Each shoal turns as a unit. Relative paths keep the small silhouettes
    // compact without symbol references, which the 902 cleaner rejects.
    function shoal(fish, fry) {
      return '<path d="' + fish.map(([x,y]) =>
        'M'+x+' '+y+'l6 3q9-7 17 0-7 6-17 1l-6 4 2-4Z').join('') +
        fry.map(([x,y]) => 'M'+x+' '+y+'l4 2q6-4 11 0-5 4-11 1l-4 2 1-3Z').join('') + '"/>';
    }
    const highShoal = viewport(24,12,28,20,'0 0 300 100','xMaxYMin meet',`
      <g transform="rotate(-11 150 50)" fill="${navy}" opacity=".82">
        ${shoal([[39,51],[78,67],[93,40],[130,52],[160,36],[185,56],[219,40],[254,49]],
          [[7,49],[22,37],[61,43],[57,60],[75,30],[106,58],[115,28],[121,69],[139,37],[155,61],[181,30],[203,46],[212,61],[235,52],[237,30],[280,42]])}
      </g>`);
    const smallShoals = viewport(73,47,22,20,'0 0 250 100','xMidYMid meet',`
        <g transform="translate(248 0) scale(-1 1) rotate(14 125 50)">
          <g fill="${foam}">${shoal([[23,39],[61,62],[65,33],[100,51],[135,61],[148,34],[174,50],[207,45]],
            [[7,49],[42,55],[51,42],[76,46],[86,69],[92,26],[106,36],[119,61],[133,44],[159,58],[184,37],[199,61],[224,54]])}</g>
          <path fill="${gold}" d="M41 26L49 30Q62 20 69 30Q60 38 49 32L41 36L44 31ZM103 72L111 76Q124 66 131 76Q122 84 111 78L103 82L106 77ZM147 48L152 51Q164 43 171 51Q162 59 152 53L147 56L149 52Z"/>
          <path stroke="${pearl}" stroke-width="2" d="M32 41h10M74 35h10M109 53h10M144 63h10M183 52h10M216 47h10"/>
        </g>`) +
      viewport(39,78,21,14,'0 0 210 70','xMidYMid meet',`
        <g fill="${surf}" opacity=".74" transform="rotate(-10 105 35)">
          ${shoal([],[[9,32],[23,42],[33,22],[51,38],[67,27],[78,44],[90,21],[102,37],[122,26],[141,40],[152,21],[167,31],[187,27]])}
        </g>`);

    function plume(x,y,points) {
      const rings = points.map(([cx,cy,r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join('');
      const glints = points.map(([cx,cy,r]) => 'M'+(cx-r/2)+' '+(cy-r/2)+'l1-1').join('');
      return viewport(x,y,10,36,'0 0 100 180','xMidYMid meet',`
        <g fill="${foam}" fill-opacity=".1" stroke="${foam}" opacity=".85">${rings}</g>
        <path stroke="${pearl}" stroke-width="2.4" stroke-linecap="round" d="${glints}"/>`);
    }
    const bubbles = plume(1,27,[[69,8,4],[46,26,10],[54,56,4],[30,75,6],[21,92,2],[48,119,8],[35,158,2]]) +
      plume(86,3,[[30,20,4],[46,54,6],[68,80,10],[61,98,2],[33,115,4],[55,145,6]]) +
      plume(56,64,[[24,44,4],[35,62,6],[67,82,2],[73,100,8],[28,142,4],[41,159,2]]);

    const plankton = layer(`
      <g stroke-linecap="round" stroke="${pearl}">
        <path opacity=".6" stroke-width="2" d="${Array.from({length:43},(_,i) =>
          'M'+(i*137%997)+' '+(48+(i*i*17+37*i)%435)+'h.4').join('')}"/>
        <path opacity=".75" stroke-width="3" d="M19 151h1M39 257h1M134 246h1M160 194h1M177 375h1M238 146h1M267 165h1M303 194h1M335 182h1M370 414h1M497 367h1M513 158h1M589 113h1M654 355h1M726 85h1M809 207h1M826 375h1M941 128h1M963 295h1M987 336h1"/>
      </g>`);
    const sunlight = sky(`
      <path fill="url(#rays)" opacity=".22" d="M453 46L117 450L198 395L470 35ZM538 39L302 456L569 34ZM608 30L487 387L564 350L634 30ZM670 46L702 312L697 42ZM724 44L827 336L747 46Z"/>
      <path fill="${pearl}" d="M288 43l6 7 17 1-17 1-6 7-3-7-15-1 15-1ZM442 31l2 8 16 1-16 1-2 10-3-10-14-1 14-1ZM753 43l3 12 18 2-18 1-3 10-3-10-16-1 16-2ZM863 39l2 7 14 1-14 1-2 8-2-8-13-1 13-1Z"/>
    `);

    const seabed = layer(`
      <path fill="${navy}" d="M0 350L207 412L295 471L363 450L409 468L472 463L512 475L575 460L636 461L712 425L922 369L1000 328V500H0Z"/>
      <path fill="${blue}" opacity=".57" d="M304 476L363 450L409 468L356 458ZM492 478L577 459L629 462L573 467ZM539 491L739 444L661 469L628 467L602 481Z"/>
      <path fill="${abyss}" d="M0 388L122 381L163 398L192 392L234 416L247 443L281 438L335 475L409 484L467 500H0ZM1000 373L873 401L812 379L778 417L739 426L729 451L686 446L655 470L600 481L567 500H1000Z"/>
      <path fill="url(#rim)" d="M0 0H1000V500H0Z"/>`);

    // Staghorn branches catch the warm light at their tips. Change the scale
    // and angle between banks so the two colonies don't mirror each other.
    const staghorn = `
      <g fill="none" stroke="url(#fan)" stroke-linecap="round" stroke-linejoin="round">
        <path stroke-width="12" d="M69 181Q48 146 66 117T61 58M60 133Q27 111 25 76M66 116Q103 101 111 71"/>
        <path stroke-width="7" d="M26 90L11 74L7 55M31 99L43 87L46 62M24 77Q32 62 23 43M63 110L54 101L55 91M71 83Q45 65 59 32L53 22M69 79L81 60L83 32L91 18M80 119Q119 114 133 92M98 95L91 72L95 57M111 71L110 48L116 35M112 69L131 54L135 41M67 145Q94 147 104 129"/>
        <path stroke-width="4" d="M12 73L17 61M25 54L35 34M42 84L34 78M56 54L44 44L42 28M60 63L69 49L67 33M82 50L74 36M83 36L81 13M110 53L101 41L100 30M128 56L125 47M121 105L120 82M133 92L144 84L145 67M97 137L114 132L121 122"/>
      </g>
      <path fill="none" stroke="${pearl}" stroke-width="4" stroke-linecap="round" d="M7 55v2M23 43v2M35 34v1M42 28v2M53 22v2M67 33v1M81 13v3M91 18v2M100 30v1M116 35v2M135 41v2M145 67v2M95 57v2M120 82v1M46 62v1M104 129v1"/>
      <path fill="${coral}" opacity=".76" d="M63 167L41 126L31 118L48 121L54 138L62 129ZM71 143Q71 120 103 114L80 126Z"/>`;
    const kelp = `
      <path fill="${shelf}" d="M4 207Q38 172 18 123T29 16Q17 54 36 105T26 197Q53 171 46 129T72 58Q43 112 64 133T33 208Q71 157 84 172T140 132Q111 199 84 185T55 211Z"/>
      <path fill="${surf}" d="M27 20Q5 77 31 132Q5 107 13 54ZM26 197Q55 166 46 129Q68 148 43 182ZM75 174Q110 189 140 132Q119 192 75 174Z"/>
      <path fill="${navy}" d="M9 209Q42 150 0 85Q12 146 0 161V215H65Q96 187 103 109Q88 141 75 145T46 197Q45 185 61 150Q43 159 35 180T9 209Z"/>`;
    const anemone = `
      ${haze('aqua',60,58,59,55,.56)}
      <path fill="none" stroke="${surf}" stroke-width="7" stroke-linecap="round" d="M49 108Q4 82 17 46M51 106Q17 61 32 26M56 103Q68 80 48 49T46 13M59 103Q48 78 68 54L73 28M62 106Q91 85 91 43M71 109Q80 85 109 71M40 102L8 73M37 108L40 62"/>
      <path fill="none" stroke="${foam}" stroke-width="11" stroke-linecap="round" d="M17 46h1M32 26h1M46 13h1M73 28h1M91 43h1M109 71h1M8 73h1M40 62h1"/>
      <path fill="none" stroke="${pearl}" stroke-width="6" stroke-linecap="round" d="M17 44h1M32 24h1M46 11h1M73 26h1M91 41h1M109 69h1M8 71h1M40 60h1"/>`;
    const bank = `
      <path fill="${navy}" d="M0 92L29 119L52 155L96 153L117 173L157 161L180 189L239 187L256 204L310 215H0Z"/>
      <path fill="${violet}" d="M4 107Q58 111 64 148Q32 146 4 107M110 184Q149 127 178 151Q171 163 110 184M136 190Q183 161 206 177Q201 196 136 190"/>
      <path fill="${coral}" d="M4 107Q41 102 64 148Q30 114 4 107M110 184Q149 127 178 151Q146 145 110 184M136 190Q185 159 206 177L165 184Z"/>
      <path fill="${abyss}" d="M0 138L32 162L35 143L56 178L84 153L74 176Q96 156 121 165L111 197L167 179L152 194L207 181L197 199L225 190L252 205L271 198L310 215H0Z"/>
      <path fill="${shelf}" d="M43 191L87 179L59 198ZM104 203L152 194L121 208ZM177 215L217 201L212 210L241 208Z"/>
      <path fill="none" stroke="${foam}" stroke-linecap="round" stroke-width="4" d="M20 146h1M33 139h1M75 160h1M87 152h1M115 171h1M143 189h1M168 197h1M199 185h1M214 176h1M226 189h1M248 195h1M261 188h1M282 205h1"/>`;
    const left = viewport(-.9,58,31,42,'0 0 310 215','xMinYMax meet',`
      ${haze('bloom',87,104,131,103,.51)}${haze('aqua',196,158,92,70,.37)}
      ${kelp}
      <g transform="translate(14 15) scale(.94) rotate(-9 70 110)">${staghorn}</g>
      <g transform="translate(172 91) scale(.84)">${anemone}</g>
      ${bank}`);
    const right = viewport(69.9,58,31,42,'0 0 310 215','xMaxYMax meet',`
      ${haze('bloom',144,130,137,103,.45)}${haze('aqua',253,81,87,81,.5)}
      <g transform="translate(310 0) scale(-1 1)">${kelp}
        <g transform="translate(2 28) scale(1.13)">${anemone}</g>
        <g transform="translate(99 60) scale(.81) rotate(13 70 110)">${staghorn}</g>
        ${bank}
      </g>`);
    // The pinnacles close in slowly, seen through the haze of the deep.
    const distant = (side, offset, body) => shift(-side*offset,0,
      viewport(side*5.4,0,100,100,'0 0 1000 500','none',body));
    const far = distant(1,23,west) + distant(-1,23,east);
    const veil = layer(`
      ${haze('aqua',512,299,316,240,.25)}
      <path fill="url(#rays)" opacity=".49" d="M376 49L233 393L303 433L407 45ZM634 27L589 461L662 434L649 32Z"/>
      <path fill="${blue}" opacity=".38" d="M227 421L262 330L281 329L317 370L339 376L368 428L438 435L493 500H208ZM581 457L626 433L653 406L677 402L692 334L717 312L727 312L753 267L789 264L836 456L811 498L602 500Z"/>
      <path fill="${foam}" opacity=".17" d="M269 329L280 328L325 379L288 355ZM652 409L677 402L695 334L711 322L699 351L694 392ZM729 311L753 266L790 264L758 274Z"/>`);
    const distantFish = shift(22,0,viewport(22,11,29,19,'0 0 300 100','xMidYMid meet',`
      <g fill="${blue}" opacity=".47" transform="translate(13 12) rotate(-6 110 40) scale(.63)">
        ${shoal([],[[4,35],[19,29],[54,27],[74,35],[89,18],[101,42],[163,40],[188,29],[256,24],[274,11]])}
      </g>`));
    const fish = distantFish + shift(17,0,highShoal) + smallShoals;

    // The reef sits just behind the plants framing the viewport. Their roots sit
    // under a closer, darker shelf of ribbon kelp and sea fans.
    const banks = shift(8,0,left) + shift(-8,0,right);
    const black = mixColor(abyss,'#010318',.57);
    const reflected = mixColor(navy,surf,.31);
    const frontLeft = shift(28,0,viewport(-14.5,38,48,62,'0 0 480 310','xMinYMax meet',`
      <path fill="${black}" d="M0 310V62Q77 121 69 172T110 269C11 199 115 77 46 5C152 66 59 210 116 232C111 164 144 162 151 107C183 185 92 205 141 264Q168 213 197 218Q148 237 161 277Q187 264 202 278L223 286L263 281L292 294L345 296L384 310Z"/>
      <path fill="${reflected}" d="M46 5C152 66 59 210 116 232C39 168 152 93 46 5ZM151 107C181 167 120 205 129 218Q125 192 145 161L139 177Q162 150 151 107M141 264Q168 213 197 218Q165 224 154 260ZM181 272L202 275L227 287L248 283L223 293Z"/>
      <path fill="${surf}" opacity=".58" d="M87 67L94 107L98 91ZM151 109Q173 142 146 170Q159 145 151 109M177 224Q191 215 197 218L184 223Z"/>
      <g transform="translate(97 78) scale(.75)">
      <path fill="${black}" d="M206 308C228 288 183 289 192 242Q211 280 230 277Q207 254 220 226Q238 244 236 270Q239 243 270 234Q266 252 239 278Q272 259 290 271Q245 277 257 299L236 308Z"/>
      <path fill="${navy}" d="M219 226Q243 253 235 276ZM243 266L270 234Q266 251 243 266M263 270L290 271L249 280Z"/>

      <path fill="${foam}" opacity=".7" d="M255 241L270 234L256 238ZM266 269L285 270L271 271Z"/>
      </g>

    `));
    const frontRight = shift(-27,0,viewport(65.5,38,48,62,'0 0 480 310','xMaxYMax meet',`
      <g transform="translate(480 0) scale(-1 1)">
        <path fill="${black}" d="M0 310V142C47 201 55 199 55 267C83 226 5 118 69 42C55 117 120 166 90 227C113 189 87 163 140 127C113 169 153 198 99 245Q143 217 150 188C164 242 120 231 116 273L152 258L165 266L209 260L245 288L319 294L354 293L390 310Z"/>
        <path fill="${reflected}" d="M69 42C55 117 120 166 90 227C109 165 46 123 69 42M141 126Q112 169 130 192L126 180Q130 212 99 245Q127 201 120 177T141 126ZM149 199Q145 223 113 234Q150 230 149 199ZM121 271L155 258L163 266L151 264Z"/>
        <path fill="${surf}" opacity=".55" d="M59 95L67 53L64 98ZM140 127L126 163L124 151ZM146 209L150 190L151 202Z"/>
        <g transform="translate(170 139) scale(.54)">
        <path fill="none" stroke="${black}" stroke-linecap="round" stroke-linejoin="round" stroke-width="9" d="M203 293Q184 263 193 245L187 222L192 186M194 252L165 235L161 207M194 241L220 220L223 192M198 274L237 249L254 227"/>
        <path fill="none" stroke="${black}" stroke-linecap="round" stroke-width="5" d="M189 203L176 193L174 166M189 205L206 185L205 160M165 237L146 222M165 235L176 216L176 201M214 226L210 211M222 213L242 195L243 174M236 250L233 228L239 215M252 227L270 215L274 202M257 223L256 197M221 258L247 265L265 254M187 262L168 252"/>
        <path fill="none" stroke="${reflected}" stroke-linecap="round" stroke-width="3" d="M194 254L189 223M192 186L190 207L205 185L205 161M173 166L175 188M222 194L220 216L197 238M243 175L241 194L220 213M253 226L238 248L212 263M236 243L235 230M274 203L270 214L253 226"/>
        <path stroke="${surf}" opacity=".65" stroke-width="3" stroke-linecap="round" d="M174 166v7M205 160v4M223 192v5M243 174v6M192 185v5M256 198v4M274 202v7M239 215v2"/>
        </g>
      </g>`));
    // Larger, half-lit air bubbles belong to the nearest plane.
    const beads = (x,y,dx,points) => shift(dx,0,viewport(x,y,22,44,'0 0 220 220','xMidYMid meet',`
      <g fill="${foam}" fill-opacity=".08" stroke="${foam}" stroke-opacity=".62">
        ${points.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}
      </g>
      <path stroke="${pearl}" stroke-width="2" stroke-linecap="round" fill="none" d="${points.map(([a,b,r])=>'M'+(a-r+2)+' '+b+'q0 '+(2-r)+' '+(r-2)+' '+(2-r)).join('')}"/>`));
    const foreground = frontLeft + frontRight +
      beads(-11,2,28,[[116,89,14],[141,57,6],[137,124,4]]) +
      beads(86,17,-16,[[96,136,8],[119,95,16],[139,58,5]]);
    return responsiveSvg(defs + water + far + veil + canyon + seabed + plankton + fish + whale + sunlight + bubbles + banks + foreground);
  }

  // Mandala Maker 2. A preset is a starting point. Each draft owns all four
  // layers, including hidden ones, so a palette or visibility change is reversible.
  const mandala2Options = {
    preset:{peacock:'Peacock',solstice:'Solstice',tide:'Tidal silk',dahlia:'Dahlia',frost:'Frost',eclipse:'Eclipse'},
    motif:{plume:'Peacock eye',lotus:'Lotus',spear:'Sun ray',shell:'Scallop',leaf:'Laurel',prism:'Crystal',arch:'Ogee arch',flame:'Flame'},
    colours:{lagoon:'Kingfisher',ember:'Embers',tide:'Blue opal',rose:'Wild rose',ice:'Moon silver',eclipse:'Black cherry',palette:'Welcome palette'},
    scenery:{temple:'Pendant lights',stars:'Starfield',plain:'Bare sky'},
    finish:{enamel:'Enamel',glass:'Translucent',ink:'Fine line'},
    halo:{rays:'Sunburst',lace:'Lace',orbit:'Orbit',none:'None'},
    layers:['Crown','Mantle','Bloom','Heart']
  };
  const mandala2Studies = {
    // Colourway, setting, finish, halo, twist and four outer-to-inner courses.
    peacock:['lagoon','temple','enamel','rays',0,
      ['plume',12,0,112],['arch',12,15,104],['lotus',12,0,117],['leaf',12,15,97]],
    solstice:['ember','stars','enamel','rays',0,
      ['spear',16,0,96],['prism',8,0,112],['spear',16,11,88],['prism',8,22,110]],
    tide:['tide','stars','glass','orbit',30,
      ['flame',9,0,104],['leaf',9,20,120],['shell',9,0,110],['flame',9,20,128]],
    dahlia:['rose','plain','enamel','none',-4,
      ['lotus',16,0,131],['shell',16,11,116],['plume',16,0,116],['lotus',8,22,121]],
    frost:['ice','temple','ink','lace',0,
      ['prism',6,0,153],['spear',12,15,105],['arch',6,30,112],['spear',6,0,113]],
    eclipse:['eclipse','plain','glass','lace',-19,
      ['arch',8,0,152],['flame',8,22,122],['prism',8,0,133],['shell',8,22,114]]
  };
  function mandala2Settings(value) {
    const option=(name,input,fallback)=>typeof input==='string' && Object.hasOwn(mandala2Options[name],input) ? input : fallback;
    const preset=option('preset',value?.preset,'peacock');
    const [colours,scenery,finish,halo,twist,...layers]=mandala2Studies[preset];
    return {
      preset,colours:option('colours',value?.colours,colours),scenery:option('scenery',value?.scenery,scenery),
      finish:option('finish',value?.finish,finish),halo:option('halo',value?.halo,halo),
      twist:bounded(value?.twist,-40,40,twist),scale:bounded(value?.scale,55,100,100),
      rotation:bounded(value?.rotation,0,359,0),weight:bounded(value?.weight,1,5,2),
      light:bounded(value?.light,0,100,75),reverse:value?.reverse===true,
      lockColours:value?.lockColours===true,lockShape:value?.lockShape===true,lockScene:value?.lockScene===true,
      layers:layers.map(([motif,count,angle,width],i)=>{
        const layer=Array.isArray(value?.layers) ? value.layers[i] : null;
        return {motif:option('motif',layer?.motif,motif),count:bounded(layer?.count,5,16,count),
          angle:bounded(layer?.angle,-45,45,angle),width:bounded(layer?.width,55,155,width),
          reach:bounded(layer?.reach,78,110,100),colour:textColor(layer?.colour,null),
          visible:layer?.visible!==false,locked:layer?.locked===true};
      })
    };
  }
  function shuffleMandala2(value) {
    const d=mandala2Settings(value);
    const pick=list=>list[Math.floor(Math.random()*list.length)];
    const different=(key,old)=>pick(Object.keys(mandala2Options[key]).filter(k=>k!==old));
    const count=pick([6,7,8,9,10,12,14,16]);
    const style=mandala2Settings({preset:different('preset',d.preset)});
    if (!d.lockColours) d.colours=different('colours',d.colours);
    if (!d.lockScene) {
      d.halo=different('halo',d.halo);
      d.scenery=pick(['temple','stars','temple','plain']);
      d.finish=style.finish;
      d.light=pick([55,75,90,100]);
    }
    if (!d.lockShape) {
      d.twist=style.twist;
      d.rotation=pick([0,7,15,22,30,45]);
      d.reverse=Math.random()<.5;
      d.weight=pick([1,2,2,3]);
      d.scale=pick([90,96,100,100]);
    }
    // Related counts and alternate half-steps keep the layers in rhythm.
    d.layers.forEach((layer,i)=>{
      if (layer.locked || !layer.visible) return;
      const n=count<=8 && i===1 ? count*2 : count>10 && i===3 && count%2===0 ? count/2 : count;
      Object.assign(layer,{motif:style.layers[i].motif===layer.motif ? different('motif',layer.motif) : style.layers[i].motif,
        count:n,angle:i%2 ? Math.round(180/n) : 0,width:pick([92,103,117,133]),reach:pick([94,100,106])});
    });
    return d;
  }

  function mandala2Colours(bg,accent,design) {
    const d=mandala2Settings(design), light=luminance(bg)>.3;
    // The last two inks are the metal and the cabochon. A brush-picked
    // enamel remains literal even when the welcome palette changes.
    const sets={
      lagoon:['#15d5bc','#235dda','#ea467d','#ffab33','#ffcb75','#43fff1'],
      ember:['#f35426','#ffbf32','#bd274c','#ff9b26','#ffe194','#fff09e'],
      tide:['#3bc9ff','#2266f4','#19d5cd','#6d8fff','#c4eff6','#8effdc'],
      rose:['#bb2b62','#ff6879','#e33768','#ffb346','#ffce90','#ff758f'],
      ice:['#8fbcff','#5fe5fc','#a0a2ff','#b4edff','#d4efff','#fafbff'],
      eclipse:['#8e4dfe','#d71e69','#803ade','#ff7754','#f9a884','#ff4475'],
      palette:[accent,mixColor(accent,'#6c47dc',.45),mixColor(accent,'#f57499',.5),accent,accent,accent]
    };
    const [a,b,c,e,m,j]=sets[d.colours];
    const tone=(colour,t)=>mixColor(colour,accent,t);
    const metal=light ? mixColor(m,'#61290a',.58) : tone(m,.09);
    const base=mixColor(bg,light?'#fffaf3':'#00051d',.42);
    return {base,light,metal,jewel:tone(j,.09),ivory:mixColor('#fffbe2',m,.17),
      sky:[a,b,c].map(ink=>tone(ink,.08)),inks:[a,b,c,e].map((ink,i)=>d.layers[i].colour || tone(ink,.08))};
  }

  function mandala2Artwork(bg,accent,design) {
    const d=mandala2Settings(design);
    const {base,light,metal,jewel,ivory,inks,sky:glowInks}=mandala2Colours(bg,accent,d);
    const ink=d.finish==='ink', glass=d.finish==='glass';
    const deep=mixColor(base,'#020726',.78), brass=mixColor('#582132',metal,.27);
    const bone=light ? mixColor(metal,'#362047',.66) : ivory;
    const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
    const polar=(r,a)=>[Math.round(r*Math.sin(a)),Math.round(-r*Math.cos(a))].join(' ');
    const tau=Math.PI*2;
    const radial=(id,r,swatches,x=0,y=0)=>
      '<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" cx="'+x+'" cy="'+y+'" r="'+r+'">'+stops(swatches)+'</radialGradient>';
    const path=(data,fill,edge='',weight=1,opacity=1)=>'<path d="'+data.replace(/ -/g,'-')+'" fill="'+fill+'"'+
      (edge?' stroke="'+edge+'" stroke-width="'+weight+'"':'')+(opacity===1?'':' opacity="'+opacity+'"')+'/>';
    const ring=(r,fill,stroke,width,dash='',opacity=1)=>'<circle r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"'+
      (dash?' stroke-dasharray="'+dash+'"':'')+(opacity===1?'':' opacity="'+opacity+'"')+'/>';
    const frame=(id,x,y,w,h,size,content,dx=0,dy=0)=>
      '<g transform="translate('+dx+' '+dy+')"><svg id="mandala2-'+id+'" x="'+x+'%" y="'+y+'%" width="'+w+'%" height="'+h+
      '%" viewBox="-'+size+' -'+size+' '+2*size+' '+2*size+'">'+content+'</svg></g>';
    const gold='url(#foil)', opal='url(#stone)';
    const to=level=>Number(level.toFixed(2));
    const lightness=d.light/100;
    let defs=gradient('foil',-150,-154,145,166,[[0,metal],[16,ivory],[32,metal],[45,brass],[52,metal],[61,ivory],[76,metal],[91,brass],[100,metal]])+
      radial('stone',22,[[0,ivory],[21,jewel],[58,mixColor(jewel,deep,.5)],[81,deep],[100,jewel]],-3,-3)+
      radial('flame',100,[[0,ivory],[9,metal,.86],[28,metal,.26],[100,metal,0]])+
      radial('silk',100,[[0,glowInks[0],light?.44:.52],[34,glowInks[1],light?.28:.32],[77,glowInks[2],.09],[100,base,0]])+
      radial('mist',100,[[0,glowInks[0],.42],[43,glowInks[0],.17],[100,glowInks[1],0]])+
      gradient('night',0,0,0,84,[[0,bg],[20,base],[83,base],[100,bg]]);
    // The ground follows the frame. Sparks and pendants combine percentages
    // and native pixels for independent motion even at a locked ratio.
    const ground=field('<path fill="url(#night)" d="M0 0H208V84H0Z"/>'+
      haze('silk',104,42,122,50,to(.35+lightness*.65))+
      haze('mist',0,42,64,36,to(.78*lightness))+haze('mist',208,42,64,36,to(.78*lightness)));
    function stars() {
      if (d.scenery==='plain') return '';
      const dust=repeat(100,i=>'M'+(i*179%1000)+' '+(13+i*i*23%471)+'h.1');
      const arc='M-50 6Q66 235 249 84T751 84Q934 235 1050 6M-50 494Q66 265 249 416T751 416Q934 265 1050 494';
      const spark='M0-19Q1-1 12 0Q1 1 0 19Q-1 1-12 0Q-1-1 0-19';
      let sky=viewport(0,0,100,100,'0 0 1000 500','none',path(dust,'none',bone,2,.61)+
        path(arc,'none',metal,1,.38)+path(arc,'none',metal,3.7,.68).replace('<path','<path transform="translate(0 6)" stroke-dasharray=".1 10"'));
      for (const [i,x,y] of [[0,6,27],[1,19,62],[2,5,74],[3,84,20],[4,93,72],[5,82,55],[6,33,8],[7,68,92]]) {
        sky+=frame('star'+i,x-4,y-6,8,12,52,
          (i%3?'':haze('flame',0,0,52,52,lightness))+path(spark,i%2?bone:metal),i%2?6:-5,i%2?3:-4);
      }
      return sky;
    }
    function pendants() {
      if (d.scenery!=='temple') return '';
      const chain=path('M0-196V-77M0 77V138','none',bone,3,.66).replace('<path','<path stroke-dasharray=".1 12"');
      const charm=haze('flame',0,0,99,99,lightness)+
        path('M0-85Q3-38 30 0Q3 38 0 85Q-3 38-30 0Q-3-38 0-85Z',deep,metal,2)+
        path('M0-69Q-3-16-56 0Q-3 16 0 69Q3 16 56 0Q3-16 0-69Z','none',metal,1.5)+
        ring(32,'none',metal,1.3)+ring(37,'none',metal,2.6,'.1 6.5')+
        path('M0-42L18 0 0 42-18 0Z',glowInks[0],ivory,1.4)+
        path('M0-32L9 0 0 32-9 0Z',deep,metal,1.4)+ring(6,ivory,metal,2);
      const fan=repeat(14,i=>{
        const a=tau*i/14;
        return 'M'+polar(49,a-.18)+'Q'+polar(104,a-.19)+' '+polar(119,a)+'Q'+polar(104,a+.19)+' '+polar(49,a+.18);
      });
      const trim=ring(125,'none',metal,1.2)+ring(133,'none',metal,3,'.1 6')+ring(67,'none',metal,1.5)+
        ring(54,'none',metal,3,'1 4')+path(fan,'none',metal,1.15)+
        path(repeat(14,i=>'M'+polar(99,tau*i/14)+'h.1'),'none',bone,4.6);
      return [-1,1].map(s=>{
        const x=50+s*38;
        const cord=x=>'<line x1="'+x+'%" y1="0" x2="'+x+'%" y2="87%" stroke="'+metal+'" opacity=".52"/>'+
          '<circle cx="'+x+'%" cy="87%" r="1.6" fill="'+metal+'"/>';
        return frame('fan'+(s+1),s<0?-20:80,6,40,88,170,'<g opacity=".48">'+trim+'</g>',s*7,0)+
          '<g transform="translate('+(-s*4)+' 0)">'+cord(x)+cord(x+s*8)+
          frame('lamp'+(s+1),x-18,0,36,100,200,chain+charm)+
          frame('drop'+(s+1),x+s*8-9,0,18,100,200,chain+charm)+'</g>';
      }).join('');
    }
    function halo() {
      if (d.halo==='none') return '';
      const rays=d.halo==='rays', lace=d.halo==='lace';
      const n=lace?24:36,step=tau/n;
      const tip=repeat(n,i=>{
        const p=(r,t=0)=>polar(r,step*(i+t));
        if (lace) return 'M'+p(182,-1)+'Q'+p(244,-.5)+' '+p(232)+'Q'+p(244,.5)+' '+p(182,1);
        return 'M'+p(186,-.5)+'L'+p(i%3?209:232)+' '+p(186,.5);
      });
      let svg=ring(196,ink?'none':deep,metal,1,'',ink?.76:.93)+ring(201,'none',bone,1.6,'.1 5',.75)+
        ring(175,'none',metal,1.5,'',.83)+ring(171,'none',gold,3,'2 4',.72);
      if (rays||lace) svg+=path(tip,'none',gold,1.45)+
        path(repeat(12,i=>'M'+polar(224,i*tau/12)+'h.1'),'none',ivory,5)+
        path(repeat(12,i=>{
          const p=(r,x)=>polar(r,tau*(i+x)/12);
          return 'M'+p(150,.25)+'Q'+p(209,.29)+' '+p(214,.5)+'Q'+p(209,.71)+' '+p(150,.75);
        }),ink?'none':deep,metal,1.2)+
        path(repeat(12,i=>'M'+polar(203,tau*(i+.5)/12)+'h.1'),'none',jewel,5);
      else svg+=ring(222,'none',metal,1.5,'1 2 9 4')+ring(213,'none',metal,4,'.1 55.66');
      return '<g id="mandala2-halo">'+svg+'</g>';
    }
    // Each motif uses the same local coordinates. Radius and angle vary
    // independently, so even a very wide petal keeps its tip inside its ring.
    const shells={
      plume:['C',-1.6,.61,-.94,.86,0,1,.94,.86,1.6,.61,0,.33],
      lotus:['Q',-1.58,.66,-.61,.81,-.18,.88,0,1,.18,.88,.61,.81,1.58,.66,0,.33],
      spear:['L',-.68,.63,0,1,.68,.63],
      shell:['Q',-1.75,.8,-.56,.88,0,1.11,.56,.88,1.75,.8,0,.33],
      leaf:['Q',-1.72,.74,0,1,1.72,.74,0,.33],
      prism:['L',-1,.72,-.62,.86,0,1,.62,.86,1,.72],
      arch:['C',-2,.87,-.23,.74,0,1,.23,.74,2,.87,0,.33],
      flame:['C',-1.62,.82,-.08,.69,.65,1,.25,.78,1.87,.76,0,.33]
    };
    function layer(row,i) {
      if (!row.visible) return '';
      const r=Math.round([211,157,107,64][i]*row.reach/100), tone=inks[i];
      const count=row.count, pitch=tau/count, angle=row.angle*tau/360;
      const outline=ink ? (row.colour || readableInk(base,tone)) : gold;
      const weight=to((d.weight*.6+.5)*(1-i*.11));
      const glaze=mixColor(tone,ivory,.5);
      const shade=mixColor(tone,deep,.76);
      const facets=row.motif==='prism'||row.motif==='spear';
      const [op,...shape]=shells[row.motif];
      const draw=(action)=>repeat(count,n=>{
        const p=(x,y)=>polar(r*y,angle+pitch*(n+x*row.width/200)+d.twist*(y-.5)*tau/360);
        return action(p);
      });
      const contour=(p,op,points)=>op+points.map((v,n)=>n%2?'':p(v,points[n+1])).filter(Boolean).join(' ');
      const body=draw(p=>'M'+p(0,.33)+contour(p,op,shape)+'Z');
      // Cut a different inlay into each silhouette. The outer petals carry
      // an extra row of seed pearls, the tiny petals use fewer marks.
      const shapes={
        prism:['L',-.63,.73,0,.92,.63,.73],spear:['L',-.4,.64,0,.88,.4,.64],
          flame:['Q',-.78,.81,.31,.85,.72,.65,0,.46],leaf:['Q',-.88,.7,0,.93,.88,.7,0,.46],
          shell:['Q',-.92,.79,-.35,.81,0,.96,.35,.81,.92,.79,0,.46],
          plume:['C',-1.08,.71,-.49,.84,0,.87,.49,.84,1.08,.71,0,.46],
          lotus:['Q',-.76,.7,0,.9,.76,.7,0,.46],arch:['Q',-.85,.69,0,.84,.85,.69,0,.46]
        };
      const [inset,...points]=shapes[row.motif];
      const vein=draw(p=>'M'+p(0,.46)+contour(p,inset,points)+'Z');
      const gem=draw(p=>{
        if (facets) return 'M'+p(0,.54)+'L'+p(-.23,.7)+' '+p(0,.82)+' '+p(.23,.7)+'Z';
        if (row.motif==='flame') return 'M'+p(-.14,.56)+'Q'+p(-.44,.7)+' '+p(.22,.79)+' '+p(.35,.61)+' '+p(-.14,.56);
        if (row.motif==='arch') return 'M'+p(0,.55)+'Q'+p(-.55,.71)+' '+p(0,.79)+' '+p(.55,.71)+' '+p(0,.55);
        if (row.motif==='leaf'||row.motif==='lotus') return 'M'+p(0,.57)+'Q'+p(-.43,.74)+' '+p(0,.85)+' '+p(.43,.74)+' '+p(0,.57);
        return 'M'+p(0,.54)+'C'+p(-.86,.9)+' '+p(.86,.9)+' '+p(0,.54);
      });
      const cut=draw(p=>'M'+p(0,.47)+'L'+p(row.motif==='flame'?.28:0,.86)+' '+p(.56,.68)+'Z');
      if (!ink) defs+=radial('e'+i,r,[[30,deep],[56,shade],[68,tone],[77,glaze],[84,tone],[96,shade],[100,tone]]);
      const fill=ink?'none':'url(#e'+i+')';
      const edge=ink?outline:gold;
      const tracery=i<2 ? path(draw(p=>{
        const start='M'+p(-.64,.69);
        return facets ? 'M'+p(-.83,.72)+'L'+p(0,.95)+' '+p(.83,.72)+'M'+p(0,.56)+'L'+p(0,.96) :
          start+'Q'+p(-.62,.81)+' '+p(0,.94)+' '+p(.62,.81)+' '+p(.64,.69);
      }),'none',edge,to(weight*.76))+
        path(draw(p=>'M'+p(-.39,.84)+'h.1M'+p(.39,.84)+'h.1'),'none',ink?outline:ivory,i?2.6:3.6) : '';
      const paint=path(body,fill,outline,weight,glass?.77:1)+
        path(vein,ink?'none':shade,edge,to(weight*.78),glass?.86:1)+tracery+
        path(gem,ink?'none':i%2?metal:jewel,edge,to(weight*.62))+
        (ink?'':path(cut,deep,'',1,.36))+
        path(draw(p=>'M'+p(row.motif==='flame'?.1:0,.72)+'h.1'),'none',ink?outline:ivory,to(5-i*.86));
      return '<g id="mandala2-layer'+i+'">'+paint+'</g>';
    }
    const heart=ring(29,deep,gold,1.6)+ring(26,'none',metal,3,'.1 4.44')+ring(22,'none',gold,2.5)+
      ring(19,opal,ivory,1.5)+path('M-6-14L-4-7 3-5-4-3-6 4-8-3-15-5-8-7Z',ivory);
    const glints=d.halo!=='none' && lightness ? repeat(4,i=>{
      const [x,y]=polar(d.halo==='orbit'?213:203,tau*(i/4+1/24)).split(' ');
      return haze('flame',x,y,28,28,lightness)+path('M'+x+' '+y+'l-1 7 1-7 7-1-7 1 1-7-1 7-7 1Z','none',ivory,1,lightness);
    }) : '';
    const centre=halo()+d.layers.map(layer).join('')+'<g id="mandala2-gem">'+heart+'</g>'+glints;
    const pose='rotate('+d.rotation+') scale('+(d.reverse?'-':'')+d.scale/100+' '+d.scale/100+')';
    const wheel=frame('wheel',0,0,100,100,241,'<g transform="'+pose+'">'+centre+'</g>');
    return responsiveSvg('<defs>'+defs+'</defs><g stroke-linejoin="round" stroke-linecap="round">'+
      ground+stars()+pendants()+wheel+'</g>');
  }

  function mandalaMotif(value) {
    return ['lotus','fan','star','lace'].includes(value) ? value : null;
  }

  function mandalaSettings(value) {
    return {
      motif:mandalaMotif(value?.motif) ?? 'lotus',
      petals:bounded(value?.petals,6,16,12),
      rings:bounded(value?.rings,2,5,4),
      // Keep hidden rings. Unset values follow the shared settings or neutral adjustments.
      ringMotifs:Array.isArray(value?.ringMotifs) ? value.ringMotifs.slice(0,5).map(mandalaMotif) : [],
      ringPetals:Array.isArray(value?.ringPetals) ? value.ringPetals.slice(0,5).map(count => bounded(count,6,16,null)) : [],
      ringColors:Array.isArray(value?.ringColors) ? value.ringColors.slice(0,5).map(color => textColor(color,null)) : [],
      ringRotations:Array.isArray(value?.ringRotations) ? value.ringRotations.slice(0,5).map(angle => bounded(angle,-30,30,0)) : [],
      ringWidths:Array.isArray(value?.ringWidths) ? value.ringWidths.slice(0,5).map(width => bounded(width,50,200,100)) : [],
      offset:bounded(value?.offset,0,100,50),
      rotation:bounded(value?.rotation,0,90,0),
      scale:bounded(value?.scale,50,100,100),
      weight:bounded(value?.weight,1,5,2),
      outline:value?.outline === true,
      ornaments:value?.ornaments !== false
    };
  }

  function mandalaColours(background, accent, settings) {
    const tint = accentTints(accent);
    const light = contrastShadow(background) === 'dark';
    const violet = tint(-12,43,light ? 181 : 245);
    const warm = tint(57,53,light ? 184 : 255);
    const tones = [violet,tint(-93,37,light ? 158 : 243),warm];
    // Use the same automatic ink for the swatches and exported linework.
    const ink = colour => settings?.outline ? readableInk(background,colour) : colour;
    const detail = ink(accent);
    return {
      detail,
      ringColors:Array.from({length:settings?.rings || 0},(_,i) =>
        settings.ringColors[i] ?? (settings.outline ? detail : tones[i % tones.length])),
      line:ink(light ? tint(-227,30,129) : tint(-227,150)),
      gold:light ? accent : '#ffe3a1',
      bright:ink(light ? tint(-222,12,93) : tint(-222,213)),
      warm,violet,deep:light ? mixColor(background,accent,.08) : tint(-26,14,49),
      title:light ? tint(4,21,96) : tint(-227,205),
      label:light ? tint(24,30,123) : tint(-92,140),
      signoff:light ? tint(-90,20,100) : tint(58,168)
    };
  }

  function mandalaOrnaments(accent, panel, rim, line, base, outline) {
    const star = colour => outline ? `fill="none" stroke="${colour}" stroke-width="4"` : `fill="${colour}"`;
    const edge = `<g fill="none" stroke="${rim}" stroke-linecap="round">
      <path opacity=".52" stroke-width="5" d="M357 82h0M498 235h0M176 400h0M246 278h0M417 162h0M560 366h0M879 462h0M730 416h0M653 324h0M334 -275h0M446 -238h0M102 -382h0M322 -152h0M560 -308h0M787 -437h0M621 -388h0M530 -142h0"/>
      <path stroke="${accent}" stroke-width="3" d="M391 -225v40m-15 -20h30M343 195v26m-10 -13h20M633 350v36m-13 -18h26M622 -360v22m-8 -11h16"/>
      <path opacity=".48" stroke-width="2" d="M0 0H416M0 -320H244M0 320H244"/>
      <path stroke-width="5" stroke-dasharray=".1 15.9" d="M0 -335H179M0 335H179M0 0H368"/>
      <path ${star(line)} d="M393 0l23 -7 7 -23 7 23 23 7 -23 7 -7 23 -7 -23Z M210 -320l21 -6 9 -12 9 12 21 6 -21 6 -9 12 -9 -12Z M210 320l21 -6 9 -12 9 12 21 6 -21 6 -9 12 -9 -12Z"/>
      <path stroke-width="3" d="M0 -272A272 272 0 0 1 0 272M0 -255A255 255 0 0 1 0 255"/>
      <path stroke-width="7" stroke-dasharray=".1 15.9" d="M0 -264A264 264 0 0 1 0 264"/>
      <path fill="${outline ? 'none' : panel}" stroke-width="3" d="M0 -235Q28 -178 90 -217Q89 -151 166 -166Q142 -103 217 -90Q167 -42 235 0Q167 42 217 90Q142 103 166 166Q89 151 90 217Q28 178 0 235"/>
      <path stroke="${accent}" stroke-width="6" d="M0 -180Q34 -126 128 -128Q126 -34 180 0Q126 34 128 128Q34 126 0 180"/>
      <path fill="${base}" stroke-width="4" d="M0 -154Q85 -117 39 -56Q123 -61 154 0Q123 61 39 56Q85 117 0 154"/>
      <path stroke-width="6" d="M0 -78A78 78 0 0 1 0 78M0 -53A53 53 0 0 1 0 53"/>
      <path stroke="${accent}" stroke-width="6" stroke-dasharray=".1 16.8" d="M0 -244A244 244 0 0 1 0 244M0 -65A65 65 0 0 1 0 65"/>
      <path ${star(rim)} d="M85 0l21 -8 28 8 -28 8ZM0 -132l8 24 -8 22 -8 -22ZM0 132l8 -24 -8 -22 -8 22ZM0 -34l33 34 -33 34Z"/>
    </g>`;
    // Slice the outer decorations only. They recede beyond the edges as
    // the frame narrows, leaving the round centre clear even in portrait.
    return viewport(0,0,100,100,'-1000 -500 2000 1000','xMidYMid slice',
      `<g transform="translate(-1000 0)">${edge}</g><g transform="translate(1000 0) scale(-1 1)">${edge}</g>`);
  }

  // Build 902 rejects SVG symbols and use. Combine all copies of a detail into
  // one path, rounding at the final point to keep even the densest design small.
  function mandalaArtwork(background, paletteAccent, panel, value) {
    const settings = mandalaSettings(value);
    const {rings,offset,rotation,scale,weight,outline,ornaments} = settings;
    const {detail:accent,line,bright,ringColors,warm,violet,deep,gold} = mandalaColours(background,paletteAccent,settings);
    const petalCount = index => settings.ringPetals[index] ?? settings.petals;
    const point = (angle,r) => {
      const a = angle * Math.PI / 180;
      return Math.round(r * Math.sin(a)) + ' ' + Math.round(-r * Math.cos(a));
    };
    const repeat = (count,draw) => {
      const pitch = 360 / count;
      return Array.from({length:count},(_,i) => draw(i * pitch,pitch)).join('');
    };
    const path = (d,fill,stroke = 'none',width = weight) =>
      `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
    const circle = (r,fill,stroke,width) =>
      `<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
    const pearls = (r,n,size,colour,angle = 0) => {
      // Circle dashes start on the right, while petals start at the top.
      const gap = (2 * Math.PI * r / n - .1).toFixed(2);
      return `<circle r="${r}" transform="rotate(${Number((angle-90).toFixed(2))})" fill="none" stroke="${colour}" stroke-width="${size}" stroke-dasharray=".1 ${gap}"/>`;
    };
    const radial = (id,r,colours) =>
      `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${r}">${stops(colours)}</radialGradient>`;
    // Leave the glow and intersecting strokes visible through the linework.
    const base = outline ? 'none' : deep;
    const rim = outline ? accent : line;
    const ink = outline ? accent : gold;
    let defs = radial('aura',100,[[0,paletteAccent,.32],[55,violet,.16],[100,background,0]]);
    if (!outline) defs += radial('heart',36,[[0,'#fffadb'],[28,line],[65,warm],[100,deep]]);
    const sky = field(`<path fill="${background}" d="M0 0H208V84H0Z"/>` +
      haze('aura',104,42,123,51,1) + haze('aura',0,42,60,40,.6) + haze('aura',208,42,60,40,.6));
    const sides = ornaments ? mandalaOrnaments(accent,panel,rim,line,base,outline) : '';

    // Across a sector x spans -1 to 1. Each petal runs from the root at 0 to
    // its tip at 1, so the same curves fit every ring and symmetry count.
    function petal(motif, p) {
      const start = 'M' + p(0,0);
      if (motif === 'star') return start + 'L' + [p(-1,.37),p(0,1),p(1,.37)].join(' ') + 'Z';
      if (motif === 'fan') return start + 'Q' + [p(-1.6,.6),p(-.59,.84),p(0,1.16),p(.59,.84),p(1.6,.6),p(0,0)].join(' ') + 'Z';
      if (motif === 'lace') return start + 'C' + [p(0,.54),p(-1.72,.99),p(0,1),p(1.72,.99),p(0,.54),p(0,0)].join(' ') + 'Z';
      return start + 'C' + [p(-1.22,.23),p(-1.1,.59),p(-.57,.74)].join(' ') +
        'Q' + [p(-.14,.87),p(0,1),p(.14,.87),p(.57,.74)].join(' ') +
        'C' + [p(1.1,.59),p(1.22,.23),p(0,0)].join(' ') + 'Z';
    }

    function petalDetails(motif, around, colour, stroke) {
      if (motif === 'star') {
        const facets = around(p => 'M' + p(-1,.37) + 'L' + [p(0,1),p(0,.2),p(1,.37)].join(' '));
        const kite = around(p => 'M' + p(0,.2) + 'L' + [p(-.45,.45),p(0,.78),p(.45,.45)].join(' ') + 'Z');
        return path(facets,'none',stroke,weight) + path(kite,base,stroke,weight);
      }
      if (motif === 'fan') {
        const folds = around(p => 'M' + p(-.58,.84) + 'Q' + [p(0,-.25),p(.58,.84)].join(' ') +
          'M' + p(0,.12) + 'L' + p(0,.97));
        return path(folds,'none',stroke,weight);
      }
      if (motif === 'lace') {
        const loops = around(p => 'M' + p(0,.24) + 'C' + [p(1,.77),p(-1,.77),p(0,.24),
          p(.94,.94),p(-.94,.94),p(0,.24)].join(' ') + 'Z');
        return path(loops,base,stroke,weight);
      }
      const inset = around(p => 'M' + p(0,.17) + 'Q' + [p(-1,.56),p(0,.84),p(1,.56),p(0,.17)].join(' ') + 'Z');
      const jewels = around(p => 'M' + p(0,.34) + 'L' + [p(-.16,.54),p(0,.72),p(.16,.54)].join(' ') + 'Z');
      return path(inset,base,outline ? stroke : accent,weight) + path(jewels,outline ? 'none' : colour,stroke,weight);
    }

    // Match the rim and centre ornaments to their nearest visible rings.
    const outerPetals = petalCount(0);
    let flower = circle(424,base,rim,weight) + circle(438,'none',rim,1.5) +
      pearls(431,outerPetals*10,4,rim);
    const crown = repeat(outerPetals,(a,pitch) => 'M' + point(a-pitch/2,438) + 'Q' +
      [point(a-pitch*.22,445),point(a,488),point(a+pitch*.22,445),point(a+pitch/2,438)].join(' ') +
      'M' + point(a,444) + 'L' + [point(a-1.2,454),point(a,476),point(a+1.2,454)].join(' ') + 'Z');
    flower += path(crown,'none',rim,weight+1) + pearls(492,outerPetals,8,bright) + pearls(450,outerPetals,9,accent,180/outerPetals);
    // Divide the fixed space from rim to centre among visible rings only.
    const widths = Array.from({length:rings},(_,i) => settings.ringWidths[i] ?? 100);
    const totalWidth = widths.reduce((sum,width) => sum + width,0);
    let usedWidth = 0;
    for (let i = 0; i < rings; i++) {
      const tip = Math.round(416 - 354 * usedWidth / totalWidth);
      const step = 354 * widths[i] / totalWidth;
      usedWidth += widths[i];
      // Paint inwards with overlapping roots so adjacent petals interlock.
      const root = Math.max(30,tip - step * 1.65);
      const motif = settings.ringMotifs[i] ?? settings.motif;
      const petals = petalCount(i);
      const colour = ringColors[i];
      const stroke = outline ? colour : ink;
      const id = 'petals' + i;
      if (!outline) {
        const start = Math.round(root / tip * 100);
        defs += radial(id,tip,[[start,deep],[start+(100-start)*.55,colour],[100,mixColor(colour,deep,.62)]]);
      }
      const around = shape => repeat(petals,(a,pitch) => shape((x,y) => point(a + x*pitch/2,root + y*(tip-root))));
      const leaves = motif === 'star' ? '' : around(p => 'M' + p(1,.42) + 'Q' +
        [p(.1,.87),p(1,.98),p(1.9,.87),p(1,.42)].join(' ') + 'Z');
      const tips = around(p => 'M' + p(1,.66) + 'L' + [p(.88,.8),p(1,.92),p(1.12,.8)].join(' ') + 'Z');
      const fill = outline ? base : 'url(#'+id+')';
      const stagger = i * (360 / petals) * offset / 100;
      const turn = Number((stagger + (settings.ringRotations[i] ?? 0)).toFixed(2));
      const beadRadius = Math.round(root + (tip-root)*.55);
      flower += `<g transform="rotate(${turn})">` +
        (leaves && path(leaves,base,outline ? line : colour,weight+1)) +
        path(tips,outline ? 'none' : stroke,stroke,1) + path(around(p => petal(motif,p)),fill,stroke,weight+1) +
        petalDetails(motif,around,colour,stroke) + pearls(beadRadius,petals,weight+5,stroke) + '</g>';
    }
    flower += circle(65,base,ink,weight+1) + pearls(55,petalCount(rings-1)*2,6,ink) +
      circle(44,'none',accent,weight) + circle(36,outline ? 'none' : 'url(#heart)',ink,weight+1) +
      path('M0 -24Q3 -3 24 0Q3 3 0 24Q-3 3 -24 0Q-3 -3 0 -24',outline ? 'none' : bright,outline ? bright : 'none');
    const centre = viewport(0,0,100,100,'-500 -500 1000 1000','xMidYMid meet',
      `<g transform="rotate(${rotation}) scale(${scale/100})" stroke-linecap="round" stroke-linejoin="round">${flower}</g>`);
    return responsiveSvg('<defs>' + defs + '</defs>' + sky + sides + centre);
  }

  const glassShapes = {iris:'Iris Arch', lake:'Alpine Lake', deco:'Deco Steps', rose:'Rose Window'};

  // Only absolute paths from our own glass drawings come through here.
  // Short deltas make room for the finish in a 60K welcome.
  function compactGlassPath(path) {
    const arity = {M:2,L:2,H:1,V:1,Q:4,C:6,A:7};
    const coords = values => values.join(' ').replace(/ -/g,'-');
    let x = 0, y = 0, last = '', result = '';
    for (const [,op,values] of path.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/g)) {
      if (op === 'Z') { result += 'Z'; continue; }
      const numbers = values.trim().split(/\s+/).map(Number);
      for (let i=0;i<numbers.length;i+=arity[op]) {
        const p = numbers.slice(i,i+arity[op]);
        const endX = op === 'V' ? x : op === 'H' ? p[0] : p.at(-2);
        const endY = op === 'H' ? y : p.at(-1);
        const encode = (cmd,points) => {
          const s = coords(points);
          return (last === cmd ? (s[0] === '-' ? '' : ' ') : cmd) + s;
        };
        const absolute = encode(op,p);
        const relative = encode(op.toLowerCase(),p.map((n,j) => {
          if (op === 'A' && j < 5) return n;
          const vertical = op === 'V' || (op === 'A' ? j === 6 : j%2 === 1);
          return n - (vertical ? y : x);
        }));
        const delta = op !== 'M' && relative.length < absolute.length;
        result += delta ? relative : absolute;
        last = op === 'M' ? 'L' : delta ? op.toLowerCase() : op;
        x = endX;
        y = endY;
      }
    }
    return result;
  }

  // Store the address on the cut, independent of its depth in the painting.
  // A plate can fit a subject at a uniform scale or span the frame.
  // Offsets in native pixels apply outside that plate's coordinate system.
  function glassLayers() {
    const layers = [], panes = [];
    function layer(x,y,w,h,box,fit,dx=0,transform='',dy=0) {
      const plate = {view:[x,y,w,h,box,fit],dx,dy,transform,panes:[]};
      layers.push(plate);
      return plate;
    }
    function pieces(section,first,cuts) {
      const plate = layers.at(-1);
      for (const [tone,path] of cuts) {
        const index = first++;
        const pane = {index,section,tone,compact:compactGlassPath(path)};
        plate.panes.push(pane);
        panes[index] = pane;
      }
    }
    function scene() {
      return {layers,panes,order:layers.flatMap(layer => layer.panes)};
    }
    return {layer,pieces,scene};
  }

  function alpineLake(editor=false) {
    const {layer:addLayer,pieces,scene} = glassLayers();
    let plate;
    const layer = (...args) => { plate = addLayer(...args); };
    // In Studio the whole drawing fits a 2140 × 1000 work surface.
    // Stop the long sides just past the visible part of the cut there.
    // This keeps the keyboard focus bounds local to the piece, even on
    // the sky and water that extend far beyond a panoramic welcome.
    const side = (end,extension) => editor ? end : extension;

    // The native pixel offset changes the overlap even when the aspect
    // ratio stays fixed. The horizon is 57% down the image at every size.
    const horizon = (x,scale,dx) => layer(x-80,0,160,57,
      [-scale*.8,-570,scale*1.6,570].join(' '),'xMidYMax meet',dx);
    const sunX = 57, drift = -8;
    layer(-13,-4,140,104,'-910 -460 1820 1040','xMidYMid meet',drift);
    // The spokes, the two rings and the disc all turn about (0,0).
    // The broad garnet panes continue into the sides of a panorama.
    const polar = (deg,r) => {
      const a = deg*Math.PI/180;
      return Math.round(r*Math.sin(a))+' '+Math.round(-r*Math.cos(a));
    };
    // Finish the lower sky behind the disc. Extra height can lift it
    // clear of the snow in very tall rooms.
    const fan = (angles,tones,start,outer) => pieces('Sunrise',start,tones.map((tone,i) => {
      const a = angles[i], b = angles[i+1];
      if (!outer) return [tone,'M0 0L'+polar(a,310)+'A310 310 0 0 1 '+polar(b,310)+'Z'];
      const tip = d => {
        if (!editor) return polar(d,6400);
        if (d === -180) return '-1280 300';
        if (d === 180) return '1020 300';
        return polar(d,Math.min(1460,460/Math.cos(d*Math.PI/180)));
      };
      const corner = editor ? (a === -180 ? '-1280 -460 ' : b === 180 ? '1020 -460 ' : '') : '';
      return [tone,editor ? 'M'+polar(a,291)+'L'+tip(a)+' '+corner+tip(b)+' '+polar(b,291)+'Z'
        : 'M0 0L'+tip(a)+' '+tip(b)+'Z'];
    }));
    const rays = [-180,-73,-64,-56,-48,-40,-34,-28,-21,-14,-9,-4,4,11,18,25,32,41,49,59,180];
    fan(rays,[38,38,38,31,31,4,4,4,29,4,29,5,29,4,29,4,31,31,31,38],0,true);
    const crown = [-137,-66,-53,-42,-31,-20,-10,-2,8,17,28,39,51,137];
    fan(crown,[5,29,13,5,29,13,6,13,5,29,5,13,29],20);
    const disc = r => 'M0 '+(-r)+'A'+r+' '+r+' 0 0 1 0 '+r+'A'+r+' '+r+' 0 0 1 0 '+(-r)+'Z';
    pieces('Halo',33,[[29,disc(219)],[13,disc(184)]]);
    pieces('Sun',35,[[14,disc(158)]]);
    plate.light = '<path fill="url(#sgDusk)" d="M-4000-3400h8000v4200h-8000Z"/><path d="M-144-12A145 145 0 0 1 104-99Q-61-208-144-12M-110-38Q-75-125 25-122Q-67-106-110-38M-26-61L90-66L39-54Z"/>';
    const spears = crown.slice(1,-2).map((a,i) => {
      const m = (a+crown[i+2])/2;
      return 'M'+polar(m,258)+'L'+polar(m-1.2,308)+' '+polar(m,i%2 ? 394 : 364)+' '+polar(m+1.2,308)+'Z';
    }).join('');
    plate.gold = '<circle r="846" stroke-width="2"/><circle r="859" stroke-width="7" stroke-dasharray=".1 48"/><circle r="529" stroke-width="2"/><circle r="543" stroke-width="5" stroke-dasharray=".1 23"/><circle r="210"/><circle r="194"/><circle r="202" stroke-width="6" stroke-dasharray=".1 14"/>' +
      '<path stroke="none" fill="@" d="'+spears+'"/>';

    layer(-3,0,55,23,'0 0 720 230','xMinYMin meet',12);
    pieces('Clouds',36,[
      [7,'M0 135Q100 52 227 59C358 65 410 5 537 -19H0Z'],
      [11,'M0 143C160 20 274 95 411 62Q518 36 632 47C484 54 470 121 271 117Q125 110 0 186Z'],
      [12,'M0 186Q107 123 206 127Q302 143 382 119Q327 159 240 167Q143 159 0 223Z'],
    ]);
    plate.light = '<path d="M129 112Q227 76 310 93Q214 96 129 112M384 94Q449 63 515 63L455 72Z"/>';
    layer(5,4,43,36,'0 0 610 360','xMinYMax meet',7);
    pieces('Clouds',39,[
      [12,'M12 172Q68 115 137 107C209 101 273 65 389 96C292 86 263 135 144 131Q53 136 12 172Z']
    ]);
    plate.light = '<path d="M77 134L221 100 163 126Z"/>' +
      '<path fill="@" d="M212 155q29-8 45 12 14-25 50-31-30 13-47 46-19-23-48-27M294 135q22-4 33 6 16-13 34-14-23 8-34 26-9-12-33-18M274 184q16-7 34 5 12-14 32-15-21 10-31 26-10-12-35-16Z"/>';
    layer(60,2,44,23,'0 0 620 230','xMaxYMin meet',-14);
    pieces('Clouds',40,[
      [11,'M20 115C174 93 151 21 338 42Q492 56 620 -22V85Q520 111 386 86C249 57 215 137 20 115Z'],
    ]);
    plate.light = '<path d="M132 102Q215 40 301 57Q212 58 132 102Z"/>';
    layer(64,-3,41,34,'0 0 523 340','xMaxYMax meet',-3);
    pieces('Clouds',41,[
      [13,'M21 220C140 192 166 98 302 119Q454 143 523 78V156Q416 191 312 161C196 134 170 220 21 220Z']
    ]);
    plate.light = '<path d="M127 187Q208 116 309 138Q202 133 127 187Z"/>';

    // Light passes through the saddle behind the two nearer ridgelines.
    horizon(sunX,950,drift);
    pieces('Far peaks',42,[
      [33,`${side('M-411 0L-411 -151','M-4500 0V-197L-2520 -280 -2220 -168 -1920 -242 -1570 -137 -1420 -202 -1170 -119 -898 -208 -756 -163 -640 -274 -584 -231 -514 -250 -411 -151')} -364 -177 -288 -205 -246 -168 -191 -147 -152 -102 -98 -127 -59 -94 -15 -77 27 -99 64 -89 135 -160 173 -148 228 -192 301 -132 ${side('361 -160','361 -160 420 -208 484 -171 586 -243 632 -210 712 -238 825 -132 937 -183 1190 -126 1344 -201 1670 -136 2154 -234 3421 -157')}V0Z`],
      [32,'M-283 -193L-246 -168 -191 -147 -152 -102 -98 -127 -59 -94 -15 -77 27 -99 64 -89 135 -160 173 -148 200 -156 138 -126 72 -57 28 -74 -21 -44 -100 -100 -152 -69 -203 -127Z'],
      [15,`${side('M-457 0L-457 -139','M-3000 0L-1805 -71 -1288 -118 -1067 -48 -669 -162 -512 -111 -457 -139')} -265 -77 -207 -102 -154 -61 -100 -100 -116 -66 -65 -48 9 0Z`],
      [25,`M-60 0L51 -46 72 -57 138 -126 119 -78 204 -143 281 -86 ${side('338 -95 338 0','338 -95 454 -143 539 -102 743 -172 890 -138 999 -147 1365 -73 1908 -129 2880 0')}Z`]
    ]);

    // East, with a double summit. Each snowfield shares its mountain's
    // coordinates so that the snow line never slides across a rock face.
    horizon(82,1280,-12);
    pieces('Peaks',46,[
      [7,`M-421 0Q-311 -52 -270 -121L-216 -143 -177 -205 -150 -202 -116 -249 -82 -260 -61 -301 -34 -323 0 -373 51 -300 104 -256 151 -304 181 -325 201 -358 218 -367 250 -316 312 -265 349 -290 ${side('416 -228','416 -228 509 -305 606 -206 719 -253 879 -189 1100 -280 2500 -193')}V0Z`],
      [15,'M-421 0Q-311 -52 -270 -121L-216 -143 -177 -205 -150 -202 -116 -249 -74 -224 -98 -195 -135 -181 -165 -139 -200 -129Q-292 -38 -421 0Z'],
      [35,'M-223 -51L-133 -135 -106 -137 -54 -205 -24 -237 0 -373 51 -300 104 -256 93 -159 -67 -45Z'],
      [35,'M105 -105L140 -202 202 -279 218 -367 250 -316 312 -265 354 -232 429 -198 264 -107Z'],
      [7,'M-87 -42L-18 -144 9 -186 14 -237 50 -201 66 -218 58 -174 138 -207 117 -116Z'],
      [7,'M68 -162L123 -225 156 -239 181 -281 219 -298 188 -242 164 -225 130 -174Z'],
      [15,'M-69 -129L-16 -243 6 -214 -16 -206 -26 -175Z']
    ]);
    pieces('Snow',67,[
      [6,'M-270 -121L-216 -143 -177 -205 -150 -202 -116 -249 -82 -260 -61 -301 -34 -323 0 -373 -24 -258 -61 -221 -57 -247 -96 -215 -125 -210 -160 -168 -174 -183 -204 -144Z'],
      [9,'M0 -373L51 -300 104 -256 68 -264 75 -243 30 -271 35 -247 -5 -284Z'],
      [32,'M104 -256L151 -304 181 -325 201 -358 218 -367 181 -281 156 -268 137 -241 128 -257 87 -231Z'],
      [25,'M218 -367L250 -316 312 -265 257 -283 248 -268 221 -320 202 -279Z']
    ]);
    plate.light = '<path d="M-325-55L-189-121-155-137-190-111ZM-193-156L-137-193-162-183ZM-107-166L-38-243-81-178ZM-31-261L-8-336-17-267ZM7-332L32-286 11-298ZM22-218L6-166-30-124ZM149-221L178-251 146-195ZM165-303L205-348 178-300ZM247-310L277-281 258-292Z"/>';

    horizon(26,1240,10);
    pieces('Peaks',53,[
      [24,`${side('M-660 0L-660 -279','M-2500 0V-248L-1025 -249 -881 -302 -784 -218 -660 -279')} -548 -180 -421 -274 -346 -234 -289 -285 -258 -310 -223 -269 -199 -273 -180 -244 -134 -276 -50 -165 15 0Z`],
      [24,'M-107 0L-158 -246 -129 -283 -106 -297 -71 -336 -39 -359 0 -421 23 -403 74 -336 99 -329 121 -285 172 -244 209 -282 231 -272 260 -235 296 -215 313 -177 363 -142 408 -78Q445 -37 499 0Z'],
      [35,'M-363 -106L-292 -204 -258 -310 -237 -231 -207 -217 -176 -164 -146 -105Z'],
      [35,'M-245 -96L-188 -173 -161 -232 -118 -240 -13 -319 -67 -179 -81 -108Z'],
      [26,'M-320 -117L-245 -200 -192 -205 -222 -168 -150 -180 -189 -106Z'],
      [0,'M-177 -102L-122 -201 -78 -231 -31 -301 -61 -207 -97 -167 -87 -193Z'],
    ]);
    pieces('Peaks',60,[
      [15,'M13 -274L83 -289 172 -244 145 -212 195 -205 259 -127 355 -78 404 -20 274 -81 205 -138 150 -141 86 -211Z'],
      [35,'M-31 -301L0 -421 13 -274Q38 -220 86 -211L150 -141 201 -114 88 -149 40 -177 -4 -251 -44 -216Z'],
      [26,'M-164 -94L-89 -170 -44 -216 -4 -251 24 -168 91 -124 137 -58Z'],
      [25,'M-164 -94L-89 -170 -44 -216 -4 -251 -27 -192 -67 -171 -65 -184Z'],
      [7,'M-4 -251L54 -181 106 -152 39 -160Z'],
      [24,'M145 -212L172 -244 209 -282 242 -195 288 -138 243 -166 195 -205Z'],
      [15,'M209 -282L231 -272 260 -235 296 -215 313 -177 363 -142 408 -78Q445 -37 499 0L404 -20 355 -78 293 -113 265 -139 305 -123 246 -184Z']
    ]);
    pieces('Peaks',59,[
      [7,'M22 -245L106 -192 156 -151 106 -164 51 -193Z']
    ]);
    pieces('Snow',71,[
      [15,'M-346 -234L-289 -285 -258 -310 -223 -269 -199 -273 -180 -244 -198 -217 -212 -251 -230 -242 -254 -271 -279 -245 -273 -266 -301 -244Z'],
      [37,'M-239 -211L-199 -231 -164 -256 -129 -283 -106 -297 -71 -336 -39 -359 0 -421 -42 -314 -74 -301 -102 -246 -122 -254 -155 -220 -147 -239 -182 -205Z'],
      [25,'M-102 -246L-74 -301 -42 -314 0 -421 -7 -310 -27 -275 -39 -295 -69 -255 -72 -273Z'],
      [6,'M0 -421L43 -327 79 -298 121 -285 172 -244 148 -229 97 -251 71 -279 77 -251 37 -284 44 -258 13 -274 -7 -310Z'],
      [32,'M0 -421L23 -403 74 -336 99 -329 121 -285 79 -298 43 -327Z'],
      [32,'M148 -229L172 -244 209 -282 231 -272 260 -235 296 -215 313 -177 274 -202 263 -198 213 -250 200 -226 181 -235Z']
    ]);
    plate.light = '<path d="M-292-262L-260-296-271-272ZM-167-245L-80-320-122-266ZM-78-268L-16-367-47-298ZM-15-306L-2-375-4-309ZM23-351L51-311 34-319ZM-103-182L-46-254-63-215ZM-26-253L-13-290-16-264ZM-1-227L49-167 13-192ZM37-256L111-202 155-148 85-201ZM121-235L205-177 159-201ZM214-239L242-199 225-211ZM240-166L299-118 381-75 319-120 362-97ZM348-130L434-43 390-77Z"/>';

    // Blue glacial shelves, then two darker wooded headlands. These plate
    // edges retreat towards the sides sooner than the high snowfields.
    horizon(27,1310,-3);
    pieces('Foothills',77,[
      [26,`${side('M-715 0L-715 -209','M-2400 0V-210L-949 -166 -715 -209')} -586 -152 -413 -196 -273 -132 -138 -113Q-36 -168 38 -145L179 -123Q321 -105 505 0Z`],
      [25,'M-60 -136Q10 -160 137 -135C223 -102 317 -106 505 0L280 -45Q123 -128 -60 -147Z'],
      [16,`${side('M-742 0L-742 -120','M-2400 0V-136L-742 -120')} -588 -94 -398 -151Q-308 -176 -163 -138L-112 -120 -39 0Z`]
    ]);
    plate.light = '<path d="M-110-115L-18-148 82-129-14-132ZM81-143L240-96 139-115Z"/>';
    horizon(80,1420,7);
    pieces('Foothills',80,[
      [26,`M-546 0L-354 -54Q-188 -166 -99 -153L20 -137 163 -188 330 -244 ${side('485 -163','485 -163 569 -184 698 -148 904 -225 1221 -186 2500 -203')}V0Z`],
      [26,'M-56 -86L92 -168 171 -175 270 -215 419 -175 299 -71Z'],
      [26,'M-254 -70L-127 -157Q-95 -139 -38 -147L-132 -91Z'],
      [25,'M-546 0Q-332 -23 -127 -157L-170 -104Q-296 -25 -546 0Z'],
      [16,'M-78 0Q29 -111 150 -151L323 -203 413 -157 462 0Z'],
      [16,`M52 0Q165 -109 336 -175L${side('445 -115','445 -115 599 -134 1045 -107 2500 -181')}V0Z`]
    ]);
    plate.light = '<path d="M-278-61L-133-144-181-106ZM18-121L135-164 84-137ZM125-107L310-172 236-139Z"/>';
    horizon(27,1350,5);
    pieces('Forest',86,[
      [17,`${side('M-630 0V-107','M-2100 0V-76')}L-561 -113 -302 -76Q-162 -80 -20 -106Q180 -113 444 0Z`]
    ]);
    pieces('Forest',89,[
      [18,`${side('M-666 0V-124','M-2200 0V-118')}L-525 -124 -436 -89 -392 -121 -359 -108 -342 -140 -313 -96 -291 -102 -253 -90 -121 -75 26 0Z`],
      [18,'M-287 0Q-135 -83 -36 -85Q146 -69 249 -36L346 0Z'],
      [18,'M-296 -36L-143 -85 -84 -103 -30 -70 43 -21Z'],
      [18,'M-93 -31L-5 -78 48 -51 132 0H-72Z'],
      [30,`${side('M-626 0V-63','M-2300 0V-69')}L-450 -62 -360 -39 -340 -74 -319 -45 -293 -78 -270 -56 -252 -42 -231 -87 -214 -49 -199 -57 -173 -35 -150 -92 -128 -48 -107 -64 -62 0Z`],
      [30,'M-141 0L-75 -40 -59 -29 -38 -70 -22 -32 -4 -49 13 -35 32 -89 47 -51 57 -59 76 -23 91 -41 103 -29 112 -42 124 -24 143 -35 153 -18 167 -23 183 -12 249 0Z']
    ]);
    plate.light = '<path fill="@" d="M8-68l9-32 6 14 8-42 11 44 6-13 7 24 9-30 8 26 13-24 7 16 9-12 7 27 8-21 10 24 7-8 5 11 6-19 10 23 6-7 7 13 7-17 6 16 9-8 9 15 12-5 8 11 12-10 8 20ZM-5 0l13-26 5 7 14-43 9 34 7-5 9 21 9-12 7 11 11-17 10 27Z"/>';
    horizon(79,1480,-6);
    pieces('Forest',87,[
      [36,`M-392 0Q-161 -117 -22 -92L115 -131 303 -112 ${side('496 -137','496 -137 633 -97 1023 -140 2300 -91')}V0Z`],
      [36,'M-318 0Q-147 -86 36 -59L134 -24 168 0Z']
    ]);
    pieces('Forest',95,[
      [30,'M32 0L82 -50 112 -125 130 -78 143 -96 161 -41 186 -71 200 -59 220 -139 243 -49 264 -62 297 -18 316 0Z'],
      [30,'M-254 0L-189 -17 -177 -42 -164 -23 -150 -29 -137 -54 -124 -32 -106 -63 -94 -46 -89 -53 -72 -26 -49 -71 -33 -27 -15 -52 -4 -38 14 -94 30 -45 52 -52 63 -39 86 -62 111 -34 156 0Z'],
      [30,`M32 0L122 -38 173 -84 179 -66 200 -100 227 -41 255 -108 285 -47 323 -76 415 -57 ${side('576 -87','576 -87 876 -53 1204 -96 2300 -67')}V0Z`]
    ]);
    plate.light = '<path fill="@" d="M-234-34l30-18 8-14 5 7 6-16 10 11 7-19 7 16 8-6 9 9 8-23 8 19 7-24 8 19 7-11 9 14 10-21 5 7 11-24 10 33 6-9 10 12 8-22 6 15 9-16 8 17 10-12 11 24ZM-149 0l16-34 7 16 13-26 8 22 8-6 6 10 11-9 8 13 11-6 12-31 5 21 7-7 16 37Z"/>';

    // A deeper window sees a narrower swathe of the same water. Its
    // horizontal cuts keep their curvature as the shores move apart.
    layer(-13,57,140,43,'-5400 0 10800 430','xMidYMin slice',drift);
    const west = editor ? -1300 : -5400, east = editor ? 1070 : 5400;
    pieces('Lake',98,[
      [9,`M${west} 0H${east}V63H${west}Z`],
      [9,'M-370 24Q-226 5 -71 19L87 13 299 33 69 47 -157 40Z'],
      [1,`M${west} 21L-1108 62 -699 24 -313 48Q-90 18 151 51L386 30 780 53 978 14 ${east} 42V146H${west}Z`],
      [27,`M${west} 111L-878 79 -552 111 -401 78 -206 103 -28 81 189 101 451 67 650 106 891 89 ${east} 122V229H${west}Z`],
      [27,'M-247 139L-65 128 112 147 365 112 536 127 339 172 57 169Z'],
      [27,'M-662 181L-431 126 -228 152 -44 158 -199 183 -455 168Z'],
      [34,`M${west} 167L-1194 148 -703 192 -425 158 -224 190Q-105 203 19 181L293 206 554 153 930 193 ${east} 162V301H${west}Z`],
      [34,'M-208 269Q-143 245 -32 243L88 221 238 234 477 179 690 208 562 262 276 291Z'],
      [26,`M${west} 218L-1350 279 -789 231 -487 267 -244 232 -105 258 40 268 257 255 444 277 966 226 ${east} 267V408H${west}Z`],
      [26,'M26 337L212 311Q331 282 439 294L692 250 899 311 357 348Z'],
      [26,'M-721 305L-465 266 -238 295 -137 284 48 346 -326 391Z'],
      [0,`M${west} 339L-1083 297 -703 337 -463 303 -230 353 -58 328 136 341 373 322 579 369 1087 327 ${east} 362V450H${west}Z`],
      [0,'M-410 433Q-207 397 -147 401L78 365 232 382 432 365 1380 430V445H-410Z'],
      [17,`M${west} 230L-1269 286 -958 242 -717 295Q-570 295 -417 337L-268 346 -149 385 -373 412H${west}Z`],
      [16,`M${west} 350L-1052 314 -819 349 -613 341 -298 406 -115 430 ${west} 450Z`],
      [17,`M${east} 225L1269 213 863 264 546 279 398 311 491 328 220 374 374 408H${east}Z`],
      [16,`M${east} 301L1093 285 643 335 554 327 459 364 314 376 134 430 ${east} 450Z`]
    ]);
    plate.light = '<path d="M-506 61l238-8 68 7-210 6ZM134 68l251-24-67 16ZM-391 114l212-5-84 10ZM95 117l251-3-124 11ZM-280 196l169 17-68 2ZM110 190l244-24-80 14ZM-395 246l196-29-83 20ZM130 250l231-28-79 17ZM-517 289l209-3 107 13ZM204 281l148-14-45 12ZM-327 361l189-6-68 13ZM155 354l196-18-37 11ZM-151 415l195-15-65 11ZM-95 64l120-5-40 9ZM-93 187l159-17-69 14ZM-131 312l115-28-47 21ZM25 370l141-22-82 23Z"/>';

    // Mirror the colours of the two mountains in broken, offset facets.
    const reflection = (x,dx) => layer(x-40,57,80,43,'-568 0 1136 430','xMidYMin meet',dx);
    reflection(27,-7);
    pieces('Reflections',115,[
      [26,'M-404 0H343L177 36 271 53 105 77 -142 50Z'],
      [17,'M-69 28H198L156 41 184 49 95 53 39 46Z'],
      [8,'M-49 74L105 77 271 53 202 78 286 95 164 119 12 114Z'],
      [24,'M12 114L164 119 286 95 245 120 286 142 82 162 -83 148Z'],
      [26,'M-224 148L-83 148 82 162 286 142 218 177 265 195 92 224 -38 237Z'],
      [25,'M32 211Q128 224 265 195L210 228 253 248 128 267 73 326 29 297Z'],
      [9,'M-48 205L32 211Q73 239 167 230L129 251 159 259 86 275 73 326 -8 279 47 271Z'],
      [0,'M-190 174L-48 205 47 271 -8 279 73 326 -84 296 -181 252 -78 249Z']
    ]);
    pieces('Reflections',127,[
      [18,'M-511 0H277L137 21 98 38 27 47 -96 28 -289 65 -534 53Z'],
    ]);
    pieces('Reflections',129,[
      [30,'M-557 30L-242 26 -161 85 -85 101 -27 128 -65 141 74 153 -75 192 -231 168 -512 215Z'],
      [36,'M-525 203L-273 165 -75 192 74 153 9 200 -91 222 -54 234 -196 280 -395 297Z']
    ]);
    plate.light = '<path d="M-315 234l203-29-95 20ZM-161 178l111-12-46 10ZM8 126l199 7-121 5ZM46 170l183-7-57 11ZM79 205l104-13-43 13ZM29 228l98 13-58 3ZM24 295l73 36-53-14ZM-152 213l37-8 5-19 3 18 57 4-56 4-5 23-4-21Z"/>';
    reflection(81,9);
    pieces('Reflections',123,[
      [8,'M-270 58L-108 27 54 53 235 44 75 96 -46 84 -109 108 -268 99 -203 82Z'],
      [24,'M-218 97L-109 108 -46 84 75 96 105 171 -49 185 -208 154 -142 137Z'],
      [25,'M-245 149L-155 163 -49 185 105 171 60 217 2 237 -135 209 -203 182 -124 184Z'],
      [9,'M-143 207L2 237 135 221 57 272 -64 250Z']
    ]);
    pieces('Reflections',128,[
      [18,'M-274 0H556L432 29 258 26 94 61 -17 35 -152 38 -71 26Z'],
    ]);
    pieces('Reflections',131,[
      [30,'M54 53L258 26 526 34 536 202 239 194 11 148 73 135 -82 108 42 80 -44 66Z'],
      [36,'M-74 169L11 148 239 194 536 202 505 283 81 256 144 226 16 208 63 197Z'],
      [26,'M-274 0L-152 38 -17 35 -95 47 -223 47 -310 63 -230 31Z']
    ]);
    plate.light = '<path d="M-205 88l126-23-47 14ZM-91 112l216 24-83-2ZM-94 156l136 9-54 4ZM-125 191l131 18-74-4ZM23 251l98-13-24 10ZM-236 187l44-5 5-28 4 25 66 1-66 7-4 21-5-19Z"/>';

    // Separate rows of sunlit ripples keep a low profile. In portrait the
    // rows draw in towards the disc and expose the turquoise between them.
    const glint = (top,height,scale,dx) => layer(sunX-40,top,80,height,
      [-scale*.4,0,scale*.8,height*10].join(' '),'xMidYMid meet',drift+dx);
    glint(57,5,860,0);
    pieces('Sun path',134,[
      [6,'M-169 0H167Q77 28 -72 21Z'],
      [13,'M-202 40L-64 16Q32 14 89 29L181 34Q132 58 -10 47Z']
    ]);
    plate.light = '<path d="M-116 30l121-6-65 11ZM-7 40l121-9-50 10Z"/>';
    glint(61.5,8,975,-5);
    pieces('Sun path',136,[
      [5,'M-253 43Q-144 0 33 8L162 4 67 38 -59 34Z'],
      [6,'M-164 73Q-32 11 143 26L276 50 135 67Q-16 45 -164 73Z']
    ]);
    plate.light = '<path d="M-150 25l140-7-75 12ZM-83 49l62-9 7-29 5 29 63 4-62 6-7 28-5-27Z"/>';
    glint(68,9,1050,0);
    pieces('Sun path',138,[
      [5,'M-230 9Q-79 -12 133 15L32 33 -53 27 -132 36Z'],
      [13,'M-258 54L-84 39Q14 9 207 17L291 42 120 46Q-77 96 -258 54Z']
    ]);
    plate.light = '<path d="M-169 56l196-18-95 18ZM60 42l111-10-57 12Z"/>';
    glint(75.5,11,1140,-9);
    pieces('Sun path',140,[
      [29,'M-244 35Q-91 21 38 8Q136 1 276 25L132 37 -47 51Z'],
      [5,'M-332 103Q-175 45 -47 51L132 37 238 51Q152 89 79 82Q-86 56 -332 103Z']
    ]);
    plate.light = '<path d="M-198 36L12 17-107 44ZM53 40l62-10 5-25 7 23 47 3-47 9-9 50-5-48ZM-232 84l131-15-77 16Z"/>';
    glint(85,11,1110,-14);
    pieces('Sun path',142,[
      [13,'M-236 34Q-119 -5 -5 12L126 30 37 52Q-72 78 -236 34Z'],
      [29,'M-307 101L-186 67 37 52Q103 31 228 64L67 79 -75 109 -156 92Z']
    ]);
    plate.light = '<path d="M-182 35l64-9 7-25 6 23 77 3-75 11-11 50-6-46ZM-101 86l211-29-89 19Z"/>';
    glint(93,9,1260,-9);
    pieces('Sun path',144,[
      [4,'M-286 67Q-138 14 67 2L188 26 58 38Q-92 78 -286 67Z']
    ]);
    plate.light = '<path d="M-179 53l221-43-75 24Z"/>';

    // The peninsulas sit in front of their reflections. Draw the small
    // trees with the headland, leaving the two big firs free to move.
    layer(-35,13,100,62,'-700 -620 1400 620','xMidYMax meet',-4);
    pieces('Shore',145,[
      [39,`${side('M-467 -165L-396 -180','M-2200 -179L-928 -202 -467 -165')} -298 -202 -86 -179 82 -164 154 -149 182 -159Q245 -144 328 -91L269 -77 -141 -14 ${side('-480 -27','-2315 -27')}Z`],
      [30,'M-279 -163L-197 -166 -141 -190 -42 -142 98 -89 -273 -51Z'],
      [30,'M-44 -132L146 -125 173 -109 232 -119 332 -91 188 -61 -62 -45Z'],
      [30,`${side('M-401 -189L-388 -194','M-2230 -213L-958 -178 -661 -227 -410 -189')} -326 -215 -293 -234 -222 -182 -110 -119 -223 -38 ${side('-401 -52','-2230 -52')}Z`],
      [18,`${side('M-485 -154L-432 -136','M-2220 -109L-697 -103 -485 -154')} -350 -107 -273 -151 -89 -104 -93 -42 ${side('-485 -35','-2215 -35')}Z`],
      [18,'M-213 -96L-76 -135 81 -93 143 -89 18 -59 -123 -28Z'],
      [18,`${side('M-387 -63L-248 -63','M-2205 -63L-248 -63')} -93 -42 49 -58 174 -43 -115 13 ${side('-343 -18','-343 -18 -970 12 -2177 -17')}Z`]
    ]);
    pieces('Rocks',157,[
      [16,'M115 -67L193 -109 242 -120 338 -90 380 -71 253 -65 214 -53Z'],
      [8,'M115 -67L193 -109 242 -120 214 -94 257 -90Z'],
      [35,'M-91 -38L-20 -97 49 -124 151 -68 214 -53 97 -45 27 -28Z'],
      [26,'M-88 -49L-20 -97 49 -124 7 -87 38 -84Z'],
      [16,`${side('M-395 -18L-400 -68','M-2080 -21L-606 -78 -400 -68')} -235 -109 -194 -102 -72 -68 50 -44 -138 -10 -307 12 ${side('-490 -31','-490 -31 -962 17 -2115 -18')}Z`],
      [17,'M-377 -47L-235 -109 -194 -102 -113 -79 -188 -53 -264 -67Z']
    ]);
    plate.light = '<path d="M138-146l90 22-70-6ZM178-91l58-26-32 22ZM6-97l32-20-7 9ZM-249-94l95 9-53 5ZM-141-47l89-6-46 11Z"/>';
    pieces('Pines',169,[
      [18,'M-258 -354L-290 -287 -274 -295 -311 -226 -287 -237 -325 -162 -268 -186 -264 -105H-248L-240 -185 -197 -166 -231 -236 -208 -231 -242 -295 -234 -291Z'],
      [30,'M183 -343Q170 -278 144 -257L161 -262 123 -213 148 -218 109 -164 150 -176 175 -160V-122H188L187 -168 204 -219Z'],
      [18,'M183 -343L208 -272 197 -277 225 -221 211 -224 245 -165 200 -179 187 -168 173 -205 186 -201 174 -261Z'],
      [30,'M47 -443Q27 -353 2 -333L21 -341Q5 -301 -23 -271L0 -277 -40 -207 -14 -215Q-33 -183 -61 -157L10 -173 38 -157V-93H57L67 -193 57 -329Z'],
      [2,'M47 -443L77 -352 65 -361Q78 -320 104 -291L86 -294 121 -235 99 -247Q120 -196 150 -176L119 -182 133 -155 57 -172 43 -222 61 -217 41 -291 55 -281 45 -337Z']
    ]);
    plate.light += '<path d="M58-358l26 59-14-13ZM71-298l39 60-23-11ZM83-237l47 56-30-15ZM185-279l28 66-16-17ZM-261-260l22 48-16-14Z"/>';

    layer(37,10,100,61,'-730 -610 1460 610','xMidYMax meet',4);
    pieces('Shore',152,[
      [39,`M-317 -69Q-246 -125 -146 -123L-53 -152 68 -142 203 -181 ${side('360 -145','360 -145 593 -170 824 -141 2195 -175')}V-32H-159Z`],
      [39,'M-158 -82L17 -119 81 -153 226 -130 355 -83 88 -40Z'],
      [39,'M-373 -45L-290 -92 -121 -106 29 -77 -67 -34Z'],
      [30,`M-93 -88L111 -125 194 -98 287 -149 ${side('515 -120','515 -120 810 -156 1241 -92 2178 -132')}V-26L37 -38Z`],
      [30,'M-330 -66L-230 -84 -177 -68 -63 -89 99 -64 200 -25 -190 -37Z']
    ]);
    pieces('Rocks',163,[
      [16,'M-373 -45L-275 -96 -208 -84 -148 -47 -255 -33Z'],
      [8,'M-373 -45L-275 -96 -208 -84 -276 -72 -311 -51Z'],
      [16,'M-212 -48L-159 -88 -68 -104 58 -35 -4 -21Z'],
      [17,'M-212 -48L-159 -88 -68 -104 -83 -77 -45 -74 -116 -68Z'],
      [16,`M-55 -39L62 -106 143 -76 205 -99 293 -58 ${side('391 -74V-14L338 -16','530 -92 642 -50 884 -77 2188 -61V-11L1063 -27 741 4 414 -25')} 278 -4 138 -26 80 -9Z`],
      [26,'M-55 -39L62 -106 143 -76 67 -85 34 -62Z']
    ]);
    plate.light = '<path d="M-269-102l109-13-75 17ZM-141-109l99-34-38 22ZM-332-60l51-29-17 16ZM-183-62l98-35-36 21ZM-19-53l86-48-28 24Z"/>';
    pieces('Pines',182,[
      [18,'M220 -362L192 -290 203 -292 163 -237 184 -244 144 -186 179 -199 158 -160 210 -178 212 -102H228L223 -174 270 -151 249 -216 265 -204 231 -269 241 -265Z'],
      [18,'M-216 -287L-238 -227 -228 -234 -253 -177 -238 -183 -264 -133 -223 -147 -221 -94H-209L-207 -143 -181 -132 -198 -175 -185 -173 -207 -225 -195 -219Z'],
      [30,'M-89 -391Q-72 -321 -39 -286L-63 -293 -20 -234 -44 -240 -2 -178 -31 -188 -11 -144 -79 -151 -74 -86H-93L-99 -212Z'],
      [2,'M-89 -391L-120 -296 -109 -302Q-118 -271 -141 -248L-126 -255 -157 -202 -137 -209Q-158 -175 -187 -149L-165 -156 -176 -128 -93 -150 -80 -203 -100 -191 -84 -267 -98 -259 -83 -330Z']
    ]);
    plate.light += '<path d="M-94-320l-21 61 16-19ZM-103-245l-25 56-23 16ZM-212-207l-22 38 15-6ZM211-242l-28 50 22-21Z"/>';

    // The nearest boughs sweep in towards the light. Anchor at the roots,
    // with more drift than the islands or the distant line of trees.
    function fir(east) {
      layer(east ? 72 : -15, east ? 16 : 10,44,east ? 55 : 65,
        '-198 -650 396 650','xMidYMax meet',
        east ? -15 : 17,east ? 'scale(-1 1)' : '');
      pieces('Pines',east ? 186 : 174,[
        [30,'M-3 -618Q-14 -537 -47 -493L-28 -504Q-59 -426 -90 -410L-56 -415 -84 -342 -62 -350 -121 -267 -83 -277 -135 -188 -111 -194Q-117 -162 -149 -135Q-73 -138 -18 -180L-23 -86 -44 -51 29 -51 12 -86 19 -165 60 -209 26 -343 14 -468Z'],
        [2,'M-3 -618Q11 -541 50 -483L24 -495 42 -462 -8 -491Z'],
        [2,'M-8 -491L42 -462Q62 -405 99 -376L59 -386 72 -359 20 -390Z'],
        [2,east ? 'M-6 -339Q43 -243 135 -203L100 -213 122 -186 96 -192Q111 -161 153 -143L110 -147 117 -129 19 -165 0 -238 21 -230Z'
          : 'M-6 -339Q43 -243 135 -203L96 -207Q118 -175 160 -159Q95 -137 19 -165L0 -238 21 -230Z'],
        [28,east ? 'M-8 -491L20 -390 72 -359 105 -313 68 -327 97 -301 13 -343Z'
          : 'M-8 -491L20 -390 72 -359 132 -291Q54 -323 13 -343Z'],
        [28,east ? 'M-6 -339L13 -343 97 -301 80 -305Q109 -247 144 -229L117 -233 135 -203Q43 -243 -6 -339Z'
          : 'M-6 -339L13 -343Q54 -323 132 -291L83 -303Q103 -243 135 -203Q43 -243 -6 -339Z'],
        [36,'M-28 -504Q-59 -426 -90 -410L-56 -415 -117 -339Q-64 -341 -27 -404Z'],
        [36,'M-27 -357Q-72 -296 -136 -281L-87 -284Q-131 -215 -168 -199L-102 -209 -44 -267Z']
      ]);
      plate.light = '<path d="M8-542Q14-504 35-485L14-497ZM13-462Q32-412 76-388L45-396ZM23-380Q64-327 107-305L51-327ZM21-320Q41-270 100-234L53-252ZM24-249Q59-190 123-164L73-178 44-202ZM-36-469L-44-408-86-363-57-407ZM-45-315L-67-252-120-218-89-259ZM-8-125L4-74-17-64Z"/>';
    }
    fir(false);
    fir(true);

    // Turn the same jewelled spandrel into all four corners. Both axes
    // share one scale, including the diamond and its fine metal setting.
    for (let i=0;i<4;i++) {
      const right = i%2, bottom = i>1;
      layer(right ? 78 : 0,bottom ? 68 : 0,22,32,'0 0 320 320',
        'x'+(right ? 'Max' : 'Min')+'Y'+(bottom ? 'Max' : 'Min')+' meet',0,
        `translate(${right*320} ${bottom ? 320 : 0}) scale(${right ? -1 : 1} ${bottom ? -1 : 1})`);
      pieces('Corners',194+i*3,[
        [16,'M0 0L117 117Q31 177 0 315Z'],
        [35,'M0 0L117 117Q177 31 315 0Z'],
        [5,'M80 80L146 52 112 112 52 146Z']
      ]);
      plate.gold = '<path d="M31 235Q41 167 122 122Q167 41 235 31M31 184Q29 64 184 31M36 131L54 54 131 36"/>' +
        '<path fill="@" stroke="none" d="M51 51L89 80 127 68 96 97 68 126 80 89ZM122 115L159 95 155 105 119 121 105 155 95 159Z"/>';
    }
    return scene();
  }

  // The ten stepped bays, base and central jewel keep their first 82
  // addresses, including the handedness of details painted in older drafts.
  function decoSteps(editor=false) {
    const {layer,pieces,scene} = glassLayers();
    const sides = [1,-1];
    const mirror = sign => sign < 0 ? 'scale(-1 1)' : '';
    // Percentage anchors separate the towers as the room opens out.
    // Native SVG offsets let front and back pass each other even when
    // the width and height grow in proportion. The cuts scale uniformly.
    const span = (centre,top,width,dx=0,sign=1,dy=0) =>
      layer(centre-100,top,200,100,[-width,0,2*width,1000].join(' '),
        'xMidYMin meet',dx*sign,mirror(sign),dy);
    // In the editor, stop just past the gallery so the bounding boxes
    // used by keyboard focus stay close to the visible glass.
    const reach = (end,extended=2400) => editor ? end : extended;
    // Append new cuts after the original five sections, in painting order.
    let next = 82;
    function add(section,cuts) {
      pieces(section,next,cuts);
      next += cuts.length;
    }

    // Two concentric fans share a centre behind the spire. The long rays
    // reach the sides of a panorama and continue above the crown in portrait.
    const sky = layer(-50,-19,200,128,'-900 -640 1800 1280','xMidYMid meet');
    const point = (angle,r) => {
      const a = angle*Math.PI/180;
      return Math.round(r*Math.sin(a))+' '+Math.round(-r*Math.cos(a));
    };
    const fan = (angles,tones,draw) => angles.slice(1).map((b,i) => {
      const a = angles[i];
      return [tones[i],draw(a,b,(a+b)/2,i)];
    });
    const edge = a => {
      if (!editor) return point(a,6500);
      if (Math.abs(a)>82) return (a>0 ? '1100' : '-1100')+' 60';
      return point(a,Math.min(456/Math.cos(a*Math.PI/180),1080/Math.abs(Math.sin(a*Math.PI/180))));
    };
    // Pinpricks of brass and long points of opal in the night glass.
    let sparks = '', pins = '';
    for (const sign of sides) {
      for (const [x,y,r] of [[154,-575,15],[336,-390,14],[424,-267,9],
        [605,-354,18],[956,-277,12]]) {
        const h = 2*r-3;
        pins += `M${x*sign} ${y-r*2}l4 ${h} ${r} 3-${r} 3-4 ${h}-4-${h}-${r}-3 ${r}-3Z`;
      }
      add('Sky',fan([0,8,15,21,31,39,45,53,59,68,79,130].map(a=>a*sign),
        [24,25,24,23,25,24,25,23,24,25,24],(a,b) =>
          'M'+point(a,320)+'L'+edge(a)+' '+edge(b)+' '+point(b,320)+'Z'));
      add('Sunburst',fan([0,12,21,31,41,53,63,73,99].map(a=>a*sign),
        [27,26,27,26,27,26,27,26],(a,b,m,i)=>{
          pins += 'M'+point(m,318)+'L'+point(m-1.4,374)+' '+point(m,i%2 ? 458 : 514)+' '+point(m+1.4,374)+'Z';
          return 'M'+point(a,230)+'L'+point(a,354)+' '+point(m,i%2 ? 424 : 488)+' '+point(b,354)+' '+point(b,230)+'Z';
        }));
      add('Sunlight',fan([0,11,22,34,46,57,67,96].map(a=>a*sign),
        [5,28,5,28,5,28,5],(a,b,m,i)=>{
          sparks += 'M'+point(a,256)+'L'+point(m,i%2 ? 318 : 353)+' '+point(m,249)+'Z';
          return 'M'+point(a,182)+'L'+point(a,263)+' '+point(m,i%2 ? 333 : 374)+' '+point(b,263)+' '+point(b,182)+'Z';
        }));
    }
    add('Halo',[[6,'M0 -233A233 233 0 0 1 233 0H-233A233 233 0 0 1 0 -233Z']]);
    sky.light = '<path fill="url(#sgDusk)" d="M-4800-4000h9600v6000h-9600Z"/><path d="'+sparks+'"/>';
    sky.gold = '<circle r="211"/><circle r="221" stroke-width="6" stroke-dasharray=".1 15"/><circle r="378"/><circle r="391" stroke-width="5" stroke-dasharray=".1 21"/><circle r="557"/><circle r="835" stroke-width="2"/><circle r="847" stroke-width="6" stroke-dasharray=".1 51"/><circle r="569" stroke-dasharray=".1 33" stroke-width="6"/><path fill="@" stroke="none" d="'+pins+'"/>';

    // A distant, lower skyline reaches past the outside buttresses. Cut
    // the lit windows in tiers, leaving the roofs against the sky.
    for (const sign of sides) {
      const city = span(50+sign*29,30,1580,-12,sign,4);
      const far = reach(756,3200), ground = reach(415), edgeBase = reach(580);
      add('Skyline',[
        [25,`M-498 ${ground}V174H-361V92H-337V52H-266V119H-87V58H80V133H192V101H230V61H288V30H346V114H392V194H432V118H478V60H547V116H575V184H646V135H740V194H${far}V${ground}Z`],
        [24,`M-276 ${ground}V96H-246V30H-217V0H-195V30H-167V96H-144V${ground}Z`],
        [16,`M-260 ${ground}V107L-206 47L-152 107V${ground}Z`],
        [33,`M366 ${ground}V160H387V116H403V70H434V116H450V160H467V${ground}Z`],
        [33,`M184 ${ground}V150H210V83H240V43H291V83H320V150H350V${ground}Z`],
        [16,`M291 ${edgeBase}V191H336V153H386V250H476V182H522V155H555V182H594V227H619V250H${far}V${edgeBase}Z`]
      ]);
      city.light = '<path d="M-214 60V28h15V60L-206 51ZM-315 119V64h9v55ZM-242 161v-48l11-13v61ZM-223 161V94l10-12v79ZM235 172v-58h10v58ZM255 172V70h10v102ZM275 172V93h10v79Z"/>';
      city.gold = '<path stroke-width="9" stroke-dasharray="10 15" d="M411 90v135M427 90v135M-194 106v88M-175 106v88M307 52v51M326 52v51M354 171v146M374 171v146M262 202v128M241 202v128M-342 114v53M-321 117v55M-117 162h123M-117 185h123M491 75v66M512 75v66M533 75v66M509 207v99M534 183v123M559 207v99M652 168h76M652 194h76M646 279h581M646 305h581"/>';
    }

    // The moonlit towers on the two wings move past the far roofs.
    for (const sign of sides) {
      const wing = span(50+sign*34,15,1510,14,sign,-2);
      const end = reach(548);
      add('Towers',[
        [35,'M-173 404V289H-145V231H-106V173H-79V113H-44V73L0 22L44 73V113H79V173H106V231H145V289H173V404Z'],
        [5,'M0 0L10 93H-10Z'],
        [31,'M0 62L33 120L0 98L-33 120Z'],
        [0,'M0 97Q66 131 66 194H-66Q-66 131 0 97Z'],
        [5,'M0 119Q45 146 45 195H-45Q-45 146 0 119Z'],
        [30,`M-91 ${end}V204L0 145L91 204V${end}Z`],
        [17,`M-49 ${end}V210L0 169L49 210V${end}Z`],
        [32,`M0 172L17 216V${end}H-17V216Z`],
        [34,`M-156 ${end}V311L-91 236V${end}Z`],
        [34,`M156 ${end}V311L91 236V${end}Z`],
        [2,`M91 303L192 235V${end}H91Z`],
        [30,`M123 337L218 272V${end}H123Z`]
      ]);
      wing.light = '<path d="M-85 213l8-4-1 169ZM85 213L77 209 78 378ZM-138 315l29-38-5 113ZM138 315l-29-38 5 51ZM103 306l78-54-78 75ZM148 338l58-42-49 74ZM-52 151Q-35 119 0 102L-38 146Z"/>';
      wing.gold = '<path d="M0 36V8M-60 122L-31 69M60 122L31 69M-77 188V147M77 188V147M-119 248V202M119 248V202M-84 216L0 157 84 216M-33 228V384M33 228V384M0 192V415M139 343L203 300V418"/><path stroke-width="8" stroke-dasharray="15 11" d="M-109 303v104M70 222v172M-70 222v172M166 348v97M184 334v111"/>';
    }

    // A lantern of opal, amber and turquoise rises in front of the sun.
    // The pinnacle is hung from the top, the jewel from the lower gallery.
    const crown = span(50,3,1080);
    const foot = reach(754);
    add('Spire',[
      [5,'M0 0L13 91 0 141 -13 91Z'],
      [16,'M0 68L31 112V136H54V173H81V218H111V451H-111V218H-81V173H-54V136H-31V112Z'],
      [6,'M0 88L13 117 0 148 -13 117Z']
    ]);
    for (const s of sides) {
      add('Spire',[
        [2,`M0 153L${45*s} 109V182L0 226Z`],
        [5,`M0 196L${68*s} 149V227L0 284Z`],
        [0,`M0 224L${87*s} 197V${foot}H0Z`],
        [31,`M0 245L${54*s} 214V${foot}H0Z`],
        [6,`M0 258L${22*s} 235V${foot}H0Z`]
      ]);
    }
    crown.gold = '<path d="M0 55V0M-38 128L0 165 38 128M-61 169L0 211 61 169M-75 224V520M75 224V520M0 260V942M-45 266V480M45 266V480M-86 213V165M86 213V165"/><path fill="@" stroke="none" d="M0 4L5 34 33 41 5 45 0 74-5 45-33 41-5 34ZM-31 369L0 418 31 369 0 484ZM-31 501L0 550 31 501 0 616Z"/>';
    crown.light = '<path d="M0 12L4 38 21 41 4 43 0 64-4 43-21 41-4 38ZM0 104L6 117 0 128ZM-59 178L-42 191-59 208ZM59 178L42 191 59 208ZM-44 234L-30 250-44 457ZM44 234L30 250 44 457Z"/>';

    // Facing pairs of stepped piers. Each centre flute ends in a lancet,
    // except the inner two which disappear behind the jewel.
    for (const sign of sides) {
      const left = sign < 0;
      for (let i=4;i>=0;i--) {
        const x = [130,292,466,656,862][i], y = [28,35,40,46,52][i];
        const h = [86,99,107,116,127][i], b = h-21;
        const toe = reach(790-y*10+Math.round(x*.19));
        const bay = span(50,y,1080,[0,-3,-5,-7,-10][i],sign,i>1 ? -3 : 0);
        bay.transform = 'translate('+sign*x+' 0)'+mirror(sign);
        const col = 3*i+(left ? 15 : 0), crest = 30+2*i+(left ? 10 : 0);
        const flute = 50+2*i+(left ? 9 : 0);
        const outer = i%2 ? 17 : 16;
        const cap = [outer,`M-${h} 45H-${b}V23H-44V0H44V23H${b}V45H${h}L0 117Z`];
        const side = [outer,`M${h} 88V${toe}H31V190L0 166Z`];
        const inner = [i%2 ? 2 : 0,`M-${h} 88L0 166L-31 190V${toe}H-${h}Z`];
        // In the original second bay the outer pane precedes the cap.
        pieces('Columns',col,i===1 ? [side,cap,inner] : [cap,side,inner]);
        pieces('Crests',crest,[
          [5,`M-${h} 45L0 117L${h} 45V88L0 166L-${h} 88Z`],
          [6,'M0 13L28 55L0 97L-28 55Z']
        ]);
        pieces('Flutes',i ? flute-1 : flute,[
          [i%2 ? 10 : 1,`M0 166L31 190V${toe}H-31V190Z`]
        ]);
        if (i) pieces('Flutes',flute,[[i%2 ? 5 : 13,`M0 181L15 218V${toe}H-15V218Z`]]);
        bay.gold = `<path d="M-${h-9} 39h19V31h20M${h-9} 39h-19V31h-20M-${h-9} 77L0 148 ${h-9} 77M-43 173V${toe}M43 173V${toe}M-36 55L0 5 36 55 0 105Z"/>`;
        bay.light = '<path d="M0 20L-21 54H0ZM-22 195L0 174-23 267ZM22 195L0 174 23 267ZM-65 129L-49 147-65 323ZM68 125L55 157 68 241Z"/><path fill="@" d="M0 90V55H21ZM48 166L65 258 48 399Z"/>';
      }
    }

    // The fan below the gem opens into longer blades in portrait.
    // Continue the dark outer facets all the way under the side rails.
    for (const sign of sides) {
      const rail = span(50,61,1020,0,sign);
      const end = reach(1080,3600), floor = reach(425,1900);
      add('Fan',[
        [35,`M0 24L${end} ${Math.round(end*.187+29)}V${floor}H0Z`],
        [29,`M0 24L${(floor-24)*2} ${floor}H0Z`],
        [0,`M0 24L${Math.round((floor-24)*1.38)} ${floor}H0Z`],
        [30,`M0 24L${floor} ${floor}H0Z`],
        [2,`M0 24L${Math.round((floor-24)*.65)} ${floor}H0Z`],
        [16,`M0 24L${Math.round((floor-24)*.37)} ${floor}H0Z`]
      ]);
      // Ten rising ribbons meet in pairs under the pendant.
      const levels = [0,37,83,128,151,193];
      const run = [201,198,194,189,187,182].map(v => Math.round(v*end/1080));
      pieces('Chevron',sign>0 ? 68 : 73,[5,2,17,5,1].map((tone,i) =>
        [tone,`M0 ${levels[i]}L${end} ${levels[i]+run[i]}V${levels[i+1]+run[i+1]}L0 ${levels[i+1]}Z`]));
      rail.gold = '<path d="M0 70L1500 343M0 95L1500 364M0 115L1500 378M0 180L1500 435M0 205L1500 458M23 286L75 469 51 571 90 524 0 815M0 339L43 470 0 641"/><path stroke-width="7" stroke-dasharray=".1 21" d="M0 105L1500 372"/><path fill="@" stroke="none" d="M47 271L87 348 106 438 61 360ZM313 274L680 454 462 365ZM130 288L168 330 248 478ZM8 361L29 465 8 567ZM100 440L173 540 229 759Z"/>';
      rail.light = '<path d="M171 43L852 180 407 99ZM117 68L569 148 248 110ZM161 184L829 298 401 239ZM203 279L469 447 357 344ZM76 259L145 446 116 401Z"/>';
    }

    // The brooch sits a little lower on the gold rails in a small window.
    // Keep the three feathers of each wing on the jewel's own scale.
    const jewel = layer(0,12,100,110,'-475 -550 950 1100','xMidYMid meet',0,'',4);
    for (const s of sides) {
      add('Wings',[
        [35,`M${108*s} -66L${329*s} -111L${243*s} 2L${124*s} 33Z`],
        [28,`M${110*s} -70L${355*s} -125L${309*s} -84L${125*s} -34Z`],
        [31,`M${125*s} -34L${309*s} -84L${272*s} -39L${148*s} -9Z`],
        [5,`M${148*s} -9L${272*s} -39L${244*s} -10L${151*s} 13Z`]
      ]);
    }
    pieces('Finial',78,[
      [4,'M0 -342L164 0L0 258V190L111 0L0 -234Z'],
      [5,'M0 -342L-164 0L0 258V190L-111 0L0 -234Z'],
      [6,'M0 -234L111 0L0 190L-111 0Z'],
      [3,'M0 -152L76 0L0 124L-76 0Z']
    ]);
    jewel.gold = '<path d="M142-62L311-101M-142-62L-311-101M0-299L146 0 0 234-146 0ZM0-264L126 0 0 212-126 0ZM0-184L92 0 0 153-92 0Z"/><path stroke-width="5" stroke-dasharray=".1 14" d="M0-284L136 0 0 222-136 0Z"/><path stroke="none" fill="@" d="M0-210L8-176 28-162 8-161 0-123-8-161-28-162-8-176ZM-148 0L-116-8-91 0-116 8ZM148 0L116-8 91 0 116 8Z"/>';
    jewel.light = '<path d="M164-40L285-71 236-48ZM-164-40L-285-71-236-48ZM0-141L-66-4-25-21ZM0-141L23-21 66-4ZM-23-11L0-81 23-11 0 27ZM-67 4L-27 0 0 116ZM-3-211L-101-2-6-175ZM5-304L140-2 102-72ZM-156 0L-33-259-66-166ZM11 221L149 9 65 152Z"/><path fill="@" d="M0 116L26 0 67 4ZM0-140L23-21 0-82ZM0 116L-20 4 0 34ZM-148 8L-20 218-53 143ZM115 5L7 178 39 110Z"/><path fill="#fff" d="M-32-100L-26-54-2-51-26-45-32-15-38-45-65-51-38-54ZM27 9L30 24 48 29 30 32 27 49 24 32 12 29 24 24Z"/>';

    // The corner fans follow the rim independently of the skyline.
    for (let i=0;i<4;i++) {
      const right = i%2, bottom = i>1;
      const corner = layer(right ? 78 : 0,bottom ? 68 : 0,22,32,'0 0 320 320',
        'x'+(right ? 'Max' : 'Min')+'Y'+(bottom ? 'Max' : 'Min')+' meet',0,
        `translate(${right*320} ${bottom ? 320 : 0}) scale(${right ? -1 : 1} ${bottom ? -1 : 1})`);
      add('Corners',[
        [35,'M0 0H310L249 41H190V67H132V102H102V132H67V190H41V249L0 310Z'],
        [29,'M0 0H205L100 52L55 95L0 206Z'],
        [5,'M0 0H136L61 61L0 136Z'],
        [3,'M58 58L147 86L103 103L86 147Z']
      ]);
      corner.gold = '<path d="M32 239L32 123L123 32H239M45 173V113L113 45H173M42 42L92 92M118 118L195 195"/><path fill="@" stroke="none" d="M163 163L178 189L221 221L189 178ZM45 45L60 42 80 80 42 60Z"/>';
    }
    return scene();
  }

  function irisArch(editor=false) {
    const {layer,pieces,scene} = glassLayers();
    // Keep the hand-cut petals in their original drawing coordinates.
    // Each stalk, flower and its engraving use one uniform scale.
    const flowers = {
      'Standards':[
        [25,'M184 388Q174 366 151 369C136 357 143 353 150 349Q159 345 160 337Q170 327 184 334Q197 342 204 331Q214 327 219 330Q226 334 228 348C213 372 216 392 220 412V429L218 433C209 412 192 403 184 388Z'],
        [24,'M218 433C209 412 192 403 184 388Q174 366 151 369Q145 378 147 386Q178 387 205 435L215 438Z'],
        [24,'M220 412Q220 372 245 357Q242 346 228 348C213 372 216 392 220 412Z'],
        [25,'M189 441C172 421 163 396 131 388Q126 384 122 385Q116 386 112 399C99 400 100 405 101 411Q105 418 98 427Q108 435 133 434Q153 435 176 440L189 441Z'],
        [24,'M206 447Q203 441 203 434L205 435Q170 375 131 388C163 396 172 421 189 441L206 447Z'],
        [24,'M176 440Q153 435 133 434Q108 435 98 427C100 450 163 440 177 454L181 452L169 442L176 440Z'],
        [25,'M237 404C238 382 239 364 258 354Q272 344 275 353Q279 360 291 355Q302 359 303 365Q304 371 293 380C290 386 254 402 234 436L237 404Z'],
        [24,'M220 429C218 393 225 356 258 354C239 364 238 382 237 404L234 437L230 444L229 446Q229 435 222 425Z'],
        [24,'M293 380C290 386 254 402 234 436Q244 422 262 419L256 433Q265 416 282 404C295 395 305 387 293 380Z'],
        [15,'M655 249Q651 215 617 210C601 188 612 185 624 181Q638 180 642 169C654 158 665 166 676 174C687 182 697 189 706 179Q720 177 727 184Q735 191 733 211C701 239 697 268 696 296L689 320L684 325Q679 299 668 280Q659 265 655 249Z'],
        [7,'M666 323L679 331L684 325Q679 299 668 280Q659 265 655 249Q651 215 617 210Q605 220 605 232Q647 245 666 323Z'],
        [7,'M696 296C706 263 724 235 752 231Q751 214 733 211C701 239 697 268 696 296Z'],
        [15,'M641 324C626 290 623 253 581 229Q576 221 570 221Q561 220 551 236C532 232 532 239 531 248Q534 259 521 269C532 289 583 292 624 318L641 324Z'],
        [7,'M662 340L663 321L666 323Q642 225 581 229C623 253 626 290 641 324L662 340Z'],
        [7,'M624 318C583 292 532 289 521 269C517 288 546 300 574 311Q607 324 619 338L626 336L612 318H624Z'],
        [15,'M706 335L705 337C730 292 725 240 771 232C789 223 792 229 796 237C799 243 802 250 817 246Q830 256 829 264Q828 274 810 281C802 288 747 296 706 335Z'],
        [7,'M689 320C700 270 725 221 771 232C725 240 730 292 705 337L697 345L695 347Q698 332 693 315Z'],
        [7,'M810 281C802 288 747 296 706 335Q726 320 751 324L737 340C747 325 768 318 785 311C807 303 823 296 810 281Z'],
        [29,'M1168 415Q1175 393 1197 393C1210 380 1203 377 1195 373Q1187 371 1184 363C1178 355 1169 360 1161 364Q1150 372 1141 364Q1132 362 1127 365Q1121 369 1121 383C1139 404 1139 424 1137 443L1139 459L1142 463Q1149 446 1157 434Q1165 425 1168 415Z'],
        [28,'M1142 463Q1149 446 1157 434Q1165 425 1168 415Q1175 393 1197 393Q1205 401 1203 408Q1174 414 1154 463L1145 467Z'],
        [28,'M1137 443C1133 420 1124 399 1106 394Q1108 383 1121 383C1139 404 1139 424 1137 443Z'],
        [29,'M1171 466C1184 445 1190 420 1219 409Q1223 404 1227 404Q1233 405 1238 416Q1255 416 1250 426Q1248 434 1255 441C1246 453 1212 450 1183 464L1171 466Z'],
        [28,'M1156 475V462L1154 463Q1180 401 1219 409C1190 420 1184 445 1171 466L1156 475Z'],
        [28,'M1183 464C1212 450 1246 453 1255 441C1256 454 1236 459 1216 464Q1193 469 1184 477L1180 475L1190 464H1183Z'],
        [29,'M1127 468C1115 436 1123 403 1093 393C1082 385 1080 389 1077 394Q1074 402 1062 398Q1052 404 1052 409Q1052 415 1063 422C1068 427 1103 438 1127 468Z'],
        [28,'M1139 459C1136 425 1125 390 1093 393C1123 403 1115 436 1127 468L1132 475Q1132 466 1137 455Z'],
        [28,'M1063 422C1068 427 1103 438 1127 468Q1116 455 1098 456L1106 468Q1095 452 1077 444C1063 437 1053 431 1063 422Z']
      ],
      'Falls':[
        [26,'M146 483Q133 497 127 522Q141 506 160 519L168 506Q162 520 161 531Q159 543 154 550Q144 551 137 560C130 568 124 574 112 559Q113 547 104 544C98 541 93 538 103 525Q116 491 146 483Z'],
        [24,'M176 457Q120 454 102 501Q96 503 95 507Q92 514 103 525Q116 491 146 483Q170 458 219 467L216 466Q198 464 176 457Z'],
        [24,'M210 475L219 467L210 480C183 494 178 514 173 529Q171 550 154 550Q159 543 161 531Q162 520 168 506Q182 489 209 481Z'],
        [26,'M331 471Q314 466 304 478L315 494L327 509Q332 499 347 504Q353 506 356 504Q360 501 360 493C352 485 357 480 360 475C365 470 368 466 354 460C327 440 311 439 294 445Q314 451 331 471Z'],
        [24,'M266 436L246 451Q272 438 294 445C311 439 327 440 354 460Q358 450 356 445Q353 439 342 438C320 416 290 419 262 435Z'],
        [24,'M300 484Q281 472 256 472Q284 479 297 496Q309 512 327 509L315 494L304 478L300 484Z'],
        [26,'M204 573C201 590 207 590 216 588Q226 585 238 593Q247 599 253 592Q259 585 267 587Q272 589 275 587Q280 583 279 573Q291 573 294 569Q297 563 291 551C294 530 283 522 269 511Q258 502 246 489Q257 505 272 515Q252 521 250 547Q233 527 219 528L214 535C203 547 194 557 204 573Z'],
        [24,'M205 509Q219 498 225 480Q223 493 218 501Q209 514 210 532L219 528L214 535C203 547 194 557 204 573C190 577 172 562 191 554C179 533 191 522 205 509Z'],
        [24,'M231 462Q237 477 246 489Q258 502 269 511C283 522 294 530 291 551C308 542 304 535 301 528Q297 522 301 516C297 490 256 501 231 462Z'],
        [27,'M565 366Q541 380 523 412Q549 396 570 421L586 406C565 428 565 453 549 461Q534 460 522 469C509 477 498 483 488 457C494 445 488 439 483 433C476 427 470 421 489 406Q520 365 565 366Z'],
        [7,'M616 342C569 326 523 333 497 373Q488 374 484 379Q478 387 489 406Q520 365 565 366Q608 340 672 372L669 370Q644 360 616 342Z'],
        [7,'M657 379L672 372L655 387C612 396 596 421 584 441C574 457 567 469 549 461C565 453 565 428 586 406Q612 389 653 387Z'],
        [27,'M825 422Q810 388 785 372C810 370 833 378 862 416C879 430 873 434 865 440C858 445 849 450 857 465Q854 476 847 477Q842 479 835 474Q816 462 805 473C796 462 795 441 785 422Q804 409 825 422Z'],
        [7,'M750 348L715 361Q757 353 785 372C810 370 833 378 862 416Q872 405 870 396Q868 387 853 381C833 342 790 334 744 344Z'],
        [7,'M778 428Q757 404 721 394C748 406 759 426 768 443C778 460 785 473 805 473C796 462 795 441 785 422L778 428Z'],
        [27,'M610 513C598 536 607 537 619 539C629 541 641 542 648 555Q658 567 670 559Q681 553 691 558Q698 562 703 560Q710 558 713 542Q729 548 736 543Q743 537 738 517C751 490 740 474 724 453Q712 437 701 413Q710 440 727 460Q697 460 684 495Q667 461 649 457L638 464C618 477 601 487 610 513Z'],
        [7,'M636 425Q661 415 676 393C663 419 639 427 634 459Q641 456 649 457L638 464C618 477 601 487 610 513C588 514 569 485 600 482C591 448 612 437 636 425Z'],
        [7,'M691 371Q694 394 701 413Q712 437 724 453C740 474 751 490 738 517C766 512 764 500 761 490Q758 479 766 473C768 455 756 445 740 433C722 420 701 404 691 371Z'],
        [30,'M1217 501Q1232 512 1240 536Q1225 522 1209 537L1199 526Q1208 539 1210 548Q1212 560 1219 565Q1229 566 1236 573C1244 579 1251 585 1260 568Q1257 557 1265 553C1270 549 1275 546 1264 535Q1247 504 1217 501Z'],
        [28,'M1186 480C1218 474 1248 483 1262 512Q1268 513 1269 517Q1273 523 1264 535Q1247 504 1217 501Q1191 480 1146 495L1148 494L1186 480Z'],
        [28,'M1155 501L1146 495L1156 507C1183 516 1191 535 1198 549C1203 560 1207 569 1219 565Q1212 560 1210 548Q1208 539 1199 526Q1184 512 1157 507Z'],
        [30,'M1040 514Q1053 493 1071 484C1055 481 1039 484 1016 506C1003 514 1007 517 1012 522Q1021 527 1015 539Q1016 547 1020 548Q1023 550 1028 547Q1042 541 1048 549Q1054 544 1058 534L1066 517Q1055 507 1040 514Z'],
        [28,'M1096 472L1118 484Q1092 475 1071 484C1055 481 1039 484 1016 506Q1011 498 1013 493Q1015 487 1025 484C1042 460 1071 459 1101 470Z'],
        [28,'M1071 522Q1087 508 1111 505C1092 510 1083 523 1075 533C1068 543 1062 552 1048 549Q1054 544 1058 534L1066 517L1071 522Z'],
        [30,'M1174 594C1179 610 1174 610 1165 610Q1154 608 1144 618Q1137 625 1130 619Q1123 613 1116 616L1108 617Q1103 614 1103 604Q1092 606 1088 602Q1084 597 1089 585C1082 566 1092 556 1104 543Q1114 534 1123 519Q1114 536 1101 548Q1121 551 1126 575Q1141 554 1153 554L1160 559C1172 569 1182 578 1174 594Z'],
        [28,'M1165 533Q1150 525 1141 508C1147 527 1162 534 1163 556Q1158 553 1153 554L1160 559C1172 569 1182 578 1174 594C1188 596 1203 579 1184 574C1192 553 1179 543 1165 533Z'],
        [28,'M1133 492L1123 519Q1114 534 1104 543C1092 556 1082 566 1089 585C1070 579 1073 571 1076 564Q1080 558 1074 553C1075 528 1115 533 1133 492Z']
      ],
      'Throat':[
        [14,'M127 522Q143 453 219 467Q163 469 145 505Q185 490 219 467L210 475L209 481Q172 493 160 519Q141 506 127 522Z'],
        [14,'M246 451L234 460Q276 443 309 464Q269 468 233 464L237 470L242 473Q276 468 300 484Q310 465 331 471Q293 427 246 451Z'],
        [14,'M226 466Q249 499 244 524Q223 509 225 481Q223 493 218 501Q209 514 210 532Q225 519 250 547Q252 521 272 515Q246 498 231 462L226 466Z'],
        [25,'M206 447Q211 460 226 466Q202 465 172 456L181 452L169 442Q187 436 206 447Z'],
        [25,'M229 446Q239 422 262 419L256 433L266 436L226 466Q230 456 229 446Z'],
        [6,'M203 434Q204 457 226 466Q235 446 222 425L215 438Z'],
        [14,'M523 412Q572 322 672 372Q594 353 555 396Q616 390 672 372L657 379L653 387Q597 389 570 421Q549 396 523 412Z'],
        [14,'M715 361L695 369Q761 361 797 404Q741 393 692 374L695 383L701 389Q751 397 778 428Q799 406 825 422Q791 347 715 361Z'],
        [14,'M681 374Q701 428 685 462Q661 433 675 394C663 419 639 427 634 459Q660 448 684 495Q697 460 727 460Q698 426 691 371L681 374Z'],
        [15,'M662 340Q664 359 681 374Q650 364 612 339L626 336L612 318Q640 317 662 340Z'],
        [15,'M681 374L750 348L737 340L751 324Q717 318 695 347Q692 362 681 374Z'],
        [6,'M663 321Q655 353 681 374Q703 350 693 315L679 331Z'],
        [14,'M1240 536Q1216 471 1146 495Q1199 489 1221 522Q1181 512 1146 495L1155 501L1157 507Q1194 513 1209 537Q1225 522 1240 536Z'],
        [14,'M1118 484L1131 491Q1088 480 1060 504Q1098 503 1132 494L1129 500L1125 504Q1091 504 1071 522Q1058 506 1040 514Q1069 467 1118 484Z'],
        [14,'M1139 496Q1121 529 1129 553Q1148 536 1142 509C1147 527 1162 534 1163 556Q1147 546 1126 575Q1121 551 1101 548Q1124 528 1134 492L1139 496Z'],
        [29,'M1156 475Q1153 487 1139 496Q1161 491 1189 479L1180 475L1190 464Q1172 461 1156 475Z'],
        [29,'M1139 496L1096 472L1106 468L1098 456Q1121 455 1133 476Q1133 486 1139 496Z'],
        [6,'M1156 462Q1159 484 1139 496Q1127 478 1137 455L1145 467Z']
      ],
      'Beards':[
        [5,'M219 467Q163 469 145 505Q185 490 219 467Z'],
        [5,'M234 460L231 462L233 464Q269 468 309 464Q276 443 234 460Z'],
        [5,'M226 466C224 492 225 512 244 524Q249 499 226 466Z'],
        [5,'M672 372Q594 353 555 396Q616 390 672 372Z'],
        [5,'M695 369L691 371L692 374Q741 393 797 404Q761 361 695 369Z'],
        [5,'M681 374C670 409 662 438 685 462Q701 428 681 374Z'],
        [5,'M1146 495Q1199 489 1221 522Q1181 512 1146 495Z'],
        [5,'M1131 491L1133 492L1132 494Q1098 503 1060 504Q1088 480 1131 491Z'],
        [5,'M1139 496C1144 519 1146 539 1129 553Q1121 529 1139 496Z']
      ]
    };

    // The vault and the lake span the frame. The separate tips of the
    // three lancets carry pendants on their own, unstretched scales.
    // The unpainted spandrels use @ followed by a palette index. They
    // fade towards the same backing as the glass in front of them.
    const vault = layer(0,0,100,100,'0 0 1600 1000','none');
    vault.back = '<path @16 d="M0 0H1600V720H0Z"/>';
    for (const turn of ['',' transform="translate(1600 0) scale(-1 1)"']) {
      vault.back += `<g${turn}>
        <path @0 d="M0 0H800Q580 68 451 339Q284 79 0 390Z"/>
        <path @24 d="M0 336Q147 113 287 116Q115 105 0 0ZM448 0Q597 116 451 339Q628 96 800 0Z"/>
        <path @17 d="M0 0Q158 11 287 116Q120 117 0 0ZM287 116Q394 112 448 0Q333 21 287 116ZM451 339Q324 142 448 0Q576 160 451 339Z"/>
        <path @2 d="M39 13Q164 37 251 104Q120 82 39 13ZM415 22Q379 80 309 104Q329 61 415 22ZM451 299Q380 177 448 42Q523 183 451 299Z"/>
        <path @7 d="M451 255Q343 125 448 69Q557 125 451 255Z"/>
        <path @5 d="M451 221Q399 121 449 100Q497 133 451 221Z"/>
      </g>`;
      vault.gold = (vault.gold || '')+`<path${turn} d="M0 184Q53 85 224 112M0 18Q110 126 289 122Q406 117 453-23M433-4Q322 147 451 339Q589 125 465-5M541 193Q602 79 770-7M307 107Q315 49 266 9Q222 48 253 94"/>
        <path${turn} fill="@" stroke="none" d="M266 26l18 38-9 31-14-32ZM451 120l8 41-9 28-6-28ZM570 118Q597 48 668 29Q627 83 570 118Z"/>`;
    }

    // The three sets of sky cuts start at 0, 9 and 20 in saved drafts.
    // The middle arch sits in front and conceals both inner shoulders.
    for (const [x,y,w,i,first,n,dx] of [
      [18,12,39,0,0,2,-8],[82,12,39,2,20,3,8],[50,1,42,1,9,4,0]
    ]) {
      const bay = layer(x-w/2,y,w,72-y,'-300 0 600 600','none',dx);
      const bands = [[0,300,437],[55,280,452],[95,263,462]];
      const half = (j,s) => {
        const [tip,width,base] = bands[j];
        return `M${s*width} 600V${base}C${s*width} ${tip+139} ${s*79} ${tip+173} 0 ${tip}V600Z`;
      };
      const ogee = (t,u,b) => `M-${u} 600V${b}C-${u} ${t+139}-79 ${t+173} 0 ${t}C79 ${t+173} ${u} ${t+139} ${u} ${b}V600`;
      pieces('Sky',first,[
        [16,half(0,-1)],[0,half(0,1)],[0,half(1,-1)],[17,half(1,1)],[1,half(2,-1)],[9,half(2,1)],
        [14,'M-238 600V478C-238 292 -79 326 0 153C79 326 238 292 238 478V600Z']
      ]);
      const panes = [
        [6,'M-216 600Q-146 338 0 238Q-92 373 -81 600Z'],
        [6,'M216 600Q146 338 0 238Q92 373 81 600Z'],
        [6,'M-237 590Q-220 369 -78 282Q-150 402 -172 590Z'],
        [6,'M237 590Q220 369 78 282Q150 402 172 590Z']
      ];
      pieces('Sky',first+7,panes.slice(0,n));
      bay.honey = ogee(153,238,478)+'Z';
      bay.gold = `<path d="${ogee(17,293,440)}${ogee(38,287,445)}${ogee(78,271,458)}"/>
        <path stroke-dasharray=".1 15" stroke-width="5" d="${ogee(28,290,442)}"/>
        <path d="M-243 441Q-251 299-38 182Q-192 307-243 441ZM243 441Q251 299 38 182Q192 307 243 441Z"/>`;
      bay.light = '<path d="M-254 395Q-211 274-103 242Q-197 294-254 395M254 395Q211 274 103 242Q197 294 254 395"/>';
      const gem = layer(x-25,y,50,i === 1 ? 43 : 50,'-300 0 600 586','xMidYMin meet',dx);
      pieces('Crown',49+i*2,[
        [5,'M0 0Q8 77 81 112Q18 129 0 195Q-18 129 -81 112Q-8 77 0 0Z'],
        [14,'M0 49Q9 83 40 110Q12 132 0 163Q-12 132 -40 110Q-9 83 0 49Z']
      ]);
      gem.light = '<path d="M0 56L-6 108-34 110ZM-69 111Q-16 82-3 31L-46 105Z"/>';
      gem.gold = '<path d="M0 62V155"/>';
    }

    // Join the water from all three windows into one pond. Keep each
    // ripple on its original side, with its own key and tone.
    const pond = layer(-6,55,112,54,'-80 0 1760 540','none',-8,'',-5);
    const ripples = [
      [30,9,'M-90 26Q145 93 426 67L531 155H-90Z'],
      [37,9,'M426 67Q800 11 1124 61L991 155H531Z'],
      [42,9,'M1124 61Q1458 97 1690 19V155H991Z'],
      [36,1,'M-90 84Q91 112 281 98L416 182H-90Z'],
      [33,1,'M281 98Q619 59 798 88L725 182H416Z'],
      [45,1,'M798 88Q994 73 1340 97L1176 182H725Z'],
      [48,1,'M1340 97Q1511 126 1690 71V182H1176Z'],
      [32,9,'M-90 133Q279 108 700 136L915 222H-90Z'],
      [44,9,'M700 136Q1072 106 1690 148V222H915Z'],
      [35,1,'M-90 182Q207 142 458 163L576 276H-90Z'],
      [39,1,'M458 163Q881 190 1170 154L1064 276H576Z'],
      [47,1,'M1170 154Q1409 135 1690 191V276H1064Z'],
      [31,9,'M-90 230Q258 181 635 212L531 330H-90Z'],
      [38,9,'M635 212Q874 182 1048 204L1209 330H531Z'],
      [43,9,'M1048 204Q1371 187 1690 238V330H1209Z'],
      [34,1,'M-90 256Q234 281 404 248L234 550H-90Z'],
      [41,1,'M404 248Q651 220 848 273L955 550H234Z'],
      [40,1,'M848 273Q974 212 1291 259L1097 550H955Z'],
      [46,1,'M1291 259Q1522 280 1690 271V550H1097Z']
    ];
    for (const [key,tone,path] of ripples) pieces('Water',key,[[tone,path]]);
    pond.light = '<path d="M44 74l178-10-92 15ZM370 92l137-14-39 12ZM461 103l110-7-52 8ZM610 63l277-10-148 14ZM832 79l167-13-33 10ZM971 119l187-3-103 9ZM1293 94l229-9-119 15ZM1484 112l109-8-33 8ZM166 137l137-7-27 8ZM515 160l188-25-61 15ZM809 178l141-1-76 9ZM916 146l156-7-84 12ZM1133 159l209-14-69 13ZM699 243l193-9-57 10Z"/>';

    // The long leaves behind the flowers rise up between the arches.
    // Their tips move outwards as the window opens.
    const sprays = [[18,68,1],[82,92,-1],[50,80,1]];
    for (const [x,i,s] of sprays) {
      const centre = i === 80;
      const blades = layer(x-35,41,70,65,'-540 0 1080 650','none',
        centre ? 0 : -4*s,s > 0 ? '' : 'scale(-1 1)');
      pieces('Leaves',i,[
        [18,centre ? 'M-41 649Q-55 358 -222 172Q-59 261 16 628Z' : 'M-32 631Q-123 260 -322 106Q-98 187 38 631Z'],
        [18,centre ? 'M-19 645Q14 313 195 158Q98 318 9 645Z' : 'M-13 631Q21 149 256 3Q106 231 48 631Z']
      ]);
      blades.light = centre ? '<path d="M-184 204Q-78 312-41 508Q-85 337-184 204M164 191Q81 319 43 497Q56 313 164 191"/>' :
        '<path d="M-286 133Q-114 247-56 437Q-139 233-286 133M209 54Q78 269 38 482Q56 272 209 54"/>';
    }
    // Let the stems run under the sill in tall rooms. In the fixed
    // editor stop just beyond the frame to keep focus bounds local.
    const end = editor ? 390 : 4500;
    for (const s of [1,-1]) {
      const bud = layer(s === 1 ? -40 : 40,-59,100,200,'-472 -567 944 1134','xMidYMid meet',
        -1*s,s === 1 ? '' : 'scale(-1 1)',-4);
      pieces('Stem',s === 1 ? 56 : 59,[[2,`M-7 17C-32 191 76 195 84 380V${end}H105V380C99 191 -5 181 10 17Z`]]);
      pieces('Bud',s === 1 ? 60 : 64,[
        [s === 1 ? 24 : 28,'M-46 -60Q-6 -34 -2 -9C-2 -58 -24 -96 -45 -119Q-55 -93 -46 -60Z'],
        [s === 1 ? 25 : 29,'M-45 -119C-24 -96 -2 -58 -2 -9L12 -29Q14 -83 -45 -119Z'],
        [10,'M-61 -71Q-54 -4 0 34C-7 -27 -18 -39 -61 -71Z'],
        [2,'M0 34Q-26 -2 28 -63Q34 2 0 34Z']
      ]);
      bud.light = '<path d="M-41-99Q-35-50-11-28Q-20-65-41-99M-48-51Q-36-21-9 6Z"/>';
    }

    // The outer irises descend along their stalks as the opening gets
    // taller. On a wide sill they spread out to flank the violet bloom.
    // Each viewBox places the flower above or below its percentage
    // anchor. Native offsets separate petals and arches even at 2:1.
    function bloom(i,x,y,dx,dy,box,pose,stem) {
      const flower = layer(x-90,y-100,180,200,box,'xMidYMid meet',dx,'',dy);
      pieces('Stem',[55,57,58][i],[[18,stem]]);
      // Bevel the largest upright and the front fall. The smaller
      // folds share the finer engraved veins and scalloped highlights.
      flower.facets = [104+i*9,137+i*9];
      for (const [section,first,count] of [['Standards',104,9],['Falls',131,9],['Throat',158,6],['Beards',176,3]]) {
        pieces(section,first+i*count,flowers[section].slice(i*count,(i+1)*count));
      }
      flower.gold = `<path transform="${pose}" stroke-width="2" d="M2-63Q5-135-38-191M-60-66Q-87-107-138-118M53-66Q84-108 132-114M-139 50Q-151 68-179 66M-137 54Q-146 79-150 91M131 55Q147 71 173 70M130 58Q141 87 146 96M-8 126Q-29 126-49 158M24 125Q45 133 53 164M8 149Q1 149 7 184"/>`;
      flower.light = `<g transform="${pose}">
        <path d="M-61-176Q-45-182-39-209C-15-221 7-182 37-201Q22-177-13-191Q-42-198-61-176M-51-170Q-11-169-5-84Q-25-154-51-170M12-102Q9-150 47-184Q23-144 12-102M-160-101Q-149-112-146-129Q-119-129-123-145Q-90-130-75-84Q-113-136-160-101M61-82Q83-151 108-141Q116-113 146-125Q92-104 61-82M-185 5Q-155-40-87-21Q-145-22-185 5M84-16Q141-41 181 9Q133-22 84-16M-207 63Q-199 32-156 13Q-184 31-207 63M198 57Q184 27 149 14Q183 39 198 57M-83 143Q-66 83-21 66Q-69 100-83 143M38 72Q77 90 84 133Q70 98 38 72M-58 178Q-25 174-13 196Q-41 181-58 178M28 181Q53 184 62 164Q61 189 28 181"/>
        <path d="M-5 49l14-12-13 22 18-8-18 18 19-8-17 18 16-6-9 16M-111 29l8-12 3 10 10-14 1 12 13-15-1 13 14-12M73 23l-4-11 16 13-4-13 16 16-2-11 15 14"/>
      </g>`;
    }

    bloom(0,18,77,4,3,'-609 -102 1670 1390','translate(222 462) rotate(-15) scale(.632)',
      `M210 551C223 629 123 688 184 785V${editor ? 798 : 2300}H206V785C141 685 256 605 229 551Z`);
    bloom(2,82,77,-4,5,'364 -42 1550 1290','translate(1142 490) rotate(7) scale(-.608 .608)',
      `M1134 569C1123 658 1225 689 1172 786V${editor ? 793 : 2300}H1152V786C1194 699 1100 640 1114 569Z`);
    bloom(1,50,29,0,3,'-4 -504 1370 1550','translate(678 366) rotate(1) scale(.91)',
      `M664 500C664 655 625 679 663 815Q684 883 684 957V${editor ? 975 : 6400}H711V957Q711 875 690 812C653 673 693 662 693 500Z`);

    // Three sprays of sword leaves in front of the stalks.
    for (const [x,i,s] of sprays) {
      const centre = i === 80;
      const front = layer(x-30,centre ? 59 : 69,60,centre ? 46 : 35,
        '-480 0 960 500','none',centre ? 0 : 11*s,s === 1 ? '' : 'scale(-1 1)');
      pieces('Leaves',i+2,[
        [2,'M-37 500Q-137 244 -411 208Q-230 298 -220 500Z'],
        [2,'M10 500Q-76 192 -224 63Q-119 257 -112 500Z'],
        [10,'M25 500Q16 207 -224 63Q-76 192 10 500Z'],
        [2,'M-24 500Q29 213 250 38Q137 206 109 500Z'],
        [10,'M-55 500Q-38 216 250 38Q29 213 -24 500Z'],
        [2,'M103 500Q174 258 389 229Q246 318 257 500Z'],
        [10,'M34 500Q106 266 389 229Q174 258 103 500Z'],
        [2,'M59 500Q169 328 288 314Q202 373 161 500Z'],
        [2,'M-78 500Q-165 339 -349 289Q-194 395 -199 500Z'],
        [10,'M42 500Q-123 301 -349 289Q-165 339 -78 500Z']
      ]);
      front.light = '<path d="M-200 96Q-67 237-47 373Q-101 200-200 96M217 88Q123 205 102 360Q142 204 217 88M-298 302Q-123 349-67 441Q-143 351-298 302M119 411Q161 319 316 251Q164 307 119 411"/>';
      front.gold = '<path d="M-205 93Q-51 251-22 411M223 76Q75 233 35 359M-282 310Q-126 346-24 469M157 460Q183 393 246 349"/>';
    }
    return scene();
  }

  // Zoom enlarges the editor without moving the subject under the brush.
  const glassWorkSurfaces = {iris:irisArch(true),lake:alpineLake(true),deco:decoSteps(true)};
  const glassScenes = {
    iris:irisArch(),
    lake:alpineLake(),
    deco:decoSteps()
  };

  const glassPatterns = {diamonds:'Diamonds', arches:'Arches', petals:'Petals', tiles:'Tiles'};
  const glassPalettes = {
    Cathedral:['#1242c2','#53ccfe','#039b92','#cc1242','#f86823','#ffbd29','#fff0b3','#7641c8'],
    'Clear glass':['#2647c4','#2ec0e5','#16a066','#d62751','#f26b25','#ffce46','#fff9ee','#8d45c4'],
    Peacock:['#244bd4','#38b8fa','#00ab8b','#16dfcf','#8bd23e','#e9c448','#c8fff4','#6348d2'],
    Sunset:['#743c94','#ec7aaa','#e04162','#ff803c','#ffc057','#ffdf86','#ffecc2','#b73780'],
    Moonlight:['#374886','#a3d6ff','#6096cd','#aa83fa','#d9b4fd','#8fe2ed','#f7f5ff','#6464ce'],
    Tiffany:['#225995','#68d6da','#25977b','#9463b9','#ee936a','#efc65b','#fff4ce','#6751ad'],
    Victorian:['#203766','#689397','#126347','#921636','#b95032','#d3a044','#ffedc8','#572653'],
    'Art Nouveau':['#345568','#89b7b0','#749353','#b95668','#d98b58','#e7b353','#fff0cd','#845472'],
    Jewel:['#1532a7','#00b6ea','#009450','#c00038','#fa570e','#ffc400','#fff3ba','#6b10ba'],
    Frosted:['#8eadd0','#beeafa','#a6dcd7','#ebc2dc','#ffdccb','#ffedbd','#f8fdff','#c3bce9']
  };
  function glassSettings(value) {
    const rows = [
      ['diamonds',16,75], ['arches',16,130], ['diamonds',8,80], ['petals',8,135], ['tiles',12,90]
    ].map(([pattern,count,width],i) => {
      const row = value?.rows?.[i];
      return {
        pattern:typeof row?.pattern === 'string' && Object.hasOwn(glassPatterns,row.pattern) ? row.pattern : pattern,
        count:bounded(row?.count,6,16,count),
        width:bounded(row?.width,50,200,width),
        rotation:bounded(row?.rotation,-30,30,0)
      };
    });
    const paint = {};
    for (const [key,colour] of Object.entries(value?.paint || {})) {
      const panel = /^(iris|lake|deco)-(0|[1-9]\d{0,2})$/.exec(key);
      const valid = panel ? Number(panel[2]) < glassScenes[panel[1]].panes.length
        : /^(centre|[0-4]-(?:[0-9]|1[0-5])-[0-2])$/.test(key);
      if (valid && textColor(colour,null)) paint[key] = colour;
    }
    // Recognise the original data model even when restoring a painted
    // Rose Window in another template's background picker.
    const legacy = value?.shape == null && (bounded(value?.rings,2,5,0) ||
      (Array.isArray(value?.rows) && value.rows.some(row => bounded(row?.count,6,16,0))) ||
      Object.keys(paint).some(key => glassPaintShape(key) === 'rose'));
    const shape = typeof value?.shape === 'string' && Object.hasOwn(glassShapes,value.shape)
      ? value.shape : legacy ? 'rose' : 'iris';
    return {
      shape,rows,paint,rings:bounded(value?.rings,2,5,4),
      palette:typeof value?.palette === 'string' && Object.hasOwn(glassPalettes,value.palette) ? value.palette : 'Cathedral',
      lead:textColor(value?.lead,'#121327'), weight:bounded(value?.weight,2,12,7),
      trim:textColor(value?.trim,'#f5c470'), border:bounded(value?.border,0,12,5),
      shading:bounded(value?.shading,0,100,65), light:bounded(value?.light,0,100,75),
      transparency:bounded(value?.transparency,0,90,0), sides:value?.sides !== false,
      ornate:value?.ornate !== false
    };
  }

  function glassColours(background,accent) {
    const light = contrastShadow(background) === 'dark';
    return {
      title:light ? mixColor('#361a1a',accent,.45) : mixColor('#ffe5ab',accent,.14),
      label:accent, signoff:accent
    };
  }

  function glassPaintShape(key) {
    return /^[a-z]+-/.test(key) ? key.split('-')[0] : 'rose';
  }

  function glassSection(key) {
    const shape = glassPaintShape(key);
    if (shape === 'rose') return key === 'centre' ? 'Centre' : 'Ring '+(Number(key[0])+1);
    return glassScenes[shape].panes[key.split('-')[1]].section;
  }

  function glassTargets(settings,key,mode) {
    if (key === 'centre' || mode === 'single') return [key];
    if (settings.shape !== 'rose') {
      const {panes} = glassScenes[settings.shape];
      const source = panes[key.split('-')[1]];
      const field = mode === 'section' ? 'section' : 'tone';
      const order = glassScenes[settings.shape].order || panes;
      return order.filter(pane => pane[field] === source[field]).map(pane => settings.shape+'-'+pane.index);
    }
    const [ring,index,part] = key.split('-').map(Number);
    const {count,pattern} = settings.rows[ring];
    const pane = (i,p) => ring + '-' + i + '-' + p;
    // The gaps are centred half a division clockwise from the main pane.
    if (mode === 'mirror') {
      const other = (count - index - (part ? 1 : 0)) % count;
      return other === index ? [key] : [key,pane(other,part)];
    }
    const parts = mode === 'ring' ? {tiles:[0],arches:[0,1],diamonds:[0,1,2],petals:[0,1,2]}[pattern] : [part];
    return Array.from({length:count},(_,i) => parts.map(p => pane(i,p))).flat();
  }

  // One division of the rose. Work in fractions of a turn between spokes
  // and fractions of the ring's depth. Both sides of a seam share the same
  // rounded points, even when the number of divisions is odd.
  function glassSector(pattern,point,inner,outer,pitch) {
    const arc = (r,to,sweep=1) => 'A'+r+' '+r+' 0 0 '+sweep+' '+to;
    const curve = (...points) => 'Q'+points.join(' ');
    const base = arc(inner,point(-.5,0),0);
    if (pattern === 'tiles') return ['M'+point(-.5,1)+arc(outer,point(.5,1))+'L'+point(.5,0)+base+'Z'];
    const top = point(0,1), root = point(0,0);
    const crown = 'M'+top+arc(outer,point(1,1));
    if (pattern === 'arches') {
      // The two lobes either side of each lancet meet at the springing.
      const cusp = (start,sign) => {
        const p = (x,y) => point(start+sign*x,y);
        return [p(.32,.77),p(.245,.52),p(.48,.57),p(.5,.20)];
      };
      const [a,b,c,left] = cusp(0,-1), [d,e,f,right] = cusp(0,1), [g,h,k] = cusp(1,-1);
      return [
        'M'+top+curve(d,e,f,right)+'L'+point(.5,0)+base+'L'+left+curve(c,b,a,top)+'Z',
        crown+curve(g,h,k,right,f,e,d,top)+'Z'
      ];
    }
    const left = point(-.5,.5), right = point(.5,.5);
    const foot = 'M'+root+arc(inner,point(1,0));
    // A straight diamond can cut into the ring below on wide, shallow
    // divisions. Bend its flanks along the circle to keep the gaps open.
    const diamond = pattern === 'diamonds';
    if (diamond && (inner+outer)*.5*Math.cos(pitch/2) >= inner+.3*(outer-inner)) {
      return ['M'+top+'L'+right+' '+root+' '+left+'Z',crown+'L'+right+'Z',foot+'L'+right+'Z'];
    }
    const control = (x,y) => point(x,y,1/Math.cos(pitch/4));
    // Spread the shoulders of a petal when it is wider than it is tall.
    const wide = (outer+inner)*pitch/2 > outer-inner;
    const dx = diamond ? .215 : wide ? .37 : .30;
    const high = diamond ? .70 : .80;
    const a = control(-dx,high), b = control(dx,high), c = control(1-dx,high);
    const x = control(-.22,.32), y = control(.22,.32), z = control(.78,.32);
    return [
      'M'+top+curve(b,right,y,root,x,left,a,top)+'Z',
      crown+curve(c,right,b,top)+'Z',foot+curve(z,right,y,root)+'Z'
    ];
  }

  // The rose has its own fixed, square painting surface. The surrounding
  // stonework and side lights are only drawn in the exported picture.
  function roseCathedral(background,colours,settings,detail) {
    const {lead,weight,trim,border,ornate,sides,light,shading,transparency} = settings;
    // Fade towards the backing so a window never reveals the lead lines
    // of another one behind it. The painted rose keeps its own opacity.
    const mix = mixColor;
    const [blue,sky,green,red,orange,gold,cream,violet] = colours.map(c => mix(c,background,transparency/100));
    const dark = mix(background,lead,.6), night = mix(dark,blue,.22);
    const slate = mix(dark,sky,.3), edge = mix(slate,cream,.32), azure = mix(blue,sky,.43);
    const aqua = mix(green,sky,.54), wine = mix(violet,red,.52);
    const alpha = (100-transparency)/100;
    const shade = +(shading*alpha/100).toFixed(3);
    const glow = +(light*alpha/100).toFixed(3);
    const line = +(weight*.76).toFixed(2);
    const fine = Math.min(4,+(border*.6).toFixed(1));
    // The compact cut keeps the silhouettes and all four side windows.
    // Higher levels add more facets, mouldings, and finally the capitals.
    const rich = ornate && detail >= 2;
    const carved = ornate && detail === 3;
    const compact = detail === 0;
    const path = (fill,d) => `<path fill="${fill}" d="${d}"/>`;
    const trace = (stroke,width,d,extra='') =>
      `<path fill="none" stroke="${stroke}" stroke-width="${width}"${extra} d="${d}"/>`;
    const inlay = (d,w=fine) => border && rich ? trace(trim,w,d) : '';
    const shine = d => shade && rich ? `<path fill="#fffce3" stroke="none" opacity="${shade}" d="${d}"/>` : '';
    // A change of aspect reveals more of the side aisles or more height
    // under the vault. A native offset gives each depth a slightly
    // different position even when the room keeps the same aspect ratio.
    function plate(x,y,dx,dy,art,sign=1) {
      if (sign<0) art = '<g transform="scale(-1 1)">'+art+'</g>';
      const image = viewport(-150+x*sign,-150+y,400,400,'-2000 -2000 4000 4000','xMidYMid meet',art);
      return dx || dy ? `<g transform="translate(${sign*dx} ${dy})">${image}</g>` : image;
    }
    const pair = (...args) => plate(...args) + plate(...args,-1);
    let defs = '', glass = '', finish = '';

    // Only the spanning ribs follow the proportions of the room. The
    // lancets, their masonry and the roundel below all use uniform scales.
    const ribs = 'M20 1000V410Q20 78 455-15M20 410Q20 157 561-25M20 438Q20 222 443 124Q776 43 822-72M20 418Q20 156-125-5M1980 1000V410Q1980 78 1545-15M1980 410Q1980 157 1439-25M1980 438Q1980 222 1557 124Q1224 43 1178-72M1980 418Q1980 156 2125-5';
    const webs = 'M-23-24Q237 81 237 391V1000M237 391Q227 104 582-15M529 1000V338Q529 66 172-17M529 337Q529 115 1000-11Q1471 115 1471 337M1471 1000V338Q1471 66 1828-17M1763 1000V391Q1773 104 1418-15M1763 391Q1763 81 2023-24';
    const back = viewport(0,0,100,100,'0 0 2000 1000','none',
      path(night,'M0 0H2000V474Q1883 128 1456 22Q1000 171 544 22Q117 128 0 474Z') +
      (compact ? trace(slate,14,webs) :
        trace(dark,42,webs) + trace(slate,17,webs) + inlay(webs) +
        trace(lead,35,ribs) + trace(slate,19,ribs) + inlay(ribs) +
        path(night,'M0 1000V666Q118 810 237 664Q375 790 529 645V1000ZM2000 1000V666Q1882 810 1763 664Q1625 790 1471 645V1000Z')));

    if (sides) {
      // The more distant lancets appear beyond the lilies on a panorama.
      const aisle = 'M-131 540V-77Q-131-243 0-365Q131-243 131-77V540';
      const far = path(night,aisle) + (detail < 2
        ? path(aqua,'M0-296L103 53 0 431-103 53Z') + path(cream,'M0-170L44 53 0 281-44 53Z')
        : path(mix(blue,violet,.46),'M-103 429V-77Q-103-220 0-323Q103-220 103-77V429Z') +
          path(azure,'M0-323L59-113 0 27-59-113ZM0 27L83 202 0 429-83 202Z') +
          path(aqua,'M-103-77L0 27-103 202ZM103-77L0 27 103 202Z') +
          path(cream,'M0-242L23-120 0-35-23-120ZM0 95L37 205 0 316-37 205Z') +
          path(red,'M0-38L36 27 0 92-36 27Z') +
          inlay('M-117 435V-77Q-117-237 0-344Q117-237 117-77V435M0-368V-574') +
          shine('M-96-60L-37 2-91-30ZM-70 202L0 38-34 161ZM0-319L51-121 1-234Z'));
      glass += pair(24,0,-14,6,'<g transform="translate(546 0)">'+far+'</g>');

      // A pointed arch, a quatrefoil, then the lily growing up through
      // the lozenges. All the cuts in one lancet travel together.
      const arch = 'M-190 520V-119Q-190-314 0-452Q190-314 190-119V520';
      const opening = 'M-161 408V-119Q-161-300 0-413Q161-300 161-119V408Z';
      let bay = path(slate,arch) + path(blue,opening);
      if (!compact) bay += trace(dark,15,arch);
      bay += path(azure,'M0-413L88-228 0-53-88-228ZM-161-119L0 85-161 263ZM161-119L0 85 161 263Z') +
        path(violet,'M-161-119L-88-228 0-53-80-10ZM161-119L88-228 0-53 80-10ZM-161 263L0 85 161 263 0 408Z');
      if (!compact) bay += path(aqua,'M0 85L82 245 0 408-82 245ZM-161 408V263L-62 408ZM161 408V263L62 408Z') +
        path(cream,'M0-398Q11-278 93-228Q12-192 0-98Q-12-192-93-228Q-11-278 0-398Z');
      bay += path(wine,'M-33-261C-58-348 58-348 33-261C117-286 117-170 33-195C58-108-58-108-33-195C-117-170-117-286-33-261Z');
      bay += path(gold,'M0-283Q5-232 57-228Q5-224 0-173Q-5-224-57-228Q-5-232 0-283Z');
      const leaves = (compact ? '' : 'M0 345Q-27 242-147 183Q-48 184 0 279Q48 184 147 183Q27 242 0 345Z') +
        'M0 230Q-135 200-161 79Q-44 115 0 230Q44 115 161 79Q135 200 0 230Z';
      bay += trace(gold,10,'M0 69V408') + path(green,leaves);
      if (!compact) bay += path(orange,'M0 87Q-140 75-151-57Q-57-73 0 87Q57-73 151-57Q140 75 0 87Z');
      bay += path(red,'M0 112C-41 29-96 26-151-57Q-47-50 0 34Q47-50 151-57Q96 26 0 112ZM0 85Q-109 2 0-147Q109 2 0 85Z');
      if (!compact) bay += path(gold,'M0 48Q-29 117-127 129Q-61 73 0 80Q61 73 127 129Q29 117 0 48ZM0-77Q-39 31 0 88Q39 31 0-77Z');
      bay += path(cream,'M0-5Q9 75 76 83Q9 91 0 158Q-9 91-76 83Q-9 75 0-5Z') +
        '<circle cy="83" r="21" fill="'+red+'"/>';
      if (detail >= 2 && shade) bay += `<path stroke="none" fill="url(#sgSilk)" opacity="${shade}" d="${opening}"/>`;
      bay += inlay('M-176 468V-119Q-176-308 0-431Q176-308 176-119V468M0-453V-615M-161-119Q-125-167-88-228Q-132-216-139-264M161-119Q125-167 88-228Q132-216 139-264M-161-119L-94-57M161-119L94-57M-141 108Q-102 165-31 206M141 108Q102 165 31 206M0-126V-87') +
        shine('M-105-285Q-69-352-9-396L-82-307ZM16-382Q104-325 137-223L80-294ZM-152-92L-117-47-147-57ZM-144 269L-17 390-71 310ZM-42-8Q-52-58-5-131L-24-66ZM-127-48Q-74-40-32 12L-86-22ZM6-130Q65-59 35 9L36-48ZM-19-266Q-31-301-5-313L-11-287Z');
      if (carved) {
        bay += inlay('M0-386Q0-336-30-312M0-386Q0-336 30-312M-151-3Q-91 78-38 68M151-3Q91 78 38 68M-83 235L0 385 83 235M-147 272L-68 388M147 272L68 388M-161 341L-87 408M161 341L87 408') +
          shine('M-108-40Q-69-31-47-1L-80-18ZM-1-256Q7-231 32-228L1-226ZM-12 78L-3 70-8 80ZM-153 97Q-96 123-46 186L-109 128ZM12 243Q41 196 124 191L59 213Z');
        if (border) bay += trace(trim,Math.min(7,border+1),opening,' stroke-dasharray=".1 21"');
      }
      glass += pair(14,0,10,-3,'<g transform="translate(403 0)">'+bay+'</g>');
    }

    // The two ribs meet above the rose. Continue the piers well below
    // the sill so the mullions have feet even on a very tall backing.
    const vault = 'M-462 1800V-50Q-462-514 0-764Q462-514 462-50V1800';
    const arch = 'M-421 1800V-44Q-421-462 0-698Q421-462 421-44V1800';
    let wall = path(dark,vault) + trace(lead,86,vault) +
      trace(slate,62,vault) + (compact ? '' : trace(edge,31,vault) + trace(night,19,vault)) +
      inlay(vault,Math.min(7,border)) + trace(slate,16,arch);

    // Pierced, leaf-shaped tracery in the shoulders of the high arch.
    const head = 'M0-683Q-393-462-406-97H406Q393-462 0-683Z';
    let tracery = path(mix(blue,violet,.36),head);
    tracery += path(azure,'M-406-97Q-398-344-183-523Q-199-406-142-273ZM406-97Q398-344 183-523Q199-406 142-273Z');
    if (!compact) tracery += path(aqua,'M-388-231Q-353-397-183-523Q-321-477-199-333ZM388-231Q353-397 183-523Q321-477 199-333Z') +
      path(cream,'M0-682Q12-551 184-522Q56-496 0-342Q-56-496-184-522Q-12-551 0-682Z');
    tracery += path(red,'M0-652Q-102-579 0-441Q102-579 0-652ZM-171-522Q-107-577 0-441Q-107-425-171-522ZM171-522Q107-577 0-441Q107-425 171-522Z') +
      path(gold,'M0-595L34-505 0-438-34-505ZM-313-397Q-247-379-228-325Q-287-323-313-397ZM313-397Q247-379 228-325Q287-323 313-397Z') +
      inlay('M0-684V-652M-390-146Q-341-412-145-445Q-189-549 0-684Q189-549 145-445Q341-412 390-146M-398-176Q-357-292-247-308M398-176Q357-292 247-308M-177-520Q-96-512 0-411Q96-512 177-520') +
      shine('M-13-618Q-54-566-12-502L-28-564ZM-327-350Q-271-444-201-495L-283-399ZM-366-219L-325-338-333-260ZM29-589Q62-550 16-490L32-548Z');

    if (carved) {
      // Sculpted capitals on the clustered shafts and a row of tiny
      // bosses following the curve of the stone archivolt.
      const capitals = 'M405-110H509L490-66 462-28 431-66ZM-405-110H-509L-490-66-462-28-431-66Z';
      let piers = path(slate,capitals) +
        path(edge,'M404-127H515V-109H404ZM-404-127H-515V-109H-404ZM431-92H492L461-62ZM-431-92H-492L-461-62Z') +
        path(red,'M461-113L476-86 461-58 446-86ZM-461-113L-476-86-461-58-446-86Z') +
        inlay('M406-118H511M-406-118H-511M433-62H489M-433-62H-489M435-48H487M-435-48H-487M439 347H487M-439 347H-487M439 361H487M-439 361H-487') +
        shine('M-462-58L-450-85-462-106ZM461-58L473-85 461-106ZM-487-23V307L-477 68ZM438-23V307L448 68Z');
      if (border) piers += trace(trim,Math.min(7,border+1),arch,' stroke-dasharray=".1 23"');
      wall += piers;
    }

    // Five lights beneath the rose echo the points of the canopy.
    let panels = '', panes = '', jewels = '', flutes = '', foil = '', sparks = '', fans = '';
    for (const [x,y] of [[-332,267],[-166,431],[0,468],[166,431],[332,267]]) {
      panels += `M${x-75} 1600V${y+139}q0-80 75-139 75 59 75 139V1600`;
      panes += `M${x} ${y+5}l70 145-70 214-70-214Z`;
      jewels += `M${x} ${y+69}l36 81-36 81-36-81Z`;
      flutes += `M${x} ${y+231}v980`;
      foil += `M${x-74} ${y+230}q0-78 50-138-23-33 24-83 47 50 24 83 50 60 50 138`;
      sparks += `M${x} ${y+87}l8 55 20 8-20 8-8 54-8-54-20-8 20-8Z`;
      fans += `M${x} ${y+381}q-69-45-73-147 66 31 73 147 7-116 73-147-4 102-73 147Z`;
    }
    let sill = path(mix(blue,violet,.51),panels) + (compact ? '' : path(azure,panes) + trace(sky,13,flutes)) + path(gold,jewels);
    if (rich) {
      sill += path(aqua,fans) + path(red,sparks) + inlay(panels+foil) +
        shine('M-374 417L-333 286-354 399ZM-200 580L-166 445-185 556ZM-40 637L0 488-23 601ZM126 581L165 449 140 565ZM290 414L332 284 307 391Z');
    }
    const architecture = plate(0,0,0,0,wall) + plate(0,0,0,4,tracery+sill);

    // Use a full-width wash here. JavaFX can clamp a reflected gradient
    // to its first stop, leaving the entire left aisle in shadow.
    if (shade && detail >= 2) {
      defs += '<linearGradient id="sgRib" gradientUnits="userSpaceOnUse" x1="-1030" y1="-354" x2="1030" y2="354">' +
        stops([[0,lead,.52],[8,lead,.12],[13,sky,.24],[15,cream,.04],[26,lead,.39],[31,sky,.21],
          [33,cream,0],[54,lead,.24],[69,cream,0],[72,cream,.21],[75,lead,.23],[85,sky,.16],[91,lead,.08],[100,lead,.52]])+'</linearGradient>';
      finish += plate(-3,0,11,-7,`<path fill="url(#sgRib)" stroke="none" opacity="${shade}" d="M-5000-5000H5000V5000H-5000Z"/>`);
    } else if (shade) finish += `<rect width="100%" height="100%" stroke="none" fill="url(#sgSilk)" opacity="${shade}"/>`;
    if (glow && (compact || !sides)) {
      finish += plate(0,-12,8,-5,'<g stroke="none">'+haze('sgSky',0,0,1200,620,+(glow*.35).toFixed(3))+'</g>');
    } else if (glow) {
      defs += '<radialGradient id="sgRose" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="488">' +
        stops([[0,cream,.58],[22,gold,.14],[47,sky,.06],[78,lead,.34],[100,lead,0]])+'</radialGradient>';
      finish += pair(19,3,-8,3,`<circle r="488" transform="translate(320 0)" fill="url(#sgRose)" stroke="none" opacity="${glow}"/>`);
    }
    if (!compact) {
      // Low stepped sill in the foreground. Only its horizontal courses
      // change length. The cut stones behind it stay at their own scale.
      const ledge = path(dark,'M0 935H2000V1000H0Z') +
        trace(slate,17,'M0 943H2000M0 975H2000') + inlay('M0 939H2000M0 961H2000');
      finish += viewport(0,0,100,100,'0 0 2000 1000','none',ledge);
    }
    if (rich) {
      let seat = `<circle r="461" fill="${dark}" stroke="${slate}" stroke-width="18"/>`;
      if (border) seat += `<circle r="466" fill="none" stroke="${trim}" stroke-width="${fine}"/>`;
      finish += plate(0,0,0,0,seat);
    }
    const rect = (stroke,width,extra='') => `<rect width="100%" height="100%" fill="none" stroke="${stroke}" stroke-width="${width}%"${extra}/>`;
    const rim = +(1.6+.24*border).toFixed(2);
    const rail = scale => +(rim*scale).toFixed(2);
    finish += rect(lead,+(rim+weight*.08).toFixed(2));
    if (border) {
      finish += rect(trim,rim) + rect(dark,rail(.86));
      if (rich) finish += rect(trim,rail(.68),' stroke-linecap="butt" stroke-dasharray=".18% .69%"') +
        rect(dark,rail(.48)) + rect(trim,rail(.31)) + rect(lead,rail(.19));
    }
    return `<defs>${defs}</defs><g stroke="${lead}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round">${back+glass+architecture+finish}</g>`;
  }

  function layeredGlassArtwork(scene,settings,inks,fill,defs,skyLayer,editor) {
    const {shape,lead,weight,light,shading,transparency,trim,border,ornate} = settings;
    const alpha = (100-transparency)/100;
    const shade = Number((shading*alpha/100).toFixed(3));
    const backlight = Number((light*alpha/100).toFixed(3));
    const deco = shape === 'deco', iris = shape === 'iris';
    if (iris) {
      const warm = mixColor(inks[4],inks[5],.5);
      defs += '<linearGradient id="sgHoney" x2="0%" y2="100%">' +
        stops([[0,inks[5],.94],[33,warm,.43],[58,inks[6],0],[91,inks[5],.84],[100,inks[4],.78]])+'</linearGradient>';
    } else if (ornate && shade) {
      const dusk = deco
        ? [[16,inks[6],.9],[31,inks[5],.35],[44,inks[3],.62],[59,inks[24],.31],[81,inks[16],.35],[100,inks[35],.89]]
        : [[32,inks[3],0],[57,inks[3],.57],[82,inks[7],.78],[100,inks[16],.91]];
      defs += `<radialGradient id="sgDusk" gradientUnits="userSpaceOnUse" r="${deco ? 1020 : 1090}" cx="0" cy="0">` +
        stops(dusk)+'</radialGradient>';
    }
    // All Deco cuts are closed. Put the round caps on their parent once
    // so each tier can share them with its own row of beaded trim.
    const round = ' stroke-linecap="round"';
    const gilding = `<g fill="none" stroke="${trim}" stroke-width="${Math.min(5,border*.7)}"` +
      (deco ? '' : round) + ` opacity="${alpha}">`;
    function draw(layer) {
      let cuts = layer.back?.replace(/@([0-9]+)/g,(_,n) => fill(null,inks[n])) || '', bevel = '';
      for (const {index,compact,tone,section} of layer.panes) {
        cuts += `<path d="${compact}" ${fill(shape+'-'+index,inks[tone])}/>`;
        const facet = iris ? layer.facets?.includes(index) : deco
          ? section === 'Finial' || section === 'Chevron' || (section === 'Crests' && tone === 5)
          : section === 'Snow' || section === 'Sun path' || (section === 'Corners' && tone === 5);
        if (shade && facet) {
          bevel += `<path d="${compact}"/>`;
        }
      }
      if (layer.honey && backlight) cuts += `<path stroke="none" fill="url(#sgHoney)" opacity="${backlight}" d="${layer.honey}"/>`;
      if (bevel) cuts += `<g stroke="none" fill="url(#sgPiece)" opacity="${shade}">${bevel}</g>`;
      if (ornate && shade && layer.light) cuts += `<g stroke="none" fill="#fffde5" opacity="${shade}">${layer.light.replaceAll('@',lead)}</g>`;
      if (ornate && border && layer.gold) cuts += gilding+layer.gold.replaceAll('@',trim)+'</g>';
      if (layer.transform) cuts = `<g transform="${layer.transform}">${cuts}</g>`;
      const image = viewport(...layer.view,cuts);
      return layer.dx || layer.dy ? `<g transform="translate(${layer.dx} ${layer.dy})">${image}</g>` : image;
    }
    const art = (editor ? glassWorkSurfaces[shape] : scene).layers.map(draw);
    const rect = '<rect width="100%" height="100%"';
    const lightWash = (gradient,opacity) => opacity ? `${rect} fill="url(#${gradient})" opacity="${opacity}"/>` : '';
    const edge = (colour,width) => `${rect} stroke="${colour}" stroke-width="${Number(width.toFixed(3))}%"/>`;
    const rim = weight*.12 + border*(ornate ? .47 : .19);
    let rails = edge(lead,rim);
    if (border) {
      rails += edge(trim,rim-weight*.08);
      if (ornate) {
        const line = border*.065;
        const band = rim-weight*.08;
        rails += edge(lead,band-line) +
          `${rect} stroke="${trim}" stroke-dasharray=".4% 1.28%" stroke-width="${(band-2.2*line).toFixed(2)}%"/>` +
          edge(lead,band-4.6*line) + edge(trim,band-5.8*line) + edge(lead,band-6.7*line);
      }
    }
    const glass = layers =>
      `<g stroke-linejoin="round"${deco ? round : ''} stroke="${lead}" stroke-width="${weight*.7}">${layers.join('')}</g>`;
    // The entire garden catches the light. The other designs have
    // four foreground layers in front of the shared wash.
    const top = iris ? art.length : art.length-4;
    const drawing = glass(art.slice(0,top)) +
      lightWash('sgSilk',shade) + lightWash('sgSun',backlight) +
      (iris ? '' : glass(art.slice(top))) + `<g fill="none">${rails}</g>`;
    const picture = editor ? viewport(0,0,100,100,iris ? '0 0 1580 1000' : '0 0 2140 1000','xMidYMid meet',drawing) : drawing;
    return responsiveSvg('<defs>'+defs+'</defs>'+skyLayer+picture);
  }

  function glassPanelArtwork(scene,settings,colours,fill,defs,skyLayer,editor) {
    const {lead,ornate,shape} = settings;
    const inks = [...colours,...colours.map(c => mixColor(c,'#fffaed',.42)),
      ...colours.map(c => mixColor(c,'#080e30',.45))];
    const iris = shape === 'iris', lake = shape === 'lake';
    if (iris) {
      // Cool and warm side blooms flank the violet centre. Keep all three
      // tied to the selected palette, including the near-white Clear glass.
      const [blue,sky,,red,orange,,cream,violet] = colours;
      inks.push(
        mixColor(blue,violet,.45), mixColor(sky,inks[15],.6), mixColor(blue,sky,.24),
        mixColor(violet,inks[23],.21),
        mixColor(red,orange,.24), mixColor(cream,red,.35), mixColor(red,violet,.42)
      );
    } else if (lake) {
      // Use the selected palette for both faces of each ridge and the
      // corresponding ripples. Tone indices also drive Matching colour.
      const [blue,sky,green,red,orange,gold,cream,violet] = colours;
      inks.push(
        mixColor(blue,violet,.54), mixColor(sky,inks[15],.58), mixColor(blue,sky,.37),
        mixColor(sky,green,.52), mixColor(green,gold,.32), mixColor(gold,orange,.49),
        mixColor(inks[18],inks[16],.48), mixColor(red,orange,.49), mixColor(cream,orange,.29),
        mixColor(inks[15],inks[11],.49), mixColor(blue,green,.5), mixColor(inks[23],blue,.25),
        mixColor(inks[17],green,.51), mixColor(cream,sky,.35), mixColor(red,violet,.55),
        mixColor(green,gold,.48)
      );
    } else {
      // Sunset glass, turquoise walls and deep blue shadows on the wings.
      const [blue,sky,green,red,orange,gold,cream,violet] = colours;
      inks.push(
        mixColor(blue,violet,.58), mixColor(inks[23],blue,.35), mixColor(violet,red,.54),
        mixColor(red,orange,.5), mixColor(orange,gold,.55),
        mixColor(blue,green,.5), mixColor(inks[16],inks[18],.5), mixColor(green,sky,.5),
        mixColor(sky,cream,.46), mixColor(inks[16],inks[23],.5), mixColor(inks[17],green,.45),
        mixColor(inks[16],lead,.58)
      );
    }
    // JavaFX renders a tight radial highlight as a circle even on tall,
    // thin panes. Use a linear bevel and reserve radial light for the scene.
    const [cx,cy] = {iris:[50,39],lake:[56,42],deco:[50,44]}[shape];
    defs += ornate
      ? `<linearGradient id="sgPiece" x2="100%" y2="${shape === 'deco' ? 0 : 57}%">` +
        stops([[0,lead,.6],[9,lead,.07],[14,'#fffdeb',.54],[22,'#ffffff',.15],[39,'#fffbd1',0],
          [64,lead,.14],[81,lead,.46],[85,'#defaff',.22],[100,lead,.7]])+'</linearGradient>' +
        `<radialGradient id="sgSun" cx="${cx}%" cy="${cy}%" r="62%">` +
        stops(lake ? [[0,'#fffede',.82],[20,'#ffdf83',.28],[43,'#ffba92',.03],[69,lead,.04],[100,lead,.55]]
          : [[0,'#fffbd1',.32],[22,'#ffefa0',.06],[54,lead,0],[100,lead,iris ? .37 : .53]])+'</radialGradient>'
      : '<radialGradient id="sgPiece" cx="40%" cy="32%" r="75%">' +
        stops([[0,'#ffffff',.45],[45,'#ffffff',.04],[80,lead,.18],[100,lead,.7]])+'</radialGradient>' +
        '<radialGradient id="sgSun" cx="52%" cy="37%" r="62%">' +
        stops([[0,'#fff9cd',.46],[47,'#ffe6b3',.06],[100,lead,.25]])+'</radialGradient>';
    return layeredGlassArtwork(scene,settings,inks,fill,defs,skyLayer,editor);
  }

  function glassWindow(background,accent,value,editor=false) {
    const settings = glassSettings(value);
    const {rows,rings,lead,weight,trim,border,shading,light,transparency,paint,ornate} = settings;
    const swatches = glassPalettes[settings.palette];
    const colours = settings.palette === 'Clear glass' ? swatches.map(c => mixColor('#f6faff',c,.08)) : swatches;
    const [blue,sky,green,red,orange,gold,cream,violet] = colours;
    // A foreground pane can pass over several distant lead lines. Fade its
    // paint towards the same backing without letting those lines show through.
    // Keep the unblended pigment for sampling and keyboard announcements.
    const layered = glassScenes[settings.shape]?.layers;
    const fade = layered ? transparency / 100 : 0;
    const fill = (key,colour) => {
      const base = paint[key] || colour;
      const glass = fade ? mixColor(base,background,fade) : base;
      const address = editor && key ? ` data-glass="${key}"` + (fade ? ` data-pigment="${base}"` : '') : '';
      return `fill="${glass}"` + address;
    };
    // A shared band of rippled light adds texture without a filter or an
    // extra gradient for every custom paint colour.
    let defs = (layered ? '' : glow('sgSky',accent)) + (ornate && settings.shape === 'rose'
      ? '<linearGradient id="sgSilk" x1="0%" y1="0%" x2="95%" y2="37%">' +
        stops([[0,lead,.26],[14,lead,.04],[18,cream,.14],[24,cream,0],[32,lead,.12],
          [39,'#ffffff',.16],[42,'#ffffff',.03],[44,'#ffffff',.13],[55,lead,.1],
          [71,cream,.07],[74,'#ffffff',.18],[78,cream,.02],[100,lead,.32]])
      : '<linearGradient id="sgSilk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="119" y2="62" spreadMethod="reflect">' +
        stops([[0,lead,.18],[18,cream,.04],[22,cream,.22],[29,cream,.07],[48,lead,.11],
          [60,lead,.03],[68,cream,.32],[71,cream,.07],[91,cream,.14],[100,lead,.04]])) + '</linearGradient>';
    const skyLayer = layered ? `<rect width="100%" height="100%" fill="${background}"/>` :
      field(`<path fill="${background}" d="M0 0H208V84H0Z"/>` +
        haze('sgSky',104,42,ornate ? 104 : 113,ornate ? 42 : 52,.15+light/300));
    if (settings.shape !== 'rose') {
      return glassPanelArtwork(glassScenes[settings.shape],settings,colours,fill,defs,skyLayer,editor);
    }
    const azure = mixColor(blue,sky,.43), aqua = mixColor(green,sky,.54);
    const wine = mixColor(violet,red,.52), dusk = mixColor(blue,violet,.46);
    // Alternating main lights, followed by the outer and inner gaps.
    const schemes = [
      [red,aqua,dusk,blue], [violet,blue,mixColor(blue,sky,.56),green],
      [green,mixColor(green,sky,.18),dusk,azure], [red,mixColor(red,orange,.16),violet,gold],
      [gold,red,sky,blue]
    ];
    // Half-unit coordinates round away from the centre on both sides.
    const snap = n => Math.sign(n)*Math.round(Math.abs(n)+1e-8);
    const visible = rows.slice(0,rings);
    const total = visible.reduce((sum,row) => sum + row.width,0);
    let outer = 447, used = 0, joint = weight;
    let panes = '', inlay = '', facets = '', stars = '', seeds = '';
    for (const [i,row] of visible.entries()) {
      used += row.width;
      const inner = Math.round(447 - 383 * used/total);
      const span = outer-inner, pitch = 2*Math.PI/row.count;
      const turn = row.rotation*Math.PI/180 + (i%2 ? pitch/2 : 0);
      const [even,odd,outerGap,innerGap] = schemes[i];
      // Limit both strokes at the joint so the next ring (or centre)
      // cannot cover the slivers of paint on the inside of a thin ring.
      const limit = Math.min(weight,Math.round(span*.17),Math.round(inner*pitch*.24));
      const line = Math.min(limit,joint);
      joint = limit;
      const broad = span >= 94 && (inner+outer)*pitch/2 >= 66;
      if (line < weight) panes += `<g stroke-width="${line}">`;
      for (let j=0;j<row.count;j++) {
        const point = (x,y,scale=1) => {
          const a = turn+(j+x)*pitch, r = (inner+y*span)*scale;
          return snap(r*Math.sin(a))+' '+snap(-r*Math.cos(a));
        };
        const fills = [j%2 ? odd : even,outerGap,innerGap];
        const shapes = glassSector(row.pattern,point,inner,outer,pitch);
        panes += shapes.map((d,k) =>
          `<path d="${compactGlassPath(d)}" ${fill(i+'-'+j+'-'+k,fills[k])}/>`).join('');

        if (!ornate || span < 50) continue;
        // The facet faces the same light across the window. Use the gap's
        // own axis for the shard between two cusped arches.
        const axis = j + (row.pattern === 'arches' ? .5 : 0);
        const side = Math.cos(turn+axis*pitch-.7) > 0 ? -1 : 1;
        const p = (x,y) => point(x*side,y);
        if (row.pattern === 'arches') {
          if (broad) {
            inlay += 'M'+p(-.41,.02)+'Q'+[p(-.4,.47),p(-.13,.4),p(-.23,.64),p(0,.89),
              p(.23,.64),p(.13,.4),p(.4,.47),p(.41,.02)].join(' ');
            stars += 'M'+p(0,.04)+'Q'+[p(-.04,.27),p(-.25,.29),p(-.03,.33),p(0,.68),
              p(.03,.33),p(.25,.29),p(.04,.27),p(0,.04)].join(' ')+'Z';
          }
          const gap = (x,y) => point(.5+side*x,y);
          facets += 'M'+gap(.34,.92)+'L'+gap(.09,.87)+' '+gap(.13,.75)+'Z';
        } else if (row.pattern === 'petals') {
          if (broad) {
            seeds += 'M'+p(0,.06)+'L'+[p(-.14,.42),p(0,.7),p(.14,.42)].join(' ')+'Z';
            inlay += 'M'+p(0,.16)+'L'+p(0,.84);
          }
          facets += 'M'+p(.38,.51)+'Q'+p(.28,.73)+' '+p(.04,.92)+'L'+p(.21,.64)+'Z';
        } else if (i === 0 && j%2 === 0) {
          stars += 'M'+p(0,.14)+'L'+[p(-.21,.52),p(0,.86),p(.21,.52)].join(' ')+'Z';
        } else {
          if (i === 2) inlay += 'M'+p(-.3,.5)+'Q'+[p(-.08,.56),p(0,.81),p(.08,.56),p(.3,.5)].join(' ');
          facets += i === 2
            ? 'M'+p(.215,.46)+'L'+p(0,.22)+' '+p(.085,.41)+'Z'
            : 'M'+p(.35,.5)+'L'+p(0,.88)+' '+p(.12,.6)+'Z';
        }
      }
      if (line < weight) panes += '</g>';
      outer = inner;
    }

    // The outer arc and the quatrefoil run in opposite directions, so
    // the wine-coloured glass frames one paintable circle.
    const circle = (r,fill,stroke,width) =>
      `<circle r="${r}" fill="${fill}"` + (stroke ? ` stroke="${stroke}" stroke-width="${width}"` : '') + '/>';
    const alpha = (100-transparency)/100;
    const foil = 'M-21-21C-41-77 41-77 21-21C77-41 77 41 21 21C41 77-41 77-21 21C-77 41-77-41-21-21Z';
    const star = 'M0-51Q6-6 51 0Q6 6 0 51Q-6 6-51 0Q-6-6 0-51Z';
    panes += `<circle r="64" stroke-width="${joint}" ${fill('centre',gold)}/>` +
      `<path fill="${wine}" stroke-width="${Math.min(joint,5)}" d="M-64 0A64 64 0 1 0 64 0A64 64 0 1 0-64 0Z${foil}"/>`;
    const shade = +(shading*alpha/100).toFixed(3);
    const backlight = +(light*alpha/100).toFixed(3);
    const fine = Math.min(3,border);
    const glassPath = (colour,d) => d ? `<path fill="${colour}" d="${compactGlassPath(d)}"/>` : '';
    if (backlight) defs += '<radialGradient id="sgLight" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="451">' +
      stops([[0,cream,.48],[33,gold,.1],[69,cream,0],[100,lead,.5]])+'</radialGradient>';
    const detailGlass = glassPath(gold,stars)+glassPath(orange,seeds);
    const effects = (detailGlass
      ? `<g stroke="${lead}" stroke-width="${Math.min(4,weight)}" fill-opacity="${alpha}">${detailGlass}</g>` : '') +
      (shade ? `<g opacity="${shade}">${circle(447,'url(#sgSilk)')}${glassPath('#fffce3',facets)}</g>` : '') +
      (backlight ? `<g opacity="${backlight}">${circle(447,'url(#sgLight)')}` +
        `<path fill="#fffad9" stroke="${lead}" stroke-width="3" d="${star}"/>` +
        '<path fill="#fff" d="M0-22L5 0 0 22-5 0ZM-22 0L0-5 22 0 0 5Z"/></g>' : '') +
      (inlay && border ? `<path fill="none" stroke="${trim}" stroke-width="${fine}" d="${compactGlassPath(inlay)}"/>` : '');
    const dark = mixColor(background,lead,.6);
    const slate = mixColor(dark,mixColor(sky,background,transparency/100),.3);
    const rim = !border ? '' : circle(466,'none',slate,24) + circle(466,'none',dark,12) +
      circle(466,'none',trim,fine) + circle(451,'none',trim,border) + circle(483,'none',trim,fine);
    const roundel = viewport(0,0,100,100,editor ? '-500 -500 1000 1000' : '-535 -535 1070 1070','xMidYMid meet',
      `<g stroke-linecap="round" stroke-linejoin="round">${circle(border ? 486 : 447,dark,lead,weight)}` +
      `<g stroke="${lead}" stroke-width="${weight}" fill-opacity="${alpha}">${panes}</g>` +
      effects+rim+'</g>');
    const backing = '<defs>'+defs+'</defs>'+skyLayer;
    const rose = responsiveSvg(backing+roundel);
    if (editor) return rose;
    // Keep the complete ASCII artwork near 35 KB. After base64 that
    // leaves over 13 KB for the welcome, wrapping markup and cleaning.
    // Reduce only the surrounding ornament for a dense custom design.
    // Repainting a pane never changes this choice (all colours are hex).
    const available = 34950 - rose.length;
    let detail = ornate ? 3 : 2;
    let nave = roseCathedral(background,colours,settings,detail);
    while (nave.length > available && detail > 0) {
      nave = roseCathedral(background,colours,settings,--detail);
    }
    return responsiveSvg(backing+nave+roundel);
  }

  // Midnight Café. The painted sign belongs to the opening title only.
  // A new title uses the normal text tools. Chat always has the words, even
  // when the receiving client discards every embedded picture.
  function cafeSettings(design) {
    return {rain:bounded(design?.rain,0,100,65),glow:bounded(design?.glow,0,100,85),
      mug:['jade','rose','cobalt'].includes(design?.mug) ? design.mug : 'jade',
      steam:design?.steam!==false,cat:design?.cat!==false};
  }

  function cafeLettering(draft) {
    return draft.title==='Midnight Café' && draft.titleTextVisible!==false && draft.backgroundTransparency!==100;
  }

  function cafeSign(area,stacked) {
    const gold=area.text, glint=mixColor(gold,luminance(gold)>.42?'#ffface':'#000000',.78);
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 0 378 267">'+
      '<linearGradient id="s" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="109">'+
      [glint,gold,mixColor(gold,'#d2760d',.49),gold].map((c,i)=>'<stop offset="'+i*33+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>'+
      '<g fill="url(#s)" stroke="'+gold+'" stroke-width=".75" fill-rule="evenodd">'+
      '<path transform="matrix(1 -.09 -.26 1 38 29)" d="'+
      // Looped M, ascending d and the long return under the g.
      'M25 6C-31 12-25 72 7 44Q-21 56 1 26Q9 16 23 12L15 76C8 120-25 98-14 84Q-9 78-4 84C0 60-34 78-22 99C-7 122 19 106 21 76L29 20L47 84L70 21L71 74Q72 103 94 91Q80 90 82 67L85 3Q75 6 70 14L50 63L37 3Z'+
      'M91 39L102 36L99 72Q99 85 113 66C104 88 86 87 88 72ZM91 24a6 6 0 1 1 12 0a6 6 0 1 1-12 0'+
      'M132 70C118 96 99 79 108 54Q118 28 136 42L141 9L151 5L142 71Q142 83 154 66Q135 97 132 70M135 48C125 28 108 84 124 73Q133 68 135 48'+
      'M151 40L162 36L160 48C175 27 192 35 184 54L180 70Q179 83 193 65C182 88 164 87 170 66L175 48Q174 33 160 56L156 80L145 83Z'+
      'M194 39L205 36L201 71Q201 84 214 65Q207 84 196 82Q188 82 191 66ZM194 24a6 6 0 1 1 12 0a6 6 0 1 1-12 0'+
      'M235 42L246 36L239 81C263 80 303 110 315 76C321 118 262 88 238 86C224 128 164 112 189 92Q201 83 228 81L230 70C217 95 199 79 211 51Q221 28 235 42M234 48C228 29 211 74 221 74Q231 71 234 48M227 86C190 88 177 110 204 105Q221 102 227 86'+
      'M244 81L255 14Q259-4 270 1Q281 10 261 36L259 47C272 31 289 33 282 55L278 71Q278 83 291 65C284 87 261 87 268 67L273 48Q273 34 258 55L254 79ZM262 29Q276 8 268 6Q265 6 262 29'+
      'M287 38H295L299 21L310 17L305 37H318L316 42H304L299 68Q299 86 317 60C313 84 281 95 289 61L294 43H285Z"/>'+
      '<path transform="matrix(1.25 -.12 -.32 1.16 104 119)" d="'+
      'M57 32C89-5 24-16 6 31C-12 79 36 105 68 57C8 116-1 8 52 8C72 7 60 30 50 26Q49 34 57 32'+
      'M89 37L100 32L95 65Q94 79 111 57C106 77 85 84 86 64C69 89 56 72 64 50Q74 23 89 37M89 43C82 24 65 72 76 68Q86 65 89 43'+
      'M102 34H112C118-6 148-4 142 13Q138 21 132 18C141 4 127-3 122 34H135L132 39H121L114 79C139 76 178 91 159 104C159 91 134 84 113 84C110 104 93 110 88 98Q100 103 104 84Q78 84 45 98Q66 83 105 79L111 39H100Z'+
      'M139 57C137 79 162 64 169 49C159 83 116 84 130 51C142 22 174 31 159 48Q152 55 139 57M140 53C159 47 158 29 148 40ZM144 27L157 13L168 14Q162 24 144 27"/>'+
      '</g><path fill="'+gold+'" d="M171 236c-16 11 10 14-2 27c18-13-9-18 2-27m-8 6c-11 9 7 10-1 18c13-8-4-13 1-18m14 1c10 11-3 11-1 18c12-11 5-13 1-18M54 251l80-1l4-4l5 5l-5 5l-4-4M288 251l-80-1l-4-4l-5 5l5 5l4-4"/></svg>';
    return '<img alt="Midnight Café" src="data:image/svg+xml;base64,'+btoa(svg)+'" style="width:'+
      Math.round(area.size*100/36)+'%;max-width:'+Math.round(area.size*(stacked?6.2:14))+'px;height:auto;vertical-align:middle">';
  }

  function cafeStack(draft) {
    // Keep a long menu readable across the whole room. The window gets its
    // own row here, just as it does for portrait and square frames.
    const ratio=welcomeRatio(draft);
    const visible=(item,area,key)=>item[area+'Visible']!==false && item[area+'TextVisible']!==false ? item[key] : '';
    const copy=[visible(draft,'header','label'),visible(draft,'title','title'),visible(draft,'body','body'),
      visible(draft,'footer','footer'),...sectionsOf(draft).flatMap(s=>[visible(s,'section','heading'),visible(s,'notes','notes')])].join('');
    return ratio>0 && ratio<=1.05 || welcomeWidth(draft.welcomeWidth)<85 || copy.length>110 || copy.split('\n').length>4;
  }

  function cafeMenu(draft,chat,surface,width,ratio,content,picture) {
    const stacked=chat || cafeStack(draft), [,bg,accent]=welcomePalette(draft);
    const brass=readableInk(bg,mixColor('#ffad35',accent,.17));
    const percent=ratio>0 ? Number((100/ratio).toFixed(6)) : 0;
    // Chamfered oak rim, two fine keylines and corner sprays. The lettering
    // is separate so the board can grow freely around the edited message.
    const drawn=picture && !chat && !stacked && (cafeLettering(draft) || draft.title.length<24);
    const board=drawn ? '<img alt="" class="POSITIONABSOLUTE" style="left:0;top:0;width:100%;height:100%;max-height:100%" src="data:image/svg+xml;base64,'+
      btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 360" preserveAspectRatio="none">'+
        '<path fill="none" stroke="#5e2710" stroke-width="19" d="M0 0H300V360H0Z"/>'+
        '<path fill="none" stroke="#a55522" stroke-width="2" d="M4 4H296V356H4Z"/>'+
        '<g fill="none" stroke="'+brass+'"><path stroke-width="2" d="M40 15H260Q262 38 285 39V321Q262 322 260 345H40Q38 322 15 321V39Q38 38 40 15Z"/>'+
        '<path d="M44 20H256Q259 40 280 43V317Q259 320 256 340H44Q41 320 20 317V43Q41 40 44 20Z"/></g>'+
        '<path fill="'+brass+'" d="M31 29q-21-3-13-11q6-4 13 11M269 29q21-3 13-11q-6-4-13 11M31 331q-21 3-13 11q6 4 13-11M269 331q21 3 13 11q-6 4-13-11"/></svg>')+'">' : '';
    const wrapper='<div class="POSITIONRELATIVE" style="'+surface+width+'overflow:hidden">';
    const inset=picture && !chat && !drawn;
    const menuRim=inset ? ';border:5px solid #642910' : '';
    const line=inset ? ';border:4px double '+brass+';margin:6px' : '';
    const copy='<div class="POSITIONRELATIVE" style="width:0;min-width:100%;overflow:auto">'+
      div('padding:'+(board?'15% 9% 12%':inset?'12px 6px':'8px')+line+';font-family:serif;line-height:1.34',
        div('max-width:'+(stacked?'510':'640')+'px;margin-left:auto;margin-right:auto',content))+'</div>';
    const menu='<td class="POSITIONRELATIVE" style="'+surface+'width:'+(stacked || !picture?'100':'44')+
      '%;vertical-align:middle;padding:0;height:'+(stacked && picture?'1px':'100%')+menuRim+'">'+board+copy+'</td>';
    const windowCell=!picture ? '' : '<td class="POSITIONRELATIVE" style="height:100%;padding:0;font-size:1px;line-height:0">'+
      picture+div('min-height:160px',div('padding-bottom:'+(stacked?65:67)+'%','&nbsp;'))+'</td>';
    const rows='<table class="POSITIONRELATIVE"'+(chat?' width="100%"':'')+
      ' cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody><tr>'+
      menu+(stacked && picture?'</tr><tr>':'')+windowCell+'</tr></tbody></table>';
    return wrapper+chatFrame(percent,0,rows,'cafe',chat)+'</div>';
  }

  // The street and furniture share the 50% horizon. Pavement and timber
  // fill the glass and counter, while each prop has a proportional viewport.
  // Short native offsets change their relative positions at a locked ratio.
  function cafeWindow(background,accent,design) {
    const {rain,glow,mug,steam,cat}=cafeSettings(design);
    const tint=accentTints(accent);
    const night=mixColor('#021328',background,.09), blue=mixColor('#06527c',tint(71,6,143),.42);
    const teal=mixColor('#05dcef',tint(58,20),.52), ice=mixColor('#9fffff',tint(60,162),.45);
    const coral=mixColor('#ff5037',tint(-123,21),.33), fire=mixColor('#ff9822',accent,.13);
    const gold='#ffbe42', cream='#fff0ac', dark='#180b11', wood=mixColor('#661e0b',background,.1);
    const [base,glaze,shine]={jade:['#04202a','#116758','#95cd78'],rose:['#762036','#ed7a7b','#ffecc8'],
      cobalt:['#111534','#304da7','#87d2ff']}[mug];
    const power=glow/100;
    const opacity=a=>a===1?'':' opacity="'+Number(a.toFixed(2))+'"';
    const p=(fill,d,a=1)=>'<path fill="'+fill+'" d="'+d+'"'+opacity(a)+'/>';
    const s=(stroke,d,w=1,a=1)=>'<path fill="none" stroke="'+stroke+'" stroke-width="'+w+'" d="'+d+'"'+opacity(a)+'/>';
    const ell=(fill,x,y,rx,ry,a=1)=>'<ellipse fill="'+fill+'" cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+opacity(a)+'/>';
    const group=(move,body)=>'<g transform="'+move+'">'+body+'</g>';
    const plane=body=>viewport(0,0,100,100,'0 0 600 600','none',body);
    const object=(id,x,y,w,h,box,shift,body,fit='xMidYMid meet')=>'<g id="cafe-'+id+'" transform="translate('+shift+')">'+
      viewport(x,y,w,h,box,fit,body)+'</g>';
    const paint=id=>'url(#'+id+')';
    const gradient=(id,vertical,from,to,stops)=>'<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" '+
      (vertical?'x1="0" x2="0" y1="'+from+'" y2="'+to+'"':'x1="'+from+'" x2="'+to+'"')+'>'+
      stops.map(([offset,c])=>'<stop offset="'+offset+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>';
    const halo=(id,c)=>'<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1">'+
      '<stop stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>';
    const gleam=(id,x,y,rx,ry,a=1)=>'<circle r="1" fill="'+paint(id)+'" transform="translate('+x+' '+y+') scale('+rx+' '+ry+')"'+opacity(a)+'/>';
    const defs='<defs>'+gradient('a',true,0,410,[[0,night],[39,blue],[73,teal],[76,blue],[100,night]])+
      gradient('b',true,471,595,[[0,dark],[9,wood],[47,'#c65714'],[68,'#7d270e'],[72,fire],[74,wood],[100,dark]])+
      gradient('c',false,0,200,[[0,dark],[8,'#af4e15'],[19,dark],[54,'#853508'],[64,gold],[74,'#8a2d08'],[95,dark],[100,fire]])+
      gradient('d',false,29,124,[[0,base],[36,glaze],[81,shine],[100,glaze]])+
      halo('f',fire)+halo('u',teal)+halo('r',coral)+
      (cat? gradient('e',true,3,144,[[0,'#ffdb69'],[34,'#f89423'],[70,'#de5713'],[100,'#70200e']])+
        gradient('h',true,118,168,[[0,'#ffbd41'],[51,'#f67617'],[100,'#9d2d0e']]) : '')+'</defs>';

    // A deep avenue beyond the awning, with a distant copper dome. Broken
    // strokes of the same colours carry the light across the wet cobbles.
    let towers='',windows='',stars='';
    for (let i=0;i<22;i++) {
      const x=i*28-4, y=31+i*83%113+Math.round((1-Math.abs(i-12)/12)*105);
      towers+='M'+x+' '+y+'h8v-9h9v9h9V301h-26Z';
      windows+='M'+(x+5)+' '+(y+10)+'v11m9-11v11m0 8v7';
      stars+='M'+(x+11)+' '+(y+42)+'v6m6 9v5';
    }
    const city=plane(p(paint('a'),'M0 0H600V600H0Z')+gleam('u',351,241,150,214,.8)+
      p(blue,towers,.8)+s(ice,windows,3,.48)+s(cream,stars,2,.79)+
      p(night,'M0 0H91V49H142V91L220 157V211H246V249H264V311H0ZM600 27L564 48V111L538 126V147H501V213H470V237H420V276H399V301H600Z',.91)+
      p(blue,'M9 28L206 166V314H0ZM600 96L477 216V305H600Z',.43)+
      s(teal,'M0 88L217 192M0 149L217 224M600 178L451 248M600 208L451 267',2,.83)+
      s(gold,'M33 45v34m16-26v34m45 6v24m12-18v24m41 13v19m10-14v19m22 9v11M591 120v29m-11-18v25m-18-9v23m-12-11v21M52 121v26m16-19v24m80 21v12m9-9v13',5)+
      s(ice,'M80 65v36m52 12v28m53 17v13M592 174v23m-16-10v19m-19-9v18m-27-2v14',3,.8)+
      p(night,'M0 297L309 299L600 291V310L350 302L0 331Z')+
      p(blue,'M0 345L332 302L600 315V383L371 305L179 412H0Z',.52)+
      s(ice,'M0 354L321 303M408 304L600 332M0 320L241 305',1.5,.7));
    let shimmer='';
    for (let i=0;i<6;i++) {
      const x=[72,155,210,291,402,533][i], c=[teal,coral,gold,coral,ice,fire][i];
      let d='',flecks='';
      for (let j=0;j<17;j++) {
        const y=304+j*6, dx=(i*4+j*j*7)%17-8, width=3+(j*j*11+i*7)%31;
        d+='M'+(x+dx-width/2|0)+' '+y+'h'+width+(j%2?'l-3 3h-'+(width-2):'');
        if (j%2===1) flecks+='M'+(x-dx)+' '+(y+3)+'h'+(6+j);
      }
      shimmer+=gleam(i===1||i===3?'r':i===2||i===5?'f':'u',x,348,44,81,.8)+
        s(c,d,3.5,.89)+s(cream,flecks,1.8,.92);
    }
    const puddles=plane(shimmer+s(ice,'M5 336h68m14 0h35m52 5h90m21-22h54m54 9h47m28 0h63M87 355h113m51 0h67m10 0h38m11 0h85m13 0h94M6 397h71m20-11h44m43 3h64m50-12h95m40 6h50m21-6h68',1.6,.63));
    const gasLamp=([x,y,k])=>group('translate('+x+' '+y+') scale('+k+')',
          p(night,'M0-26L5-14L22-4L16 1L10 26L4 31V143L10 148V166H-10V148L-4 143V31L-10 26L-16 1L-22-4L-5-14Z')+
          gleam('f',0,10,51,56)+p(cream,'M-13 0H13L7 24H-7Z')+ell('#fff',0,10,6,11));
    // Both shopfronts keep their own anchors above the coloured puddles.
    const block=object('arcade',70,0,30,100,'420 0 180 600',2,
      p(night,'M425 240L604 193V303L425 299Z')+
      p(blue,'M450 231L459 221V204Q471 165 489 204V222L497 227V298H451Z')+
      p(night,'M456 204Q460 189 470 185L474 167L478 185Q488 190 492 204ZM470 172v-20h4v20Z')+
      s(ice,'M456 205h35m-38 17h40m-28-15v13m9-13v13m9-13v13M428 249L604 211',2,.6)+
      s(gold,'M469 209v7m10-7v7M452 254v11m13-15v11m10-14v12m45-25v17m16-20v17m17-24v17m21-22v18M449 279v12m24-16v16m17-20v21m24-28v27m18-28v29m23-32v32m27-39v40',5))+
      object('shop',0,0,40,100,'0 0 240 600',-4,
      p(night,'M31 119L199 185V314L31 328Z')+
      gleam('f',117,267,114,88)+p(fire,'M42 206L189 231V310L42 315Z')+
      p(cream,'M49 222L157 236V280L49 286ZM165 243H183V281H165Z')+
      s('#54221a','M55 222v98m22-98v94m26-96v94m26-86v86m21-82v82m14-80v79M44 258h143M42 285h146',5)+
      p(wood,'M47 316V288Q54 274 66 279Q76 278 81 297H122Q131 275 144 286L150 301H187V312L49 322Z')+
      p(dark,'M56 285a8 10 0 1 1 15-6L65 288ZM128 281a8 10 0 1 1 13 0L136 289ZM74 291h53v4H74Zm19 4h6v19h-6Z')+
      s(cream,'M82 286h7m3 1h5',3)+
      p('#941731','M23 162L178 198L216 231V252L24 228Z')+
      p(coral,'M24 166L178 199L216 231L25 207Z')+
      s('#ffc583','M33 168L84 214M78 176L123 219M119 186L162 224M162 195L199 229M23 207L215 231',3)+
      s(dark,'M43 210v20m22-16v19m21-16v18m20-16v19m20-17v19m18-16v18m16-16v18m17-16v19m16-17v19m14-17v18',3,.75)+
      gasLamp([212,182,.86]))+
      object('street',40,0,33,100,'240 0 198 600',-1,
      [[288,218,.53],[318,249,.33],[387,253,.31],[414,226,.48]].map(gasLamp).join('')+
      // An umbrella, a coat and their reflection.
      gleam('u',354,291,43,51)+p(night,'M327 270Q345 241 373 266Q366 263 361 268Q354 264 351 268Q342 265 338 270Q331 267 327 270M349 256V252H351V278H349ZM342 274Q344 265 352 269L355 275L361 299H354L356 313H353L349 299L345 313H342L344 299H337Z')+
      p(blue,'M330 267Q344 251 362 259Q344 256 338 268Z')+
      p(night,'M342 313L345 330L338 349L358 345L354 339L357 331L354 313L351 331L347 332Z',.55)+
      s(ice,'M334 321h21m-11 8h22m-45 8h26m1 6h23m-44 7h34',1.6,.76));

    let drops='';
    if (rain) {
      let trails='',beads='',small='';
      for(let i=0;i<rain+26;i++) {
        const x=6+i*137%590, y=(i*113+i*i*13)%355;
        trails+='M'+x+' '+y+'v'+(5+i*73%44);
        if(i%6===0) beads+='M'+x+' '+(y+5+i*73%44)+'q-5 12 0 10q3-1 0-10';
        small+='M'+(590-x)+' '+((y*41)%373)+'v3';
      }
      drops='<g id="cafe-rain"'+opacity(.34+.0066*rain)+'>'+s(ice,trails,1.1,.89)+
        s('#fffae2',beads,1.55)+s('#f1ffff',small,2.1)+'</g>';
    }
    const glass=plane(drops+p('#b4ebff','M156 0H195L38 396H12ZM205 0H219L60 403H51ZM461 0H560L380 393H329Z',.065)+
      p(dark,'M0 0H22V455H0ZM234 0H246V413H234ZM438 0H453V430H438ZM0 131L600 192V201L0 141ZM0 408L600 367V493H0Z')+
      s('#b45621','M20 0V407M235 0V406M440 0V401M0 132L600 193M0 411L600 370',3)+
      s(fire,'M24 141V321M246 161V341M453 182V291M13 130L599 191M0 408L600 367',1.6,.82)+
      p(wood,'M0 420L600 379V399L0 438Z')+s('#a3481b','M0 420L600 379M0 444L600 405',3,.72));

    // Cables continue up the pane when the lamp shades are width-limited.
    const lamp=(name,x,y,w,h,shift)=>{
      const a=glow?mixColor('#8d3811','#fff367',power):'#522218';
      return object(name,x,y,w,h,'-8 0 216 148',shift,
        s(dark,'M100-400V37',7)+s(gold,'M102-400V37',1.7)+
        p(paint('c'),'M78 39V29Q78 22 88 22V4H112V22Q122 22 122 29V39Q189 54 199 119H1Q11 54 78 39Z')+
        p('#ffd16a','M10 107Q17 54 81 39Q32 55 22 103ZM126 41Q180 64 186 107L179 102Q172 63 126 41M82 28H117L120 32H79Z',.66)+
        p(dark,'M34 106Q39 54 84 39Q49 63 48 105M90 39Q69 56 69 102H53Q57 58 90 39M104 36Q120 51 116 102L138 104Q136 57 104 36',.55)+
        ell(dark,100,119,102,19)+ell(a,100,120,98,15)+
        s(gold,'M1 118C10 97 187 96 199 119M5 123Q101 151 195 123',3)+
        ell(glow?'#fff7c0':'#916c40',100,120,18,14)+
        (glow ? '<g'+opacity(power)+'>'+gleam('f',100,117,89,48)+ell('#fff',100,120,12,11)+
          p(cream,'M126 47L130 55L127 67L124 56ZM125 63L128 78L140 81L128 83L125 98L122 84L112 82L122 78Z')+'</g>' : ''),'xMidYMax meet');
    };
    const lamps=plane(glow ? gleam('f',350,127,114,144,power)+gleam('f',544,177,62,84,power) : '')+
      lamp('pendant',39,-3,39,28,4)+lamp('small',79,-4,21,37,-3);
    const chairs=object('chairs',0,48,100,34,'0 288 600 204',4,
      s(dark,'M89 489Q-7 348 128 376Q195 382 145 494M446 489Q392 343 480 362Q547 364 507 492',20)+
      s('#ae4c1a','M70 438Q19 348 129 373Q181 381 160 456M427 409Q410 344 482 359Q526 360 522 427',4)+
      s('#64220e','M93 498Q26 375 119 389Q154 395 124 493M456 494Q415 355 481 378Q505 382 486 495',9)+
      s('#773819','M86 489L64 440M145 489L160 445M448 489L427 414M507 492L521 425',5)+
      s(gold,'M74 380Q107 357 153 381M432 366Q455 344 498 363',2),'xMidYMax meet');
    const desk=plane(p(paint('b'),'M0 473H600V600H0Z')+
      gleam('f',94,517,139,66,.78)+
      (glow?gleam('f',357,514,267,61,power)+gleam('f',551,499,77,49,.78*power)+
        gleam('f',350,518,62,59,power)+s(cream,'M302 497h94m-49 6h83m-98 4h27m-37 38h64m-87 6h89m-52 3h77',3,power*.6):'')+
      s(fire,'M0 494h54m47 0h62m21-8h89M12 537h163m18 0h103m41 0h24m153 0h86M1 576h128m5 0h30M45 569h119m385-5h59',1.5,.8)+
      s(cream,'M0 475H600M0 556H600M36 496h83M0 549h135m38 0h20m261-45h58m22 0h58',2,.83)+
      s(wood,'M38 482h170m18 0h56m220 4h92M0 510h104m26 0h172M15 523h71m103-4h79m64 12h220M0 562H600M42 571h221m3 0h78m13 0h182',2,.6)+
      p(dark,'M0 559H600V564H0ZM0 580H600V600H0Z'));

    // Cascading pothos and a pierced brass tea light.
    const leaves=[[21,5,-27],[61,8,28],[105,-5,-19],[24,48,35],[55,65,-26],[36,99,30],[49,138,-31],[28,163,26]];
    let vine=s('#98a736','M130-7C-117-28 119 70 29 198M0-9Q77 39 28 117',4);
    for (const [x,y,r] of leaves) vine+=group('translate('+x+' '+y+') rotate('+r+')',
      p('#466714','M0 6C23-16 33 10 2 47C-7 21-39-10 0 6')+
      p('#91a415','M0 6Q14-11 20 8Q10 8 2 47Z')+
      s('#ffe171','M2 47L0 6Q-28-7-15 18M0 12L14 5',1.5));
    const ivy=object('ivy',0,0,28,45,'-8 0 166 264',-3,vine,'xMinYMin meet');
    const candle=object('candle',0,58,18,29,'0 0 120 174',-3,
      ell(dark,53,156,56,9,.77)+gleam('f',51,127,48,47)+
      p(wood,'M9 88H77L69 155H17Z')+ell(gold,43,88,36,7)+ell('#22260e',43,87,33,5)+
      p('#385922','M44 89Q38 32 4 49Q2 78 44 89M44 87Q39 28 71 18Q85 54 44 87M45 87Q82 32 102 65Q86 85 45 87')+
      s('#ffc143','M17 99L68 126M17 112L61 143M66 97L19 126M45 88L63 35M44 88L17 60M46 88L89 62',2)+
      p(dark,'M61 106H109V156H61Z')+p(gold,'M64 110H106V151H64Z')+
      gleam('f',85,126,37,53)+ell(cream,84,134,13,17)+
      s(wood,'M64 111L95 151M79 110L106 145M104 110L74 150M92 110L64 143M64 131L83 151M106 132L91 151',3),
      'xMidYMax meet');

    // The cup, its handle, steam, saucer and contact shadow move together.
    const cup=object('cup',cat?14:29,51,cat?29:38,41,'-6 -6 157 222',1,
      ell(dark,72,194,75,11,.76)+p(paint('d'),'M0 177H145Q124 201 75 196Q25 201 0 177Z')+
      ell(cream,72,176,72,12)+ell(glaze,72,175,69,10)+ell(base,73,176,55,7)+
      s(gold,'M50 136C12 76-18 145 44 162',10)+s(base,'M50 136C12 76-18 145 44 162',7)+
      p(paint('d'),'M27 112H123Q121 156 99 178Q78 185 51 178Q29 162 27 112Z')+
      p(shine,'M34 119L44 122Q39 145 50 164Q37 150 34 119',.55)+
      s(gold,'M28 113Q31 157 51 178Q73 186 99 178Q119 161 122 113',2)+
      ell(cream,75,112,49,9)+ell('#9b4213',75,112,45,7)+ell('#2b1011',75,114,42,4)+
      s('#ffd57e','M40 111Q63 106 89 109M97 110l10 2M15 181Q80 196 136 179',1.7)+
      (mug==='cobalt'?p(cream,'M77 129L80 139L92 142L80 145L76 159L73 145L61 142L73 139ZM57 152l2 4l5 2l-5 2l-2 5l-2-5l-4-2l4-2ZM98 131l2 5l5 2l-5 2l-2 6l-2-6l-5-2l5-2Z'):
        mug==='rose'?p('#fff9db','M77 164Q45 139 61 133Q71 129 77 140Q82 129 93 133Q109 139 77 164') :
        s(cream,'M111 126L108 139M107 144l-2 4M98 157l-7 8',2.7))+
      (steam ? '<g id="cafe-steam">'+p('#fff5dc','M70 113C27 68 103 78 80 46Q63 21 96 3C72 39 118 39 92 68C78 81 57 81 70 113',.52)+
        p('#fff7ec','M82 113C48 88 118 79 105 52C132 84 73 88 82 113M62 86Q24 63 59 43Q76 24 55 11Q84 28 66 46Q39 66 62 86',.36)+'</g>' : ''),'xMidYMax meet');

    let tabby='';
    if (cat) {
      const stripe='#963309', ginger=paint('e'), milk='#fff0c5', nut='#58200f';
      const body=ell('#250d0d',169,154,156,18,.85)+
        p(ginger,'M59 125C43 52 125 12 166 18L156 12L182 16L178 11C237 8 322 50 310 126Q302 160 250 157L117 146Z')+
        p(stripe,'M114 33Q96 57 118 85Q87 67 95 43M145 23Q121 40 126 67Q104 42 129 26M177 17Q151 29 139 53Q142 24 161 18M210 17Q173 27 153 47Q166 21 193 15M241 24Q200 23 184 36Q202 16 225 20M281 48Q247 28 223 35Q246 22 268 38M301 73Q275 53 246 52Q271 45 295 61')+
        p('#f58d1f','M118 134Q124 47 216 35Q273 24 307 95L296 128Z')+
        p(ginger,'M114 135Q131 47 212 39C276 29 324 87 304 124Q295 146 261 148Z')+
        p(stripe,'M137 90Q154 40 214 40Q164 54 137 90M145 105Q196 45 248 47Q222 36 192 47Q157 62 145 105M174 96Q235 45 280 64Q236 33 174 96M195 112Q281 39 307 104Q269 68 195 112M236 111Q266 84 301 113L281 117Q263 103 236 111')+
        p('#ffc34d','M102 56Q122 7 214 13Q130 4 87 49L87 59ZM120 115Q118 66 175 46Q210 30 247 40Q159 27 120 115')+
        s(cream,'M98 44Q152 0 226 17M127 92Q164 28 231 38',2.4,.91);
      const face=group('rotate(-12 78 105)',
        // Forepaws under the chin and two lit ear rims.
        p('#da7d37','M28 134C19 171 103 162 107 144L81 129Z')+
        p(milk,'M41 138Q18 160 62 160Q91 162 88 139Z')+
        s('#ae6938','M47 158Q42 153 48 147M56 159Q52 153 59 147M70 159Q64 156 72 146',1.5)+
        p(ginger,'M34 92Q12 70 14 30Q38 34 61 56Q79 47 98 54Q112 26 131 20Q140 52 124 76Q136 96 129 106L136 105L124 117L128 119Q116 143 82 146Q48 146 23 123L16 122L23 115L16 116Q17 105 34 92')+
        p('#ed7762','M36 82Q23 66 19 41Q36 47 49 65M105 57Q115 37 127 30Q131 51 119 70Z')+
        p('#8d3021','M38 81Q25 63 23 54L44 68M110 58L124 41L118 68Z')+
        s('#ffde73','M34 86Q14 58 14 31Q37 34 60 55Q78 47 98 54Q110 28 131 20Q140 49 125 76',2.7)+
        p(stripe,'M50 61Q50 75 67 92L59 56ZM69 53L80 83L84 51L76 59ZM91 54L90 86Q97 67 101 58ZM22 102L49 105L28 94ZM20 115L48 113L22 123ZM128 89L108 102L131 97ZM129 108L109 111L124 118Z')+
        p(milk,'M32 125Q50 112 68 118L79 97L91 117Q112 108 123 121Q87 162 32 125')+
        p('#ffcb6b','M35 92Q47 80 65 97Q52 88 35 92M90 95Q107 77 119 88Q105 85 90 95')+
        p('#321316','M31 96Q56 92 66 106Q58 101 51 102Q35 102 31 96M89 105Q99 91 122 94Q117 99 106 100Q96 100 89 105')+
        p('#e45b42','M69 115Q78 112 88 115Q85 123 79 124Q73 122 69 115')+
        s(nut,'M79 123V128Q69 136 62 128M79 128Q90 137 97 126',2)+
        s('#fff6d2','M58 122Q23 110 6 120M54 126Q22 119 3 131M100 119Q124 105 148 108M100 123Q133 112 152 117',1.4));
      const tail=p(paint('h'),'M295 84C331 135 289 170 220 170L121 168C67 167 83 130 129 127C178 123 241 144 272 121Q289 108 295 84')+
        p(stripe,'M123 128Q101 142 113 167L134 168Q127 148 144 127ZM158 128Q146 142 153 169H175Q164 144 180 131ZM196 132Q183 146 196 169H218Q201 149 218 133ZM235 132Q226 149 239 168L259 163Q242 143 250 130ZM263 126Q265 144 281 154L294 142Q277 137 273 119ZM282 109Q289 124 305 126L307 109Q295 109 290 97Z')+
        p('#ffda6c','M89 150Q93 124 153 129Q90 119 89 150M157 129Q299 158 291 99Q279 146 157 129')+
        s('#ffdf70','M92 146Q104 118 187 132M222 133Q292 135 292 94',2);
      tabby=object('cat',44,55,55,39,'0 0 330 180',-3,body+face+tail,'xMidYMax meet');
    }
    return responsiveSvg(defs+city+puddles+block+glass+chairs+lamps+desk+ivy+candle+cup+tabby);
  }


  const lanternOptions = {
    shape:{round:'Round',tall:'Tall',diamond:'Diamond'},
    colour:{red:'Vermilion',jade:'Kingfisher jade',plum:'Plum blossom',gold:'Honey gold',palette:'Palette accent'},
    moon:{full:'Full moon',half:'Half moon',crescent:'Crescent',hidden:'No moon'}
  };

  function lanternSettings(design) {
    const result={blossoms:design?.blossoms!==false,floats:design?.floats!==false};
    for (const [key,choices] of Object.entries(lanternOptions)) {
      const v=design?.[key];
      result[key]=typeof v==='string' && Object.hasOwn(choices,v) ? v : Object.keys(choices)[0];
    }
    return result;
  }

  function lanternColours(bg,accent) {
    const light=contrastShadow(bg)==='dark';
    return light ? {label:accent,title:mixColor('#572220',accent,.48),signoff:accent} :
      {label:mixColor('#ffc5a6',accent,.25),title:mixColor('#ffcd60',accent,.06),signoff:mixColor('#ffb3ae',accent,.26)};
  }

  // Reserve two lines each in the narrowest sky column. Larger copy gets
  // full-width rows, including unbroken runs and substituted room names.
  function lanternFits(text,size) {
    let lines=1, used=0;
    for (const word of text.replace(/\$(?:nick|channel)/ig,'Guest').split(/\s+/)) {
      let advance=0;
      for (const c of word) {
        advance += /[MW@]|[^\x00-\x7f]/.test(c) ? 1 : /[iIl.,']/.test(c) ? .28 : /[A-Z]/.test(c) ? .66 : .45;
      }
      if (advance*size>127) return false;
      if ((used+advance)*size>127) { lines++; used=0; }
      used+=advance+.25;
    }
    return lines<=2;
  }

  // River of Wishes. The sky, distant valley and river fill the frame.
  // Each lantern, the moon and the riverside buildings have their own
  // native-pixel offset and proportional viewport. Reflections travel
  // with the source of the light, even during a locked-ratio resize.
  function lanternRiver(bg,accent,design) {
    const a=lanternSettings(design), tint=accentTints(accent), mix=mixColor;
    const light=contrastShadow(bg)==='dark', moon=a.moon!=='hidden';
    const [rim,paper,fire,core]={
      red:['#8a0629','#e21021','#ff5524','#ffb52a'],
      jade:['#06394d','#008c92','#14edbe','#adffba'],
      plum:['#44094f','#aa1e77','#ff52a1','#ffb393'],
      gold:['#922e14','#f37b0c','#ffb524','#fff483'],
      palette:[tint(0,3,89),tint(0,7,198),tint(0,69),tint(10,178)]
    }[a.colour];
    const sky=light?mix(bg,'#fcdfeb',.18):mix(bg,'#000830',.78);
    const eve=light?mix(bg,tint(22,195),.55):mix('#192756',tint(8,12,80),.35);
    const dusk=mix('#ed7891',tint(115,93),.22), blue=mix('#273566',tint(7,23,95),.39);
    const deep=mix('#0b1336',tint(22,6,52),.29), glowPink=mix('#ff93b0',tint(111,142),.23);
    const ink='#100f22',gold='#ffb249',lit='#fff4a5',peach='#ff7344';
    const p=(fill,d,o)=>'<path fill="'+fill+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>';
    const s=(c,d,w=1,o,attr='')=>'<path stroke="'+c+'"'+(w===1?'':' stroke-width="'+w+'"')+
      (o?' opacity="'+o+'"':'')+attr+' d="'+d+'"/>';
    const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
    const group=(tr,content)=>'<g transform="'+tr+'">'+content+'</g>';
    const layer=(id,x,y,w,h,box,body,fit='',dx=0)=>{
      const out='<svg id="lantern-'+id+'"'+(x?' x="'+x+'%"':'')+(y?' y="'+y+'%"':'')+
        (w===100?'':' width="'+w+'%"')+(h===100?'':' height="'+h+'%"')+
        ' viewBox="'+box+'"'+(fit?' preserveAspectRatio="'+fit+'"':'')+'>'+body+'</svg>';
      return dx?group('translate('+dx+')',out):out;
    };
    const plane=(id,body,dx=0)=>layer(id,0,0,100,100,'0 0 1000 560',body,'none',dx);
    const paint=id=>'url(#lantern-'+id+')';
    const vertical=(id,start,end,...st)=>gradient('lantern-'+id,0,start,0,end,st);
    const shine=(id,x,y,w,h,alpha)=>haze('lantern-'+id,x,y,w,h,alpha);
    const defs=vertical('sky',0,344,[0,sky],[49,eve],[68,light?'#ffbfa9':mix(blue,'#725891',.42)],
      [82,dusk],[94,'#ffb18c'],[100,'#ffdfa1'])+
      vertical('hills',264,395,[0,blue],[43,mix(blue,'#aa80be',.4)],[61,'#d49bc0'],[100,deep])+
      vertical('mist',305,424,[0,deep],[50,blue],[77,'#7774a2'],[100,'#494578'])+
      vertical('water',431,560,[0,'#c17a98'],[12,blue],[55,deep],[100,mix('#1b3472',blue,.45)])+
      vertical('windows',0,70,[0,'#c33721'],[42,gold],[68,'#ffec9b'],[100,'#ff6729'])+
      gradient('lantern-brass',-31,0,31,0,[[0,'#7e2410'],[21,gold],[42,'#fffca8'],[62,'#ed9018'],[85,'#9b4215'],[100,lit]])+
      '<radialGradient id="lantern-silk" gradientUnits="userSpaceOnUse" cx="0" cy="34" r="106">'+
        stops([[0,'#ffffcc'],[15,core],[42,fire],[80,paper],[100,rim]])+'</radialGradient>'+
      '<radialGradient id="lantern-candle" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="44">'+
        stops([[0,'#fff'],[28,lit],[63,core],[100,fire]])+'</radialGradient>'+
      glow('lantern-halo','#ff9e49')+glow('lantern-aura',fire)+
      (moon?glow('lantern-luna','#ffcf83')+vertical('moonlight',-32,32,[0,'#fffacc'],[48,'#ffbf64'],[100,'#fff1a4']):'');
    const skyPlane=plane('dusk',p(paint('sky'),'M0 0H1000V447H0Z')+
      shine('halo',605,306,301,72,.61)+
      s(lit,'M95 69h1M139 208h1M189 36h1M515 132h1M547 63h1M329 26h1M459 203h1M441 55h1M779 57h1M177 163h1M579 126h1M983 223h1',1.7,.64)+
      p('#ffb297','M377 293l74-7-11-2 75-3-4-4 66-3 51-11-19 1 73-11-32 8 22 1-101 21-63-1zM624 272l50-8 71-6-46 7-15-1-41 8zM46 245l55 7 5-3 40 13 24-1 58 15-99-11z',.79)+
      p('#cc5484','M0 217l44 7 18-3 29 12 21-3 67 22 67 9-29 2 44 10-70-6-16-8-58-5-24-8L0 244zM1000 218l-97 23-19-3-59 15-61 2 32-7-27-1 67-10 34-9 16 3 47-17 67-3zM204 280l65-1 42-9 40 7 58 2-31 4-46-3-14 2-10-4-42 7z',.53));
    // A crescent is a single closed contour. Its cut-out really is sky.
    const lunar=moon?layer('moon',45,17,26,40,'-126 -108 252 216',
      shine('luna',0,0,101,101,.71)+shine('halo',0,0,60,60,.59)+
      (a.moon==='full'?'<circle r="33" fill="'+paint('moonlight')+'" stroke="#fff6b2" stroke-width="2"/>'+
        p('#ea9549','M-26-14l7-5 6 3 2-6 13 3 4 7-5 5-2 10-8 2-3 6-6-5 1-9-6-3zM10-21l7 1 9 12-5 6-5-7-7-1zM5 9l12-6 7 8-8 6-3 8-11-5zM-20 17l9-2 4 9-7 1z',.49)+
        p('#fffbd6','M-13-10l8-4-3 6 5 4-7 1zM15-17l4 7-5-3zM-9 16l9-5-1 10zM9 1l4-5 5 4-7 4z',.59):
        p(paint('moonlight'),a.moon==='half'?'M0-33a33 33 0 0 1 0 66Z':'M16-30A34 34 0 1 0 34 9 30 30 0 0 1 16-30Z'))):'';
    const hills=plane('peaks',
      p('#76508b','M-40 265l148 14 77 19 106 9 25-13 30 7 45-9 73 23 61-9 147 19 101-43 49 5 96-29 92 30v146H-40Z',.7)+
      p(paint('hills'),'M-40 366l230-26 111-21 61-9 16-7 35-4 75-22 45-13 10 3 7-1 16 8 25 4 89 25 28 15 93 9 51 12 181 13v93H-40Z')+
      p('#ffb380','M400 304l100-32 33-8 10 3 7-1 16 8 25 4 48 14-42-7-34-9-16-7-4 2-9-4-24 7z',.87)+
      p('#f5b3c2','M249 345l120-24 24 1 45-10 36 1 27-8 16 3 33-2-24 8-45 2-11 6-54 3-43 10zM558 326l65-12 112 10-49 8-22-4z',.58)+
      p(paint('mist'),'M-40 247l113 12 43 11 37 28 23-5 36 16 105 19 95 36 89-23 59-12 94-40 19 1 7-2 51 13 22 10 101 23 74-41 120-24v176H-40Z')+
      p('#f1aec4','M195 367l89-24 19 4 51-7 40 11-54-3-42 11-38-1zM506 361l105-19 34-10 61 5-36 5 47 1-64 9-44-3-17 5z',.45)+
      p(blue,'M-40 250l156 37 16 23 88 13 63 30 35-5 45 24 41-6 63 14 38 17 58-13 25-17 77-18 16-13 23 4 80-23 135 27 114-85v187H-40Z'),3);
    const village=layer('village',-60,46.8,220,64,'-600 266 2200 344',p('#39345c','M100 435l140-32 38 5 72 14 42 11 59-4 63-18 86-5 108-22 87 3 40 49H100Z')+
      p('#292448','M220 410l77-9 24 9 31 3 27 9 20 2 8 6 26-4 21 1 22-8 16 1 14-7 13 2 22-12 33 2 15-7 70 8 27 22v15H220Z')+
      s('#fc8651','M273 417l93 12 34 5 63-4 24-6 99-13 100 1',10,.43)+
      s(lit,'M270 418l105 13m26 3l61-4 135-18h58',4,1,' stroke-dasharray="3 3 6 4 2 4"')+
      s(gold,'M272 411l67 9m130 4l134-18M421 433h144',3,1,' stroke-dasharray="2 4 4 4"'));

    // Broken light on the water. Several dash lengths interrupt each
    // vertical reflection, and the shortest marks lie on the far shore.
    const dash=lengths=>' stroke-dasharray="'+lengths+'"';
    const reflection=(x,y,width,c)=>s(c,'M'+x+' '+y+'l1 128',width,.7,dash('2 2 3 1 1 3 4 2 1 6'))+
      s(lit,'M'+(x-1)+' '+y+'l2 135',width*.44,.9,dash('1 3 3 2 2 6 1 5 4 4'));
    const water=plane('river',p(paint('water'),'M0 438H1000V560H0Z')+
      s('#e19cb6','M0 441H1000M0 446H1000M20 454H990M33 466H980M0 480H1000M0 490H990M0 512H994M50 536H1000',1.7,.45,dash('27 4 5 9 91 12 22 5 8 6 40 2 16 7'))+
      shine('halo',157,501,142,75,.41)+shine('halo',857,493,210,63,.47)+
      s('#fa4049','M151 507l141-4m270 2 286-7M42 541l467-14m-278 22 675-15M86 519l802-3',4,.7,dash('33 9 32 7 51 5 12 6'))+
      s(peach,'M106 455v99m14-88v46m32-53v107m32-108v72m89-78v87m448-80v79m-101-86v88m55-95v112m142-104v91m128-94v118',11,.74,dash('3 3 1 3 5 2 2 4 5 6'))+
      s(gold,'M40 460v65m32-72v95m124-90v96m40-98v51m78-69v42m39-41v25m30-24v30m22-30v19m54-21v20m24-20v40m18-40v17m29-17v36m112-29v99m28-83v76m30-80v89m46-97v84m80-81v68m81-79v91m78-80v60',5,.89,dash('2 2 3 2 5 2 3 5 1 2'))+
      reflection(133,458,25,peach)+reflection(872,457,25,peach)+
      (moon?'<g id="lantern-moonpath">'+shine('luna',580,494,65,94,.7)+reflection(580,439,50,gold)+
        p('#fffcb7','M553 457l22-2 38 2-45 2zM530 495l49-4 22 1 34 4-45 1zM553 512l38-5 31 5-47 1zM534 548l61-5 31 4-45 4z')+'</g>':'')+
      s(deep,'M0 460H998M31 478H996M2 489H998M6 498H995M18 513H991M20 525H990M0 541H999M0 553H998',3,.82,dash('14 32 51 12 29 22 80 14 19 9 5 16 50 6'))+
      s('#6caafb','M33 448H998M37 471H983M10 496H986M60 523H997M2 550H990',1.6,.58,dash('7 15 60 27 3 20 21 54 22 19')));
    const pavilion=layer('pagoda',70,35,17,41,'-82 -222 164 222',
      p(ink,'M-43 0v-85l16-65h54l16 65V0zM-2-151v-63l2-7 2 7v63z')+
      s('#27243d','M0-198v32',10,1,dash('2 3'))+
      s(gold,'M-27-121h54M-31-86h62M-34-51h68M-37-16h74',11,1,dash('4 2 5 4'))+
      p('#0c1028',many(4,i=>{
        const r=53+6*i;
        return 'M-'+r+' '+(-142+35*i)+'q20 5 '+r+'-18 41 23 '+r+' 18l-6 10-'+(r-6)+'-5-'+(r-6)+' 5z';
      }))+
      s('#545882',many(4,i=>'M-'+(53+6*i)+' '+(-142+35*i)+'Q-33 '+(-137+35*i)+' 0 '+(-160+35*i)+'Q36 '+(-137+35*i)+' '+(53+6*i)+' '+(-142+35*i)),2)+
      s('#531934','M-38-114l38-6 38 6M-44-78l44-6 44 6M-48-42l48-6 48 6M-49-6l49-6 49 6',3)+
      s(ink,'M0-165V-9',4),'xMidYMax',4);
    // The entire carved span, rails and abutments share the same coordinate
    // system. Extending the banks carries them to both edges on a panorama.
    const arc='M124 120L235 90Q438-16 650 93L770 121';
    const posts=Array.from({length:13},(_,i)=>{
      const k=i/12;
      return 'M'+Math.round(235+406*k+9*k*k)+' '+Math.round(90-212*k+215*k*k);
    });
    const bridge=layer('bridge',-60,46.8,220,64,'-600 -32 2200 344',
      p(ink,'M-600 142H230Q437-24 665 139H1600V160H609Q439 1 271 159H-600Z')+
      s('#4f2037',arc,17,1,' transform="translate(0 37)"')+
      s('#d50d2a',arc,10,1,' transform="translate(0 29)"')+
      s(gold,arc,5,1,' transform="translate(0 23)"')+
      s(lit,arc,2,1,' transform="translate(0 22)"')+
      s('#5a0c2b',posts.join('v22')+'v22',5)+
      s('#fc5a39','M132 115l102-29M648 89l117 27',2)+
      s('#a91629',arc,4,1,' transform="translate(0 11)"')+
      s('#790824',arc,8)+s('#fa2528',arc,5)+s('#ffbf65',arc,1.7,1,' transform="translate(0 -3)"')+
      s('#ff4235',arc,2,1,' transform="translate(0 9)"')+
      s('#79102a',posts.filter((_,i)=>i%3===0).join('m0-7v41')+'m0-7v41',11)+
      s('#eb242b',posts.filter((_,i)=>i%3===0).join('m-2-7v39')+'m-2-7v39',5)+
      s(gold,posts.filter((_,i)=>i%3===0).join('m0-10h.1')+'m0-10h.1',8,1,' stroke-linecap="round"')+
      p(blue,'M-600 126H266l14 44H-600ZM611 126h989v44H600z')+
      p(ink,'M-600 126H235l20 46H-600ZM622 126h978v46H618l32-13 8-19z')+
      p('#454265','M-600 131H226l17 31H-600ZM674 135l48-3 7 5 68-3 12-7h791v34H648z')+
      p('#a37377','M243 131h17l6 14h-19zM250 148h19l6 15h-19zM618 129h17l-4 12h-17zM611 144h21l-6 23h-19z')+
      s('#26213d','M-620 149H270M610 148H1610M255 133H-610M640 132h972',2,.84,dash('24 4 17 5'))+
      s('#13142a','M-601 139h840M640 141h961M-630 158h856M634 157h994',16,.72,dash('2 32 3 17'))+
      s(ink,'M-700 124H271M605 124h1102M-700 168H278M600 168h1150',6)+s('#f29565','M-600 121H269M606 121h995',2),
      '',-3);
    function inn(right) {
      const face=p('#281224','M-30-91H106l78 63V74H-30Z')+
        p(paint('windows'),'M-30 1l209 13v39H-30Z')+
        p('#ffbd5b','M-20-66l133 24v22L-20-39Z')+
        s('#8f3a2a','M-8-62l123 22M-9 20l187 7M-10 38l189 3',1.7)+
        s('#70272c','M0 29l177 5',43,.83,dash('2 11'))+
        s('#59162a','M0-48l105 17',18,1,dash('2 9'))+
        s('#2d1320','M0 23l189 8',63,1,dash('6 43'))+
        p('#13132d','M-20-121Q89-60 153-57L139-45-20-75zM-20-52Q124-11 213-7L203 8-20-15z')+
        p('#35446c','M-19-115Q70-65 144-58L132-54-19-82ZM-20-48Q97-15 195-8L167-4-20-22Z')+
        s('#9089a4','M-8-110Q68-66 144-58M-10-45Q130-7 209-7',2)+
        s('#101330','M-8-99Q47-75 119-61M-10-33Q86-8 178-3',10,1,dash('2 5'))+
        p(ink,'M-40 53H190V67H-40ZM7 66h9v42H7ZM71 66h7v42h-7ZM158 66h8v42h-8Z')+
        s('#6f2920','M5 42h181M1 59h190',5)+s('#9f4a24','M0 50h179',20,1,dash('4 23'))+
        s(gold,'M-4 40h190M0 55h189M-10-14L187 7',1.8)+
        s(peach,'M0-1l182 16',16,1,dash('10 27'))+s(lit,'M2-1l181 16',12,1,dash('6 31'))+
        shine('halo',88,26,127,63,.34);
      return layer(right?'east':'west',right?77:-1,right?47:42,24,right?37:43,
        '0 -120 222 232',right?group('translate(222) scale(-1 1)',face):face,right?'xMaxYMax':'xMinYMax',right?3:-4);
    }

    // Massed blossom is drawn in three values. Near the viewer each
    // five-petal flower has a little carmine star and a pollen centre.
    const round=' stroke-linecap="round"';
    function flowers(points) {
      const places=f=>points.map(([x,y])=>'M'+x+' '+y+f).join('');
      return s('#ffbfcb',places('m0-8a8 8 0 1 0 .1 0'),13,1,round+dash('0 10.04'))+
        s('#ff5474',places('h.1'),9,1,round)+s('#ffe078',places('m1-1h.1'),4,1,round);
    }
    const canopy=(dark,crown,light)=>s('#ab3466',dark,32,.98,round+' stroke-linejoin="round"'+dash('1 16'))+
      s(glowPink,crown,22,1,round+' stroke-linejoin="round"'+dash('2 14'))+s('#ffd1c3',light,10,1,round+dash('1 11'));
    const sprig=a.blossoms?layer('sprig',-1,0,15,11,'0 0 180 60',
      s('#471c32','M0 35Q32-7 67 3l33 18 42 12M82 12l19 35M67 1l71 5',4)+
      flowers([[18,15],[43,6],[86,14],[136,4]])+
      p(glowPink,'M96 39q-6 14 13 16 0-14-13-16M149 34q19 1 17 16-15 2-17-16'),'xMinYMin',-2):'';
    const branch=layer('bough',46,-2,59,35,'0 0 620 198',
      (a.blossoms?canopy('M68 3l76 28 90-17 62 32 62-15 83-18 120 36 56 84M155 29l-30 48M199 40l43 10 31-20 59 37 36-25 62-23',
        'M43 21h19m40 1 24 17 38-5m-65 71 36-46 30 2m-39-52 36 4m41 11 44 19 57-6 35 16m38-33 42 2m-17 18 54-22m63 0 60 8 14 73m-37 45 25 21m-30-99 56 33',
        'M64 16h6m39 21 6 2m15 24h6m-31 34 6-5m42-37 17-14m64-17 17 9m32-13h24m48 17 8 2m56-19 23 6m110 11 7 9m-17 91 14 14'):'')+
      p('#271429','M620 183l-53-29-37-49-12-36-30-16-32-4-38-34-42 13-29 34-62 14-67-27-63-7-43 37-42 19 42-26 21-32-63-18-56-6 67 2 73 18 42-4 48 10 30 18 48-18L382-2h70l43 21 37 10 22 15 23 42 43 32Z')+
      p('#754042','M601 159l-62-62-18-33-37-14 33 4 11 9 16 30zM419 11l37 28 21 7-20-10zM229 43l57 25 39-12-34 4z')+
      s('#422337','M573 59l-42 63-67 32m69-40 9-47M304 57l-38 30-33 2M151 37l-39 22-15 47m36-27 22-29M391 9l-64 8-37-13M90 21L48-2',3)+
      (a.blossoms?flowers([[66,27],[114,16],[147,49],[191,22],[228,36],[260,82],[338,28],[401,16],[511,26],[550,157],[574,136],[109,88],[535,113],[162,7],[290,36],[372,47],[447,19],[573,46]])+
        p(glowPink,'M31 9q-17 10-31 2 17-4 31-2M68 87q17-7 17-22-18 3-17 22m30 9q-16 2-12 12 9 4 12-12m68 19q-14-1-18 11 13 4 18-11m371 34q-25 4-24 20 12 0 24-20M486 36q-8-15-25-14 12 16 25 14'):''),
      'xMaxYMin',5);
    const trees=a.blossoms?layer('orchard',9,46,83,33,'0 0 830 180',
      canopy('M0 90l60-19 55 37 27-4 19 20M660 125l38-20 39 27 43-23 52-11M2 67l44 56 23-37 40 32 39-2M630 129l57-3 22-31 35 11 22-8 7 31 48-30',
        'M4 75l28-19 6 27 32-18 15 35 35-19 10 32 36-4 23 22M641 125l47-26 24 13 18-34 30 27 36-17 47 3M9 56l36 43 14-16 65 13 22 41M627 110l40 9 13-35 42 12 4 25 41-38 37-1 24 37',
        'M5 84l43-19 24 23m19 4 30-19m10 33 15 11 19-14m464 19 59-19m15-4 35-13 21 15m23-10 43-16')+
      p(ink,'M40 180l33-55-42-43 45 34 24-19-17 30 45-16-49 25-14 44ZM701 180l23-35-14-21-33-12 34 6 14-22-7 27 15 12 38-21-34 30-9 36Z'),'xMidYMax',1):'';
    const crags=layer('stones',-4,64,38,38,'0 0 383 219',
      p(ink,'M0 23l49 70 21 34 75-12 62 29 34 43 57-8 57 27 28 13H0z')+
      p('#303050','M59 147l61-24 49 2 39 33-14 14-68 8zM98 211l33-28 64-9 27 18-61 1-24 18zM214 214l42-23 45-6 38 22-49-15z')+
      p('#c47265','M49 142l81-28 37 5 28 19-40-14-28-2zM112 195l25-15 47-2-42 5zM255 190l46-12 38 25-41-17z')+
      (a.blossoms?canopy('M-5 43l44 44 59 8M4 195l57-51 41-34','M5 64l18 3 24 48 54-9 29 21M3 153l44 9 17-16','M32 131l38-6 56-37')+
        s('#512334','M-5 200l60-83 53-13 41-30M43 132l60 14 38-16M57 114L31 59',5)+
        flowers([[36,106],[80,126],[123,109],[65,75],[55,148],[106,146],[29,160],[61,101]]):''),
      'xMinYMax',-2);
    function lanternLamp(id,x,y,w,h,dx,detail) {
      const tall=a.shape==='tall', diamond=a.shape==='diamond';
      const shape=tall?'M-24-61Q-63-61-63-37V38Q-63 61-24 61H24Q63 61 63 38V-37Q63-61 24-61Z':
        diamond?'M-26-61H26L91 0 26 61H-26L-91 0Z':'M0-63C120-63 120 63 0 63S-120-63 0-63';
      const ribs=tall?'M-24-60Q-44-57-44-34V34Q-44 57-24 61M24-60Q44-57 44-34V34Q44 57 24 61M0-60V60':
        diamond?'M-11-60L-55 0-11 60M11-60L55 0 11 60M0-60V60':
        'M-22-60C-93-52-93 52-22 60M22-60C93-52 93 52 22 60M-8-62C-38-54-38 54-8 62M8-62C38-54 38 54 8 62';
      const pleats=many(detail?13:7,i=>{
        const j=(i-(detail?6:3))*(detail?8:14);
        const k=tall?(Math.abs(j)>40?57:62):diamond?Math.round(90-Math.abs(j)*1.06):Math.round(89*Math.sqrt(1-j*j/3520));
        return 'M-'+k+' '+j+'q'+k+'-6 '+(2*k)+' 0';
      });
      const caps=p(paint('brass'),'M-30-59v-9q30-11 60 0v9q-30-6-60 0M-27 59q27 7 54 0v12q-27 12-54 0Z')+
        s('#60131d','M-28-61q28-8 56 0M-27 69q27 9 54 0M-27 63q27 8 54 0',2)+
        p(gold,'M0 68l3 22 4 6-5 6 6 59-15 2 5-61-5-6 4-6z')+
        s(lit,'M-2 103l-2 58M0 108v53M-8-72q8-18 16 0',2);
      const spray=detail?s('#701327','M-16 42Q40 11 57-33M36 1l-4-20M43-7l26-2',2)+
        s('#fff19a','M24 7l4 1m-4-2-4-3m3 2-2 5m3-4 2-4m18-15 5 1m-6 0-6-1m7 3-1 4m1-7 1-5m11-12h3m-2-2-2-3m1 4-3 2m-56 57 4-1m-4 0-3-3m4 3-3 3',5,1,round)+
        p(lit,'M32-8l-7-9 5-2zm19 0 15-4-8 7zM3 22q5-16 11-10zM36 0q8 6 4 12z'):'';
      const silk=(detail?shine('aura',0,12,131,121,.38):'')+
        '<path fill="'+paint('silk')+'" stroke="#ffbf59" stroke-width="1.5" d="'+shape+'"/>'+
        s(rim,pleats,2,.41)+s('#4d0e23',ribs,1.8,.88)+spray+(detail?caps:
          p(gold,'M-28-60v-9h56v9zM-25 60h50v10h-50zM0 61l7 99h-14z'));
      // A root-space cord runs behind the opaque cap, so it stays connected
      // even when the viewport switches from width to height constrained.
      return group('translate('+dx+')','<line x1="'+x+'%" x2="'+x+'%" y2="'+y+'%" stroke="'+gold+'" stroke-width="1.4"/>'+
        layer(id,x-w/2,y-h/2,w,h,'-135 -172 270 344',silk));
    }
    const lamps=lanternLamp('left',4,22,16,55,1,true)+lanternLamp('far',64,21,10,36,-2,false)+
      lanternLamp('middle',71,33,17,56,1,true)+lanternLamp('right',84,20,27,62,-3,true)+
      lanternLamp('small',94,40,10,37,5,false);
    function lanternFloat(id,x,y,w,h,dx,detail) {
      const facets=p(paint('candle'),'M-29-58L0-62 29-58V-4L0 0-29-4Z')+
        p(rim,'M0-62l29 4v54L0 0Z',.29)+
        p(ink,'M-40-4Q0 3 40-4L31 2 0 6-31 2ZM-29-58L0-64 29-58 0-54Z')+
        s(peach,'M0-56V1M-29-58V-3M29-58V-3',2)+s(lit,'M-26-58H26M-41-5Q0 1 41-5',2)+
        (detail?s(lit,'M-14-27l-5-3m6 4 4-5m-5 6-1 6m1-7 6 2M10-32l5 3m-4-3 3-4m-4 4-4-5m5 6-3 4',4,1,round):'');
      const paperLight=p(paint('candle'),'M-29-58H29V0H-29Z')+s(ink,'M-36 0H36M-31-58H31',5)+s(lit,'M-27-55H27M4-54V0',3);
      return layer(id,x-w/2,y-h/2,w,h,'-80 -84 160 168',
        shine('aura',0,-16,77,71,.7)+s(fire,'M0 5V84',47,.86,dash('7 3 2 2 10 6'))+
        s(lit,'M0 6V84',15,1,dash('4 5 7 1'))+
        (detail?p(gold,'M-52 4l24-1 17 4-50 1zM-33 22l49-4 37 5-48 2zM-42 53l56-6 24 4-30 4z')+facets:paperLight),'',dx);
    }
    const petals=a.blossoms?plane('petals',
      p(glowPink,'M82 203q7-12 17-11-2 11-17 11M911 182q-8 13-16 10 3-12 16-10M936 311q13-13 24-10-1 10-24 10M225 475q15-8 24-4-5 7-24 4M524 514q13-9 23-5-8 6-23 5M674 535q11-8 27-4-15 4-27 4M866 538q15-8 20-2-11 4-20 2')):'';
    const floats=a.floats?layer('procession',31,71,28,20,'320 392 280 112',
      s(peach,'M389 448h9m19 1h7m30 5h12m13-4h8m25 6h14',13)+s(lit,'M390 448h7m21 1h5m14 4h4m14 1h9m15-4h5m29 6h11',9)+
      s(gold,'M394 456v25m28-24v18m38-11v27m21-33v29m38-19v37',8,1,dash('3 3 1 4')))+
      lanternFloat('near',43,94,12,20,2,true)+lanternFloat('drift',35,88,7,13,-3,false)+
      lanternFloat('eastlight',77,92,10,18,4,true)+lanternFloat('farlight',86,88,8,14,-2,false):'';
    return responsiveSvg(defs+'<g fill="none">'+skyPlane+lunar+hills+water+village+trees+pavilion+bridge+
      inn(false)+inn(true)+crags+sprig+branch+lamps+petals+floats+'</g>');
  }


  // A manually set twelve-hour watch. Keep two-digit minutes in the editor
  // and project file. Only the calculated angles reach the SVG.
  function clockworkSettings(design) {
    const d = design || {};
    return {
      hour:typeof d.hour === 'string' && /^(?:[1-9]|1[0-2])$/.test(d.hour) ? d.hour : '10',
      minute:typeof d.minute === 'string' && /^[0-5][0-9]$/.test(d.minute) ? d.minute : '10',
      finish:d.finish === 'copper' ? 'copper' : 'brass',
      gears:['tower','twin'].includes(d.gears) ? d.gears : 'train',
      main:d.main !== false, pilot:d.pilot !== false
    };
  }

  function clockworkMetal(design) {
    return design?.finish === 'copper'
      ? ['#380e12','#873329','#d9613d','#ff9869','#ffddac','#fff9da']
      : ['#341606','#8e420d','#d7811a','#ffba42','#ffe495','#fffbd4'];
  }

  // The enamel sign shares the watch's stage. In tall posters the dial
  // sits above its words. Its maximum footprint and the reserved headroom
  // are both measured against the room width, even when the copy grows.
  function clockworkLayout(draft) {
    const ratio = draft.wallpaperRatio ? wallpaperRatio(draft) : welcomeRatio(draft);
    const span = ratio && ratio<=1.1 ? Math.min(660,Math.round(460/ratio)) :
      welcomeWidth(draft.welcomeWidth)<95 ? 460 : 0;
    // A wide, shallow room needs a shorter instrument bank. Limit its
    // footprint even if a long greeting later pushes the rails apart.
    const scale = Math.max(50,Math.min(100,Math.round(178/(ratio || 1))));
    const edge = Math.ceil(scale*1.6)/10;
    const inset = span ? Math.ceil(span*1.38)/10+'% 4% '+Math.ceil(span/3)/10+'%' :
      edge+'% 1% '+edge+'% 35%';
    return {span,scale,inset};
  }

  function clockworkArtwork(background,accent,panel,design) {
    const d = clockworkSettings(design);
    const span = bounded(design?.span,0,660,0), scale = bounded(design?.scale,50,100,100);
    const stacked = span>0;
    const [deep,rust,ochre,gold,honey,white] = clockworkMetal(d);
    const ink = '#140d0b', black = '#080705';
    const enamel = mixColor('#043337',panel,.18), opal = mixColor('#258d8c',accent,.3);
    const steel = mixColor('#0c1826',background,.12);
    const spec = 'url(#a)', brass = 'url(#b)', metal = 'url(#c)', stud = 'url(#d)';
    // Dashes and cut lines inherit both attributes at the SVG root, which
    // keeps the gears and engraved rim within the room's byte allowance.
    const paint = (fill,stroke,width) => (fill && fill!=='none' ? ' fill="'+fill+'"' : '') +
      (stroke ? ' stroke="'+stroke+'"'+(width===2?'':' stroke-width="'+width+'"') : '');
    const path = (shape,fill='none',stroke='',width=1,extra='') =>
      `<path d="${shape}"${paint(fill,stroke,width)}${extra}/>`;
    const ring = (r,fill,stroke='',width=1,extra='') =>
      `<circle r="${r}"${paint(fill,stroke,width)}${extra}/>`;
    const group = (x,y,s,content,extra='') =>
      `<g transform="translate(${x} ${y})${s===1?'':' scale('+s+')'}"${extra}>${content}</g>`;
    const anchor = (id,x,y,w,h,box,content,dx=0,anchor='',edge='Mid') => {
      const frame = `<svg${id?' id="clockwork-'+id+'"':''} x="${x}%" y="${y}%" width="${w}%" height="${h}%" viewBox="${box}"${anchor?' preserveAspectRatio="x'+edge+'Y'+anchor+' meet"':''}>${content}</svg>`;
      return dx ? '<g transform="translate('+dx+')">'+frame+'</g>' : frame;
    };
    const stops = colors => colors.map(([n,col,opacity]) =>
      `<stop offset="${n}%" stop-color="${col}"${opacity==null?'':' stop-opacity="'+opacity+'"'}/>`).join('');
    const linear = (id,x,y,x2,y2,colors) =>
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${x2}" y2="${y2}">${stops(colors)}</linearGradient>`;
    const radial = (id,r,x,y,colors) =>
      `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" r="${r}" cx="${x}" cy="${y}">${stops(colors)}</radialGradient>`;
    const stripe = [[0,deep],[12,ochre],[26,honey],[31,white],[40,gold],[66,rust],[79,deep],[94,gold],[100,rust]];
    const defs = linear('a',-95,-100,87,100,[[0,ochre],[16,white],[22,gold],[44,rust],[54,honey],[70,ochre],[91,deep],[100,gold]]) +
      linear('b',-100,-80,75,88,[[0,rust],[20,gold],[44,ochre],[61,honey],[85,ochre],[100,rust]]) +
      linear('c',-32,0,32,0,stripe) +
      radial('d',14,-4,-6,[[0,white],[29,honey],[33,gold],[70,ochre],[85,rust],[100,deep]]) +
      radial('e',118,0,0,[[0,'#fffcec'],[72,'#fff0c9'],[92,'#f6d296'],[100,'#9e5e26']]) +
      linear('f',0,-70,0,65,[[0,steel],[16,'#779698'],[20,'#d3ede0'],[29,opal],[45,enamel],[79,'#01111b'],[100,opal]]) +
      radial('g',79,0,0,[[0,'#ffffd8'],[17,'#fff454'],[40,'#ff900b'],[69,'#ff6800',.4],[100,'#ff5200',0]]) +
      linear('h',-35,-3,34,5,[[0,enamel],[18,opal],[33,honey],[39,white],[61,opal],[100,enamel]]) +
      radial('i',601,515,223,[[0,mixColor('#246961',accent,.19)],[40,enamel],[85,steel],[100,'#020911']]) +
      radial('j',176,0,0,[[0,honey,.6],[78,gold,.24],[100,rust,0]]);
    // Thick dashes cut the teeth and the open spokes. A second, smaller
    // pitch circle gives them a burnished leading edge and a dark lower lip.
    function gear(x,y,s,rotation,small=false) {
      const teeth = small ? '15 15.159' : '9 9.850';
      const spokes = small ? '10 43.407' : '11 34.779';
      const cuts = (r,col,width,dash) => ring(r,'none',col,width,' stroke-dasharray="'+dash+'"');
      return group(x,y,s,`<g transform="rotate(${rotation})">` +
        cuts(96,deep,22,teeth) + cuts(96,spec,16,teeth) +
        ring(79,'none',deep,22) + ring(79,'none',brass,16) + ring(86,'none',honey,2) +
        cuts(51,deep,46,spokes) + cuts(51,brass,44,spokes) + ring(71,'none',honey,2) +
        ring(30,spec,deep,4) + ring(24,brass,honey,2) + ring(14,deep,rust,3) + ring(10,stud) +
        path('M-6 3L6-3','none',deep,2)+'</g>');
    }
    // The enamel bed and sloping braces run out to the edges. The flywheels
    // sit on separate axles behind them. A few teeth can leave the frame.
    const base = '<svg width="100%" height="100%" viewBox="0 0 1000 560" preserveAspectRatio="none">'+
      path('M0 0H1000V560H0Z','url(#i)')+
      path('M-5 465L345-20M700 610L1010 127M72-20L383 580M640-35L920 580','none',black,62,' opacity=".48"')+
      path('M-5 465L345-20M700 610L1010 127M72-20L383 580M640-35L920 580','none',opal,4,' opacity=".38"')+
      path('M38 0V560M962 0V560M797 0V560M208 0V560','none',ink,20)+
      path('M38 0V560M962 0V560M797 0V560M208 0V560','none',rust,13)+
      path('M36 0V560M960 0V560M795 0V560M206 0V560','none',gold,3)+'</svg>';
    const flywheel = ring(88,'none',spec,24,' stroke-dasharray="12 11.038"')+
      ring(70,'none',brass,21)+ring(79,'none',honey,2)+
      ring(42,'none',spec,48,' stroke-dasharray="12 20.987"')+
      ring(66,'none',deep,7,' stroke-dasharray="2 15.28"')+ring(19,brass,deep,6)+ring(11,stud,ink,3);
    const back = '<g opacity=".46">'+
      [[3,21,63,71,-13],[53,19,53,52,4],[96,49,72,86,-6],[41,63,52,58,13],[12,90,49,55,-5],[72,88,38,48,8]]
        .map(([x,y,w,h,dx])=>anchor('',x-w/2,y-h/2,w,h,'-101 -101 202 202',flywheel,dx)).join('')+'</g>'+
      '<svg width="100%" height="100%" viewBox="0 0 1000 560" preserveAspectRatio="none">'+
      path('M0 0H1000V560H0Z','none',enamel,27)+path('M0 0H1000V560H0Z','none',gold,5)+'</svg>';
    // Copper mains with curved elbows carry a single reflected line right
    // around each bend. The collars and rivets share their pipe's viewport.
    function tube(shape,width=32) {
      return path(shape,'none',ink,width+7)+path(shape,'none','#84311b',width)+
        path(shape,'none','#d96936',width*.63,' transform="translate(-2 -2)"')+
        path(shape,'none','#ffb978',width*.25,' transform="translate(-3 -6)"')+
        path(shape,'none','#fff3b8',2,' transform="translate(-5 -8)"');
    }
    const collar = (x,y) => group(x,y,.7,
      path('M-32-12H32V12H-32Z',metal,deep,4)+path('M-31-9H31','none',honey,2)+ring(6,stud,deep,2));
    const joint = (x,y) => `<g transform="translate(${x} ${y})rotate(90)">`+collar(0,0)+'</g>';
    // Use the same width scale and 205-unit height limit for both rails
    // and every fitting. Extra space in a panorama reveals more of the
    // long rails either side of the viewBox, never a cut through a dial.
    const rack = (id,x,w,body,bottom=false,dx=0) => {
      const extra = Math.round(w*500*(100/scale-1));
      return anchor(id,x,bottom?68:0,w,32,[-extra/100,0,(w*500+extra)/50,205].join(' '),
        body,dx,bottom?'Max':'Min');
    };
    const rail = path('M-3000 189H4000V205H-3000Z',enamel,ink,4)+
      path('M-3000 189H4000M-3000 203H4000','none',gold,2)+
      path('M-3000 196H4000','none',honey,4,' stroke-dasharray="1 28" stroke-linecap="round"');
    const rails = rack('sill',0,100,rail)+
      rack('foot',0,100,'<g transform="translate(0 205)scale(1 -1)">'+rail+'</g>',true);
    const pipes = rack('feed',stacked?28:50,25,
      tube('M34-20V53Q34 91 72 91H124Q168 91 168 139V195M229 195V49H164Q126 49 126-2V-20')+
      collar(34,41)+joint(102,91)+collar(168,146)+joint(179,49));
    const returnPipe = rack('return',26,34,
      tube('M21 9V145Q21 174 53 174H278Q317 174 317 218M138 225V121Q138 91 174 91H257Q300 91 300 59V9')+
      collar(21,121)+collar(138,137)+joint(196,91)+joint(268,91)+joint(72,174),true);
    // Pairs share a pitch and stay meshed through continuous resize. Their
    // native offsets oppose each other, even if width and height stay locked.
    const tower = d.gears==='tower', twin = d.gears==='twin';
    const upper = tower ? gear(135,146,1.22,31.5)+gear(293,82,.55,18.5,true) :
      twin ? gear(102,106,.89,5.2)+gear(266,163,.9,33.4) : gear(81,68,.55,22.6,true)+gear(214,165,1.17,33.4);
    const lower = tower ? gear(87,84,.7,.3,true)+gear(237,177,1.13,6.6) :
      twin ? gear(104,166,.96,20.3)+gear(282,132,.93,3.4) : gear(141,149,1.23,10.9)+gear(304,89,.58,20.3,true);
    // Turn each pair as a unit to run down the sides of the tall case.
    // Keep the two pinions alongside the watch when the plaque gets taller.
    const bank = (id,x,y,turn,body,dx) => anchor(id,x,0,34,94,'0 0 340 676',
      '<g transform="translate(170 '+y+')'+turn+'">'+body+'</g>',dx,'Min');
    const wheels = stacked ?
      bank('upper',-1,384,tower?'rotate(-57)translate(-214 -114)':twin?'rotate(76)translate(-184 -135)':
        'rotate(65)translate(-148 -117)',upper,-7)+
      bank('lower',67,435,tower?'rotate(50)translate(-162 -131)':twin?'rotate(91)translate(-193 -149)':
        'rotate(-57)translate(-223 -119)',lower,7) :
      anchor('upper',14,-7,38,51,'0 0 380 292',upper,-10)+
      anchor('lower',0,59,39,47,'0 0 390 285',lower,9);
    // Pressure instruments, with a red warning arc and tapered needles.
    function gauge(x,y,s,angle) {
      return group(x,y,s,path('M-14 50H14V'+Math.round((194-y)/s)+'H-14Z',metal,deep,3)+
        ring(59,spec,ink,4)+ring(53,deep,honey,2)+ring(49,'url(#e)',rust,3)+
        path('M19-38Q42-27 42-1','none','#cb4526',9)+
        ring(43,'none',ink,6,' stroke-dasharray="1.3 4.329"')+
        ring(40,'none',ink,12,' stroke-dasharray="2 18.944"')+
        path('M-6 31L0-41 5 5 0 9Z',ink,'',1,' transform="rotate('+angle+')"')+
        ring(7,stud,ink,2)+path('M-31-24Q-8-49 24-31Q-7-39-31-24','#fff'));
    }
    const gauges = rack('gauges',74,24,gauge(77,81,1.09,46)+gauge(187,99,.71,-31),false,-2);
    function bulb(x,on,pilot) {
      const name=pilot?'pilot':'main';
      const glass='M-31 110V61Q-31 38-12 31V22H12V31Q31 38 31 61V110Z';
      return rack(name,x-9,18,group(90,0,1,
        path('M-8-10H8V22H-8Z',metal,ink,3)+path('M-18 16H18V28H-18Z',metal,deep,2)+
        path(glass,on?'#9c3e0a':steel,ink,7)+path(glass,'url(#h)',gold,2,' fill-opacity=".42"')+
        (on?group(0,74,1,ring(78,'url(#g)')):'')+
        path('M-10 111V57Q-10 42-6 60L0 97 6 60Q10 42 10 57V111','none',on?'#fffde5':'#986555',on?3:2)+
        path('M-25 81V55Q-21 36-10 37Q-20 43-19 57L-22 85ZM18 42Q26 45 26 59L23 73Z','#fffde4','',1,' opacity=".78"')+
        path('M-37 103H37V127H32V194H-32V127H-37Z',metal,ink,3)+
        path('M-37 106H37M-38 118H38','none',honey,2)+
        path('M-32 113H33','none',deep,4,' stroke-dasharray="4 11"')),false,pilot?3:-3);
    }
    const bulbs = bulb(stacked?17:47,d.main,false)+bulb(stacked?66:71,d.pilot,true);
    // The receiver has a chased palmette, enamel barrel, two clamping bands
    // and its own handwheel. It stands proud of the return line.
    const palmette = path('M0 34Q-54-22-65 5C-60-17-37-12-25 1Q-42-27-53-15Q-44-36-14-8L0-36 14-8Q44-36 53-15Q42-27 25 1C37-12 60-17 65 5Q54-22 0 34Z',spec,deep,2)+
      path('M0-26V24Q-15-24-41-22Q-13-10 0 33Q13-10 41-22Q15-24 0 24','#fff5af')+
      path('M-48 4C-75 23-26 38-35 13C-45 0-54 18-42 16M48 4C75 23 26 38 35 13C45 0 54 18 42 16','none',gold,4);
    const strap = x => group(x,0,1,path('M-17-72H17V73H-17Z',metal,ink,3)+
      path('M-14-70V67M14-70V67','none',honey,2)+group(0,-41,.7,ring(10,stud,deep,3))+
      group(0,17,.7,ring(10,stud,deep,3)));
    const receiver = rack('barrel',49,51,group(211,125,1,
      path('M-38-116H38V-61H-38Z',metal,ink,4)+
      path('M-204 0Q-204-69-141-69H94Q169-69 169 0T94 69H-145Q-204 69-204 0Z','url(#f)',ink,5)+
      path('M-160-57H118M-84-38H92V43H-84Z','none',gold,3)+strap(-107)+strap(108)+palmette)+
      group(428,111,1,path('M-9-102H9V104H-9Z',metal,ink,4)+
        ring(33,'none',spec,55,' stroke-dasharray="7 27.558"')+ring(52,'none',deep,17)+ring(52,'none',spec,11)+
        ring(44,'none',honey,2)+ring(16,brass,ink,3)+ring(9,stud,deep,2)),true,-2);
    const key = anchor('key',1,56,14,44,'-55 0 110 213',
      path('M-9 153H9V220H-9Z',metal,deep,3) +
      path('M0 117C-48 91-54 153-28 154Q-9 154-9 177H9Q9 154 28 154C54 153 48 91 0 117ZM-17 133a12 12 0 1 1-24 0a12 12 0 1 1 24 0M17 133a12 12 0 1 1 24 0a12 12 0 1 1-24 0',
        brass,honey,2,' fill-rule="evenodd"')+group(0,191,.6,collar(0,0)),1,'Max');
    // Corner foliage is cut into the green castings. Mirror the chased
    // edges, leaving their inlaid glints just inside the casting.
    const leaf = path('M0 139V0H142Q20 14 18 118L0 139',enamel,gold,3)+
      path('M8 107Q1 39 56 19C88 7 93 48 66 38C51 32 67 22 72 30M13 77Q33 12 117 6','none',ochre,4)+
      path('M16 56Q25 33 40 30Q36 15 53 6Q25 9 32 29Q23 5 8 10Q8 31 29 31Q9 21 8 49Z',spec,deep)+ring(8,stud);
    const corners = anchor('',0,0,16,38,'0 0 155 175',leaf,0,'Min','Min')+
      anchor('',84,0,16,38,'0 0 155 175','<g transform="translate(155)scale(-1 1)">'+leaf+'</g>',0,'Min','Max');
    // A ribbed winding crown, separate bow and pusher. Lathed gold ridges
    // catch light above the blue-steel hands and the engraved dial.
    const bow = path('M-14-149V-208H14V-149Z',metal,deep,3)+
      path('M-20-184H20M-23-172H23','none',gold,6)+
      '<ellipse cy="-216" rx="60" ry="28" fill="none" stroke="'+ink+'" stroke-width="17"/>'+
      '<ellipse cy="-216" rx="60" ry="28" fill="none" stroke="'+brass+'" stroke-width="11"/>'+
      '<ellipse cy="-217" rx="60" ry="28" fill="none" stroke="'+honey+'" stroke-width="3"/>'+
      path('M-18-205C-44-238 44-238 18-205Z',metal,ink,3)+
      path('M-16-225L-12-205M-6-227L-4-205M6-227L4-205M16-225L12-205','none',deep,2)+
      path('M-32-205H32V-188H-32ZM-91-151L-53-167-46-153-83-137Z',metal,ink,3)+
      path('M-29-201H30M-86-150L-54-163','none',white,3);
    const polar = (r,a) => [Math.round(r*Math.sin(a)),Math.round(-r*Math.cos(a))];
    const repeat = (count,fn) => Array.from({length:count},(_,i)=>fn(i*2*Math.PI/count,i)).join('');
    const engraving = 'M0-69' + repeat(18,a=>{
      const step=Math.PI/9;
      return 'Q'+polar(40,a+step*.5)+' '+polar(69,a+step)+'Q'+polar(78,a+step*.5)+' '+polar(69,a);
    });
    const markers = repeat(12,a=>'M'+polar(105,a-.035)+'L'+polar(105,a+.035)+' '+polar(81,a+.011)+' '+polar(81,a-.011)+'Z');
    const laurel = repeat(32,a=>'M'+polar(138,a)+'Q'+polar(151,a+.05)+' '+polar(145,a+.204)+
      'Q'+polar(136,a+.135)+' '+polar(138,a));
    const casework = ring(169,'#040302','',1,' cy="6" opacity=".67"')+
      ring(163,spec,ink,4)+ring(158,brass,honey,2)+ring(150,deep,rust,7)+
      path(laurel,spec,honey,1.2)+ring(149,'none',gold,1.5)+ring(134,spec,ink,3)+ring(129,brass,honey,3)+
      ring(122,ink,deep,4)+ring(117,'url(#e)',honey,3)+
      ring(111,'none',ink,1.6)+ring(107,'none',ink,9,' stroke-dasharray="1.3 9.905"')+
      path(markers,'#211710')+ring(63,'none','#d1a153')+
      path(engraving,'none','#ce963d',1.1)+
      ring(36,'none','#dfad5e',51,' stroke-dasharray="1.2 1.942"')+
      ring(27,'none','#b08540',1.4)+
      path('M-108-30Q-78-124 33-107Q-65-116-108-30','#fff');
    // A hollow Breguet hour hand and a lance minute hand. Their bevels
    // rotate about the same pivot, underneath the central jewel.
    const hour = Number(d.hour)%12*30 + Number(d.minute)/2;
    const minute = Number(d.minute)*6;
    const hands = `<g id="clockwork-hour" transform="rotate(${hour})">`+
      path('M-4 13L-3-36C-16-53-13-58-4-63L0-84 4-63Q19-59 3-36L4 13ZM-6-53a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
        '#082544','#041324',2,' fill-rule="evenodd"')+
      path('M-2-8L-1-38Q-14-53-6-59Q-10-51 0-38L0-8','#5893bc')+'</g>'+
      `<g id="clockwork-minute" transform="rotate(${minute})">`+
      path('M-3 11L-4-34-1-66-4-75 0-109 4-75 1-66 4-34 3 11Z','#062f55','#041324',2)+
      path('M0-10V-64L-3-31ZM0-68V-106L-3-76','#79caff')+'</g>'+
      ring(16,'#071425',gold,2)+ring(10,stud,deep,2)+path('M-6-4L0-8 4-6 0-2Z','#fff');
    const watch = ring(176,'url(#j)')+
      bow+casework+group(0,-145,1,ring(14,brass,deep,3)+ring(9,stud,ink,2))+
      group(0,149,.72,palmette)+hands;
    const dial = stacked ? anchor('dial',(1000-span)/20,0,span/10,100,'-178 -298 356 480',watch,0,'Min') :
      anchor('dial',.4,0,34.6,89,'-176 -265 352 510',watch);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="none" stroke-width="2"><defs>'+defs+'</defs>'+
      base+back+rails+pipes+returnPipe+receiver+wheels+gauges+bulbs+corners+key+dial+'</svg>';
  }

  function clockworkDivider(draft,bg,accent,tint) {
    const [,rust,,gold,honey] = clockworkMetal(draft.clockwork);
    const line = luminance(bg)<.18 ? honey : rust;
    const motif = '<path d="M1 16Q57 4 127 15Q89 25 57 8Q112 17 136 12M1 16H112" fill="none" stroke="'+line+'"/>'+
      '<path d="M153 24Q140 14 117 18Q110 6 128 10Q125-1 142 5Q152-4 155 6V24Z" fill="'+mixColor('#00605e',accent,.28)+'" stroke="'+gold+'" stroke-width="2"/>'+
      '<path d="M123 12Q143 13 154 24Q146 9 132 5Q143 7 154 24L145 4H154V24" fill="'+line+'"/>';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 310 27">'+
      motif+'<g transform="translate(310)scale(-1 1)">'+motif+'</g></svg>';
    return div('text-align:center;line-height:0','<img alt="" src="data:image/svg+xml;base64,'+btoa(svg)+'"'+
      (tint?' class="'+tint.trim()+'"':'')+' style="width:89%;height:auto;max-height:34px">');
  }

  // A separate enamel plate follows the copy's actual height. Its scrolling
  // name fields and text remain independent of the watch on the backplate.
  function clockworkPlaque(draft,illustrated,bg,ink,accent,tint,percent,copy,chat) {
    let plate = '';
    if (illustrated) {
      const [deep,rust,ochre,gold,honey,white] = clockworkMetal(draft.clockwork);
      const gloss = mixColor(bg,luminance(bg)<.18 ? '#000818' : '#fff8df',.64);
      const edge = mixColor(gloss,accent,.22);
      // Strokes in CSS pixels stay clear of the words even on a very tall
      // plaque. Only the inlaid rules and the enamel reflection span it.
      const band = (width,paint,fill='none') => '<rect width="100%" height="100%" rx="28" stroke="'+paint+
        '" stroke-width="'+width+'" fill="'+fill+'"/>';
      const scroll = '<path d="M27 17Q71 28 111 16T217 18Q163 5 141 24C147 13 126 14 121 19Q136 12 141 22Q100 29 86 21C115 37 145 21 177 16Q90 23 27 17" fill="'+
        ochre+'"/><path d="M46 19Q118 32 156 14T246 23Q194 8 178 19C149 38 144 12 166 20Q155 22 164 25L203 15" fill="none" stroke="'+honey+'"/>';
      const inset = (at,color)=>'<stop offset="'+at+'%" stop-color="'+color+'"/>';
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">'+
        '<defs><linearGradient id="r" gradientUnits="userSpaceOnUse" x2="100%" y2="12%">'+
        inset(0,rust)+inset(12,white)+inset(20,gold)+inset(37,rust)+inset(59,honey)+inset(63,white)+inset(78,gold)+inset(94,rust)+inset(100,honey)+'</linearGradient>'+
        '<linearGradient id="s" gradientUnits="userSpaceOnUse" x2="4%" y2="100%">'+
        inset(0,edge)+inset(19,gloss)+inset(77,gloss)+inset(100,edge)+'</linearGradient></defs>'+
        band(21,deep,'url(#s)')+band(18,gold)+band(15,'#140e09')+band(11,'url(#r)')+band(4,rust)+band(2,honey)+
        '<svg width="100%" height="100%" viewBox="0 0 500 75" preserveAspectRatio="xMidYMin meet">'+scroll+
        '<g transform="translate(500)scale(-1 1)">'+scroll+'</g></svg>'+
        [0,100].map(x=>[0,100].map(y=>{
          const pin = '<circle cx="'+x+'%" cy="'+y+'%"';
          return '<g transform="translate('+(x?-17:17)+' '+(y?-17:17)+')">'+pin+' r="6" fill="'+ochre+'" stroke="'+deep+
            '" stroke-width="2"/>'+pin+' r="4" fill="'+honey+'"/>'+pin+' r="2" fill="'+white+'" transform="translate(-1 -2)"/></g>';
        }).join('')).join('')+'</svg>';
      // Room Properties otherwise caps this layer at 120px as if it were an inline picture.
      plate = '<img src="data:image/svg+xml;base64,'+btoa(svg)+'" alt="" class="POSITIONABSOLUTE'+tint+
        '" style="top:0;left:0;width:100%;height:100%;max-height:100%">';
    }
    const {inset} = clockworkLayout(draft);
    const frame = '<div class="POSITIONRELATIVE" style="max-width:840px;margin-left:auto;margin-right:auto">'+plate+
      '<div class="POSITIONRELATIVE" style="padding:18px 12px 10px">'+div('padding:4% 0 0',copy)+'</div></div>';
    const rows = '<table class="POSITIONRELATIVE"'+(chat?' width="100%"':'')+
      ' cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody><tr>'+
      '<td style="vertical-align:middle;padding:0;text-align:center;color:'+ink+';font-family:Times New Roman,Liberation Serif,serif;font-size:14px;line-height:1.45">'+
      div('width:0;min-width:100%',div(illustrated?'padding:'+inset:'padding:10px',frame))+'</td></tr></tbody></table>';
    return chatFrame(percent,0,rows,'clockwork',chat);
  }

  const enchantedOptions = {
    cottages:{village:'Hillside village',pair:'Two neighbours',single:'One cottage'},
    caps:{berry:'Wild berry',iris:'Blue iris',amber:'Honey gold',palette:'Palette accent'},
    fireflies:{bright:'Bright glow',soft:'Soft glow',off:'No fireflies'},
    owl:{bank:'Near the cottages',roots:'Among the ferns',off:'No owl'}
  };

  function enchantedSettings(design) {
    const scene = {waterfall:design?.waterfall !== false, rabbit:design?.rabbit !== false};
    for (const [key,options] of Object.entries(enchantedOptions)) {
      const value = design?.[key];
      scene[key] = typeof value === 'string' && Object.hasOwn(options,value) ? value : Object.keys(options)[0];
    }
    return scene;
  }

  function enchantedColours(bg,accent) {
    const light = luminance(bg) >= .18;
    return light ? {title:'#242044',label:'#4a2958',signoff:'#124749'} :
      {title:mixColor('#fff3cf',accent,.07),label:'#ffcf73',signoff:mixColor('#ffced8',accent,.26)};
  }

  // Reserve the quiet part of the narrowest clearing for short opening
  // lines. Wide runs and large type need the full row below the waterline.
  function enchantedFits(value,area,rows) {
    if (!value || !area.visible) return true;
    if (area.width < 100 || area.padding > 4 || area.gap > 8) return false;
    const em = (130 - 2 * (area.padding ?? 0)) / area.size;
    for (const line of sampleNames(value).split(/\r\n?|\n/)) {
      rows--;
      let used = 0;
      for (const word of line.split(/\s+/)) {
        let width = 0;
        for (const c of word) width += /[MWmw@]|[^\x00-\x7f]/.test(c) ? 1 : /[ilI.,']/.test(c) ? .3 : /[A-Z]/.test(c) ? .75 : .51;
        if (width > em) return false;
        if (used+width > em) { rows--; used=0; }
        used += width+.27;
      }
      if (rows < 0) return false;
    }
    return true;
  }

  function enchantedSprig(bg) {
    const gold = luminance(bg) < .18 ? '#ffce65' : '#8e531c';
    const leaf = 'M0 1Q5-7 16-6 12 2 0 1M5 2q9-2 13 4Q9 8 5 2M18 0l6-1L54 0 24 1Z';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-55 -8 110 16" fill="' + gold +
      '"><path d="' + leaf + '"/><path transform="scale(-1 1)" d="' + leaf + '"/></svg>';
    return div('line-height:1;padding:6px 0','<img src="data:image/svg+xml;base64,' + btoa(svg) + '" alt="" style="width:44%;max-width:110px">');
  }

  // Firefly Hollow. The trees frame the clearing from opposite edges. The
  // village and the winding path share a scale, even when text adds height.
  function enchantedForest(bg,accent,design) {
    const scene = enchantedSettings(design);
    const tint = accentTints(accent);
    const dark = luminance(bg) < .18;
    const shade = dark ? mixColor('#001822',bg,.38) : mixColor('#effbdc',bg,.47);
    const mist = dark ? mixColor('#008887',tint(-25,6,93),.33) : mixColor('#a2e3ce',bg,.47);
    const jade = mixColor('#26d5a2',tint(-18,60),.32);
    const moss = mixColor('#acf753',tint(-62,99),.28);
    const [blush,berry,plum] = {
      berry:['#ff88cc','#ed1688','#7324a0'],iris:['#bfa1ff','#7952f5','#1933a5'],
      amber:['#ffdb80','#ff7628','#a61c53'],palette:[tint(-21,158),tint(0,19,243),tint(30,16,137)]
    }[scene.caps];
    const edge='#092234', bark='#1c122e', gold='#ffdb69', ivory='#ffface';
    const p = (c,d,o) => '<path fill="'+c+'" '+(o?'opacity="'+o+'" ':'')+'d="'+d+'"/>';
    const line = (c,w,d,o) => '<path fill="none" stroke="'+c+'" stroke-width="'+w+'" '+
      (o?'opacity="'+o+'" ':'')+'d="'+d+'"/>';
    const g = (attrs,body) => '<g '+attrs+'>'+body+'</g>';
    const at = (t,body) => g('transform="'+t+'"',body);
    const part = (id,t,body) => g('id="'+id+'" transform="'+t+'"',body);
    const circle = (x,y,r,fill) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
    const points = (ink,width,d) => '<path stroke-linecap="round" stroke="'+ink+'" stroke-width="'+width+'" d="'+d+'"/>';
    const layer = (id,x,y,w,h,box,fit,body,dx=0) => {
      const svg = '<svg id="'+id+'"'+(x?' x="'+x+'%"':'')+(y?' y="'+y+'%"':'')+
        (w===100?'':' width="'+w+'%"')+(h===100?'':' height="'+h+'%"')+
        ' viewBox="'+box+'"'+(fit?' preserveAspectRatio="'+fit+'"':'')+'>'+body+'</svg>';
      return dx ? at('translate('+dx+')',svg) : svg;
    };
    const field = (id,body,dx=0) => layer(id,0,0,100,100,'0 0 1000 560','none',body,dx);
    const radial = (id,x,y,r,stopsList) => '<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" cx="'+x+'" cy="'+y+
      '" r="'+r+'">'+stops(stopsList)+'</radialGradient>';
    const defs = '<defs>'+
      gradient('sky',441,350,678,19,[[0,'#06637b'],[42,'#2398a0'],[77,'#8960c9'],[100,'#efa7fb']])+
      gradient('glade',0,0,605,0,[[0,shade],[86,shade],[100,shade,0]])+
      gradient('fog',0,0,0,480,[[0,mist,.72],[28,shade,.9],[64,shade,.93],[100,mist,.91]])+
      gradient('lake',0,363,0,560,[[0,'#066e79'],[39,'#103c5c'],[100,'#060e25']])+
      gradient('wood',8,0,56,0,[[0,'#120e23'],[60,'#51326b'],[91,'#a04e69'],[100,'#efab71']])+
      gradient('bank',0,300,42,533,[[0,'#506d36'],[54,'#12452f'],[100,'#041b24']])+
      gradient('tile',632,887,721,344,[[0,'#412655'],[37,'#9f699f'],[59,'#6d497e'],[81,'#ffcf7e'],[93,'#bb7290'],[100,'#ffe7ac']])+
      gradient('petal',0,30,0,115,[[0,'#4150e0'],[38,'#bd8fff'],[69,'#513acd'],[100,'#aaa1ff']])+
      gradient('cap',-90,-325,56,-187,[[0,blush],[24,berry],[56,plum],[86,'#42155d'],[100,berry]])+
      radial('silk',-22,-219,209,[[0,'#fffde1'],[29,'#ffde69'],[55,'#ff8950'],[82,'#b74b70'],[100,'#631458']])+
      gradient('stem',-112,-78,104,-51,[[0,'#462143'],[27,'#d37752'],[48,'#ffda8e'],[74,'#bf6c45'],[100,'#431d3a']])+
      radial('lamp',0,0,28,[[0,'#fff'],[54,'#fff376'],[100,'#ff8410']])+
      radial('fire',0,0,100,[[0,'#fff'],[9,'#fffcca'],[13,gold],[32,'#ffa315',.43],[100,'#ff9504',0]])+
      (scene.waterfall ? gradient('fall',0,121,0,400,[[0,'#b1ffeb'],[22,'#01bed9'],[44,'#60fff3'],[66,'#00a4d0'],[100,'#aaffef']])+
        glow('blue','#32fff8') : '')+
      glow('sun','#ffac26')+'</defs>';

    // Only mist, distant trunks, water and the broad banks stretch. Keep the
    // opening light on the far side of the greeting at narrow room widths.
    const sky = field('skyline',
      p('url(#sky)','M0 0H1000V560H0Z')+
      p('#fee4ff','M707 0 523 285 781 0m66 0L634 338 891 0M738 0 573 235 771 0',.39)+
      p('#432c88','M510 0q47 58 13 183l25-35Q570 36 536 0m40 0-17 71L592 3m-2 143Q574 42 659 0H627q-15 37-39 38l5-38H579q13 36-14 175M656 0 612 205l29-49L664 28 714 0H700L665 17l3-17m69 0-24 198 39-21L749 0m105 0 33 225h45L866 0',.54)+
      p('#3b367b','M490 179Q681 72 771 106T1000 59V400H451Z')+
      p('url(#glade)','M0 0H610V560H0Z')+
      p('url(#fog)','M0 0H492q97 176-13 435L370 494H0Z')+
      p(mist,'M0 421Q104 362 123 299l-8 51 69-44-71 65-15 54m235 47q30-72 107-135l-22 36 63-46-63 63-13 57M16 162Q59 37 217 46l-67 11 21 14-43-8Q88 74 53 170',.18));
    const moon = layer('moon',72,0,20,26,'-100 -100 200 200','',
      '<circle r="100" fill="url(#sun)" opacity=".64"/>'+p(ivory,'M24-54A57 57 0 1 0 51 25 50 50 0 0 1 24-54'),-4);
    const pines = layer('pines',62,4,39,38,'0 0 390 213','xMaxYMid',
      p('#262357','M0 107l48-13-15 2 26-25-15 3 22-30 18 31-10-4 21 29-9-4 23 18 18-23-8 3 18-35 23 35-11-5 21 26 27-25-17 9 29-36-11 6 22-36 17 34-7-4 23 33-14-6 11 15 49-42-16 6 26-54 17 36 35 8V213H0Z'),7);
    const boughs = field('arches',
      p('#191e52','M459 0Q559 59 523 270l44-110Q534 57 625 0H577l-33 46L535 0M912 0Q969 60 875 216H1000V0M844 0l85 53-65-53')+
      p('#1b3158','M448 523q53-70 98-248l6-115 34-57 26-5q74-5 167 60 120 30 221-62V560Z')+
      p('#10636e','M515 384l34-162 23-95 35-19-14 101 40-94 75 16 31 48-60-28-53 104-55 66 23-159-63 154Z')+
      p('#11494b','M522 560l46-227q32-83 107-104 18-47 74-37 15-28 67-23 17-36 69-21 38-34 115-67v479Z')+
      p('#25745c','M571 334q34-95 115-102 34-35 83-21 37-51 83-39 41-38 66-24l39-26 43-33-30 51-82 34 26-20-71 42 40-7-152 47-93 33')+
      p('url(#bank)','M428 560q171-299 400-317l172-98v415Z')+
      p('#0a2638','M1000 87q-82 96-84 167l-38 23 14 2-51 41q59-38 94-32l-34 29q60-36 99-20Z')+
      p('#123342','M0 405q202-37 320-6l103-27 73 20 191-65 119 93 194-80v220H0Z')+
      p('url(#lake)','M0 407q111-34 388-15l201-30 156 81 255-67v184H0Z')+
      p('#359da0','M61 406l153-8 130 7-114 3m85 22 185-9 71 8-186-2m-149 20 187-9-61 7m-216 15 109-6 114 7-136 1m31 19 218-11-94 12m-154 15 105-4 138 4-173 4',.58)+
      p('#71f3cf','M118 402l60-2 83 3-49 1m-73 12 69-2-13 2 31 2-80-1m6 9 131-5-49 4 49 2-103 1m-69 15 50-2 58 1-67 2m45 11 51-4 70 2-90 3m-54 9 103-3-55 3m52 15 39-4 22 2-42 2',.49)+
      p('#0a1934','M0 473l77-8 82 4-89 4 72 8 24 14 114 12 142-1-93 15 95 27 576-72v84H0Z'));
    const canopy = layer('canopy',63,-1,38,56,'0 0 380 314','xMaxYMin',
      p('#2b1f44','M380 307Q319 202 339 109 270 10 160 3q42 47 110 54-48-5-77-21L98 0H380Z')+
      p('#673a75','M380 232Q350 172 360 83l-98-50 51 19-12-27 42 29-53-61h17l67 87Z')+
      p('#145457','M380 34Q314 27 296 0H174q18 22 62 30l-20-13 45 14q-1 24 43 27l37 19q-35-6-46 24l52-13-25 36 58-22Z'),5);
    // A bedrock lip crosses the top of the falls. Its crest, cottage base
    // and water source move by exactly the same number of native pixels.
    const ledge = field('ridge',
      p('#15244b','M548 165l19-49q14-25 48-19l42-3 42 10 32 32-58-11-40 45-9-29-27 47 4-56Z')+
      p('#286b77','M577 126l25-19 53-5-51 15-8 35 27-31 31-10-18 36 34-35 41 11-30-21-72-6Z')+
      p(jade,'M548 129q18-35 60-31l50-7 41 13-32-4-12 18-3-17-38 6-13 13-3-12-25 8-12 24 3-22Z'),8);
    const falls = !scene.waterfall ? '' : field('cascade',
      haze('blue',553,248,49,165,.73)+haze('blue',447,382,89,60,.9)+
      p('url(#fall)','M603 102q-37 2-38 30l-12 107q-17 6-17 37l-4 65q-2 17-74 20l-34 40h56l4-26q60-5 68-23l4-101q13-9 14-35l7-85q3-20 26-29')+
      p('#cffff2','M604 100q-39-1-39 36l-6 50 14-68-6 98 12-92 8-12-6 46q4-46 23-58M568 216q-3 18-16 23-16 9-17 35l-4 56 9-46 10-32-7 77 12-76q16-10 13-37M545 325q5 31-56 31-40 4-47 22l-11 21 27-31-8 28 25-37 54-4Z')+
      line('#fff',2,'M575 136l-9 76m-14 32q-13 9-15 49l-2 39m-94 68 10-20m22-16 33-4')+
      haze('blue',438,406,167,40,.98)+haze('blue',447,391,57,43,.89)+
      p('#bcfffb','M285 403l124-8-26-6 24-1q11-17 24-7 0-21 17-10 22-15 28 5 16-9 31 16l73 10-105-3 26 5m-174 17 100-12 75 4-64 2m-88 27 87-8 47 7-88-1')+
      p(edge,'M356 412q31-11 57 1l-28 5-47-3M246 428q30-16 58-1m59 6q42-12 53 4Z')+
      p('#91efff','M223 445l65-2-12-3 56 3-10 3m-96 21 77-4-18 3 44 1-66 2m-48 21 129-5-27 4 31 2-73-1',.73)+
      line('#c1fff0',2,'M350 421h69m-47-4h20m40-32 2-9m7 26h29M284 433h48m-5 16h31m-56 29h71m-38 6h45'),8);

    // The lower terrace continues round the bend on tall canvases,
    // beyond the landscape crop. The stream stays visible to the left.
    const hill = g('id="hillside"',
      p('#092635','M343 639l113-117 62-112 45-15q18-77 82-79l61-20 95 38q163-3 198 37l37 83-38 93 136 209-99 150-344-68-238-118Z')+
      p('#377643','M512 424q7-47 59-46-9-40 32-45 26-30 55-16 30-51 80-38 40-35 152-14l-27 36q-92-7-135 20l-84 42-105 34m359-44q91-29 101 28l-41-19-36 10-47-9Z')+
      p('url(#bank)','M398 652l55-149 87-90q31-30 90-34 59-48 173-60 112 16 133 6 53 9 83 42l-29 107 43 159V822L614 763Z')+
      p('#5aac51','M522 467l64-41-36 14q81-22 74-35 41 12 109-15l-56 8 47-15-9-15 52-22 59-19-120 18-48 36-66 12-32 23m221-10q35-41 120-40l-41 39-28-11-59 44-81 41-58 20Z')+
      haze('sun',636,444,110,51,.39));
    const steps = g('id="steps"',
      p('#382039','M782 341q-71 36-37 54c21 25-180 27-155 68 14 22-65 20-152 97-79 125 206 169 298 309l159 180h210V739Q733 615 682 560c-5-49 78-81 41-95-46-30 121-15 79-68q-38-32 38-52Z')+
      p('url(#tile)','M438 563h98l-76 33-28-4m120-28h124l-40 10 5 22-170 3m-49 5h54l31 40-52-10-27-15m57-15 108-2 46 41-126 2m91-43 87 1 90 42-127 1-17-18m-186 0 87 22 65 56-126-58m76 4 143-2 143 50-154 7m-72 7 111-2 122 115-172-72m69-45 105-4 148 91-11 38-94-5m-30-123 131-7 114 44-10 54-47-2-53-66m-120 108 96 7 97 143-109-41m22-107 131 14 33 184-107-25Z')+
      line('#ffbf98',4,'M458 573l48-5m26 43 67-5m53 16 48-8m-158 44 97 8m28 60 80 18m47-30 81 9M809 855l89 18',.67)+
      p('#0a2932','M410 579q-20 103 143 178L755 980l56 82h-96L523 851l-50-46-12-54-66-61Z')+
      p('#186252','M381 656l49 8 19 23 1-27 67 64-3-24 140 85-75-21 132 123-106-46-74-75-46-9-7-33-28 15Z')+
      p(jade,'M369 654q34-16 73 22l-19-11 7 26-29-30-14 15 6-16m51 32q82 7 107 55l-41-26-7 32-19-42Z',.67)+
      p('url(#tile)','M768 349q2-5 70-7l-13 8-63 5m-8 3 56-4-7 6-59 4m-5 3 60-3-9 7-55 2m0 3 57-1v6l-55 3m0 2 56-2 4 8H748m-1 3h48l9 8-53 2m-10 3 62-2-7 7-78 4m-14 1h48l-19 9-68 5m91-15 39-1-42 10-15 1m-79 8 36-2-29 13-51 3m89-17 41-1q-35 4-44 14H673m-67 6 43-2 11 13-69-1m64-12 44-2 9 9-38 6m-64 4 75-1-24 11-56 1-11-5m97-9 22-4 20 4-16 12-49 1m-66 4 27-1 15 17-84 3-14-4m92-15 82-1 11 5-16 12-61-1m-131 8 92-2-27 25-101-1-5-7m143-17 87-1-16 21-23 6-76-3m-124 6 83-1 15 30H430l1-10m131-20 108 2 16 13-12 16H580Z')+
      line(ivory,2,'M764 351l49-5m-65 17 50-3m-59 13 31-1m-25 14 30-1m-20 12h25m-92 30 55-9M619 446l44-4m-58 15 40-4m47 15 21-4M563 491l41-7m-64 25 46-4M485 540l54-4',.77));

    // The warm lining and flutes belong to the cap. One gradient is shared
    // between the manor and all the smaller caps on the hill.
    const smallCap = p('url(#cap)','M-195-207q65-102 157-99 119-48 233 81c42 83-439 100-390 18')+
      p('url(#silk)','M-194-188c38-58 362-96 391-13q4 39-180 40-185 15-211-27')+
      p(ivory,'M-63-184l-97-32 111 22-43-39 67 37-11-35 24 29 31-39L9-198l64-40-34 41 102-33-83 47',.69)+
      p('#fff1fb','M-120-251q18-33 34-22 25 15-34 22M15-288q-3-18 27-14 18 20-27 14m76 37q12-22 37-2-3 11-37 2M-45-261l14-16 21 9-4 9');
    function neighbour(angle) {
      return at('rotate('+angle+' 0 -218)',smallCap)+
        p('url(#stem)','M-138-3q96-45 67-181Q0-216 81-194 51-81 127-5L13-17')+
        p('#46203c','M-53-26V-94q12-66 58-51 50 9 58 55L56-18Z')+
        haze('sun',2,-85,130,127,.93)+
        circle(5,-86,42,ivory)+line('#a94a21',7,'M-38-86H47M5-132v89')+
        p(moss,'M-164-8l43-16 5 13 29-46 11 39 41-20-11 20L2-11 77-42 72-9l41-28-6 25 51-2Q20 7-164-8');
    }
    const village = scene.cottages==='village';
    const far = village ? layer('high',52.8,2,15,16,'-210 -337 420 337','xMidYMax',neighbour(-4),8) : '';
    const manor = part('manor','translate(810 347)',
      p('url(#cap)','M-192-211c23-71 142-122 211-122 72-7 148 54 166 115 18 67-400 102-377 7')+
      p(blush,'M-192-198c9-65 146-139 217-134-87-9-221 70-217 134m9-11q53-38 77-60l-16 19 50-14q-85 32-111 55',.73)+
      p('#fff6ff','M-145-260q14-17 33-18 4 6-4 11l-12 6-14 3m45-31q16-16 34-14l-3 6-28 11m-42 42q1-9 13-12 12-1 9 6l-7 4m40-25q3-14 22-15 20-1 15 10-9 10-37 5m13-36q19-12 34-9 12 10-34 9m35 17q9-11 19-5 4 7-19 5m18-33q18-14 38-8 12 10-38 8m29 46q12-15 24-2l-6 6m13-32q6-13 25-7 21 11 8 15-24-1-33-8m31 36q-10-16 11-10 8 12-11 10m35-9q2-11 20 3 12 13-20-3m17 29q-2-11 10-10 26 13 12 16m7 12 5-8 11 12-8 3')+
      points('#ffb1e7',6,'M-174-226h1m13-11h4m52-21h3m18-28h1m46 18h3m25-5h1m24-39h5m42 39h1m31 13h3M52-324h4m62 72h1')+
      line('#ec589f',6,'M-190-198c14-51 285-96 364-26 21 26-5 38-24 39')+
      p('url(#silk)','M-190-199c26-54 283-91 369-20 33 62-377 104-369 20')+
      p(ivory,'M-67-183-185-202-77-190l-93-27 111 26-93-40 105 29-76-39 88 37-51-45 65 48-38-50 49 47-16-50L2-205l2-53 6 54 24-52-14 53 44-50-37 60 66-55-45 49 73-45-68 54 87-51-70 57 88-47-94 55 111-44-96 46 99-31L65-169',.73)+
      line(berry,3,'M-191-198c24-57 289-91 370-22')+
      line('#ad3c4b',1.5,'M-173-188l115 3m-89 7 95-5m-100-36 87 29m-35-50 54 39m1-50 29 52m6-55L2-203m21-49-10 55m38-54-27 60m77-48-59 44m94-40-69 48m100-35-90 44',.48)+
      p('url(#stem)','M-136-4q91-30 70-177 40-46 132-19-18 52 6 105 5 69 78 82L109-4 49-6 24 0H-46Z')+
      p('#ffdc95','M-61-177l15 58q-4-37 27-83m-8-6q15 26-1 59 6-48 41-54m46 9-5 88q-20-56 5-88M68-78q23 64 77 64L91-19',.82)+
      p('#5e2445','M-8-101q-50-9-20-63 30-47 62-5 30 42 0 64M-112-8q69-15 69-113L-7-88l58-6Q37-49 74-7')+
      haze('sun',6,-144,96,87,.92)+
      at('translate(5 -144)',circle(0,0,30,'#67292b')+circle(0,0,26,'url(#lamp)')+
        line('#91361b',3,'M-27 1H27M0-26V26')+line(ivory,1,'M-18-14q7-8 14-8M-22 4q3 12 15 17'))+
      p('#81392e','M-23-3V-53q2-40 28-36 28 6 24 37V-5Z')+
      p('#e4964c','M-17-2V-53Q-20-77 3-85 29-75 20-16L15-65 14-2 6-3 3-58 0-4H-9l-3-42V-3Z')+
      line('#311a29',6,'M-27-1V-56c2-51 56-48 56-3V-3M-24-54H-8M-24-16H-8')+
      line('#ffcc57',2,'M-33-5V-58q7-40 31-40 33 0 36 43V-4')+
      circle(12,-37,5,bark)+circle(12,-38,3,gold)+
      p('#352033','M-45-8Q-62-117 3-103q48-4 33 99L32-5Q35-99 2-95-37-101-33-5')+
      p('#ffb84a','M-41-64q7-50 54-35-50-9-54 62M35-26V-69l5 18Z')+
      line('#3e4821',5,'M-36-123q-30-14-6-36t5-33m73 31q22 20 2 42 18 19 44 20M45-64Q44-20 84-21L114-3')+
      p('#73992c','M-36-117q-17-8-30-7 9-11 22-5-25-1-21-20l16 11-12-19 18 7q-4-12 14-20l-10 18 18-5-7 15m64-31 17 4-2 18 16-6-16 27 18-8-11 20 16-4L84-95l-15-6-3 16-18-26-8 4 6-31M-132-10l24-23-1 12 20-27 3 20 12-9 5 17 22-31-6 30 28-12-4 18M34-8 48-31l4 14 9-23L78-19l24-11-2 16 38-8L168 0')+
      points('#ff8fe7',6,'M-57-144h1m-5 5h1m6 0h1m8-14h1m98 25h1m5-5h1m4 4h1m2 12h1m6-6h1M97-17h1m-3 7h1m7-1h1')+
      points(gold,3,'M-57-141h1M60-129h1M97-13h1')+
      line(bark,3,'M-39-55Q-59-87-66-67q1 9 8 5m95 7Q58-92 64-68l-4 7')+
      p('#5d271c','M-74-52-62-63-50-51-53-24H-70ZM47-52 59-63 72-51 67-24H50Z')+
      haze('sun',-62,-44,51,62,.98)+haze('sun',59,-44,50,58,.93)+
      p(ivory,'M-70-50h16l-3 20H-67ZM51-50H68L64-30H54Z')+
      line('#ea7410',2,'M-62-49v20M59-50v20'));
    const near = (scene.cottages!=='single' ? part('mill','translate(643 325) scale(.365)',neighbour(3)) : '')+
      (village ? part('burrow','translate(934 398) scale(.32)',neighbour(-7)) : '');

    // Top and bottom are independent. The narrow strip of bark joins them
    // without pulling the boughs or the roots out of shape in portrait.
    const tree = field('trunk',
      p(bark,'M0 0H62Q-9 220 43 363L144 560H0Z')+
      p('#75436a','M0 95Q16 48 49 12 4 99 9 261T73 491L8 381ZM16 342Q24 403 81 435L50 394')+p('#b86577','M21 91Q7 210 28 291L11 201Z'));
    const crown = layer('crown',0,0,50,39,'0 0 500 218','xMinYMin',
      p('#0a293b','M17 211Q82 91 148 88q50-25 84-26l14 23 27 10-20-15-5-23q52-22 102 21l59 19-47-19-14-22Q452 89 454 180l13-19Q451 53 506 0H410l4 69Q352 15 302 35L317 0H0V92Z',dark?.75:.38)+
      p('#0a4b53','M33 64 105 0H468q-68 54-234 50L166 68q-42-8-47 44-51 13-65 63Z')+
      p(bark,'M0 0H389q-32 47-98 43-178 3-213 60-51 56-49 112L0 171Z')+
      p('url(#wood)','M0 0H91Q86 12 64 50 161 7 264 38 117 28 70 105 32 166 28 209L0 105Z')+
      p('#603764','M55 82Q131-20 266 16q60 19 92-16h25Q359 48 253 32 149 14 55 82')+
      p('#a45a80','M26 204Q6 93 146 15 35 72 26 204M65 80q61-68 156-46Q137 22 65 80m73-54q31-27 129-5l83-9q-35 21-89 14')+
      line('#eb9079',3,'M40 174Q77 64 169 48m2-5q25-12 89-2T373 11',.79),-5);
    const barkRoot =
      p(bark,'M0 560V280q38 76 129 79 32 55 106 43 57 22 108 63 80-23 127 46l90 49Z')+
      p('#603764','M0 430q18-54 2-130 25 54 15 88 31 69 116 27 40-19 110-3l46 44q-96-37-136-14 130 8 186 49 73-47 131 40l34 11-38-2q-45-71-107-35-49 19-97-24-70-44-215-7Z')+
      p('#a45a80','M0 280Q41 379 148 405q72-14 128 32-67-32-124-25Q32 396 0 280M192 446q72-1 119 49l41-4q-54 22-97-20m98 13q54-50 113 42-61-74-113-42')+
      line('#eb9079',3,'M51 344Q111 389 151 394t101 28q63 48 98 45t101 27',.79)+
      p('#091122','M0 358q42 20 73 135 4-41 99-31-50 23-60 64 67-68 136-27-71-16-72 47l123 14q-41-36 5-45l40 45q-7-87 70-50-28 9 21 28l14 22H0Z')+
      p('#125036','M31 350q58-10 61 20 30-4 56 44l-38-23 10 20-37-32-12 25-16-43m87 95q36-52 118-7 31 5 55 49l-32-28-19 22-9-31-21 25-23-35-11 13m130 26q48-48 105 10l-41-21-18 12-23-12')+
      p(moss,'M30 348q26-22 60 20L58 349 44 361l6-13m110 91q27-29 108 12l-42-12-6 21-21-22-18 17 4-19m132 53q59-43 103-8l-42-13-7 13-13-9',.76);
    const vine = (x,y,k,mirror) => at('translate('+x+' '+y+') scale('+(mirror?-k:k)+' '+k+')',
      line('#72b738',2,'M0-20Q12 27 1 48t3 60')+
      p(jade,'M7 20q-35 1-27 35Q-4 44 7 20M6 30Q33 17 31 57 4 44 6 30M1 56q-24-3-15 22M0 65q20 0 12 23')+
      p(moss,'M8 22-20 55Q-26 27 8 22M6 30q15-4 25 27M0 68q9 1 12 20M0 84q-17 2-5 18m9 2 5 16-8-11Z'));
    const vines = layer('ivy',1,0,50,32,'0 0 500 180','xMinYMin',
      vine(47,4,1.12,false)+vine(187,11,.6,true)+vine(398,-12,.84,false),4);
    const frond = (x,y,k,turn) => at('translate('+x+' '+y+') rotate('+turn+') scale('+k+')',
      line(moss,3,'M0 0Q6-68 66-86c33-9 32 22 20 16q-4-7 2-6')+
      p(jade,'M2-3Q-24-8-16-34L7-17Q-19-39 0-52L14-34Q0-54 18-65l7 16q-7-23 8-27l6 12 2-20 9 12M6-16q7-16 34-5Q12-21 0-6M13-33q17-13 32 1L10-24M22-47q15-9 29 4L17-36M33-59q16-9 24 4L26-48')+
      p(moss,'M47-68q15-10 21 6L57-69 40-61M52-77Q39-92 53-96l4 15q1-17 11-17L67-86l8-14-1 13 12-8-5 11 14-4-6 8-13-5-4 13-7-9'));
    const fern = frond(168,414,.64,18)+frond(283,449,.97,13);
    const bloom = at('translate(6 3)',
      p('#087463','M0 171Q7 60 60 12 34 87 30 147q18-66 96-85-54 42-78 90 45-68 146-40-92-1-118 70Z')+
      p(jade,'M0 171Q4 54 60 12 22 81 0 171m30-20q13-71 96-89-59 27-96 89m27 13q25-77 137-52Q88 101 57 164')+
      line('#98da76',3,'M16 170Q63-53 129 35M39 164Q105 23 169 80M95 19Q66 0 66 35m76 31q-7-12-21 13')+
      p('url(#petal)','M48 64q10-2 9-26 8-20 19 2 2 21 10 21-7 8-18 3-5 11-20 0m58 1q11-3 10-24 3-19 21-2 1 21 10 22-9 12-17 4-10 13-24 0m-3 40q9-3 9-23 9-19 18 1l8 21q-9 8-15 2-9 11-20-1m40 7q12-9 14-31 12-17 22 3 2 20 14 25-9 8-21 1-10 12-29 2')+
      line('#d4caff',3,'M49 63q9 2 16-23m1 25q4-1 8-6l7 4m29 2q8-1 14-26m4 28 5-4 12 1m-40 41q11 3 14-24m27 31q15 0 20-34m3 35 8-6 12 3'));
    const corner = layer('bankEast',63,63,37,37,'0 0 370 207','xMaxYMax',
      p('#081c2a','M0 207Q98 113 177 126q23-52 87-54l67 20q8-66 39-87v202Z')+
      p('#146253','M47 207q22-62 85-66l-16 19q18-15 45-18l-9 14 58-18-37 37q28-14 65-7l-68 39Z'));
    const flowers = layer('bells',0,62,25,38,'0 0 204 170','xMinYMax',bloom,-3)+
      layer('bellsEast',73,72,27,28,'0 0 204 170','xMaxYMax',at('translate(204) scale(-1 1)',bloom),3);

    const lamp = line('#471e25',6,'M16 130V36C14 4 58 8 43 25l-7-3m2-4V41M13 82 2 91')+
      line(gold,2,'M19 130V32Q27 5 43 16M33 61 23 43')+
      haze('sun',39,59,53,63,.96)+
      p('#56212b','M19 43 38 29 59 43l-4 5-5 29-11 8-12-8-4-29Z')+
      p('#fff799','M27 48H52L48 72H31Z')+p('#fff','M31 48H42L39 70H35Z')+
      line('#c2541e',2,'M44 47 42 74M28 71H50');
    const lamps = g('id="rail"',
      line('#44202b',7,'M543 470q33-2 55-35l38-41 70-19 37-31M596 410v31m36-55v28m70-53v28')+
      line('#ffa848',2,'M546 466q27-1 51-34l40-41 68-19 36-29M595 411v30m39-55v32'))+
      part('westLamp','translate(530 363) scale(.82)',lamp)+
      part('eastLamp','translate(873 351) scale(-.68 .68)',lamp);
    const herbs = g('id="borders"',
      p('#103d39','M505 501l22-39-14 6 45-24-16 23 19-13 8 15 10-20 1 28-28-6-3 17-6-17m124 77 31-66-7 23 18-17 8 26 37-28-7 13 74-35-21 49 46-76 4 61 61-65-45 88 134-62 32 203-67-63-4 30-75-57-6 25-87-65-49-7-18 12-39-1Z')+
      p('#248464','M681 552q33-47 62-25 10-19 54-24l-15 29q64-35 105-30l-14 19q21-59 77-68l-14 65 55-14-79 49-5-27-43 54-57-34-29 18-13-36-39 29Z')+
      p('#237149','M824 451q18-36 60-26 15-44 66-34l45 13-54 2-13 31-11-23-16 50-17-26-23 2-9 26Z')+
      p(moss,'M835 444q22-34 60-17l-25 1-12 17 2-14m34-14q10-30 66-23l-20 6-16-6-14 25-1-14Z')+
      p(jade,'M509 476q-5-27 10-27l-1 15 22-23-15 31 20-20-6 24m42-46q-3-30 17-7l4-15 7 24m34-47 4-16 8 13 8-18 14 11m99 169 37-59-24 21-7-16m55-89-27 31 22-8 17 23-11-33 24-25-23 6 20-31',.83)+
      p(moss,'M531 489q20-34 48-35l-24 18 1-8m21-21 20-16-4 9 18 3m46-45 14-21 7 9 12-19 2 17m86 35 12-15h35l-22 7 2 14m-76 36 29-26 40-5-43 13')+
      points('#f066bf',8,'M604 415h1m6-4h1m7 4h1m-7 6h1m-71 43h1m5-9h1m148-87h1m-3 7h1m28 82h1m9-5h1m5 2h1m12-8h1m38-8h1m52-53h1m-8-7h1m11-4h1m17-12h1m-9 4h1')+
      points('#ffe2c8',3,'M611 416h1m-65 41h1m148-87h1m35 85h1m19-12h1m94-65h1m17-16h1'));
    const owl = scene.owl==='off' ? '' : part('owl',scene.owl==='bank'?'translate(658 317) scale(.77)':'translate(261 380) scale(.88)',
      p('#271838','M13 72Q-3 60 9 30L6 5 23 15q7-4 21 0L61 6 57 32q11 28-8 40Z')+
      p('#c36c42','M29 72Q13 66 18 45C-6 25 19 6 33 24 47 6 74 28 48 45q7 22-12 27Z')+
      p('#ffcc7a','M33 25C6-3 1 54 31 41l3 8 4-8c26 7 22-42-5-16M21 50l7 4 6-4 6 4 7-4-9 10-4-5-6 5M17 68l3 8 3-3 4 3 3-7m7 0 3 7 4-3 3 3 4-8')+
      points('#231634',16,'M22 32h0.1M45 32h0.1')+points(ivory,6,'M24 29h0.1M47 29h0.1')+
      line('#efa967',2,'M13 22 9 8l12 7m27-1L59 9 56 28'));
    const bunny = !scene.rabbit ? '' : part('rabbit','translate(708 422) scale(.82)',
      p('#af8090','M3 78Q8 57 14 55C-18-25 24 0 26 37 41-24 69 0 39 42q19 6 13 25Q90 56 86 91H16Z')+
      p('#ffdfac','M2 73q14-5 13-22-20-76 9-15-26-48-4 17-10 6-6 20l17-8Q19 89 2 73M26 39Q39-3 52 12q-7-2-19 26M48 69q17-16 37 8-16-11-37-8')+
      circle(25,57,6,bark)+circle(26,55,2,ivory)+
      p('#103d39','M-2 100Q5 73 27 82l-9 6 18-6-6 11Q43 80 66 77L56 91q17-12 35-8l1 17Z'));
    // The near side of the bend enters the frame in a taller room.
    const bank =
      haze('sun',468,765,117,95,.44)+
      p('#eaa97e','M431 830q34-55 12-83l24-4q-2 55 31 82m3 32q36-37 27-59l20-3 6 67Z')+
      p(berry,'M372 760q49-105 124-46 69 33-25 41m20 57q29-69 84-34 33 13-16 27Z')+
      p('#ffea94','M374 760q45-36 148-22-17 26-148 22m117 53q54-30 99-23-39 24-99 23')+
      p(ivory,'M417 732q-5-17 12-14 14 9-12 14m23-19q10-11 23-3-3 9-23 3m20 14q17-12 27 2m40 60q6-15 20-8-1 8-20 8')+
      p('#156152','M326 834l41 5-27-25 58 11-18-43 71 49 21-37 13 48 25-29 14 44 46-51 18 73 56 22-100-14Z');
    // Size the circular lights independently of the stretched woodland.
    const swarm = scene.fireflies==='off' ? '' : g('fill="url(#fire)" opacity="'+(scene.fireflies==='bright'?1:.5)+'"',
      [[9,15,4],[29,8,3],[45,16,4],[6,69,3],[28,78,4],
       [42,84,5],[51,92,3],[92,43,5],[78,76,4],[85,6,3]]
        .map(([x,y,w])=>'<svg x="'+(x-w/2)+'%" y="'+(y-w)+'%" width="'+w+'%" height="'+(2*w)+'%" viewBox="-100 -100 200 200"><circle r="100"/></svg>').join('')+
      field('fireflies',points(gold,2,'M51 311h1M159 104h1m41-19h1m168 7h1M219 389h1m73 20h1m-3-18h1m23 17h1m89-28h1m51 14h1m21 43h1m50 50h1M926 289h1m42 26h1M766 461h1m98-14h1M439 115h1M79 184h1'),-1));

    // The centre of the viewBox is the door sill (810,347). Centre the
    // viewport on 81% × 62%, using generous overscan below the doorstep.
    // This gives every stone, rail, lamp and nearby house the same scale
    // min(width / 1000, height / 560) without stretching the path.
    const villageView = layer('terrace',31,-63,100,250,'310 -353 1000 1400','',
      hill+steps+bank+manor+near+herbs+lamps+(scene.owl==='bank'?owl:'')+bunny);
    const roots = layer('roots',0,50,57,50,'0 280 570 280','xMinYMax',
      fern+barkRoot+(scene.owl==='roots'?owl:''),-9);
    return responsiveSvg(defs+sky+moon+pines+boughs+canopy+ledge+falls+far+villageView+tree+crown+vines+roots+corner+flowers+swarm);
  }

  const postcardOptions = {
    destination:{amalfi:'Amalfi Coast',santorini:'Santorini',fuji:'Mount Fuji'},
    paper:{ivory:'Warm ivory',blue:'Ruled blue',kraft:'Vintage kraft'},
    stamp:{lighthouse:'Lighthouse',lemon:'Lemon',sail:'Sailboat',none:'No stamp'},
    postmark:{coast:'Coastal seal',plane:'Paper plane',none:'No postmark'},
    hand:{script:'Chancery',pen:'Italic pen',type:'Typewriter'}
  };

  function postcardSettings(input) {
    const settings = {};
    for (const [key,options] of Object.entries(postcardOptions)) {
      const value = input?.[key];
      settings[key] = typeof value === 'string' && Object.hasOwn(options,value) ? value : Object.keys(options)[0];
    }
    return {...settings,border:input?.border !== false,boat:input?.boat !== false};
  }

  // A typewriter takes more room than Chancery. Hand-specific defaults
  // keep Guest and The Lounge legible in the narrowest standard room.
  function postcardTypeSize(design,area) {
    const sizes = {script:{title:48,body:32,footer:35},pen:{title:42,body:27,footer:30},type:{title:34,body:22,footer:24}};
    return sizes[postcardSettings(design).hand][area];
  }

  function postcardPaper(background,accent,paper) {
    const light = contrastShadow(background) === 'dark';
    const stock = light ? {ivory:'#fff3d9',blue:'#d7effe',kraft:'#edc187'} :
      {ivory:'#242845',blue:'#012c55',kraft:'#532e19'};
    return mixColor(mixColor(stock[paper],background,light ? .09 : .43),accent,light?.006:.025);
  }

  function postcardInk(paper,accent,signature) {
    const light = contrastShadow(paper) === 'dark';
    const base = light ? (signature ? '#bd2919' : '#071c57') : (signature ? '#ff976f' : '#fff4dc');
    return readableInk(paper,mixColor(base,accent,signature ? .06 : .24));
  }

  // Keep the pen stroke in the signature's flow so it follows wrapped
  // lines, custom ink, alignment and block reordering.
  function postcardFlourish(ink) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="142" height="13" viewBox="0 0 142 13">' +
      '<path fill="'+ink+'" d="M1 12C18 1 118-5 140 6Q145 10 132 12C163 0 45 1 3 13Z"/></svg>';
    return div('line-height:0','<img alt="" src="data:image/svg+xml;base64,'+btoa(svg)+'" style="width:4em;max-width:92%">');
  }

  function postcardWelcome(draft,frame,painted,percent,content,ink,chat) {
    const s = postcardSettings(draft.postcard);
    // Keep all correspondence in HTML. Local faces also work without network
    // access. A CHAT paste loses the CSS insets, so it gets the whole line.
    const hand = s.hand === 'script' ? 'font-family:Z003,Apple Chancery,Segoe Script,Brush Script MT,cursive' :
      s.hand === 'pen' ? 'font-family:Georgia,serif;font-style:italic' : 'font-family:Liberation Mono,Courier New,monospace';
    const postage = painted && (s.stamp !== 'none' || s.postmark !== 'none');
    const padding = painted ? (postage ? '17%' : '4%') + ' 4% 3% 49%' : '4%';
    const page = div(hand + ';font-size:14px;color:' + ink + ';text-align:center;line-height:1.30;padding:' + padding,
      div('width:0;min-width:100%;overflow:auto',content || '&nbsp;'));
    const rows = '<table class="POSITIONRELATIVE"' + (chat ? ' width="100%"' : '') +
      ' cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody><tr>' +
      '<td style="padding:0;vertical-align:middle">' + page + '</td></tr></tbody></table>';
    return frame + chatFrame(percent,0,rows,'postcard',chat) + '</div>';
  }

  function postcardSvg(background,accent,design) {
    const s = postcardSettings(design);
    const greek = s.destination === 'santorini', japan = s.destination === 'fuji';
    const paper = postcardPaper(background,accent,s.paper), ink = postcardInk(paper,accent,false);
    const tint = accentTints(accent), blue = mixColor('#065bbc',accent,.28);
    const sky = mixColor(japan ? '#637cf3' : '#0798e7',tint(-15,23),.34);
    const ocean = mixColor(japan ? '#173c93' : '#0067ad',tint(-10,6,148),.41);
    const surf = mixColor(japan ? '#30a4bd' : '#00cfbe',tint(-43,10,227),.32);
    const blossom = mixColor(japan ? '#ff8eb0' : '#ed006b',tint(122,15),.3);
    const leaf = mixColor('#1a6521',tint(-85,16,121),.24);
    const wall = greek ? '#d2eaff' : '#ffe3b7', dark = greek ? '#103f8c' : '#093d46';
    const p = (fill,d,a=1) => '<path fill="'+fill+'" d="'+d+'"'+(a===1?'':' opacity="'+a+'"')+'/>';
    const line = (stroke,w,d,extra='') => '<path fill="none" stroke="'+stroke+'" stroke-width="'+w+'" d="'+d+'"'+extra+'/>';
    const g = (transform,body) => '<g transform="'+transform+'">'+body+'</g>';
    const layer = (id,x,y,w,h,box,align,dx,body) => '<g id="postcard-'+id+'"'+
      (dx?' transform="translate('+dx+')"':'')+'>'+viewport(x,y,w,h,box,align,body)+'</g>';
    const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
    const base = body => viewport(0,0,100,100,'0 0 1000 560','none',body);
    const plane = body => viewport(0,0,54,100,'0 0 540 560','none',body);
    // Native translations sit outside the viewports. Buildings, boat and
    // foreground move against the broad cliffs even at a locked ratio.
    const defs = '<defs>' +
      gradient('ps',0,0,0,300,[[0,sky],[62,japan?'#ffb5aa':'#7fddff'],[100,'#fff6d3']]) +
      gradient('pw',0,288,0,560,[[0,blue],[32,ocean],[90,surf],[100,'#087f9f']]) +
      gradient('pf',429,0,519,0,[[0,paper,0],[28,paper,.18],[72,paper,.96],[100,paper]]) +
      gradient('pl',-30,29,26,-27,[[0,'#dd6503'],[38,'#ffb500'],[69,'#ffe209'],[100,'#fff890']]) +
      gradient('pc',0,80,0,302,[[0,'#407a91'],[84,'#105074'],[100,'#164568']]) +
      gradient('pd',133,0,210,0,[[0,'#194275'],[52,greek?'#006ce8':'#136ca3'],[100,'#80ddfa']]) +
      '</defs>';
    const air = plane(
      p('url(#ps)','M0 0H540V301H0Z') +
      p('url(#pw)','M0 300H540V560H0Z') +
      p('#fcfed9','M201 301h335v2H201M334 307h143l-88 2M404 316h63l-81 2M347 331l123-3-45 3') +
      p(surf,'M0 351l339 16-81 9 87 4-78 17 67 8-92 6 30 5-22 17 63 3-22 5 110 3-86 12 34 4-50 5 92 16L0 560',.55) +
      p('#8ef8ed','M280 363l150-3-51 5h-32l23 2-123 3m-51 47 121-5-53 6 38 4-129 2m120 31 108 3-71 4-52-3M343 501l52-5 90 3-118 6',.37) +
      line('#baffff',1.5,repeat(38,i=>'M'+(219+i*73%240)+' '+(313+i*37%231)+'h'+(5+i*17%44)),' opacity=".55"') +
      line(ocean,2,repeat(25,i=>'M'+(211+i*57%222)+' '+(373+i*43%181)+'h'+(14+i*7%47)),' opacity=".45"') +
      line('#fffef0',2,repeat(27,i=>'M'+(432+i*29%56)+' '+(321+i*31%228)+'h'+(i*5%17+3)),' stroke-dasharray="6 4 2 4"'));
    const clouds = layer('clouds',20,3,31,36,'0 0 310 200','xMidYMid meet',-4,
      (japan ? '<circle cx="208" cy="62" r="42" fill="#ff6245"/>' : '') +
      p('#fff9dc','M34 113l35-5q6-12 16-8 6-14 22-10 7-8 17-6 1-22 23-23 8-25 27-22 24-37 53-16 12-3 15 10 24 3 23 21 29-17 45 6v41l-83-4-63 8-25-3-39 10Z') +
      p('#ffdcac','M74 108l25-5q10-13 24-7 9-10 27-7 1-13 12-11-10-10-24-3 10-14 28-10 4-21 17-18-4-11 5-14l18 1q-25 8-11 20-18-2-19 18 9-8 19-3 14-20 29-3 4 20 23 11l58-3-30 19-53-3-64 10-46-1Z') +
      p('#fff','M161 53q5-17 16-14 20-34 47-16-19-5-32 7l9 1-13 5-1 8-8-1ZM88 119l61-4 6 2 24-5 41-1-64 9-18-1ZM235 103l37-6h27l-28 5Z'));
    const distant = japan ?
      p('#596ab0','M0 275L540 278V301H0Z') :
      p('#467da3','M0 139l145-52 36 8 26 18 35 6 43 18 31-8 20-9 19 4 13 15 11 12 21 4 21 18 17 6 20 24 16 10 43 52v36H0Z') +
      p('#70afbd','M184 98l12 20 23 9 24-3 57 25-1-11 37-16-24 25 4 12 17-5 24 10 16-8 38 22-49-7-14 6-33-8-9 13-78-23M378 174l35 8 22 19 9 22-39-30Z') +
      p('#ffc593','M338 125l14 2 9 10 8 18-9-8 5 13-10-4-4-15-6 8-4-8-10 5ZM425 180l25 24 13 30-12-10-3 11-10-22-7-2 3-17-8 4Z') +
      p('#275982','M90 120l167 31 17 13 29-6 15 19 32 7 28 14 26 2 35 24 36 76H0Z') +
      p('#ffc693','M350 187l18 9 6 13 3-10 24 5 22 16 4 26 7-10 5 18 3-11 28 55h-28l-2-13-10 6-5-22-6 9-7-19-6 5 2-28-8 4-10-23 3 17-26-25Z') +
      p('#3d8766','M293 159l21 9 21 5 45 20 22 6 28 19-22 4-37-20-20 8-61-17Z') +
      p('#4d8393','M98 144l99-17 36 9 15 22 48 15 39 30 21 5 26 35 10 32-20-22-37-11 12-4-73-45-31-12 19 23-97-21Z') +
      p('#215272','M113 172l86 2 81 39 31 2 14 29 31 9 42 47H0Z') +
      p('#e99973','M230 148l41 18 23 17 28 23-29-11-18-12-7 7-29-14ZM338 216l29 12 20 43-17-10-4-13-8 3 1-13Z') +
      p('#85a346','M124 160l67-10 74 24-14-3 29 20 31 12-29 2-34-18-79-6M299 216l29 3 41 33-37-14-2-8Z') +
      p('#fffad9','M312 180v-7h13v4h8v7l14-1v-5h12v7h10v7h-22v-3h-12v-3Zm64 20v-8h9v6h11v-1h10v6h7v9h-12v-6h-20ZM436 300h41l-12 3h-46Z') +
      line('#c56530',2,'M311 173h17m18 6h12m18 13h10m9 5h10m-21 3h11') +
      line('#214668',3,'M314 177h12m6 6h9m5 0h14m19 14h9m9 5h13',' stroke-dasharray="2 3"');
    const mountain = !japan ? '' : layer('fuji',8,1,45,51,'0 0 440 250','xMidYMax meet',3,
      p('#335293','M0 250V224Q156 181 239 59l48 2q41 75 103 128l50 32v29') +
      p('#7c84c2','M79 221l123-100 28-13-80 79 52-29 36-33-6 39 32-90 21 4 54 68-49-35 35 51-29-12 79 73-142-23-34 20Z') +
      p('#fffbf5','M163 148l73-89 16 1 8-4 26 4 51 74-48-43 5 20-14-8 4 30-13-48-19 47 2-34-30 40 10-26-46 35 37-47Z') +
      p('#ffd5cc','M242 62l44-2 18 26-30-13-9 8-14-4-37 20Z') +
      p('#436f97','M0 250v-32l137-62 61 33 54-7 43 8 97-29 48 19v70') +
      p('#ffeee1','M137 165l102-4 53-7 85 1-89 7-32-1-42 7Z'));
    const ranges = layer('ridges',-.7,0,55,100,'0 0 540 560','none',-2,distant);
    // The waterline crosses this viewport at y=300. All the connected
    // masonry, the dome and the retaining wall share one uniform scale.
    const bluff = p('#fffbcd','M0 327L352 289l44 9-46 8 16 15-18 9-50 12 18 8-27 6q-112 20-40 86l-42-15H0Z') +
      p('url(#pc)','M0 0L133 17l22 6 10 15 12-6 24 22 10-3 19 22 4 20 17 17 9 25 32 15 18 21 23 9 8 28 17 19 8 29 23 40-64 4 30 26-43 10-26 18-34 6-26 14-72 73H0Z') +
      p('#ffcf9a','M156 33l7 23 9 1 8-17 17 20 7 22 8-25 15 18 16 60-18-13-7-27-10 21-2-29-7 14-8-31-9 9-7-18-2 25-9-18-14 14ZM271 149l31 20 20 4 10 14 7 31-13-6 9 23-16-9-21-46-12 29-3-25-34-11ZM339 222l17 16 13 32 14 21 9 4-37-1-3-13-12-8 3-31-6 4ZM282 264l24-3 16 26 26 35-24-3-11-8 4 14-31-15Z') +
      p('#fff5db','M217 68l10 10 10 39-9-6-5-26ZM294 168l14 7 8 24-8-9ZM342 228l19 22 10 30-20-27 5 22-13-20ZM321 296l14 13-3 2 23 12-19 1-13-10ZM301 334l12-14 10 13Z') +
      p('#628d77','M5 20l55 1 20 11 8 10 26 2-17 13-60 29-34-2ZM112 38l13-12 9 20 22 6-16 29-30-19Z') +
      p('#768aa2','M246 144l23 24 18 42-22-27 2 20-12 14ZM296 253l30 24-4-19 21 19-1-9 12 27-43-2M318 309l22 22h-29Z') +
      p('#174e3f','M0 47Q55 17 87 63l17-8 18 5 20 22 28-8 43 34 18-9 28 18 14 31 29 6-8 17-15-9-14 26 70 41 20 36-22-5 13 28H0Z') +
      p('#578321','M81 92l48-22 31 20 20-4 33 27 19-7 11 20 23 5 16 22 22 1 10 18-48-14-8 6-54-16-20 12ZM254 232l24-28 10 8 12-7 21 19 17 3 16 27-21-14-4 11-32-2Z') +
      p('#c6b02e','M197 109l18 4 19-4 6 14 18 9-11 10-14-14-32 6ZM264 144l35 9 13 12-24-5-2 8Zm42 83 7-9 20 10 7 13-19-10-6 6Z') +
      p('#fff9dd','M203 122v-8h14v4h12v11h-13v-7Zm52 41v-13h14v4h9v8h15v10l15 3v-4h8v5h9v10h-23v-5h-17v-9h-17v-9Z') +
      line('#ae5328',3,'M204 115h14m-2 4h13M255 150h16m-2 5h11m-2 8h15m8 14h25') +
      line('#405673',4,'M206 119h11m1 5h11M257 157h14m0 4h8m1 6h13m-3 9h8m8 5h16',' stroke-dasharray="2 4"') +
      p('#fff8e5','M0 380l234-15 55-13-14 6 20-2-52 15Q196 394 266 450l-22-5-13-17L0 525Z') +
      p('#ddaa77','M0 357l245-16 39 13q-91 23-54 63l-17 21-16-4-18 11-7 14-51 11-24 19-55 21-42 4Z') +
      p('#585573','M294 330l19 2-30 14-10-2-17 9-12-1-17 12-28-1 1-17ZM0 432l119-25 28 6 36-11 22 25-23 20-57 17-78 17-47 23Z') +
      p('#fdb57a','M189 350l59-6-24 15-13-4-4 10ZM85 425l60-11 23 10 9-14 24 19-15 7-20-9-2 14-20 10Z') +
      p('#186145','M0 425l108-29 14 12-24 16 5 16-20-8-10 21-61 21Z') +
      line('#fffff5',2,'M281 362q-92 14-13 86M256 439l20 11',' stroke-dasharray="17 3 6 3 4 4"');
    const cypress = p('#103d33',repeat(7,i=>'M'+[59,86,105,226,240,254,276][i]+' '+[59,34,52,73,66,89,112][i]+'q-9 24-5 60h10q2-41-5-60')) +
      p('#638718','M87 37l-1 43 4-3ZM106 60l1 32 3 12ZM240 67l-1 41 4 1ZM254 93v34l4 5ZM277 113v27h3Z');
    const church = p('#b56329','M126 143H220V251H126Z') +
      p(wall,'M132 156h77v75h-77Z') +
      p('#fffef0','M181 155h28v68h-28Z') +
      p('#f7b35d','M161 122v-17q11-13 22 0v17Z') +
      p('#fffaf1','M164 121v-16q10-10 18 1v15Zm-4-18h24v4h-24Z') +
      p(dark,'M167 118v-7q3-5 5 0v7Zm9 0v-8q2-4 4 0v8ZM141 187v-15a5 6 0 0 1 10 0v15Zm21-1v-15a5 6 0 0 1 10 0v15Zm26-2v-15a4 6 0 0 1 8 0v15Z') +
      p('url(#pd)','M133 152C132 109 210 95 211 152Z') +
      (greek ? p('#409ffc','M176 117q22 4 31 31l-9-2q-3-22-22-29Z') :
        p('#ffca24',repeat(3,r=>repeat(4+r,c=>'M'+(152-r*5+c*12)+' '+(122+10*r)+'l5 6-5 6-5-6Z'))) +
        p('#ffe98d','M162 102q10-17 20 0Z')) +
      line('#fffcde',2.6,'M134 151Q134 119 172 116Q202 119 210 151M149 151Q150 121 172 116V152M195 153Q194 124 172 116M161 119h22') +
      line('#dd8c20',2,'M172 98V84m-5 6h10') +
      p('#fff8dd','M128 149h87l-3 6-81 2Z') +
      line(greek?blue:'#e87125',3,'M128 155l85-2M134 161h72');
    // Combine windows and tiles into paint passes instead of emitting one
    // element per shutter. One sunward wall and one cool wall per house.
    function village() {
      const parts = new Map();
      const add = (c,d) => parts.set(c,(parts.get(c)||'')+d);
      const villa = (x,y,w,h,colour,n,rows=2) => {
        const edge=Math.round(w*.72), end=w-edge, step=Math.floor(edge/n);
        const roof = greek ? '#ecf7ff' : '#f08021';
        add(greek?'#87bfdc':'#d79875','M'+x+' '+y+'l'+w+' 5v'+h+'h-'+w+'Z');
        add(greek?'#fafdff':colour,'M'+x+' '+y+'h'+edge+'v'+h+'h-'+edge+'Z');
        add(roof,'M'+(x-3)+' '+y+'l'+Math.round(edge*.68)+'-8 14 1 '+(w-Math.round(edge*.68)-7)+' 12-8 1-'+end+'-4H'+(x-3)+'Z');
        add(greek?'#1565a9':'#ae451f','M'+(x-2)+' '+y+'h'+(edge+2)+'l'+end+' 5v2l-'+end+'-4H'+(x-2)+'Z');
        for (let row=0;row<rows;row++) {
          const dy=y+9+row*22;
          for (let i=0;i<n;i++) {
            const dx=x+Math.round(step*(i+.5))-3;
            add('windows','M'+(dx+3)+' '+dy+'v13');
          }
          add('sill','M'+(x+1)+' '+(dy+15)+'h'+edge);
          add('side','M'+(x+edge+8)+' '+(dy+3)+'v11');
        }
      };
      const flush=()=>{
        const svg=Array.from(parts,([color,d])=>color[0]==='#'?p(color,d):'').join('') +
          line(dark,6,parts.get('windows')) + line(dark,4,parts.get('side')) + line('#fffce9',2,parts.get('sill'));
        parts.clear();
        return svg;
      };
      villa(52,113,59,80,'#ffe7c0',3);
      villa(104,140,49,58,'#fdf6d3',2);
      villa(200,168,63,73,'#fff6dd',3);
      const villageBack=flush();
      villa(94,173,55,76,'#ffc27d',2);
      villa(144,196,76,101,'#ff7765',3,3);
      villa(249,201,41,58,'#fffacb',2);
      const middle=flush();
      villa(214,221,49,66,'#fff9da',2);
      villa(264,242,42,43,'#ffe8ca',2,1);
      villa(22,201,95,105,'#ffe9cc',4,3);
      const near=flush();
      villa(101,240,53,81,'#ffffef',2);
      villa(141,282,56,71,'#ffe8ca',2);
      return villageBack + middle + near + flush() +
        p('#fff8e4','M188 294l108-14v47l-108 26Z') +
        p('#efb87f','M189 299l103-14v39l-103 26Z') +
        p('#544450','M201 345v-22a11 15 0 0 1 22-3v20Zm33-7v-19a10 15 0 0 1 20-4v18Zm31-7v-19a9 14 0 0 1 18-3v17Z') +
        p('#ffdeac','M206 344v-20q2-14 10-16-16-2-16 21v17Zm32-7v-18q1-11 9-17-14 2-14 20v17Zm31-7v-17q3-10 7-14-12 1-12 20v12Z') +
        line('#794e3b',2,'M147 223h51v8h-51ZM187 295l107-14M190 286l100-13') +
        line('#70493e',8,'M148 227h49M190 291l99-14',' stroke-dasharray="1 4"') +
        p(leaf,'M164 283q11-27 30-15 7-7 18 2 7-10 16-3 7-8 17 2 18-13 27 2l-22 8-16-3-19 8-12-5-20 12Z') +
        line(blossom,7,'M184 275l85-6',' stroke-dasharray="7 3 2 1 8 6"') +
        p('#ffc653','M20 192l71 7 7 6H19ZM129 171l35 8h-53ZM176 188h8l27 9-16-2Z') +
        p('#fffdf0','M0 248l85 16 16 10v143L0 454ZM93 302l44 5 64 22v79l-74 37-48-15Z') +
        p(wall,'M0 262l78 14v151L0 469ZM104 308l61 18v88l-58-16Z') +
        p('#e86319','M0 241l87 17 19 13-20-3L0 249M90 297l62 6 56 24-6 4-42-14Z') +
        p(dark,'M22 319v-29q7-10 13 0v31Zm37 6v-29q8-10 14 1v32Zm49 40v-22q7-9 13 2v23Zm33 9v-22q7-9 13 2v22Zm30 11v-30q5-9 10 0v24Zm17-9v-24q4-10 8-1v21Z') +
        line('#268574',4,'M25 286v30m37-22v30m50 18v19m32-10v18');
    }
    function pagoda() {
      const tier = i=>g('translate(173 '+(83+i*46)+') scale('+(72+i*10)/100+')',
        p('#e23527','M-55 0H55V64H-55Z') +
        p('#fff5d7','M-48 14H48V49H-48Z') +
        line('#341f31',27,'M-44 32h88',' stroke-dasharray="11 4"') +
        line('#ffad51',4,'M-46 12v43M-16 12v43M16 12v43M46 12v43') +
        p('#132e47','M-93-3Q-54 0-20-29h39Q48-2 93-3L62 14H-62Z') +
        p('#3f5870','M-93-5Q-60 2-20-32h39Q48-5 93-5L59 4H-64Z') +
        line('#ffb556',3,'M-96-5l35 11H62l32-11') +
        line('#b51227',6,'M-71 46H71M-78 56H78'));
      return line('#302045',3,'M173 96V9')+line('#ba6b29',9,'M173 7V66',' stroke-dasharray="4 5"')+
        [4,3,2,1,0].map(tier).join('')+
        p('#364930','M0 158l59 46 21 37 33 4 69 67 34-17 56-44 43 31 18 33-89 39-39 79L0 487Z')+
        p('#dc3021','M236 266h67v7h-67Zm-5-17h78v6h-78Zm15 4h8v72h-8Zm41 0h8v64h-8Z')+
        p('#112941','M224 241q50 7 89 0l-6 8h-77Z')+
        p('#ffb2c0','M0 207q17-51 55-21 23-17 36 7 35-5 51 39-19-14-29 4-26-15-45 16-43-15-68 37Z');
    }
    const town = layer('town',-.5,9.5,40.5,108,'0 0 400 600','xMinYMid meet',4,
      bluff + (japan ? pagoda() : cypress + church + village()));
    const sails = p('#fffced','M0-78Q-7-38-24-8L0-12ZM4-73Q6-38 21-9L4-13Z') +
      p('#ffd79a','M-1-70l-13 50-9 10 15-8ZM5-54l5 34 8 7-13-3Z') +
      p('#fff','M-27-7l54 2-7 7-40 1Z') +
      p('#d52c17','M-26-6l51 1-4 3-46-1ZM0-78l-11 5H1Z') +
      p('#163954','M-18-6l6-5 15 1 3 4Zm-3 7h42l-2 3h-36Z') +
      line('#4c3122',1.3,'M2-6L1-79');
    const boat = !s.boat ? '' : layer('boat',37.3,55,9.2,41,'-41 -93 82 186','xMidYMid meet',-3,
      p(ocean,'M-33 3h64L6 11-18 8Z')+
      p('#fffdd6','M-19 6H22l-5 3h-33Zm-4 6h33l-5 3h-22Zm21 5h20l-9 4H-7Zm-11 1h8l-6 5Zm-6 7h15l8 2 14-2-4 4H-8Zm14 7h16l-5 4H-7ZM0 40h12L2 43h-9Zm-2 6h9l-8 4Zm-3 9H6L0 58Z')+
      line('#fffef4',1.5,'M-41-2h18M23 0h18M-34 9h17M8 15h16M-7 62H7M-2 71h4',' stroke-dasharray="8 4 3 1"')+sails);
    const lemon = p('url(#pl)','M-9-31Q-8-38 2-36C7-28 18-34 28-14Q39 10 17 28Q15 39 7 36C-27 36-43-6-24-24Q-20-29-9-31Z') +
      p('#fa9401','M-24-17Q-37 12-5 27L8 35Q-27 33-30 4Zm2 28 4 2-3 3 6 2-1-5Zm12 10 9 2-3 2Z') +
      p('#ffd53a','M-23-9l3-7 3 8-3 4ZM-17 12l5-6 3 9Zm12 3 5-2 2 4Zm17 3 3-3 2 2-4 7Z') +
      p('#fff9c3','M5-24l9 3 5 8-9-5 1-2-8-1Zm11 1 8 11-4-1Zm-8 8 5 2-3 2Zm6 5 6 1-1 4Zm9 0 3 5h-4Zm-4 8 4 2-4 1Z') +
      p('#346026','M-13-31l5-4-1-10 4 1 1 9 9 3-9 3Z');
    const flower = p('#fffbe7','M0 0q-10-12 2-19 9 9 1 16 10-11 18-2-4 10-16 7 12 7 5 15Q0 16 0 4q-3 15-15 12-2-13 11-15-14 3-16-9Q-9-14 0 0') +
      p('#ffad17','M-6-1l6-5 6 4-4 7h-6Z');
    const bow = p('#3a4519','M-5 168Q79 62 40-18H62Q74 88 4 191ZM5-11l279 45-1-4L70-19Z') +
      p('#063f29','M-3-5h360l38 61q-42-39-75-28l20 51q-56-45-101-50 10 46-13 75l-22-45q-15 42-8 65-43-18-36-65l-67 70Q50 108 35 144q35 36 29 81l-33-35q24 55-35 80Z') +
      p(leaf,'M2 14q76-8 96 36-62 16-96-36m64-2q48 43 3 84-10-54-3-84m51-26q38 81-15 102L84 36Zm20 55q44 3 59 83-48-23-59-83M167 1q66-11 89 25-38 14-89-25M4 89q39 14 11 69Q2 141 4 89M286 3q97-7 111 49Q361 14 286 3') +
      p('#9caa0e','M50 87Q78 40 70 20q26 23-20 67M89 28q23 2 45-21-3 30-31 41Zm38 10q39 11 54 70Q131 71 127 38M213 3q40-4 46 20ZM15 171q50 11 46 53ZM316 12q55-16 86 42Q365 24 316 12') +
      p('#ffdc20','M130 39q44 20 51 64ZM321 12q58-7 81 42l-38-31ZM42 76q38-15 35-58l5 5q0 37-40 53') +
      p('#528e11','M318 19q26-7 45 8l22 13-36-12 10 17ZM184 5q42 7 57 30l-37-10-7 18ZM11 135q14 6 27-18-3 23-25 29M10 219l17 22-10 15Z')+
      line('#c89730',3,'M29-5Q68 42 54 149M77-3q96 57 180 14l20 10M161 24l25 32M46 53L23 67M62 50l23 33M30 28l18 29');
    const blooms = (n,x,y,span,rise) => {
      let petal='',shadow='',light='',dots='';
      for (let i=0;i<n;i++) {
        const head='M'+(x+Math.round(span*i/n))+' '+(y+Math.round(rise*i/n)+i*39%23);
        petal+=head+['l-9-1-6-12 13 3 2 7 4-11 11-3-5 14-6 3 10 4-8 9Z',
          'l-10-6 5-10 6 4 1 10 8-7 9 3-9 10-7-1-13 8-3-7Z',
          'l-12-3-5-6 12-3 7 7 2-12 7 2 1 12-9 4-2 9-10 4-2-8Z'][i%3];
        shadow+=head+(i%2?'l-12 11 10 9 14-16Z':'l-18-4 6 17 27 5Z');
        light+=head+(i%2?'l-6-13 3 8m3 5 12-6-3 4Z':'l7-14-1 9m-6 5-9-8 3 6Z');
        dots+=head+'h3';
      }
      return p(japan?'#a64066':'#8b1448',shadow)+p(blossom,petal)+p('#ffcad8',light)+line('#fffac9',3,dots);
    };
    const citrus = g('translate(101 128) rotate(-18) scale(1.12)',lemon)+g('translate(279 61) rotate(-11)',lemon)+
      g('translate(48 189) rotate(6)',lemon)+g('translate(49 58)',flower)+g('translate(182 59) scale(.85)',flower);
    const spray = p('#45292f','M0 243Q77 152 36 55L20 0h35l17 64Q210 23 358 40L267 53Q71 54 58 142L180 114Q53 152 0 250Z')+
      blooms(13,47,49,301,-29)+blooms(9,0,183,120,-91)+blooms(8,60,16,181,22);
    const canopy = layer('canopy',0,0,42,49,'0 0 410 271','xMinYMin meet',-4,japan?spray:
      bow+(greek?blooms(12,15,121,267,-106)+blooms(6,5,179,70,-131):citrus));
    const terrace = layer('terrace',0,49,49,51,'0 0 490 285','xMinYMax meet',-5,
      p('#123b28','M0 0q61 60 137 34l-42 79q61-19 80 31l-16 38q63 45 94 26l49 9q74 4 178 69H0Z') +
      p('#45730d','M0 27l62 15 14 33 54-23-18 36-19-4 21 33-15-3 4 12 60 24 5 31-52-16 7 10-48-4-25 40L0 144Z')+
      p('#afbd17','M0 89l48-24-7 24 18-10 23 12-14 1-21 30-8-28Zm90 36 13 8-22 10ZM130 65l-28 8 9 6ZM179 180l23-11-10 18 27 14-28-3Zm125 55 15-20 1 14 15-5-3 11Z')+
      p('#cf946c','M0 180Q187 199 457 285H0Z') +
      p('#fff7d1','M12 180Q227 207 457 285h-66Q216 224 0 197Z') +
      p('#ffca89','M35 204h77l-13 50 6-39-59-2Zm154 27 39 6-14 33 4-27Zm83 19 51 17-5 20-7-18Z') +
      p('#185125','M105 229l31-34 8 23 16-41 14 15 8-8 23 21 8-10 48 33-22 6-22 32-18-24-4 28-17-27-25 11Z')+
      blooms(8,7,25,127,-4)+blooms(6,91,102,80,37)+blooms(14,148,199,241,50) +
      p(leaf,'M13 248q13-94 81-126l-26 51q44-44 62-2l-55 8q46-5 59 56l-58-40q-4 43-63 53M0 102q61 32 39 96Z') +
      p('#c3ce16','M14 234q11-84 79-112ZM71 183q44-13 60 38Z') +
      (japan?blooms(8,9,210,106,-27):greek?g('translate(63 201) scale(1.6)',flower):g('translate(75 225) rotate(-24) scale(1.13)',lemon)+g('translate(54 162)',flower)));
    // A light ink wash feathers the coast into the writing paper.
    const stock = base(p('url(#pf)','M427 0H1000V560H427Z')+
      p(paper,'M518 0H1000V560H518Z') +
      p(paper,repeat(34,i=>'M'+(450+i*23%49)+' '+(i*17)+'l46-8v15Z'),.28) +
      (s.paper === 'blue' ? line(ink,1,repeat(11,i=>'M507 '+(172+i*32)+'h463'),' opacity=".19"') :
        p(ink,repeat(36,i=>'M'+(490+i*113%477)+' '+(22+i*i*37%513)+'l3-2-1 2Z'),s.paper==='kraft'?.15:.055)));
    const perforation = 'M204 8h112v126H204Z';
    const stamp = s.stamp === 'none' ? '' :
      p('#45281d','M203 10h118v129H203Z',.35) +
      p('#fffae7',perforation) + line('#fff9e9',8,perforation,' stroke-dasharray="7 5"') +
      p(s.stamp==='lemon'?'#13395f':sky,'M210 14h100v113H210Z') +
      (s.stamp==='lemon' ? g('translate(260 79) rotate(22) scale(1.18)',lemon) +
        p('#6cbb55','M273 36q-16-23-44-9 20 32 44 9 24 19 31-4-25-16-31 4') :
        p('#8cdfff','M210 45l100-13v66H210Z') +
        p('#fffeeb','M210 58l22-9 23 4 43-12 12 3v14l-38 2-50 4H210Z') +
        p('#54809d','M210 69l34-6 36 14 30-5v27H210Z') +
        p(ocean,'M210 81h100v46H210Z') +
        line('#93e6fc',2,'M210 88h85m-76 6h40m-49 10h80m-73 11h57m-64 6h96',' stroke-dasharray="23 4 12 3"') +
        (s.stamp==='sail' ? g('translate(263 109)',sails) :
          p('#282e4c','M228 127l17-17 8-22 14-10 43-12v61Z') +
          p('#fcb474','M238 127l13-20 8-19 24-13 27-4v23l-16 6-14 27 5-25-10 5-10 17 5-24-9 5-7 17Z') +
          p('#fff5cb','M239 126l17-33-5 18ZM266 91l21-12-18 17Zm31 3 13-15v7Z') +
          p('#455d16','M250 91l9-16 14 3 13-11 11-2 13-10v22l-12-5-8 10-14-3Z') +
          p('#fffce8','M268 85l4-44h12l5 44Zm2-47V28h15v10Z') +
          p('#f02c17','M267 28l11-9 10 9Zm4 24h14l2 9h-17Z') +
          p('#173244','M268 38h20v4h-20Zm5-9h4v8h-4Zm7 0h3v8h-3Zm-3 47h5v9h-5Z')));
    const seal = s.postmark==='none' ? '' : g('translate('+(stamp?168:264)+' 82)',
      '<circle r="50" stroke="'+ink+'" stroke-width="2.4" fill="none"/><circle r="44" stroke="'+ink+'" fill="none" stroke-dasharray="32 2 9 1"/>'+
      line(ink,2,repeat(5,i=>'M-161 '+(i*14-29)+'q24-12 57-1t'+(i===0||i===4?62:55)+'-1')) +
      (s.postmark==='plane' ? p(ink,'M-37-7L30-29 13 24-4 13-15 26-19 4ZM-16 1l39-25-53 17ZM-6 7l17 11 13-39ZM-15 16l5-8 24-23L-15 5Z') :
        p(ink,'M-35 16h17l6-8 5-2 5-6 11-4 4-9 12-2 6-8 6 2 3 12-6-9-4 6-2 13-5 4-1-8 3-8-7 1-8 19-1-9-5 4-5 9 1-7-12 11H37l-6 2h-61ZM-28-16q4-1 9 2 4-4 9-2l-9 5ZM-17-28q6-1 10 3 4-5 11-3l-11 7Z') +
        line(ink,1.6,'M-35 21h37m7 0h11m-47 4h11m2 1h28m-37 5H5m2 0h9m-22 4h17')));
    const mail = !(stamp || seal) ? '' : '<g transform="translate(0 10)">'+
      layer('mail',61,0,35.5,31,'0 0 330 144','xMaxYMin meet',-3,stamp+seal)+'</g>';
    function band(vertical,end) {
      const d=vertical ? 'M4-40V20000' : 'M-40 4H20000';
      const first=' stroke-dasharray="16 48"';
      const art=g(vertical?'skewY(-45)':'skewX(-45)',line('#f3372b',8,d,first)+line(blue,8,d,first+' stroke-dashoffset="32"'));
      return (end?'<g transform="translate('+(vertical?'-8':'0 -8')+')">':'')+
        '<svg x="'+(end&&vertical?'100%':'0')+'" y="'+(end&&!vertical?'100%':'0')+
        '" width="'+(vertical?'8':'100%')+'" height="'+(vertical?'100%':'8')+'">'+art+'</svg>'+(end?'</g>':'');
    }
    const trim = !s.border ? '' : '<g id="postcard-border"><rect width="100%" height="100%" stroke="#fff9e7" stroke-width="22" fill="none"/>'+
      band(false,false)+band(false,true)+band(true,false)+band(true,true)+'</g>';
    return responsiveSvg(defs+air+clouds+mountain+ranges+town+boat+canopy+terrace+stock+mail+trim);
  }

  // Stained Glass. Paint addresses describe a particular cut in a pattern.
  // A hidden design keeps its own paint when changing subjects or tracery.
  const stainedPresets = {
    kingfisher:{name:'Kingfisher',subject:'bird',field:'ripple',sides:'reeds',harmony:'tide',frame:'inlay',size:94,cuts:14,light:82,angle:-34,weight:3,texture:70},
    vespers:{name:'Vespers',subject:'rose',field:'lancet',sides:'chapel',harmony:'royal',frame:'lace',size:97,cuts:12,light:70,angle:10,weight:4,texture:82},
    lotus:{name:'Lotus pond',subject:'lotus',field:'ripple',sides:'vine',harmony:'orchard',frame:'lace',size:89,cuts:10,light:88,angle:45,weight:3,texture:54},
    moth:{name:'Luna moth',subject:'moth',field:'lancet',sides:'vine',harmony:'moon',frame:'inlay',size:98,cuts:16,light:57,angle:-12,weight:3,texture:81},
    prism:{name:'Sun prism',subject:'sun',field:'fan',sides:'steps',harmony:'ember',frame:'line',size:83,cuts:18,light:91,angle:54,weight:3,texture:35},
    frost:{name:'Winter flight',subject:'bird',field:'fan',sides:'chapel',harmony:'ice',frame:'line',size:91,cuts:10,light:72,angle:31,weight:2,texture:90,reverse:true}
  };
  const stainedOptions = {
    subject:{bird:'Kingfisher',moth:'Luna moth',lotus:'Water lily',rose:'Gothic rose',sun:'Compass sun'},
    field:{ripple:'River light',lancet:'Gothic lancets',fan:'Sunburst'},
    sides:{reeds:'Iris pool',vine:'Wild roses',chapel:'Cathedral',steps:'Deco spires',bare:'Open'},
    frame:{inlay:'Jewel inlay',lace:'Filigree',line:'Fine brass',bare:'Unframed'},
    harmony:{tide:'Peacock & amber',royal:'Ruby & sapphire',orchard:'Rose & jade',moon:'Midnight garden',ember:'Molten copper',ice:'Glacier',citrus:'Citron & indigo',lilac:'Wisteria',milk:'Uncoloured glass'}
  };
  const stainedGroups = {
    focus:['subject','size','reverse','lift','turn'], architecture:['field','cuts','sides','frame'],
    colour:['harmony','lead','weight'], light:['light','angle','texture','glints']
  };
  const stainedPigments = {
    // Dark ground, velvet, sapphire, turquoise, mint, opal, honey, fire,
    // carmine, amethyst, malachite, young leaves.
    tide:'101638 302668 1064ab 08afb7 7de7cb fff2bb ffc438 f47416 dd3650 9d4198 097277 90c343',
    royal:'120d2c 231558 233abe 1874e6 63d7ff ffe6b8 f8b630 d93324 ad002f 762c9f 145d75 79cdb6',
    orchard:'112338 28476a 2d86a8 049a8e 96dfbc fff8c4 ffcb58 ff8175 d32769 852e74 387e51 acce4a',
    moon:'130f30 32225c 384a9c 13798c b3f398 fff6d9 d4e672 e8b66f cd659c 8a518f 127866 58c9a7',
    ember:'220e25 541a3f a3283b db4f20 ff9961 fff5cd ffc72b f18114 b12426 872658 376d72 71c6ad',
    ice:'0c1e3a 253666 3066a1 51c5da ace9fb fffbeb f9d791 e79469 a35578 857dbd 16709c 8ce6db',
    citrus:'222044 302976 4548bf 21a1c3 9dedd5 fffcd8 fde119 fa9d17 ea5147 92419c 439454 c5df2f',
    lilac:'231039 4a2577 7443cc 9694ed ceb9ff fff6df f7cda5 f8a495 df5b94 8a338e 2b7190 56d5c4',
    milk:'8e9ba3 b7c6d4 c1d4df d3e0eb eaf1f7 ffffff fff7e0 fff1d1 f4dddd dcd5f8 c2d9d6 e3efec'
  };
  function stainedSettings(raw) {
    const initial=stainedPresets.kingfisher, s={};
    for(const [k,choices] of Object.entries(stainedOptions))
      s[k]=typeof raw?.[k]==='string' && Object.hasOwn(choices,raw[k]) ? raw[k] : initial[k];
    for(const [k,lo,hi] of [['size',65,100],['cuts',8,20],['light',0,100],['angle',-75,75],['weight',1,7],['texture',0,100],['lift',-12,12],['turn',-20,20]])
      s[k]=bounded(raw?.[k],lo,hi,initial[k]??0);
    s.reverse=raw?.reverse===true;
    s.glints=raw?.glints!==false;
    s.lead=textColor(raw?.lead,'#140f25');
    s.locks=Object.fromEntries(Object.keys(stainedGroups).map(k=>[k,raw?.locks?.[k]===true]));
    s.dyes={};
    for (let i=0;i<12;i++) if(textColor(raw?.dyes?.[i],null)) s.dyes[i]=raw.dyes[i];
    s.paint={};
    if (raw?.paint && typeof raw.paint==='object') {
      for (const [key,c] of Object.entries(raw.paint)) {
        if (/^(?:(?:bird|moth|lotus|rose|sun|halo|disc|ripple|lancet|fan)|[lr](?:reeds|vine|chapel|steps))-(?:0|[1-9]\d?)$/.test(key) &&
            textColor(c,null)) s.paint[key]=c;
      }
    }
    return s;
  }
  function stainedPreset(key,value) {
    const s=stainedSettings(value);
    const design=typeof key==='string' && Object.hasOwn(stainedPresets,key) ? stainedPresets[key] : stainedPresets.kingfisher;
    return stainedSettings({...design,paint:s.paint,dyes:s.dyes,locks:s.locks});
  }
  function shuffleStained(value,random=Math.random) {
    const s=stainedSettings(value);
    const choose=list=>list[Math.floor(random()*list.length)];
    const pick=(k,list=Object.keys(stainedOptions[k]))=>choose(list.filter(x=>x!==s[k]));
    const number=(min,max)=>min+Math.floor(random()*(max+1-min));
    if(!s.locks.focus) Object.assign(s,{subject:pick('subject'),reverse:random()<.5,size:number(81,100),lift:number(-5,5),turn:number(-8,8)});
    const floral=['bird','lotus','moth'].includes(s.subject);
    if(!s.locks.architecture) Object.assign(s,{
      field:choose(floral?['ripple','ripple','fan','lancet']:['lancet','fan']),
      sides:pick('sides',floral?['vine','reeds','chapel']:['chapel','steps','vine']),
      cuts:number(4,10)*2, frame:pick('frame',['line','inlay','lace'])
    });
    if(!s.locks.colour) Object.assign(s,{harmony:pick('harmony',Object.keys(stainedOptions.harmony).filter(k=>k!=='milk')),
      lead:choose(['#100f20','#210e20','#0b2134','#0c2423']),weight:number(2,4)});
    if(!s.locks.light) Object.assign(s,{angle:number(-65,65),light:number(47,97),texture:number(25,96),glints:random()<.8});
    return stainedSettings(s);
  }
  function stainedColours(background,accent) {
    const dark=luminance(background)<.2;
    return {title:mixColor(dark?'#ffdd94':'#683820',accent,.12),label:accent,signoff:accent};
  }
  function stainedWindow(background,accent,design,editor=false) {
    const s=stainedSettings(design);
    const n=s.cuts, lead=s.lead, pale='#fffada', gold='#eed28b', dark='#100f21';
    const mix=mixColor, round=Math.round;
    const repeat=(count,f)=>Array.from({length:count},(_,i)=>f(i)).join('');
    const group=(transform,body)=>'<g transform="'+transform+'">'+body+'</g>';
    const path=(fill,d,extra='')=>'<path fill="'+fill+'" d="'+d+'"'+extra+'/>';
    const line=(c,w,d,more='')=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" d="'+d+'"'+more+'/>';
    const disc=(fill,r,x=0,y=0,extra='')=>'<circle r="'+r+'"'+(x?' cx="'+x+'"':'')+(y?' cy="'+y+'"':'')+' fill="'+fill+'"'+extra+'/>';
    const ring=(r,c,width,more='')=>disc('none',r,0,0,' stroke="'+c+'" stroke-width="'+width+'"'+more);
    const opacity=k=>' opacity="'+Number(k.toFixed(3))+'"';
    const stops=arr=>arr.map(([t,c,a])=>'<stop offset="'+t+'%" stop-color="'+c+'"'+(a===undefined?'':' stop-opacity="'+a+'"')+'/>').join('');
    const ref=id=>'url(#'+id+')';
    const gradient=(id,arr,attrs='')=>'<linearGradient id="'+id+'"'+attrs+'>'+stops(arr)+'</linearGradient>';
    const rad=(id,arr,attrs)=>'<radialGradient id="'+id+'" gradientUnits="userSpaceOnUse" '+attrs+'>'+stops(arr)+'</radialGradient>';
    const palette=stainedPigments[s.harmony].split(' ');
    const hues=palette.map((hex,i)=>{
      const c=s.dyes[i]||mix('#'+hex,i<2?background:accent,s.harmony==='milk' ? 0 : i<2 ? .21 : i===5 ? .04 : .08);
      return s.light<65 ? mix(c,'#080d31',(65-s.light)*.008) : mix(c,pale,(s.light-65)*(i>3&&i<8 ? .005 : .001));
    });
    // Each piece has its own opalescent streak. Its direction follows the
    // window light while the polished brass and the transmitted light span
    // the whole window in user units.
    const texture=s.texture/100;
    const tilt=Math.round(50*Math.sin(s.angle*Math.PI/180));
    const axis=' x1="'+(50-tilt)+'%" x2="'+(50+tilt)+'%" y2="100%"';
    const glass=i=>ref('p'+i);
    const brass=ref('foil');
    const defs=hues.map((c,i)=>{
      const deep=mix(c,dark,.73*texture),lit=mix(c,pale,.64*texture);
      return gradient('p'+i,[[0,deep],[9,c],[17+i%3*6,mix(c,dark,.28*texture)],[30+i%3*6,c],
        [39+i%3*6,lit],[46+i%3*6,c],[72,mix(c,dark,.48*texture)],[89,c],[100,lit]],axis);
    }).join('')+gradient('foil',[[0,'#9c5726'],[12,gold],[18,pale],[27,'#bd6d28'],[43,gold],[65,'#8c4321'],[82,'#ffe390'],[100,'#aa5d24']],
      ' gradientUnits="userSpaceOnUse" x2="100%" y2="53%"')+
      rad('sun',[[0,hues[5]],[57,mix(hues[5],hues[6],.15)],[94,hues[6]],[100,hues[7]]],'cx="0" cy="0" r="190"')+
      rad('heat',[[0,pale,.54],[48,hues[6],.16],[100,hues[6],0]],'cx="0" cy="0" r="300"')+
      gradient('shine',[[0,pale,0],[22,pale,.04],[26,pale,.39],[27,pale,.14],[35,pale,0],[63,pale,0],[68,pale,.2],[77,pale,0],[100,pale,0]],
        ' gradientUnits="userSpaceOnUse"'+axis);
    const count={};
    // Editor metadata never reaches an export. Overlay metal, enamel and
    // hand-engraved highlights let clicks through to the cuts underneath.
    const cut=part=>(i,d,fill=glass(i))=>{
      const index=count[part]??0;
      count[part]=index+1;
      const key=part+'-'+index;
      const paint=s.paint[key];
      const attrs=editor?' data-cut="'+key+'" data-tone="'+i+'" data-dye="'+(paint||s.dyes[i]||'#'+palette[i])+'"':'';
      return path(paint||fill,d,attrs);
    };
    const mount=(id,x,y,w,h,box,body,dx=0,dy=0,align='')=>{
      const svg='<svg id="stained-'+id+'" x="'+x+'%" y="'+y+'%" width="'+w+'%" height="'+h+'%" viewBox="'+box+'"'+
        (align?' preserveAspectRatio="'+align+'"':'')+'>'+body+'</svg>';
      return dx||dy ? group('translate('+dx+' '+dy+')',svg) : svg;
    };
    const free=body=>'<g stroke="none">'+body+'</g>';
    const point=(r,turn)=>round(Math.cos(turn*2*Math.PI)*r)+' '+round(Math.sin(turn*2*Math.PI)*r);
    const field=cut(s.field);
    let sky='';
    if(s.field==='lancet') {
      const number=Math.ceil(n/2),w=Math.ceil(1200/number);
      sky=repeat(number,j=>{
        const x=j*w,c=x+round(w/2),z=x+w;
        return field([1,2,9,2][j%4],'M'+x+' 630V130Q'+x+' 54 '+c+' 2Q'+z+' 54 '+z+' 130V630Z')+
          field(j%2?3:9,'M'+x+' 505V230Q'+x+' 155 '+c+' 102Q'+z+' 155 '+z+' 230V505L'+c+' 581Z')+
          field(j%2?5:6,'M'+c+' 20l18 37-18 33-18-33Z')+
          line(gold,3,'M'+(x+11)+' 560V134Q'+(x+11)+' 73 '+c+' 20Q'+(z-11)+' 73 '+(z-11)+' 134V560');
      });
    } else {
      // Rays meet on a slight bow. The lower bank is tiled separately, so
      // the reflections keep their own rhythm in a narrow upright window.
      const fan=s.field==='fan',limit=fan?630:376;
      const radial=(i,total)=>{
        const a=Math.PI*i/total,cs=-Math.cos(a),sn=Math.sin(a);
        const t=Math.min(605/Math.abs(cs),limit/(sn||.001));
        return [round(600+t*cs),round(limit-t*sn)];
      };
      const rays=n*2;
      const perimeter=i=>radial(i,rays);
      const breaks=i=>{
        const [x,y]=perimeter(i);
        const b=fan ? .66 : .72+.06*Math.sin(1.4*i);
        return round(600+(x-600)*b)+' '+round(limit+(y-limit)*b);
      };
      sky=repeat(rays,i=>{
        const [x,y]=perimeter(i),[X,Y]=perimeter(i+1);
        const corner=y===0&&Y>0?'H1205':y>0&&Y===0?'V0':'';
        return field((fan?[2,1,9,2,3,1]:[9,8,7,8,9,7])[i%6],'M'+x+' '+y+corner+'L'+X+' '+Y+' '+breaks(i+1)+' '+breaks(i)+'Z')+
          field((fan?[6,7,8,7,5,6][i%6]:[7,6,5,6][i%4]),'M600 '+limit+'L'+breaks(i)+' '+breaks(i+1)+'Z');
      });
      if(!fan) {
        sky+=field(2,'M-5 376H1205V630H-5Z')+
          field(3,'M0 431Q257 339 580 414T1200 393V600H0Z')+
          field(1,'M0 427Q280 538 675 451T1200 481V630H0Z')+
          field(2,'M0 544Q296 445 597 523T1200 491V630H0Z')+
          field(3,'M0 548Q340 644 736 544T1200 555V630H0Z')+
          field(1,'M0 588Q214 540 551 595T1200 580V630H0Z')+
          repeat(6,i=>{
            const y=400+39*i,x=195+i*29;
            return field([5,6,7,6,4,2][i],'M'+x+' '+y+'Q568 '+(y-29)+' '+(1200-x)+' '+y+'Q639 '+(y+32)+' '+x+' '+y+'Z');
          });
      }
    }
    // Opaline bands follow the lead down into the bright centre. A few
    // uneven kiln ripples cross the panes and catch the transmitted light.
    sky+=free(path(pale,repeat(19,i=>{
      const x=i*67,y=round(52+38*Math.cos(i*42));
      return 'M'+x+' '+y+'q15 6 18-19t28-41q-21 29-19 39t-27 21';
    })+repeat(14,i=>'M'+((i*137)%1167)+' '+(80+(i*93)%540)+'q16 1 48-16t83-10q-36-1-74 16t-57 10'),opacity(.21*texture))+
      path('#1d0a3e',repeat(12,i=>'M'+((i*283)%1200)+' '+(61+(i*41)%520)+'c44-47 43-7 133-32q-83 19-86 12t-47 20'),opacity(.25*texture))+
      line(pale,2,'M-5 209Q174 125 348 202T669 144T998 159T1236 84M-5 215Q179 128 348 205T691 129M34 572Q281 532 439 587T800 559T1247 491',opacity(.43*texture)));
    const backgroundLayer=mount('field',0,0,100,100,'0 0 1200 630',sky,0,0,'none');
    const gem=cut(s.subject);
    const half=draw=>draw(0)+group('scale(-1 1)',draw(1));
    const etch=(d,w=1.5)=>line(gold,w,d);
    const crown=cut('halo');
    const enamelSun=!['sun','rose'].includes(s.subject);
    const skyLight=enamelSun?free(path(hues[6],repeat(22,i=>'M'+point(172,i/22)+'L'+point(91,(i+.31)/22)+' '+point(172,(i+.37)/22)+'Z'),opacity(.54))+
      ring(130,hues[7],1.2)+ring(126,pale,2)+
      line(hues[7],1.5,'M-105-113Q-85-108-84-120Q-75-140-54-131Q-24-123-17-144Q-15-153 8-151Q22-152 43-164M-152 53Q-144 35-122 39Q-108 48-87 32M54-87Q60-93 74-97Q92-106 88-113Q84-122 99-124M-66 131Q-54 117-27 126Q-4 131 12 117T44 116Q64 121 64 109')+
      path(pale,'M-138-89Q-119-96-113-110Q-103-106-84-120Q-98-92-138-89M-149 41Q-114 42-93 25Q-108 44-149 41M84-86Q112-118 130-90Q119-93 113-86Q95-71 78-80Q102-79 113-91Q102-98 84-86M-62 143Q-23 157 2 141Q-11 155-62 143Z')):'';
    const halo=(enamelSun?cut('disc')(5,'M-184 0a184 184 0 1 1 368 0a184 184 0 1 1-368 0Z',ref('sun')):disc(ref('sun'),184))+skyLight+
      ring(194,glass(0),22)+ring(184,brass,6)+ring(206,brass,4)+
      ring(194,gold,5,' stroke-dasharray="1 9"')+
      repeat(n,i=>{
        const a=i/n,b=(i+.5)/n,c=(i+1)/n;
        return crown(i%2?8:3,'M'+point(203,a)+'L'+point(211,b)+' '+point(203,c)+' '+point(189,b)+'Z');
      })+
      free(ring(177,hues[7],1.4)+ring(173,pale,2));
    function kingfisher(){
      // Bill to tail in one plane, with the small feet curling over a twig.
      const branch=gem(1,'M-167 122Q-117 89-45 94L31 76Q103 68 160 26L167 34Q137 63 74 79L115 90Q119 99 107 98L53 87 9 92Q-114 116-133 147Z')+
        gem(10,'M-136 107Q-148 68-181 60Q-170 91-136 107ZM-128 116Q-156 126-180 115Q-165 98-128 116Z')+
        gem(11,'M-104 99Q-140 83-131 45Q-104 63-104 99Z')+
        gem(10,'M120 50Q124 17 150 12Q147 36 120 50Z')+
        gem(11,'M136 57Q171 73 183 54Q157 45 136 57Z')+
        etch('M-165 121Q-120 97-68 98L7 85M-173 72L-139 105M-127 60L-108 95M124 48L142 22M140 57L174 56M-127 125L-108 112M117 60L162 31')+
        line('#9470ba',1,'M-139 131L-109 115 15 89M-129 135L-105 117');
      const feet=gem(7,'M-24 61L-32 83Q-53 76-46 99L-36 90Q-22 89-14 70ZM5 63L13 82Q-1 75-6 93L18 87Q24 99 24 86L19 65Z');
      const tail=gem(1,'M68 51Q103 75 142 147L127 157 100 131 113 155Q76 131 46 68Z')+
        gem(2,'M59 50L132 151Q92 134 46 68Z')+etch('M100 99L130 145M76 96L102 129');
      const breast=gem(7,'M-62-67Q-80-26-73 2Q-68 49-27 66Q4 83 61 68L33-27Z')+
        gem(6,'M-61-42Q-61 41-12 67Q-83 51-73-11Z')+
        gem(5,'M-69-63Q-83-34-66-2Q-54-28-26-27L-2-50Z')+
        gem(8,'M-29-29Q-58 30 15 74L61 68 27-33Z');
      const mantle=gem(1,'M-16-65Q74-60 128 108Q3 66-13 24Q-36-22-16-65Z')+
        gem(3,'M-26-60Q59-102 128 108Q75 43 38 14L-25-21Z')+
        gem(4,'M-12-54Q50-76 99 33Q50-37-6-28Z');
      const wing=gem(2,'M-28-13C-26-61 30-45 57-3Q81 37 103 94Q61 87 8 34Q-28 4-28-13Z')+
        gem(1,'M13 11Q50 23 103 94Q49 77 13 11Z')+
        gem(3,'M-29-19Q-6-57 29-26Q53-10 71 36Q15 21-29-19Z')+
        gem(10,'M-25-20C-6-6 23-15 58 29C20 26-12 13-25-20Z')+
        gem(2,'M-23-17Q-17 29 37 54L21 24Q-4 11-23-17Z')+
        gem(4,'M-14-20Q11-35 41-3Q7-13-14-20Z')+
        etch('M44 37L95 89M58 41Q83 62 99 88M-15 3Q6 28 21 31M24 18Q45 30 68 65M78 19L119 92M2-4Q28 0 46 19');
      const head=gem(2,'M-96-87C-83-141-13-146 15-98L32-61Q-18-78-28-25Q-62-28-96-87Z')+
        gem(3,'M-96-87Q-77-139-25-120Q7-107 14-81Q-66-119-96-87Z')+
        gem(0,'M-100-81Q-84-100-35-93L-2-75Q-40-61-60-61Z')+
        gem(7,'M-75-70Q-49-58-26-76L-13-55Q-24-38-44-37Z')+
        gem(5,'M-43-47L-21-66Q0-67 10-54Q-18-46-28-25Z')+
        gem(4,'M-97-91Q-86-106-60-102L-78-93Z')+
        gem(0,'M-196-54L-98-86Q-84-85-77-72Z')+
        gem(7,'M-196-54L-79-74L-88-65Z')+
        disc('#ffae39',13,-69,-82)+disc('#090d20',10,-69,-82)+
        free(disc('#fff',3.7,-72,-86)+disc('#a1ecff',1.6,-65,-77)+
          path(pale,'M-182-57L-98-82L-93-79Z'));
      const enamel=free(path('#bcfff7','M-80-110l13-7 6 3-13 5ZM-59-119l13-2 6 4-15 2ZM-38-118l10 1 6 6-12-2ZM-16-110l11 6 4 7-11-6ZM-3-55Q54-49 76-7Q44-40-3-55M34 20L72 49 61 39ZM15 14L48 49 37 34Z')+
        path(gold,'M-70 0Q-62 37-37 48L-47 36ZM-50-26Q-62-12-46 19L-45 5ZM-54-54L-33-60-38-55Z')+
        line('#95f2fb',3,'M-38-100l33 10M-8-18L21-6M-8-10L29 6M-13-3L14 13M-11 6L8 24',' stroke-dasharray="4 5"'));
      const barbs=free(path('#043258','M-22-16Q-16 10 15 13Q-12 6-22-16M-9 21Q5 20 20 27Q6 25-9 21M-32-34Q-32-62 9-51Q-11-51-32-34Z')+
        path('#80ffe3','M2-32Q45-38 87 32Q54-19 2-32M-42-88L-12-82-21-87ZM-57-75Q-46-76-36-83Q-45-75-57-75M61 58L91 78 81 68Z')+
        line('#ffeeae',1.4,'M-84-100L-70-108M-50-48Q-36-45-31-58M-52-28Q-44-26-41-33M-50 12Q-44 39-8 57M-32 44L-15 52M-57 30L-45 43M-32-8Q-25 18-13 25M-27 7Q-24 18-16 23M-38-22Q-39 4-34 10M-19-24Q22-33 40-11M30-33Q53-22 65-8M40 37L75 68M55 59L76 74M78 98L110 135')+
        line('#41c6e7',2.7,'M-89-100Q-59-128-7-96M11-43Q49-36 72-2M0 12L20 24M14 14L24 20M31 6L48 17M46 22L55 26M72 67L87 80',' stroke-dasharray="3 4"'));
      return branch+tail+feet+breast+mantle+wing+head+enamel+barbs;
    }
    function luna(){
      const wing=()=>{
        const lower=gem(3,'M9 9Q106-10 123 42Q136 77 92 94C68 106 112 144 54 171Q73 130 35 98Q5 72 9 9Z')+
          gem(11,'M7 20Q105-13 112 37Q120 76 80 82Q54 91 61 114Q24 90 7 20Z')+
          gem(4,'M14 33Q45 73 76 78Q40 82 30 74ZM70 94Q98 109 68 155Q77 130 70 94Z')+
          gem(10,'M9 25L71 13 105 22Q76 56 29 54Z');
        const upper=gem(9,'M6-16Q73-124 207-117Q143-54 160-16Q144 41 13 37Z')+
          gem(4,'M10-1Q82-102 193-111Q135-57 149-15Q127 29 13 29Z')+
          gem(3,'M10 14L67-44Q134-95 185-104L128-47Z')+
          gem(10,'M10 15L128-47 145-17 83 9Z')+
          gem(11,'M10 15L120-52Q97-7 66 13Z')+
          gem(5,'M15-1Q65-90 167-108Q87-77 15-1Z')+
          gem(6,'M10 15Q84-18 116-46Q82 1 10 15Z')+
          etch('M20 22Q98 37 144-6M41 73Q60 85 93 75M16-6Q80-110 196-113',3);
        const eye=(x,y,k)=>group('translate('+x+' '+y+') scale('+k+')',disc(glass(8),25)+
          disc(glass(6),20)+disc(glass(0),15)+gem(4,'M-12-3Q-3 11 13-8Q7 20-12-3Z')+free(disc(pale,4,-4,-6)));
        return lower+upper+eye(86,-34,1)+eye(73,52,.72)+
          line(pale,4,'M39 33Q126 39 153-13M41 86Q59 112 67 117',' stroke-dasharray="2 7"');
      };
      return half(wing)+half(()=>gem(6,'M0-26Q-3-89-57-110Q-10-115 0-53Z'))+
        gem(1,'M-8-32Q-23-10 0 104Q23-10 8-32Z')+
        gem(6,'M0-40Q-22-19 0 39Q22-19 0-40Z')+disc(glass(8),12,0,-35)+etch('M-10 22H10M-8 37H8M-6 52H6M-5 67H5',4);
    }
    function lily(){
      const stem=gem(10,'M-9 154Q9 102-14 40H12Q36 115 6 157Z');
      const leaf=half(()=>gem(10,'M0 137Q11 30 158 66Q122 144 0 137Z')+
        gem(11,'M0 137Q76 46 158 66Q65 75 0 137Z')+
        etch('M12 134Q85 105 143 73M56 118L64 91M89 102L119 101'));
      const petals=half(()=>gem(9,'M0 61Q-60-1-111-85Q7-99 0 61Z')+
        gem(8,'M0 61Q-64-49-159-35Q-140 37 0 61Z')+
        gem(7,'M0 61Q-57 38-132-20Q-61-8 0 61Z')+
        gem(8,'M0 32Q-88-58-48-131Q10-90 0 32Z')+
        gem(5,'M-4 14Q-49-62-46-111Q-19-60-4 14Z'));
      const heart=gem(5,'M0-161Q-86-35 0 34Q86-35 0-161Z')+
        gem(6,'M0-114Q-35-39 0 25Q35-39 0-114Z')+
        half(()=>gem(7,'M0 55Q-92 1-83-58Q-8-57 0 55Z')+
          gem(5,'M0 55Q-40-19-72-45Q-52 17 0 55Z')+
          gem(9,'M0 63Q-78 85-139 19Q-75-7 0 63Z')+
          gem(8,'M0 63Q-75 55-124 23Q-53 23 0 63Z')+
          etch('M-111 29Q-63 39 0 63M-66-37Q-32-26-11 23'))+
        gem(8,'M0 75Q-54 40 0-28Q54 40 0 75Z')+
        gem(6,'M0 65Q-27 38 0-6Q27 38 0 65Z');
      return stem+leaf+petals+heart;
    }
    function rosette(){
      const rose=s.subject==='rose',lobes=rose?Math.ceil(n/2):n;
      const petals=repeat(lobes,i=>{
        const a=i/lobes,b=(i+.5)/lobes,c=(i+1)/lobes;
        if(!rose) return gem(i%2?1:2,'M'+point(170,a)+'L'+point(91,b)+' '+point(170,c)+' '+point(0,0)+'Z')+
          gem(i%2?7:6,'M'+point(158,a)+'L'+point(55,b)+' 0 0Z')+
          gem(i%2?4:5,'M'+point(137,a)+'L'+point(52,b)+' '+point(83,a)+'Z');
        return gem(1,'M0 0L'+point(179,a)+'Q'+point(169,b)+' '+point(179,c)+'Z')+
          gem(i%2?2:9,'M0 0Q'+point(122,a-.015)+' '+point(170,b)+'Q'+point(122,c+.015)+' 0 0Z')+
          gem(5,'M'+point(35,b)+'Q'+point(126,a)+' '+point(156,b)+'Q'+point(126,c)+' '+point(35,b)+'Z')+
          gem(i%2?3:8,'M'+point(34,b)+'Q'+point(115,a+.016)+' '+point(142,b)+'Q'+point(115,c-.016)+' '+point(34,b)+'Z')+
          gem(6,'M'+point(101,b)+'L'+point(57,c-.02)+' '+point(27,b)+' '+point(57,a+.02)+'Z')+
          etch('M'+point(34,b)+'Q'+point(137,a-.013)+' '+point(160,b)+'Q'+point(138,c+.013)+' '+point(34,b));
      });
      const beads=rose?repeat(lobes,i=>group('translate('+point(147,i/lobes)+')',disc(glass(8),15)+ring(13,gold,2)+free(disc(pale,3,-4,-4)))):
        free(path(gold,repeat(lobes,i=>'M'+point(123,(i+.5)/lobes)+'L'+point(163,(i+.38)/lobes)+' '+point(142,(i+.5)/lobes)+' '+point(163,(i+.62)/lobes)+'Z')));
      return cut('disc')(0,'M-175 0a175 175 0 1 1 350 0a175 175 0 1 1-350 0Z')+petals+beads+ring(170,gold,3)+ring(166,gold,2,' stroke-dasharray="3 5"')+
        disc(glass(6),48)+disc(glass(8),40)+ring(33,pale,3,' stroke-dasharray="3 4"')+
        gem(5,'M0-30L9-10 28 0 9 10 0 30-9 10-28 0-9-10Z')+disc(glass(3),10);
    }
    const subject={bird:kingfisher,moth:luna,lotus:lily,rose:rosette,sun:rosette}[s.subject]();
    const height=Math.min(s.size,100-2*Math.abs(s.lift)),width=Math.round(.94*s.size);
    // A tilted moth has longer diagonals than the disk. Scale its whole
    // silhouette, including antennae, just enough to keep those tips in view.
    const transform=(s.turn?'rotate('+s.turn+')':'')+(s.reverse&&s.subject==='bird'?'scale(-1 1)':'')+
      (s.turn&&s.subject==='moth'?'scale('+Number((1-.004*Math.abs(s.turn)).toFixed(3))+')':'');
    const centre=mount('focus',(100-width)/2,(100-height)/2-s.lift,width,height,'-222 -222 444 444',
      '<g id="stained-halo">'+halo+'</g><g id="stained-'+s.subject+'"'+(transform?' transform="'+transform+'"':'')+'>'+subject+'</g>');
    function garden(piece,rose) {
      // The stalk ends under the calyx. Two sweeping leaves curl out from
      // the sill and a second, smaller bud follows the side of the window.
      const stems=piece(10,'M5 453Q115 297 131 173L144 169Q132 312 31 463Z')+
        piece(11,'M0 450Q203 381 195 238Q229 381 30 471Z')+
        piece(3,'M0 429Q64 279 32 84Q103 239 48 408Z')+
        piece(10,'M-6 435Q97 301 78 208Q135 339 2 462Z')+
        piece(4,'M1 408Q79 251 67 163Q93 263 1 436Z')+
        piece(11,'M9 465Q192 367 254 204Q254 339 9 465Z')+
        piece(10,'M20 466Q206 419 342 310Q269 438 20 466Z')+
        piece(3,'M23 455Q199 384 340 311Q236 383 23 455Z')+
        piece(11,'M116 295Q177 221 166 177Q211 222 116 295Z')+
        piece(10,'M91 327Q131 229 84 183Q91 244 91 327Z')+
        piece(0,'M0 467Q183 414 338 440Q245 473 0 477Z')+
        piece(4,'M36 457Q122 391 142 310Q153 376 36 457Z')+
        etch('M10 445Q66 323 54 200M64 440Q223 409 309 339M59 419Q194 334 244 248M106 296L125 235M14 432Q91 335 89 273');
      const bud=group('translate(198 248)rotate(24)',piece(8,'M0 0Q-52-36 1-98Q37-40 0 0Z')+
        piece(6,'M0-4Q-15-57 1-98Q24-56 0-4Z')+piece(10,'M0 7Q-39-11-33-49Q-4-27 0-7Q10-34 26-36Q26-13 0 7Z'));
      const flower=rose ?
        piece(8,'M0 58C-99 68-86 2-62-15C-83-70-19-81 4-65C51-77 83-42 71 2C100 41 51 77 0 58Z')+
        piece(7,'M0 58Q-17 12-62-15Q-12-29 4-65Q25-14 71 2Q20 4 0 58Z')+
        piece(9,'M0 58Q-50 53-52 6Q-35-59 6-36Q65-55 49 4Q33 48 0 58Z')+
        piece(8,'M-51 2Q-9 25 6-36Q62-9 12 27Q-18 54-51 2Z')+
        piece(5,'M-21 4Q10-36 29-6Q19 30-21 4Z')+disc(glass(6),12,5,-3)
        : piece(9,'M0 59Q-46-15-79-71Q14-68 0 59Z')+
        piece(8,'M0 50Q42-7 67-73Q-23-50 0 50Z')+
        piece(7,'M0 39Q-51-39-6-108Q42-37 0 39Z')+
        piece(5,'M0 35Q-27-40-5-87Q13-30 0 35Z')+
        piece(8,'M0 40Q-59 69-96-2Q-38-10 0 40Z')+
        piece(7,'M0 40Q58 66 90-17Q26-3 0 40Z')+
        piece(6,'M0 40Q-71 22-77 4Q-34 9 0 40ZM0 40Q44 35 70 0Q41 3 0 40Z')+
        piece(10,'M0 63Q-52 59-69 27Q-23 54 0 36Q30 53 58 24Q54 52 0 63Z')+disc(glass(6),10,0,28);
      const veins=free(line('#9ce4cd',2,'M11 450Q67 393 84 310M74 430Q195 371 217 324M131 428Q244 406 304 360M66 385Q113 294 116 226M9 392Q51 262 39 144')+
        line(gold,2,'M73 454Q152 442 244 447M141 234Q168 204 163 190M197 237Q198 183 234 172')+
        path(pale,'M10 319Q48 194 37 156Q58 203 10 319M88 380Q134 327 142 310Q134 346 88 380M179 437Q275 410 319 348Q296 407 179 437Z',opacity(.52)));
      return stems+bud+veins+group('translate(128 138)rotate(-18)',flower+
        free(line(pale,1.8,rose?'M-53-40Q-28-60-12-48M17-43Q39-68 62-32M-29 21Q-9 31 19-6M-54 31Q-46 54-10 54':
          'M-60-52Q-32-42-20-8M0 25Q23-9 44-31M21 30Q41 15 52 2M-89 2Q-73 18-38 24M-14-34Q-25-53-8-95M-37-17L-27-6')+
          disc(pale,3,-4,rose?-6:25)));
    }
    function spires(piece,church) {
      const arches=repeat(3,i=>{
        const x=58+90*i,y=[18,103,211][i];
        const block=church?
          piece(i===1?2:1,'M-57 470V114Q-56 61 0 0Q56 61 57 114V470Z')+
          piece(i===1?9:3,'M-41 470V129Q-41 75 0 24Q41 75 41 129V470Z')+
          piece(1,'M-36 470V175Q-40 120 0 103Q40 120 36 175V470Z')+
          piece(5,'M0 33Q-55 77 0 98Q55 77 0 33Z')+
          disc(glass(8),13,0,71)+etch('M-49 430V117Q-49 68 0 13Q49 68 49 117V430M0 104V433',3)
          :piece(i===1?2:1,'M-58 470V76H-35V34H-18V0H18V34H35V76H58V470Z')+
          piece(i===1?3:8,'M-46 470V94L0 36 46 94V470Z')+
          piece(0,'M-36 470V142L0 85 36 142V470Z')+
          piece(6,'M0 5L20 73 0 115-20 73Z')+
          etch('M-24 423V160L0 120 24 160V423M-14 433V187L0 146 14 187V433',4);
        return group('translate('+x+' '+y+')',block+
          piece(i===1?6:8,'M0 130L23 189 0 362-23 189Z')+piece(5,'M0 155L12 193 0 238-12 193Z'));
      });
      return arches+piece(0,'M0 270L367 465H0Z')+piece(2,'M0 287L327 465H289L0 324Z')+
        piece(9,'M0 348L244 465H183L0 383Z')+etch('M0 279L343 463M0 333L257 463M0 396L137 463',4);
    }
    const flank=id=>{
      if(s.sides==='bare')return '';
      const right=id==='right',piece=cut((right?'r':'l')+s.sides);
      const plants=s.sides==='reeds'||s.sides==='vine';
      const body=plants?garden(piece,s.sides==='vine'):spires(piece,s.sides==='chapel');
      return mount(id,right?59:-1,1,42,100,'0 0 380 460',
        right?group('translate(380)scale(-1 1)',body):body,right?4:-4,1,right?'xMaxYMax meet':'xMinYMax meet');
    };
    const left=flank('left'),right=flank('right');
    const hang=side=>{
      const filigree=s.frame==='lace'?
        path(glass(0),'M0 0H405Q331 31 215 31Q202 80 130 68Q154 142 69 130Q79 198 34 212Q29 266 0 306Z')+
        path(glass(9),'M15 15H286Q178 46 115 35Q145 89 96 93Q84 150 34 116Q44 170 15 246Z')+
        path(glass(8),'M10 10Q111 5 107 47Q100 90 66 58Q87 113 47 107Q5 105 10 10Z')+
        etch('M2 299Q35 219 27 181Q81 178 51 109Q126 159 117 59Q219 70 197 24L332 12M53 57L12 10L102 31M12 10L33 95',4)+
        disc(glass(6),12,42,40)+disc(glass(4),8,69,59)+disc(glass(4),8,54,75):
        path(glass(0),'M0 0H410Q79 15 0 298Z')+
        path(glass(2),'M20 20H225Q93 45 20 193Z')+
        path(glass(3),'M25 25Q99 10 157 25Q94 52 25 25Z')+
        path(glass(9),'M25 25Q62 109 25 150Q13 86 25 25Z')+
        path(glass(8),'M26 25Q109 41 81 80Q39 101 26 25Z')+
        etch('M8 249Q89 16 327 10M13 209Q95 34 248 15M27 27L80 78',3)+
        disc(glass(6),10,60,58)+disc(glass(4),9,103,54)+disc(glass(4),9,52,100);
      return mount('corner'+side,side?65:-1,-1,36,56,'0 0 420 310',
        side?group('translate(420)scale(-1 1)',filigree):filigree,side?2:-2,-2,side?'xMaxYMin meet':'xMinYMin meet');
    };
    const band=(width,stroke,extra='')=>'<rect width="100%" height="100%" stroke="'+stroke+'" fill="none" stroke-width="'+width+'"'+extra+'/>';
    const ornate=['inlay','lace'].includes(s.frame);
    const frame=s.frame==='bare'?'':(ornate?hang(0)+hang(1)+band(20,dark)+band(17,brass)+band(14,glass(0))+
      band(12,gold,' stroke-dasharray="'+(s.frame==='lace'?'1 5':'2 18')+'"'):'')+
      band(8,dark)+band(6,brass)+band(2,dark);
    // Swept copper ribbons sit between the field and the side lights.
    // The cusp continues beyond the rail, including on portrait windows.
    const tracery=mount('ribbons',-1,-2,102,104,'0 0 1200 630',
      halfArc(),0,0,'none');
    function halfArc(){
      const rail=s.sides==='steps'?'M0 0H380L111 279 0 600M0 0H360L95 272 0 570':
        s.sides==='chapel'?'M0 0H398Q61 22 0 469M0 0H380Q58 37 0 422':
          'M0 0H497Q327 22 221 215T0 386M0 0H466Q322 28 208 210T0 367';
      const rim=line(lead,9,rail)+line(brass,4,rail);
      return rim+group('translate(1200)scale(-1 1)',rim);
    }
    const light=mount('light',-10+round(tilt/4),-10,120,120,'-300 -300 600 600',disc(ref('heat'),300),-4,2,'none');
    // A star has a square local coordinate system even on a tall lancet.
    const sparkle=([x,y,w])=>'<svg x="'+x+'%" y="'+y+'%" width="'+w+'%" height="8%" viewBox="-12 -12 24 24">'+
      '<path d="M0-12L2-2 12 0 2 2 0 12-2 2-12 0-2-2Z"/></svg>';
    const glints=s.glints?group('translate(2 -2)','<g id="stained-glints" fill="#fffce2" stroke="none">'+
      [[14,36,3],[27,9,1.6],[77,74,4],[87,25,3.6],[92,50,1.5],[29,65,2.7],[22,84,3],[71,14,3],[48,75,2]].map(sparkle).join('')+'</g>'):'';
    const markup=responsiveSvg('<defs>'+defs+'</defs><g stroke="'+lead+'" stroke-width="'+s.weight+'" stroke-linejoin="round" stroke-linecap="round">'+
      '<rect width="100%" height="100%" fill="'+glass(0)+'"/>'+backgroundLayer+
      '<g stroke="none"'+opacity(s.light/100)+'>'+light+'</g>'+(ornate?tracery:'')+left+right+centre+
      '<rect width="100%" height="100%" fill="url(#shine)" stroke="none"'+opacity(texture*.68)+'/>'+
      glints+
      '<g id="stained-frame">'+frame+'</g></g>');
    // Separate local paint servers when a file is open over the editor.
    if(!editor)return markup;
    const prefix='es';
    return markup.replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix);
  }

  function artworkSvg(kind, background, accent, panel, design) {
    if (kind === 'stained') return stainedWindow(background,accent,design);
    if (kind === 'cafe') return cafeWindow(background,accent,design);
    if (kind === 'lantern') return lanternRiver(background,accent,design);
    if (kind === 'clockwork') return clockworkArtwork(background,accent,panel,design);
    if (kind === 'enchanted') return enchantedForest(background,accent,design);
    if (kind === 'postcard') return postcardSvg(background,accent,design);
    if (kind === 'city') return cityLights(background, accent, panel, design);
    if (kind === 'mandala2') return mandala2Artwork(background,accent,design);
    if (kind === 'mandala-902') return mandalaArtwork(background, accent, panel, design);
    if (kind === 'glass-902') return glassWindow(background, accent, design);
    if (kind === 'into-blue-902') return intoTheBlue(background, accent, panel, design);
    if (kind === 'foxfire-woods') return autumnWoods(background,accent,panel,design);
    if (kind === 'wings-vale') return butterflyVale(background,accent,panel,design).svg;
    if (kind === 'aurora-fjord') return winterFjord(background,accent,design);
    if (kind === 'garden-spring') return springGarden(background,accent,panel,design);
    if (kind === 'express-moonlight') return moonlitCrossing(background, accent, panel, design);
    if (kind === 'cinema-premiere-902') return premiere(background, accent, panel);
    if (kind === 'sunset-neon-902') return neonTide(background, accent, panel);
    return '';
  }

  function artworkSource(kind, background, accent, panel, legacy = false, panorama = false, design) {
    const svg = artworkSvg(kind, background, accent, panel, design);
    return svg ? 'data:image/svg+xml;base64,' + btoa(svg) : '';
  }

  // Reserve the data URI prefix in the real welcome while we count the
  // remaining space. The empty source is filled in composeWelcome below.
  const valePrefix = 'data:image/svg+xml;base64,';
  function artworkImage(kind, background, accent, panel, tint, draft, panorama = false, textFallback = false) {
    // Room welcomes embed the SVG. Build 902 direct chat strips this source.
    const design = kind === 'stained' ? draft.stained : kind === 'postcard' ? draft.postcard
      : kind === 'mandala2' ? draft.mandala2
      : kind === 'city' ? draft.city
      : kind === 'cafe' ? draft.cafe
      : kind === 'lantern' ? draft.lantern
      : kind === 'clockwork' ? {...clockworkSettings(draft.clockwork),...clockworkLayout(draft)}
      : kind === 'enchanted' ? draft.enchanted
      : kind === 'garden-spring' ? draft.garden
      : kind === 'into-blue-902' ? draft.ocean
      : kind === 'aurora-fjord' ? draft.aurora
      : kind === 'foxfire-woods' ? draft.autumn
      : kind === 'express-moonlight' ? draft.express : kind === 'glass-902' ? draft.glass : draft.mandala;
    const image = kind === 'wings-vale' ? valePrefix :
      artworkSource(kind,background,accent,panel,draft.legacyArtwork,panorama,design);
    if (!image) return '';
    // Fixed dimensions would reserve an empty 208:84 box after CHAT removes src.
    const dimensions = textFallback ? '' : ' width="208" height="84"';
    return '<img src="' + image + '" alt=""' + dimensions + ' class="POSITIONABSOLUTE' + tint + '" style="top:0;left:0;width:100%;height:100%;min-height:100%;max-height:100%">';
  }

  // Keep the selected section in the original scalar fields so old drafts
  // and the existing formatting tools work without a migration.
  const sectionKey = key => /^(heading$|borderSection$|borderNotes$|notes($|[A-Z])|section[A-Z])/.test(key);
  function sectionData(source) {
    return Object.fromEntries(Object.entries(source).filter(([key]) => sectionKey(key)));
  }
  function sectionsOf(draft) {
    if (draft.noSections) return [];
    const list = Array.isArray(draft.otherSections) ? draft.otherSections
      .filter(item => typeof item?.heading === 'string' && typeof item.notes === 'string')
      .map(sectionData) : [];
    list.splice(bounded(draft.activeSection,0,list.length,0),0,sectionData(draft));
    return list;
  }
  function selectSection(draft, list, index) {
    const remaining = list.slice();
    draft.activeSection = bounded(index,0,list.length-1,0);
    const [current] = remaining.splice(draft.activeSection,1);
    for (const key of Object.keys(draft)) if (sectionKey(key)) delete draft[key];
    Object.assign(draft,current || {heading:'',notes:''});
    draft.otherSections = remaining;
    draft.noSections = !current;
  }

  // The first slot is the room's own stream. Guest slots can also be used
  // without a main stream. Never render or request a URL while it's incomplete.
  function streamsOf(draft) {
    const rows = Array.isArray(draft.radioStreams) && draft.radioStreams.length ? draft.radioStreams : [{}];
    return rows.map(row => {
      const text = key => typeof row?.[key] === 'string' ? row[key] : '';
      return {label:text('label'),url:text('url'),detail:text('detail'),visible:row?.visible !== false};
    });
  }

  function streamError(row) {
    if (!row.visible || !(row.url.trim() || row.label.trim() || row.detail.trim())) return '';
    if (!httpUrl(row.url)) return 'Enter an HTTP or HTTPS link without login details, or clear Show to hide this stream.';
    return '';
  }

  // Build 902 strips word-break. Give long handles a place to wrap without
  // separating surrogate pairs or breaking a $nick or $channel placeholder.
  const radioText = value => lines(value.replace(/[^\s$]{10}(?=[^\s$])/gu,'$&\u200b'));

  // RICH drops CSS word wrapping. Allow breaks in long runs of literal copy
  // without splitting a grapheme, a client token or an escaped HTML entity.
  const graphemes = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
  // Breaking between graphemes can also break cursive joining. Keep these
  // runs intact in fields that can scroll if a word exceeds the whole line.
  const joiningScript = /[\p{Script_Extensions=Arabic}\p{Script_Extensions=Syriac}]/u;
  function wrappableText(value, size, width, lowercase = .8, preserveJoining = false, studioSerif = false) {
    const em = Math.max(1, width / size);
    return lines(value.replace(/[^ \t\r\n\u200b-]+/gu, word => {
      if (word.length * 1.25 <= em) return word;
      const parts = preserveJoining && joiningScript.test(word)
        ? word.split(/(\$(?:nick|channel)|\/emoticons\/|[\p{Script_Extensions=Arabic}\p{Script_Extensions=Syriac}\u200c\u200d]+)/iu)
        : word.split(/(\$(?:nick|channel)|\/emoticons\/)/i);
      if (parts.length === 3 && parts[0].length + parts[2].length <= 1) return word;
      return parts.map((part,i) => {
        if (i % 2 || !part) return part;
        // Without a segmenter leave complex scripts and joined emoji intact.
        if (!graphemes && /[^\x00-\x7f]/.test(part)) return part;
        let out = '', used = 0;
        for (const item of graphemes ? graphemes.segment(part) : part) {
          const glyph = item.segment ?? item;
          // Allow more room for wide capitals, symbols and fallback fonts.
          const advance = studioSerif && /[.,!il:;']/.test(glyph) ? .30
            : studioSerif && /[MWmw]/.test(glyph) ? 1
            : /[MWmw@%]|[^\x00-\x7f]/.test(glyph) ? 1.25 : /[a-z0-9]/.test(glyph) ? lowercase : .8;
          if (used && used + advance > em) { out += '\u200b'; used = 0; }
          out += glyph;
          used += advance;
        }
        return out;
      }).filter(Boolean).join('\u200b');
    }));
  }

  function radioLinks(draft) {
    const [,bg,accent,ink,panel] = welcomePalette(draft);
    const {hot,cool,gold} = radioColours(bg,accent);
    const link = (url,style,content) => '<a href="' + escapeText(url) +
      '" style="display:block;text-decoration:none;' + style + '">' + content + '</a>';
    let station = '', guests = '', number = 0;
    for (const [index,row] of streamsOf(draft).entries()) {
      const url = row.visible && httpUrl(row.url);
      if (!url) continue;
      const name = radioText(row.label.trim() || (index ? new URL(url).host : 'Listen live'));
      const detail = row.detail.trim() ? '<br>' + radioText(row.detail.trim()) : '';
      if (index === 0) {
        const fill = readableInk(bg,accent);
        station = div('max-width:594px;margin-left:auto;margin-right:auto;padding:3px',
          link(url,'padding:9px;background-color:'+fill+';color:'+readableInk(fill,bg),
            '<b style="font-size:16px">▶ &nbsp; '+name+' &nbsp; ↗</b>'+detail));
      } else {
        const color = readableInk(panel,[cool,hot,gold][number%3]);
        number++;
        const id = String(number).padStart(2,'0');
        const content = '<b style="color:'+color+';font-family:monospace">'+id+'</b> &nbsp; <b style="font-size:15px">'+
          name+' &nbsp; ↗</b>'+detail;
        // Older clients strip inline-block. Auto margins centre their stacked cards.
        guests += div('display:inline-block;vertical-align:top;width:100%;max-width:200px;margin-left:auto;margin-right:auto',
          div('padding:3px',link(url,'padding:8px;background-color:'+panel+';color:'+readableInk(panel,ink)+';border-left:4px solid '+color,content)));
      }
    }
    return station || guests ? div('padding:0 8px 10px;text-align:center;font-family:arial;font-size:13px;line-height:1.5',station+guests) : '';
  }

  function blockOrder(draft,count) {
    const standard = ['header','body',...Array.from({length:count},(_,i)=>i),'footer'];
    const order = draft.blockOrder;
    const valid = keys => Array.isArray(order) && order.length === keys.length && keys.every(key => order.includes(key));
    // Add the new block to older Radio Room orders without moving existing copy.
    if (Array.isArray(draft.radioStreams)) {
      if (valid(standard)) {
        const upgraded = order.slice();
        upgraded.splice(order.indexOf('body')+1,0,'streams');
        return upgraded;
      }
      standard.splice(2,0,'streams');
    }
    return valid(standard) ? order.slice() : standard;
  }

  function welcomeMarkup(template, draft, forChat) {
    if (template.id === 'picture') return pictureWelcome(template,draft,forChat);
    if (template.layout === 'split') return splitWelcome(draft, template, forChat);
    const [,bg,accent,ink,panel] = welcomePalette(draft);
    const style = template.layout;
    // Imported drafts can specify a different backdrop. Only place the
    // scene-specific frames and ornaments over their own artwork.
    const {css, imageLayer, active, tint} = wallpaper(template, draft);
    const illustration = active ? 'none' : selectedArtwork(template, draft);
    const clockwork = template.id === 'clockwork' && illustration === 'clockwork';
    const stained = template.id === 'stained';
    const mandala2 = template.id === 'mandala2';
    const font = mandala2 ? 'Georgia,Liberation Serif,serif' : clockwork || stained ? 'Times New Roman,Liberation Serif,serif' : style === 'console' ? 'monospace' : ['lodge','lounge'].includes(style) ? 'serif' : 'arial';
    const align = style === 'center' || style === 'lounge' ? 'center' : 'left';
    const inverse = style === 'broadcast';
    const radio = template.id === 'radio';
    const airwaves = radio && draft.airwaves;
    const cinema = template.id === 'cinema';
    const ocean = template.id === 'ocean';
    const illustratedPoster = template.art === template.backgroundArtwork;
    const cafe = template.id === 'cafe' && illustration === 'cafe';
    const glass = template.id === 'glass';
    const mandala = template.id === 'mandala';
    const postcard = template.id === 'postcard' && illustration === 'postcard';
    const enchanted = template.id === 'enchanted' && illustration === 'enchanted';
    const posterCopy = stained || cinema || ocean || mandala || mandala2 || enchanted || clockwork;
    const ticket = template.id === 'express' && selectedArtwork(template,draft) === 'express-moonlight' &&
      !draft.backgroundSvg && !draft.backgroundUrl?.trim();
    const lantern = template.id === 'lantern';
    // The Linux WebView and Firefox use wider faces for the generic serif.
    const lanternFont = 'font-family:Liberation Serif,Times New Roman,serif';
    const landscape = (lantern || template.id === 'garden' || template.id === 'butterfly' || template.id === 'autumn' || template.id === 'aurora') &&
      selectedArtwork(template,draft) === template.backgroundArtwork &&
      !draft.backgroundSvg && !draft.backgroundUrl?.trim();
    // Saved Ocean Depths posters keep their original bands until the preset is applied.
    const overlay = ocean && draft.oceanOverlay && illustration === template.art;
    const premiere = premierePoster(template,draft);
    const [head, titleArea, message, foot] = ['header','title','body','footer'].map(area => areaStyle(template,draft,area));
    const width = welcomeWidth(draft.welcomeWidth);
    const gladeHeader = enchanted && width >= 95 && draft.title.length + draft.label.length <= 56 &&
      enchantedFits(draft.label,head,1) && enchantedFits(draft.title,titleArea,2) && titleArea.size <= 30;
    const gladeBody = enchanted && width >= 95 && draft.body.length <= 96 && draft.body.split(/\r\n?|\n/).length <= 3 &&
      enchantedFits(draft.body,message,4) && message.size <= 20;
    // Budget for the 291px room, its theme insets and the side padding.
    // The glass poster runs edge to edge unless the artwork is hidden.
    // Short wishes share the open sky. Give longer blocks, extra notes and
    // custom formatting the full width above and below the same scene.
    const lanternSky = lantern && landscape && !active && !draft.label && !draft.heading && !draft.notes && !draft.footer &&
      !draft.otherSections?.length && !draft.blockOrder && lanternFits(draft.title,titleArea.size) && lanternFits(draft.body,message.size) &&
      !/[\r\n]/.test(draft.body) && message.size<=20 && width>=90 &&
      [head,titleArea,message].every(area=>area.width===100 && (area.gap??0)<=6 && (area.padding??0)<=4) &&
      !draft.borderHeader && !draft.borderTitle && !draft.borderBody;
    const wrapCopy = cafe || postcard || posterCopy || ticket || glass || landscape;
    // Budget the two art studios for a 168px host. The room theme and
    // border take 10px. Both text rails have their own horizontal inset.
    const copyWidth = mandala2 || stained ? 158 * width / 100 - (stained ? 21 : 13)
      : cafe ? (forChat || cafeStack(draft) ? 270 * width / 100 - 64 : 270 * width / 100 * .44 - 30) : lanternSky ? 270 * width / 100 * .44 : clockwork ? 270 * width / 100 * (active ? .9 : .61) : postcard ? 270 * width / 100 * (illustration === 'postcard' ? .47 : .9) - 6 : posterCopy ? (270 * width / 100 - (forChat || active ? 36 : 0)) * (premiere ? .7 : 1)
      : 270 * width / 100 - (glass ? (forChat || active ? 36 : 0) : landscape ? 12 : 28);
    const textWidth = (area,available,padding=0) =>
      available * area.width / 100 - 2 * ((area.padding ?? padding) + area.borderWidth);
    // Filetopia can insert a long, unbreakable name after RICH cleaning.
    // Confine scrolling to its field in themes without word wrapping.
    // JavaFX draws its horizontal scrollbar over the last 15px of content.
    const preserveJoining = ['mandala2','stained','cafe','lantern','clockwork','enchanted','postcard'].includes(template.id);
    const nameField = (text,value) => {
      // Leave space for Arabic vowel marks and the WebView scrollbar.
      if (preserveJoining && joiningScript.test(value))
        return div('width:0;min-width:100%;overflow:auto;line-height:1.6;padding-bottom:18px',text);
      const names = /\$(nick|channel)/i.test(value);
      // Keep intrinsic text widths out of the ratio table after RICH removes
      // table-layout. The name can still scroll within its own formatted area.
      if ((clockwork || mandala2 || stained) && names) return div('width:0;min-width:100%;overflow:auto;line-height:1.45;padding-bottom:18px',text);
      if (cafe && names) return div('width:0;min-width:100%;overflow:auto;padding-bottom:18px;line-height:1.45',text);
      if (cafe || postcard || glass || (posterCopy && (names || text.includes('\u200b')))) return div('width:0;min-width:100%;overflow:auto' + (names ? ';padding-bottom:16px' : ''),text);
      return names ? div('overflow:auto;padding-bottom:16px;line-height:1.4',text) : text;
    };
    const separate = detachedTitle(draft);
    const copy = (area,value) => {
      if (!area.showText) return '&nbsp;';
      if (!wrapCopy) return lines(value);
      // The stacked sign leaves 4% on either side and 12px inside each rim.
      // Below 75% keep the shorter word breaks for the narrowest rooms.
      const column = clockwork && area === titleArea && width >= 75 && width < 95
        ? 270 * width / 100 * .92 - 24 : copyWidth;
      const available = (postcard || glass || posterCopy) && area === titleArea && !separate ? textWidth(head,column,premiere ? 0 : 10) : column;
      // The serif landscape title fits ordinary mixed-case words at 32px.
      // Keep the extra allowance for wide capitals and fallback glyphs.
      const inGlade = gladeHeader && (area === head || area === titleArea) || gladeBody && area === message;
      const room = inGlade ? Math.min(available,Math.max(132,available*.42)) : available;
      const text = wrappableText(value,area.size,textWidth(area,room,glass ? 10 : 0),
        inGlade ? (area === titleArea ? .48 : .72) :
        lanternSky && area === titleArea ? .55 : clockwork ? (area === titleArea ? .4 : .56) :
        // Their serif faces need less than .8em for ordinary lowercase.
        // Keep the wide-glyph allowance in wrappableText. Unnecessary soft
        // breaks would otherwise exhaust the byte budget on long copy.
        mandala2 || stained ? .64 : postcard ? (postcardSettings(draft.postcard).hand === 'script' ? .46 : .60) : premiere && area === titleArea ? .52 : landscape && area === titleArea ? .7 : .8,preserveJoining,mandala2 || stained);
      const flourish = postcard && area === foot && illustration === 'postcard' && value.trim() &&
        postcardSettings(draft.postcard).hand !== 'type' ? postcardFlourish(area.text) : '';
      return nameField(text+flourish,value);
    };
    const outline = (area,enabled) => enabled ? area.stroke(area.border) : '';
    function surface(content, area, style, bordered) {
      return colorSurface(content,area.background,area.transparency,style,outline(area,bordered),area.shade);
    }
    const labelStyle = (premiere ? 'font-weight:bold;' : 'font-family:monospace;') +
      'font-size:' + head.size + 'px;letter-spacing:2px;color:' + head.text + head.textStyle(head.text);
    const prefix = airwaves ? '● &nbsp; ' : style === 'console' ? '&gt; ' : '';
    const caption = head.visible && draft.label ? div(labelStyle + (airwaves ? ';font-weight:bold' : ''),
      (head.showText ? prefix : '') + copy(head,draft.label)) : '';
    let title = '';
    if (titleArea.visible && draft.title) {
      const serif = cafe || ticket || cinema || ocean || enchanted || ['butterfly','autumn','aurora','mandala','glass'].includes(template.id);
      // The tight Premiere leading lets Firefox and WebView draw the serif
      // descenders in the scrollbar gutter after a long name is substituted.
      const premiereTitle = /\$(nick|channel)/i.test(draft.title) ? 'line-height:1.4;' : 'line-height:1.12;';
      const titleStyle = (stained ? lanternFont+';line-height:1.22;font-style:italic;' : '') + (lantern ? lanternFont + ';font-style:italic;line-height:1.08;' : '') + (clockwork ? 'line-height:1.23;font-variant:small-caps;' : '') + (enchanted ? premiereTitle + 'font-style:italic;' + (titleArea.align === 'center' && draft.title === template.title ? 'max-width:6.6em;margin-left:auto;margin-right:auto;' : '') : '') + (cafe ? 'font-style:italic;line-height:1.25;' : airwaves ? 'line-height:1.18;' : '') + (enchanted ? lanternFont + ';' : serif ? 'font-family:serif;' : '') + (premiere ? premiereTitle + 'letter-spacing:1px;' : '') +
        (postcard ? 'font-weight:normal;font-size:' : 'font-weight:bold;font-size:') + titleArea.size + 'px;color:' + titleArea.text + titleArea.textStyle(titleArea.text);
      const titleGap = 'margin-top:' + (titleArea.gap ?? 8) + 'px';
      const content = cafe && !forChat && cafeLettering(draft) ? cafeSign(titleArea,cafeStack(draft)) :
        airwaves && titleArea.showText ? radioText(draft.title) : copy(titleArea,draft.title);
      title = titleArea.transparency < 100 || draft.borderTitle || titleArea.padding !== null
        ? div(titleGap,surface(content,titleArea,'padding:' + (titleArea.padding ?? 8) + 'px;' + titleStyle,draft.borderTitle))
        : div(titleGap + ';' + titleStyle,content);
      // Build 902 keeps its own shadow classes but strips inline text-shadow.
      if (ocean && !overlay && textShadow(template,draft) === 'auto' && titleArea.shadow === 'inherit') {
        title = '<div class="TEXTSHADOWLIGHT">' + title + '</div>';
      }
      // Keep the two opening words on separate lines. The fallback
      // breaks inside each word are only for very narrow columns.
      if (lanternSky) title = div('max-width:154px;margin-left:auto;margin-right:auto',title);
      if (clockwork && draft.title === template.title && titleArea.width===100 && titleArea.align==='center') title = div('max-width:9em;margin-left:auto;margin-right:auto;font-size:' + titleArea.size + 'px',title);
      title = titleArea.wrap(title);
    }
    // Preserve the shared header on old drafts. A styled title can stand alone.
    let header = caption + (separate ? '' : title);
    const headerStroke = head.stroke(head.border);
    if (header && (head.shade || (!inverse && head.transparency < 100))) {
      const padding = overlay && head.padding === null && head.shade
        ? '4px 8px 23px' : (head.padding ?? (inverse ? 12 : 10)) + 'px';
      header = surface(header,head,'padding:' + padding,draft.borderHeader);
    } else if (airwaves && header && head.transparency === 100) {
      header = div('padding:' + (head.padding ?? 12) + 'px' + accentBorder(draft.borderHeader,headerStroke),header);
    } else if (header && inverse) {
      const padding = 'padding:' + (head.padding ?? 12) + 'px';
      header = head.transparency === 0
        ? div(padding + ';background-color:' + head.background + accentBorder(draft.borderHeader, headerStroke), header)
        : surface(header,head,padding + ';color:' + head.text,draft.borderHeader);
    } else if (header && (cinema || illustratedPoster) && !draft.borderHeader) {
      if (head.padding !== null) header = div('padding:' + head.padding + 'px',header);
      else if (illustratedPoster && !cafe) header = div('padding:14px 8px 0',header);
    } else if (header && style === 'center') {
      header = div('padding:' + (head.padding ?? 10) + 'px;' + (draft.borderHeader ? 'border:' + headerStroke : 'border-bottom:1px solid ' + accent), header);
    } else if (header && (draft.borderHeader || head.padding !== null)) {
      header = div('padding:' + (head.padding ?? 8) + 'px' + accentBorder(draft.borderHeader,headerStroke), header);
    }
    if (header && head.gap) header = div('margin-top:' + head.gap + 'px',header);
    header = head.wrap(header) + (separate ? title : '');

    const messageColor = (mandala2 ? ';font-style:italic' : '') + (lantern ? ';' + lanternFont : '') + (clockwork ? ';font-weight:bold' : '') + (message.text === ink ? '' : ';color:' + message.text) + message.textStyle(message.text);
    const messageGap = 'margin-top:' + (message.gap ?? (cinema ? 6 : 12)) + 'px';
    const intro = message.visible && draft.body ? message.wrap(message.transparency < 100
      ? div(messageGap,surface(copy(message,draft.body),message,'padding:' + (message.padding ?? 8) + 'px' + messageColor,draft.borderBody))
      : div(messageGap + messageColor + accentBorder(draft.borderBody,message.stroke(message.border),message.padding === null ? '6px' : '') +
        (message.padding === null ? '' : ';padding:' + message.padding + 'px'),copy(message,draft.body))) : '';

    function renderSection(draft) {
      const group = areaStyle(template,draft,'section');
      const rows = areaStyle(template,draft,'notes');
      // Share one gradient across a list, regardless of how many rows it contains.
      const fillNotes = rows.shade || ((!inverse || airwaves) && rows.transparency < 100);
      const noteColor = (rows.text === ink ? '' : ';color:' + rows.text) + rows.textStyle(rows.text);
      const marker = paneColor(template,draft,'notes','MarkerColor');
      const entries = rows.visible ? draft.notes.split(/\r\n?|\n/).filter(line => line.trim()) : [];
      const available = group.visible ? textWidth(group,copyWidth,glass ? 10 : 0) : copyWidth;
      const numberGutter = (Math.max(2, String(entries.length).length) * 7 + 8) / 10;
      // Allow for the ticket edges and numbered gutter without breaking
      // ordinary screening notes into fragments on a narrow section.
      const rowWidth = textWidth(rows,available,glass && fillNotes ? 6 : 0) - 12;
      const budget = cinema ? Math.max(6 * rows.size, rowWidth - 56 - numberGutter * rows.size)
        : posterCopy ? rowWidth - 28 : rowWidth;
      const entryText = value => wrapCopy ? wrappableText(value,rows.size,budget,cinema ? .58 : .8,preserveJoining) : escapeText(value);
      let notes = entries.map((entry, index) => {
        if (style === 'timetable') {
          const featured = /^\*\s+\S/.test(entry.trim());
          const stop = featured ? entry.trim().slice(1).trim() : entry.trim();
          const separator = stop.indexOf('|');
          const labelled = separator > 0 && stop.slice(separator + 1).trim().length > 0;
          const tag = labelled ? stop.slice(0, separator).trim() : String(index + 1).padStart(2, '0');
          const detail = labelled ? stop.slice(separator + 1).trim() : stop;
          const highlight = paneColor(template,draft,'notes','HighlightColor');
          const featuredText = paneColor(template,draft,'notes','HighlightTextColor');
          const color = featured ? featuredText : rows.text;
          const colors = (featured ? 'background-color:' + highlight + ';' : '') + 'color:' + color + rows.textStyle(color);
          const tagColor = featured ? textColor(draft.notesMarkerColor,featuredText) : marker;
          const spacing = ticket ? 'margin-top:2px;padding:2px 6px;' : 'margin-top:4px;padding:5px;';
          return div(spacing + colors + accentBorder(draft.borderNotes,rows.stroke(textColor(draft.notesBorderColor,featured ? bg : accent))),
            rows.showText ? '<b style="font-family:monospace;color:' + tagColor + '">' + entryText(tag) + '</b> &nbsp; ' + entryText(detail) : '&nbsp;');
        }
        const text = rows.showText ? entryText(entry) : '&nbsp;';
        if (cinema) {
          // Keep each number in its own gutter so wrapped lines align with the copy.
          const number = String(index + 1).padStart(2,'0');
          const badge = div('float:left;font-family:monospace;font-weight:bold;color:' + marker,
            number);
          const line = rows.showText ? badge + div('margin-left:' + numberGutter + 'em',nameField(text,entry)) : '&nbsp;';
          return div((index ? 'margin-top:7px;' : '') + 'overflow:hidden' + noteColor +
            accentBorder(draft.borderNotes,rows.stroke(rows.border),'5px'),line);
        }
        if (template.noteMarker || airwaves) {
          const glyph = airwaves ? (index % 2 ? '♫' : '♪') : template.noteMarker;
          const bullet = '<b style="color:' + marker + '">' + glyph + '</b> ';
          return div('margin-top:3px' + noteColor + accentBorder(draft.borderNotes,rows.stroke(rows.border),'4px'),
            (rows.showText ? bullet : '') + text);
        }
        if (style === 'ledger') {
          const noteBorder = draft.borderNotes ? 'border:' + rows.stroke(rows.border) : 'border-bottom:1px solid ' + panel;
          return div('padding:7px;' + noteBorder + noteColor,
            (rows.showText ? '<b style="color:' + marker + '">' + (index + 1) + '.</b> ' : '') + text);
        }
        if (inverse) {
          const content = noteColor ? div('color:' + rows.text + rows.textStyle(rows.text),text) : text;
          if (fillNotes) return div('margin-top:3px;padding:6px' + accentBorder(draft.borderNotes,rows.stroke(rows.border)),content);
          return noteSurface(content,rows.background,rows.transparency,outline(rows,draft.borderNotes));
        }
        return div('margin-top:3px' + noteColor + accentBorder(draft.borderNotes, rows.stroke(rows.border), '4px'),
          (rows.showText ? (style === 'console' ? '&gt; ' : '• ') : '') + text);
      }).join('');
      // Centre the copy inside the selected width. Shrink-wrapping the surface
      // itself leaves a small patch of colour in the middle of a shaded section.
      if ((cinema || (ticket && rows.align === 'left')) && notes && rows.width === 100 && rows.position === 'center') {
        notes = div('display:table;max-width:100%;margin-left:auto;margin-right:auto',notes);
      }
      if (wrapCopy && !cinema && rows.showText && notes) notes = nameField(notes,draft.notes);
      if (notes && fillNotes) {
        const padding = rows.padding ?? (cinema ? 12 : 6);
        const filmEdges = cinema && group.visible && group.shade && !draft.borderSection &&
          !draft.borderNotes && !rows.shade && rows.transparency === 0 && rows.background !== bg;
        const edges = filmEdges ? ';border-left:6px dotted ' + bg + ';border-right:6px dotted ' + bg : '';
        notes = surface(notes,rows,'padding:' + padding + 'px' + edges,false);
      } else if (notes && rows.padding !== null) notes = div('padding:' + rows.padding + 'px',notes);
      const listGap = rows.gap ?? (cinema && group.visible && draft.heading ? 12 : 0);
      if (notes && listGap) notes = div('margin-top:' + listGap + 'px',notes);
      notes = rows.wrap(notes);
      const headingStyle = ticket ? 'font-family:monospace;' : airwaves ? 'font-family:monospace;letter-spacing:2px;' : cinema ? 'text-transform:uppercase;letter-spacing:2px;' : ocean ? 'font-family:serif;' : '';
      const heading = group.visible && draft.heading ? div(headingStyle + 'font-weight:bold;color:' + group.text + group.textStyle(group.text),copy(group,draft.heading)) : '';
      const groupGap = 'margin-top:' + (group.gap ?? (style === 'ledger' || inverse ? 14 : 16)) + 'px';
      let sectionStyle = groupGap + ';padding-top:10px;border-top:1px solid ' + panel;
      if (style === 'ledger' || inverse) sectionStyle = groupGap;
      if (style === 'lodge') sectionStyle = groupGap + ';padding-left:12px;border-left:3px solid ' + accent;
      sectionStyle += accentBorder(draft.borderSection, group.stroke(group.border), group.padding === null ? '8px' : '');
      if (group.padding !== null) sectionStyle += ';padding:' + group.padding + 'px';
      const panelSection = style === 'center' || style === 'timetable';
      let section = heading + notes;
      if (section && group.visible) {
        if (cinema && group.transparency === 0 && !group.shade && !draft.borderSection) {
          // Recessed sprocket holes use the palette background, with no extra image.
          const perforation = '6px dotted ' + bg;
          if (premiere) section = div('border-top:3px double ' + group.border + ';border-bottom:3px double ' + group.border +
            ';margin-left:5px;margin-right:5px;padding:10px 0',section);
          section = div('border-left:' + perforation + ';border-right:' + perforation + (premiere ? '' : ';padding:6px 4px'),section);
        }
        // Keep the border inside the selected width, even on a full-width poster.
        if (group.shade || ((cafe || premiere || ticket) && draft.borderSection) || (!panelSection && group.transparency < 100)) {
          section = div(groupGap + ';' + group.widthCSS,
            surface(section,group,'padding:' + (group.padding ?? 10) + 'px',draft.borderSection));
        } else if (panelSection) {
          section = sectionSurface(section,group.background,group.transparency,group,outline(group,draft.borderSection));
        } else section = group.wrap(div(sectionStyle,section));
      }
      return section;
    }
    const sections = sectionsOf(draft).map(item => renderSection({...item,palette:draft.palette,
      ...(postcard ? {postcard:draft.postcard,backgroundTransparency:draft.backgroundTransparency} : {}),
      backgroundArtwork:ticket || landscape ? draft.backgroundArtwork : illustration,premiereGold:draft.premiereGold,airwaves,
      welcomeBackground:cafe || postcard || airwaves || ticket || landscape ? draft.welcomeBackground : undefined}));
    const footerStyle = (premiere || ocean ? 'font-family:serif;' : '') + (postcard ? 'color:' : 'font-style:italic;color:') + foot.text + foot.textStyle(foot.text);
    const footerGap = 'margin-top:' + (foot.gap ?? 14) + 'px';
    const footerPadding = overlay && foot.padding === null && foot.shade ? '21px 8px 5px' : (foot.padding ?? 6) + 'px';
    const footerBlock = foot.visible && draft.footer ? foot.wrap(foot.transparency < 100
      ? div(footerGap,surface(copy(foot,draft.footer),foot,'padding:' + footerPadding + ';' + footerStyle,draft.borderFooter))
      : div(footerGap + ';' + footerStyle + accentBorder(draft.borderFooter,foot.stroke(foot.border),foot.padding === null ? '6px' : '') +
        (foot.padding === null ? '' : ';padding:' + foot.padding + 'px'),copy(foot,draft.footer))) : '';
    const border = style === 'lounge' ? 'border-top:4px solid ' + accent : 'border:1px solid ' + panel;
    const scenic = templateArt.has(illustration);
    let shadow = textShadow(template, draft);
    if (shadow === 'auto') {
      shadow = contrastShadow(message.text);
    }
    const withShadow = content => !content || shadow === 'off' ? content :
      '<div class="TEXTSHADOW' + shadow.toUpperCase() + '">' + content + '</div>';
    // Only a trailing footer belongs in the bottom-aligned chat cell.
    const order = blockOrder(draft,sections.length);
    const signoff = order[order.length-1] === 'footer' ? (order.pop(),footerBlock) : '';
    const blocks = {header,body:intro,footer:footerBlock,streams:radio ? radioLinks(draft) : '',...sections};
    // Keep the panorama behind the opening text, ahead of the first notes.
    const firstNotes = order.findIndex(key => typeof key === 'number');
    const splitAt = firstNotes < 0 ? order.length : firstNotes;
    const greeting = order.slice(0,splitAt).map(key => blocks[key]).join('');
    const section = order.slice(splitAt).map(key => blocks[key]).join('');
    const body = scenic
      ? '<div class="POSITIONRELATIVE">' +
        artworkImage(illustration, bg, accent, panel, tint, draft, true) +
        '<div class="POSITIONRELATIVE" style="padding-bottom:42%;color:' + ink + '">' +
        withShadow(cinema && greeting ? div('padding-bottom:12px',greeting) : greeting) + '</div></div>' + withShadow(section)
      : greeting + section;
    const content = scenic ? body + withShadow(signoff) : withShadow(body + signoff);
    const surfaceStyle = 'background-color:' + bg + ';color:' + ink + ';font-family:' + (enchanted ? 'serif' : font) + ';font-size:14px;font-weight:normal;line-height:1.5;text-align:' + align + ';';
    const ratio = welcomeRatio(draft);
    const widthStyle = width === 100 ? '' : 'width:' + width + '%;margin-left:auto;margin-right:auto;';
    if (cafe) return cafeMenu(draft,forChat,surfaceStyle,widthStyle,ratio,content,
      artworkImage('cafe',bg,accent,panel,tint,draft,false,forChat));
    if (postcard || active || illustration !== 'none' || ratio > 0) {
      const root = '<div class="POSITIONRELATIVE" style="' + surfaceStyle + 'padding:0;overflow:hidden;' + widthStyle + border + css + '">';
      const landscapeChat = forChat && landscape && (lantern || template.id === 'autumn' || template.id === 'aurora');
      const posterChat = forChat && (postcard || posterCopy);
      const picture = illustration !== 'none' && !scenic ? artworkImage(illustration, bg, accent, panel, tint, draft, false, landscapeChat || posterChat) : imageLayer;
      const frame = root + picture;
      const percent = ratio > 0 ? Number((100 / ratio).toFixed(6)) : 0;
      const poster = copy => div('padding:14% 15% 20%;text-align:center;font-family:arial;font-size:14px;color:' + ink,
        div('max-width:422px;margin-left:auto;margin-right:auto;padding:10px 0',copy));
      const bloom = draft.springBloom && template.id === 'landscape' && illustration === 'landscape-bloom-902';
      const studio = radio && illustration === 'radio-airwaves-902';
      const fullPoster = studio || (illustratedPoster && illustration === template.art);
      if (mandala2 && (illustration === 'mandala2' || illustration === 'none')) {
        // Only the artwork row expands to meet a target ratio. All copy
        // follows it in reading order on its own high-contrast ground.
        const tableWidth=forChat ? ' width="100%"' : '';
        const space=picture ? div('min-height:184px',div('padding-bottom:'+(ratio>2 ? 35 : 48)+'%;font-size:1px;line-height:0','&nbsp;')) : '';
        const art=picture ? '<tr><td class="POSITIONRELATIVE" style="height:100%;padding:0;font-size:1px;line-height:0">'+picture+space+'</td></tr>' : '';
        const message=content ? '<tr><td style="'+surfaceStyle+'height:1px;padding:0 6px">'+div('width:0;min-width:100%;overflow:auto',content)+'</td></tr>' : '';
        const rows='<table class="POSITIONRELATIVE"'+tableWidth+' cellspacing="0" cellpadding="0" style="'+spanningTableStyle+
          '"><tbody>'+art+message+'</tbody></table>';
        return root+chatFrame(percent,0,rows,'mandala2',forChat)+'</div>';
      }
      if (lanternSky) {
        // The right-hand lamp cords and moon frame a column to their left.
        // CHAT strips the positioning and the picture but keeps HTML widths.
        const fill = forChat ? ' width="100%"' : '';
        const sky = div('margin-left:10%;width:44%',div('width:0;min-width:100%;overflow:auto',withShadow(greeting)));
        const rows = '<table class="POSITIONRELATIVE"' + fill +
          ' cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody>' +
          '<tr><td style="height:44%;vertical-align:middle;padding:12px 0 0;color:' + ink + ';text-align:center;font-family:serif;font-size:14px;line-height:1.3">' +
          sky + '</td></tr><tr><td style="height:56%;padding:0">' +
          div('min-height:190px',div('padding-bottom:25%;font-size:1px;line-height:0','&nbsp;')) + '</td></tr></tbody></table>';
        return frame + chatFrame(percent,0,rows,template.id,forChat) + '</div>';
      }
      if (stained && illustration==='stained') {
        // Keep the picture in its own row, including on very long greetings.
        // A narrow room should still show the individual feathers and petals.
        const spacing=div('min-height:144px',div('padding-bottom:39%;font-size:1px;line-height:0','&nbsp;'));
        const lower=/\$(?:nick|channel)/i.test(draft.title)&&!draft.body&&!draft.footer?'0':'12px';
        const panel='<table class="POSITIONRELATIVE"'+(forChat?' width="100%"':'')+' cellspacing="0" cellpadding="0" style="'+spanningTableStyle+'"><tbody>'+
          '<tr><td class="POSITIONRELATIVE" style="height:100%;padding:0">'+picture+spacing+'</td></tr>'+
          '<tr><td style="'+surfaceStyle+'height:1px;padding:0">'+div('width:0;min-width:100%',div('padding:12px 10px '+lower,content))+'</td></tr></tbody></table>';
        return root+chatFrame(percent||62.5,0,panel,'stained',forChat)+'</div>';
      }
      if (clockwork) {
        const illustrated = illustration === 'clockwork';
        const divider = illustrated && header && intro && order.indexOf('header')+1 === order.indexOf('body')
          ? clockworkDivider(draft,bg,accent,tint) : '';
        const copy = order.map(key => (key === 'body' ? divider : '') + blocks[key]).join('') + signoff;
        return frame + clockworkPlaque(draft,illustrated,bg,ink,accent,tint,percent,withShadow(copy),forChat) + '</div>';
      }
      if (enchanted) {
        // Put only the opening lines in the clearing. Paragraphs, notes and a
        // trailing footer have the entire width below the roots. Respect moves.
        const opening = [];
        const rest = [];
        for (const key of order) {
          if (!blocks[key]) continue;
          const fits = key === 'header' ? gladeHeader : key === 'body' && gladeBody;
          if (!rest.length && fits) opening.push(blocks[key]);
          else rest.push(blocks[key]);
        }
        const ornament = opening.length === 2 && picture ? enchantedSprig(bg) : '';
        const inset = picture ? 'margin-left:6%;width:42%;min-width:132px' : 'padding:0 8px';
        const words = opening.length ? div('width:0;min-width:100%',div(inset,withShadow(opening.join(ornament)))) : '';
        const notes = rest.join('') + signoff;
        const chatWidth = forChat ? ' width="100%"' : '';
        const row = (style,content) => '<tr><td class="POSITIONRELATIVE" style="font-family:serif;font-size:14px;color:' + ink +
          ';line-height:1.4;text-align:center;' + style + '">' + content + '</td></tr>';
        const space = picture && !words ? div('min-height:184px;font-size:1px;line-height:0;padding-bottom:35%','&nbsp;') :
          '<div class="POSITIONRELATIVE" style="padding:' + (picture ? '68px 0 106px' : '12px 0') + '">' + words + '</div>';
        const rows = '<table class="POSITIONRELATIVE"' + chatWidth +
          ' cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody>' +
          row('height:100%;padding:0;vertical-align:middle',picture + space) +
          (notes ? row('height:1px;padding:8px',div('width:0;min-width:100%',withShadow(notes))) : '') + '</tbody></table>';
        return root + chatFrame(percent || 56.25,0,rows,'enchanted',forChat) + '</div>';
      }
      if (postcard) return postcardWelcome(draft,frame,illustration === 'postcard',percent,content,ink,posterChat);
      if (ticket || landscape) {
        // Only the landscape takes the spare height. Keep a leading
        // header above the picture and the rest in the chosen order.
        const firstHeader = landscape && order[0] === 'header';
        const above = landscape ? (firstHeader ? header : '') : greeting;
        const below = (landscape ? order.slice(firstHeader ? 1 : 0).map(key => blocks[key]).join('') : section) + signoff;
        // Remove the text's intrinsic width from auto table layout. RICH drops
        // table-layout:fixed, but keeps min-width when resolving the final size.
        const edge = (copy,padding) => copy ? '<tr><td style="' + surfaceStyle + 'height:1px;padding:' +
          padding + '">' + div('width:0;min-width:100%;overflow:auto',withShadow(copy)) + '</td></tr>' : '';
        const height = landscape ? 45 : ratio > 2 ? 32 : ratio > 1.7 ? 36 : 40;
        const space = picture ? div(landscape ? 'min-height:184px' : 'min-height:164px',div('padding-bottom:' + height +
          '%;font-size:1px;line-height:0','&nbsp;')) : '&nbsp;';
        // Start in the second half of chatFrame and span the full frame, so
        // the first cell can track even one-pixel changes to the ratio height.
        const rows = '<table class="POSITIONRELATIVE"' + (landscapeChat ? ' width="100%"' : '') +
          ' cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody>' +
          edge(above,'11px 6px 0') +
          '<tr><td class="POSITIONRELATIVE" style="height:100%;padding:0;font-size:1px;line-height:0">' +
          picture + space + '</td></tr>' + edge(below,landscape ? '0 6px' : '0 14px 10px') + '</tbody></table>';
        return root + chatFrame(percent,0,rows,template.id,landscapeChat) + '</div>';
      }
      if (overlay && !forChat) {
        // One illustration covers the entire frame. Only the middle row stretches,
        // leaving the two edges in normal flow when optional text wraps.
        const visible = order.map(key => blocks[key]).filter(Boolean);
        const middle = Math.ceil(visible.length / 2);
        const top = visible.slice(0,middle).join('');
        const bottom = visible.slice(middle).join('') + signoff;
        const edge = copy => copy ? '<tr><td style="height:1px;padding:0;color:' + ink +
          ';text-align:center;font-family:arial;font-size:14px;line-height:1.5">' + withShadow(copy) + '</td></tr>' : '';
        const hasCopy = intro || sections.some(Boolean);
        const space = '<div style="min-height:' + (hasCopy ? 220 : 160) + 'px;font-size:0;line-height:0">' +
          (hasCopy ? div('padding-bottom:50%','&nbsp;') : '&nbsp;') + '</div>';
        const rows = '<table class="POSITIONRELATIVE" cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody>' +
          edge(top) + '<tr><td style="height:100%;padding:0">' + space + '</td></tr>' + edge(bottom) +
          '</tbody></table>';
        return frame + chatFrame(percent || 55,0,rows,template.id) + '</div>';
      }
      if ((bloom || fullPoster) && !forChat) {
        // Only the picture stretches to fill a taller ratio. Long messages grow below it.
        const top = order[0] === 'header' ? header : '';
        const bottom = order.slice(top ? 1 : 0).map(key => blocks[key]).join('') + signoff;
        const sceneHeight = studio ? 32 : fullPoster ? (ratio > 1 ? 35 : 50) : 40;
        const spanFrame = glass || mandala;
        const spacer = div('padding-bottom:' + sceneHeight + '%;font-size:' + (spanFrame ? '1px' : '0') + ';line-height:0','&nbsp;');
        const space = studio ? div('min-height:140px',spacer) : spacer;
        if (!percent) return root + withShadow(top) + '<div class="POSITIONRELATIVE" style="min-height:' + (studio ? 140 : fullPoster ? 230 : 180) + 'px">' +
          picture + space + '</div>' + withShadow(bottom) + '</div>';
        const row = copy => copy ? '<tr><td style="' + surfaceStyle + 'height:1px;padding:0">' + withShadow(copy) + '</td></tr>' : '';
        // The picture table starts in the second half of the ratio row. Span
        // both halves so even a one-pixel resize updates the WebView spacer.
        const table = spanFrame ? ' class="POSITIONRELATIVE"' : '';
        const span = spanFrame ? spanningTableStyle : 'width:100%;height:100%;table-layout:fixed;border-spacing:0';
        const panelRows = '<table' + table + (studio || spanFrame ? ' cellspacing="0" cellpadding="0"' : '') + ' style="' + span + '"><tbody>' +
          row(top) + '<tr><td class="POSITIONRELATIVE" style="padding:0;height:100%">' + picture + space +
          '</td></tr>' + row(bottom) + '</tbody></table>';
        return root + chatFrame(percent,0,panelRows,studio || spanFrame ? template.id : null) + '</div>';
      }
      if (premiere && !forChat) {
        // Match the width-based reel and skyline. A taller frame centres the
        // reading area. The spacer cell sets a minimum without clipping long copy.
        if (!percent) return frame + '<div class="POSITIONRELATIVE">' + poster(content) + '</div></div>';
        const rows = '<table class="POSITIONRELATIVE" cellspacing="0" cellpadding="0" style="' + spanningTableStyle + '"><tbody><tr>' +
          '<td style="padding:0;vertical-align:middle">' + poster(content) + '</td></tr></tbody></table>';
        return frame + chatFrame(percent,0,rows,template.id) + '</div>';
      }
      if (forChat && (ratio > 0 || premiere)) {
        // Filetopia's quirks-mode WebView resets inherited color at each table.
        // Set the palette ink inside the innermost cell, with or without a footer.
        const cinemaStyle = cinema ? ';font-family:arial;font-size:14px;text-align:center' : '';
        const chatBody = premiere ? poster(withShadow(body)) :
          body && div('color:' + ink + cinemaStyle, scenic ? body : withShadow(body));
        // Chat pins its sign-off below the picture. Keep it legible on clients
        // which retain the SVG as well as those which strip it.
        const footerStyle = 'color:' + ink + cinemaStyle + (premiere ? ';background-color:' + bg : '');
        const footer = withShadow(cinema && signoff ? div(footerStyle,signoff) : signoff);
        if (!percent) return frame + '<div class="POSITIONRELATIVE" style="padding:18px">' + chatBody + footer + '</div></div>';
        const rows = footer
          ? '<table style="width:100%;height:100%;table-layout:fixed;border-spacing:0"><tbody>' +
            '<tr><td style="height:100%;vertical-align:top;padding:0">' + (chatBody || '&nbsp;') + '</td></tr>' +
            '<tr style="height:1px"><td style="vertical-align:bottom;padding:0">' + footer + '</td></tr></tbody></table>'
          : chatBody;
        if (posterChat) {
          const span = '<div class="POSITIONRELATIVE" style="right:100%;width:200%">' +
            div('padding:18px',rows) + '</div>';
          return frame + chatFrame(percent,0,span,template.id,true) + '</div>';
        }
        return frame + chatFrame(percent, 18, rows) + '</div>';
      }
      // Filetopia removes empty divs during sanitization, including the ratio spacer.
      const spacer = ratio > 0 ? '<div style="float:left;width:0;height:0;padding-bottom:' + percent + '%;line-height:0;font-size:0">&nbsp;</div>' : '';
      return frame + spacer + '<div class="POSITIONRELATIVE" style="padding:18px">' + content + '</div></div>';
    }
    return div(surfaceStyle + 'padding:18px;' + border + widthStyle, content);
  }

  function sampleNames(html) {
    return html.replace(/\$nick/gi,'Guest').replace(/\$channel/gi,'The Lounge');
  }

  const utf8 = new TextEncoder();
  // Count both wrappers, including their other embedded images and the
  // chat sample's expanded names. Four Base64 characters hold three bytes.
  // Keep 1,500 bytes free for edits and changes during client cleaning.
  function butterflyBudget(room,chat) {
    const used=Math.max(room.length,chat.length,utf8.encode(room).length,utf8.encode(chat).length);
    return 3*Math.floor((htmlLimit-1500-used)/4);
  }

  function composeWelcome(template,draft,forChat=false) {
    const render=chat=>welcomeMarkup(template,chat?{...draft,welcomeWidth:100}:draft,chat);
    const html=render(forChat);
    const slot='<img src="'+valePrefix+'"';
    if (selectedArtwork(template,draft)!=='wings-vale' || !html.includes(slot)) return {html};
    const room=forChat?render(false):html;
    const chat=sampleNames(forChat?html:render(true));
    const [,bg,accent,,panel]=welcomePalette(draft);
    const {svg,count,capacity}=butterflyVale(bg,accent,panel,draft.butterfly,butterflyBudget(room,chat));
    return {html:html.replace(slot,'<img src="'+valePrefix+btoa(svg)+'"'),count,capacity};
  }

  function generate(template, draft, forChat = false) {
    return composeWelcome(template,draft,forChat).html;
  }

  function generateChat(template, draft) {
    return sampleNames(generate(template,draft,true));
  }

  // Filetopia 904 RICH serializes compact CSS as "key: value;" with a
  // space between declarations. Budget two bytes per declaration without
  // relying on the cleaner discarding styles. A literal NBSP (2 UTF-8 bytes)
  // becomes &nbsp; (6 bytes). Only inspect generated tags for inline CSS.
  function cleaningReserve(html) {
    // RICH escapes C0 controls as hex references (e.g. &#xb; or &#x1f;).
    // It drops NUL and leaves tabs, line feeds and carriage returns alone.
    let extra = 4 * (html.match(/[\u0001-\u0008\u000b\u000c\u000e\u000f\u00a0]/g) || []).length;
    extra += 5 * (html.match(/[\u0010-\u001f]/g) || []).length;
    for (const tag of html.matchAll(/<[a-z][^>]*>/gi)) {
      const style = tag[0].match(/ style="([^"]*)"/i);
      if (style) extra += 2 * (style[1].match(/:/g) || []).length;
    }
    return extra;
  }

  function measure(html) {
    // Utils.stripHTML treats entities as source text, except for nonbreaking spaces.
    const stripped = html.replaceAll('<div>', '\r\n').replace(/<style(.+?)<\/style>/g,'')
      .replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/\u200b/g,'');
    const size = { html:html.length, bytes:utf8.encode(html).length, text:stripped.length, emoticons:(html.match(/\/emoticons\//g) || []).length };
    const reserve = cleaningReserve(html);
    if (reserve) size.cleaningReserve = reserve;
    return size;
  }

  function issues(draft, size) {
    if (draft.picture && pictureRows(draft).some(r=>r.kind==='image' && r.visible && !r.image)) return 'Replace or remove the unreadable image block.';
    if (draft.picture && draft.photo && !picturePhoto(draft.photo)) return 'Replace or remove the unreadable photo.';
    if (draft.backgroundUrl?.trim() && !imageUrl(draft.backgroundUrl)) return 'Enter a direct HTTP or HTTPS image URL supported by Filetopia, or clear the field.';
    if (draft.backgroundSvg && !svgImageSource(draft.backgroundSvg)) return 'Choose a valid SVG file or remove the imported SVG.';
    if (draft.wallpaperRatio === 'custom' && (!validWallpaperDimension(draft.customWallpaperWidth) || !validWallpaperDimension(draft.customWallpaperHeight))) {
      return 'Enter whole-number custom wallpaper dimensions between 1 and 20,000 pixels.';
    }
    const splitDraft = Object.hasOwn(draft, 'leftTextVisible') || Object.hasOwn(draft, 'rightTextVisible') ||
      Object.hasOwn(draft, 'leftEnabled') || Object.hasOwn(draft, 'rightEnabled');
    if (!splitDraft && draft.frameRatio === 'custom' &&
        (!validWallpaperDimension(draft.customFrameWidth) || !validWallpaperDimension(draft.customFrameHeight))) {
      return 'Enter whole-number frame dimensions between 1 and 20,000 pixels.';
    }
    const leftTextVisible = draft.leftTextVisible !== undefined ? draft.leftTextVisible !== false : draft.leftEnabled !== false;
    const rightTextVisible = draft.rightTextVisible !== undefined ? draft.rightTextVisible !== false : draft.rightEnabled !== false;
    const shown = area => draft[area+'Visible'] !== false && draft[area+'TextVisible'] !== false;
    const activeFields = splitDraft
      ? [shown('header') && 'label',shown('footer') && 'footer',
         leftTextVisible && shown('left') && draft.leftHeadingVisible !== false && 'title',
         leftTextVisible && shown('left') && draft.leftBodyVisible !== false && 'body',
         rightTextVisible && shown('right') && draft.rightHeadingVisible !== false && 'heading',
         rightTextVisible && shown('right') && draft.rightBodyVisible !== false && 'notes'].filter(Boolean)
      : fields.filter(key => shown(key === 'label' ? 'header' : key === 'heading' ? 'section' : key));
    const visibleText = draft.picture ? pictureFields(draft).map(item=>item.copy) : activeFields.filter(key => splitDraft || !['heading','notes'].includes(key)).map(key => draft[key]);
    if (!splitDraft) {
      for (const item of sectionsOf(draft)) {
        if (item.sectionVisible !== false && item.sectionTextVisible !== false) visibleText.push(item.heading);
        if (item.notesVisible !== false && item.notesTextVisible !== false) visibleText.push(item.notes);
      }
    }
    if (Array.isArray(draft.radioStreams)) {
      for (const [index,row] of streamsOf(draft).entries()) {
        const error = streamError(row);
        if (error) return (index ? 'DJ stream '+index : 'Room stream') + ' — ' + error;
        if (row.visible && row.url.trim()) visibleText.push(row.label.trim() || 'Listen live',row.detail);
      }
    }
    if (!visibleText.some(text => text.trim()) && !(draft.picture && pictureRows(draft).some(r=>r.kind==='image' && r.visible && r.image))) return 'Add some welcome text before exporting.';
    if (size.html > htmlLimit) return 'The welcome exceeds 60,000 units. Reduce the artwork or shorten the message.';
    if (size.bytes > htmlLimit) return 'The welcome exceeds 60,000 UTF-8 bytes. Reduce the artwork or shorten the message.';
    if (size.text > textLimit) return 'Shorten the welcome text to fit the 10,000-unit text limit.';
    if (['stained','cafe','lantern','clockwork','enchanted','postcard','mandala2'].includes(draft.backgroundArtwork) &&
        size.bytes + (size.cleaningReserve || 0) > htmlLimit) {
      return 'Filetopia formatting could push this welcome over 60,000 UTF-8 bytes. Shorten the message or simplify its formatting.';
    }
    if (size.emoticons > 100) return 'The client allows up to 100 occurrences of /emoticons/.';
    if (visibleText.some(text => /[\\`]|\$\{/.test(text))) return 'Replace backslashes, backticks, or ${ in the text. The client’s HTML editor can reinterpret them.';
    return '';
  }
  function newDraft(t, defaults = t.defaults ?? t.posterDefaults) {
    const draft = Object.fromEntries([...fields,'palette'].map(key => [key,t[key]]));
    for (const key of borderFields) draft[key] = false;
    if (t.id === 'radio') draft.radioStreams = [];
    if (t.id === 'picture') draft.picture = pictureSettings();
    draft.legacyArtwork = false;
    draft.artworkBackground = t.layout !== 'split' && !t.backgroundArtwork;
    draft.backgroundMode = 'stretch';
    draft.backgroundUrl = t.backgroundUrl || '';
    draft.backgroundSvg = '';
    draft.backgroundSvgName = '';
    draft.backgroundArtwork = artworkIds.has(t.backgroundArtwork) ? t.backgroundArtwork : 'none';
    draft.sectionTransparency = t.layout === 'timetable' ? 40 : 0;
    draft.sectionWidth = 100;
    draft.notesTransparency = 0;
    draft.welcomeHeaderTransparency = 0;
    if (t.layout === 'split') {
      draft.headerFooterLocked = false;
      draft.panesLocked = false;
      draft.fadesLocked = false;
      draft.sizesLocked = true;
      draft.leftVisible = true;
      draft.rightVisible = true;
      draft.directionsLocked = false;
      draft.leftPercent = t.leftPercent;
      draft.leftFade = 0;
      draft.rightFade = 0;
      draft.headerTransparency = 0;
      draft.footerTransparency = 0;
      draft.textSize = 14;
      draft.headerAlign = 'left';
      draft.leftAlign = 'left';
      draft.rightAlign = 'left';
      draft.footerAlign = 'left';
      draft.wallpaperRatio = ['auto','16:9','16:10','4:3','21:9','1:1','9:16','custom'].includes(t.wallpaperRatio) ? t.wallpaperRatio : 'auto';
      draft.customWallpaperWidth = 1920;
      draft.customWallpaperHeight = 1080;
      draft.backgroundImageWidth = 0;
      draft.backgroundImageHeight = 0;
      draft.adaptPaneLayout = t.adaptPaneLayout !== undefined ? t.adaptPaneLayout : true;
      draft.leftTransparency = paneTransparency(t.leftTransparency);
      draft.rightTransparency = paneTransparency(t.rightTransparency);
      draft.leftTextColor = palettes[t.palette][3];
      draft.rightTextColor = palettes[t.palette][3];
      draft.leftTextVisible = true;
      draft.rightTextVisible = true;
    } else {
      draft.frameRatio = 'auto';
      draft.customFrameWidth = 1920;
      draft.customFrameHeight = 1080;
      draft.welcomeWidth = 100;
    }
    Object.assign(draft, defaults);
    // Editing a new scene must never mutate the factory design used by its card.
    if (t.id === 'ocean' || draft.ocean || draft.backgroundArtwork === 'into-blue-902') draft.ocean = oceanSettings(draft.ocean);
    // Older saved defaults can contain just {boat:false}. Leave them intact.
    if (draft.city && Object.hasOwn(draft.city,'ferryX')) draft.city = citySettings(draft.city);
    if (draft.mandala2) draft.mandala2 = mandala2Settings(draft.mandala2);
    if (draft.mandala) draft.mandala = mandalaSettings(draft.mandala);
    if (draft.stained) draft.stained = stainedSettings(draft.stained);
    if (draft.glass) draft.glass = glassSettings(draft.glass);
    if (draft.postcard) draft.postcard = postcardSettings(draft.postcard);
    if (draft.express) draft.express = expressSettings(draft.express);
    return draft;
  }
  const sceneKeys = Object.freeze(['stained','cafe','lantern','clockwork','enchanted','city','express','ocean','aurora','garden','butterfly','autumn','postcard','glass','mandala','mandala2','equalizer']);
  return { oceanSettings,oceanWhaleLimit,cityFerryLimit,mandala2Options,mandala2Settings,mandala2Colours,shuffleMandala2,stainedPresets,stainedSettings,stainedPreset,stainedOptions,stainedGroups,stainedWindow,stainedPigments,shuffleStained,
    validPictureProject,sceneKeys,cafeSettings,cafeLettering,clockworkSettings,exchangeTemplate:id=>[...creatorTemplates,designerTemplate].find(t=>t.id===id), pictureStyle,pictureRuns,pictureTextRuns,pictureInline,pictureImage,pictureImageLayout,pictureWelcome,pictureZones,pictureFonts,pictureSettings,pictureRows,pictureRow,pictureLayout,editPictureRows,pictureFields,picturePhoto,luminance,httpUrl,lanternOptions,lanternSettings,enchantedOptions,enchantedSettings,citySettings,postcardOptions,postcardSettings,auroraOptions,auroraSettings,gardenOptions,gardenSettings,butterflyOptions,butterflySettings,shuffleButterflies,randomiseButterflies,butterflyFlightMenu,flightCounts,composeWelcome,autumnOptions,autumnSettings,expressSettings,equalizerSettings,streamsOf,streamError,welcomePalette,artworkSource,glassShapes,glassPaintShape,glassSection,glassSettings,glassPatterns,glassPalettes,glassWindow,glassTargets,mandalaSettings,mandalaColours,blockOrder,sectionsOf,selectSection,detachedTitle,elementFormat,setElementValue,singleAreas,palettes,validCustomPalette,applyPalette,templates,fields,borderFields,sliderPairs,setSliderValue,artworkGroups,archivedArtwork,upgradedArtwork,selectedArtwork,textShadow,paneFade,paneDirection,setPaneDirection,backgroundTransparency,generate,generateChat,sampleNames,measure,issues,newDraft,htmlLimit,textLimit,escapeText,imageUrl,svgImageSource,paneWidth,sectionWidth,paneTransparency,welcomeHeaderTransparency,textSize,textAlignment,imageMode,textColor,paneColor,fillKey,areaStyle,wallpaperRatio,welcomeWidth,welcomeRatio,stacksPanes,adaptivePaneWidth,paneLayout };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Welcome;
