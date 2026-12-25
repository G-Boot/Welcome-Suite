'use strict';

// Exchange the native model, never a rendered HTML fragment or a whole workspace.
const WelcomeExchange = (() => {
  const format='filetopia-welcome', maxBytes=3000000;
  const scenes=['city','express','aurora','garden','butterfly','autumn','glass','mandala','equalizer'];
  function check(ok,message='Invalid welcome project. Choose a .ftwelcome file saved by Creator or Designer.'){
    if(!ok)throw Error(message);
  }
  function serialize(template,draft){
    // A displaced background is a local recovery record, not part of the design.
    const {previousBackground,...design}=draft;
    if(design.backgroundImageSource!==design.backgroundUrl)delete design.backgroundImageSource;
    const text=JSON.stringify({format,version:1,template:template.id,draft:design,
      palette:design.palette.startsWith('custom-')?Welcome.palettes[design.palette]:undefined});
    check(new TextEncoder().encode(text).length<=maxBytes,'Project exceeds 3 MB. Remove unused images first.');
    return text;
  }
  function decode(file,cleanSvg){
    check(file?.format===format && file.version===1);
    const template=Welcome.exchangeTemplate(file.template);
    check(template,'This template is unavailable in this build. Open it in a build with the matching library.');
    const input=file.draft;
    check(input && Welcome.fields.every(k=>typeof input[k]==='string') && typeof input.palette==='string');
    const draft=Welcome.newDraft(template);
    // Optional factory styles can be cleared by the author.
    for(const key of Object.keys(draft))if(!Object.hasOwn(input,key)&&
      /^(header|footer|title|body|section|notes|left|right)[A-Z]/.test(key))delete draft[key];
    // Admit only model fields. In particular no supplied HTML, executable keys or
    // unvalidated objects can be copied into the editor or the preview.
    for(const [key,value] of Object.entries(input)){
      if(!Object.hasOwn(draft,key) && !/^(?:header|title|body|section|notes|footer|border|left|right)[A-Z][a-zA-Z]*$/.test(key) &&
        !['textShadow','welcomeBackground','backgroundTransparency','focusX','focusY','pictureCover','activeSection',
          'noSections','shadeDirection','backgroundImageSource','springBloom','textAlign','cityShadeVersion','premiereGold','oceanOverlay','airwaves'].includes(key))continue;
      if(scenes.includes(key)||['picture','radioStreams'].includes(key))continue;
      if(value===null){check(typeof draft[key]!=='string');delete draft[key];continue;}
      check(['number','string','boolean'].includes(typeof value));
      if(typeof draft[key]==='string')check(typeof value==='string');
      if(typeof value==='number')check(Number.isFinite(value));
      draft[key]=value;
    }
    if(input.editorNames){
      draft.editorNames={};
      for(const key of ['header','body','streams','footer']){
        if(typeof input.editorNames[key]==='string')draft.editorNames[key]=input.editorNames[key].slice(0,100);
      }
    }
    for(const scene of scenes)if(input[scene])draft[scene]=Welcome[scene+'Settings'](input[scene]);
    if(template.id==='picture'){
      check(Array.isArray(input.picture?.rows) && input.picture.rows.length<=500);
      check(Number.isInteger(input.picture.active)&&input.picture.active>=0&&input.picture.active<input.picture.rows.length);
      check(input.picture.rows.filter(row=>row?.kind==='header').length===1&&input.picture.rows.filter(row=>row?.kind==='footer').length===1);
      draft.picture=Welcome.pictureSettings(input.picture);
      check(draft.picture.rows.length===input.picture.rows.length &&
        draft.picture.rows.every((r,i)=>r.kind===input.picture.rows[i]?.kind && (r.kind!=='image'||r.image)));
      if(input.photo){
        draft.photo=Welcome.picturePhoto(input.photo);
        check(draft.photo && !draft.backgroundSvg && !draft.backgroundUrl && draft.backgroundArtwork==='none');
      }
    }else{
      check(!input.picture && !input.photo);
      if(input.otherSections){
        check(Array.isArray(input.otherSections) && input.otherSections.length<=500);
        draft.otherSections=input.otherSections.map(item=>{
          check(typeof item?.heading==='string' && typeof item.notes==='string');
          return Object.fromEntries(Object.entries(item).filter(([k,v])=>
            /^(heading|borderSection|borderNotes|(?:section|notes)[a-zA-Z]*)$/.test(k) && ['boolean','string','number'].includes(typeof v)));
        });
      }
      if(template.id==='radio' && input.radioStreams?.length)draft.radioStreams=Welcome.streamsOf(input);
      if(input.blockOrder)draft.blockOrder=Welcome.blockOrder({...draft,blockOrder:input.blockOrder},Welcome.sectionsOf(draft).length);
    }
    if(draft.backgroundSvg){
      check(Welcome.svgImageSource(draft.backgroundSvg));
      draft.backgroundSvg=cleanSvg(draft.backgroundSvg);
    }
    if(draft.backgroundUrl?.trim())check(Welcome.imageUrl(draft.backgroundUrl),'Unsupported image URL.');
    check(draft.backgroundArtwork==='none'||Welcome.artworkGroups.some(g=>g.options.some(o=>o.id===draft.backgroundArtwork)),
      'This project needs artwork missing from this build.');
    let palette;
    if(draft.palette.startsWith('custom-')){
      check(Welcome.validCustomPalette(draft.palette,file.palette));
      const match=Object.keys(Welcome.palettes).find(id=>JSON.stringify(Welcome.palettes[id])===JSON.stringify(file.palette));
      if(match)draft.palette=match;
      else{
        let n=1;
        while(Object.hasOwn(Welcome.palettes,draft.palette))draft.palette='custom-'+n++;
        palette=file.palette;
      }
    }else check(Object.hasOwn(Welcome.palettes,draft.palette));
    return {template,draft,palette};
  }

  // Conversion is opt-in. The default exchange editor preserves the native
  // renderer even for layouts with no direct canvas equivalent.
  function canvasCopy(template,source){
    const d=Welcome.newDraft(Welcome.exchangeTemplate('picture'));
    Welcome.applyPalette(d,source.palette);
    for(const key of Object.keys(source)){
      if(/^(header|footer|borderHeader|borderFooter|background)/.test(key)||scenes.includes(key)||
         ['label','welcomeBackground','textShadow'].includes(key))d[key]=source[key];
    }
    d.backgroundArtwork=Welcome.selectedArtwork(template,source);
    d.backgroundTransparency=Welcome.backgroundTransparency(template,source);
    d.wallpaperRatio=source.wallpaperRatio||source.frameRatio||'auto';
    d.customWallpaperWidth=source.customWallpaperWidth||source.customFrameWidth||1920;
    d.customWallpaperHeight=source.customWallpaperHeight||source.customFrameHeight||1080;
    const rows=[], add=(kind,zone,name,data)=>rows.push({...Welcome.pictureRow(kind,zone),name,data});
    const sections=Welcome.sectionsOf(source);
    if(template.layout==='split'){
      add('header','top','Header');
      add('pair','middle','Panes',source);
      add('footer','bottom','Footer');
    }else{
      for(const key of Welcome.blockOrder(source,sections.length)){
        if(key==='header'||key==='footer'){add(key,key==='header'?'top':'bottom','');continue;}
        if(key==='streams')continue;
        const main=key==='body', item=main?source:sections[key];
        if(main&&!source.title&&!source.body&&sections.some(s=>s.heading||s.notes))continue;
        if(!main&&!item.heading&&!item.notes)continue;
        const title=main?'title':'section',body=main?'body':'notes';
        const style=Welcome.areaStyle(template,{...source,...item},body);
        const head=Welcome.areaStyle(template,{...source,...item},title);
        add('text','middle',main?'Welcome':'Section '+(key+1),{
          title:main?source.title:item.heading,body:main?source.body:item.notes,
          leftHeadingColor:head.text,leftTextColor:style.text,leftAlign:style.align,leftHeadingAlign:head.align,
          leftShadow:'auto',leftHeadingShadow:'auto',
          leftHeadingSize:head.size,leftSize:Math.min(24,style.size),leftPadding:style.padding??6,
          leftHeadingVisible:head.visible&&head.showText,leftBodyVisible:style.visible&&style.showText,
          leftBackgroundColor:style.background,leftTransparency:Math.min(40,style.transparency),leftFade:style.fade,
          leftDirection:style.edge
        });
      }
    }
    Welcome.editPictureRows(d,rows,rows.find(r=>r.data));
    return d;
  }
  return {serialize,decode,canvasCopy,maxBytes};
})();
if(typeof module!=='undefined')module.exports=WelcomeExchange;
