'use strict';

// Exchange the native model, never a rendered HTML fragment or a whole workspace.
const WelcomeExchange = (() => {
  const format='filetopia-welcome', maxBytes=3000000;
  const scenes = Welcome.sceneKeys;
  function check(ok,message='Invalid welcome project. Choose a .ftwelcome template file.'){
    if(!ok)throw Error(message);
  }
  function positionWarning(draft){
    const moved=[];
    if(draft.ocean?.whaleX)moved.push('whale');
    if(draft.city?.ferryX)moved.push('ferry');
    return moved.length?'Older editors reset the '+moved.join(' and ')+(moved.length===1?' position.':' positions.'):'';
  }
  function serialize(template,draft){
    // Keep recovery records local. Only the chosen message travels in the file.
    const {previousBackground,moonNote,...design}=draft;
    // Restoring the local pane controls may initialise an empty measurement
    // cache. It is useful in a file only for the matching linked image.
    if(!design.backgroundUrl||design.backgroundImageSource!==design.backgroundUrl)delete design.backgroundImageSource;
    const text=JSON.stringify({format,version:1,template:template.id,draft:design,
      palette:design.palette.startsWith('custom-')?Welcome.palettes[design.palette]:undefined});
    check(new TextEncoder().encode(text).length<=maxBytes,'Project exceeds 3 MB. Remove unused images first.');
    return text;
  }
  function decode(file,cleanSvg){
    check(file?.format===format && file.version===1);
    check(file.template!=='picture','Freeform projects need their original editor. Your draft is unchanged.');
    const template=Welcome.templates.find(t=>t.id===file.template);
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
      if(key.endsWith('Visible'))check(typeof value==='boolean');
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
    for(const scene of scenes)if(input[scene]){
      draft[scene]=Welcome[scene+'Settings'](input[scene]);
      // Opening a project with an out-of-range offset must not silently
      // move the subject back to its factory anchor. Older files omit it.
      if(scene==='ocean'&&Object.hasOwn(input.ocean,'whaleX'))
        check(draft.ocean.whaleX===input.ocean.whaleX,'Invalid whale position. The original file is unchanged.');
      if(scene==='city'&&Object.hasOwn(input.city,'ferryX'))
        check((draft.city.ferryX??0)===input.city.ferryX,'Invalid ferry position. The original file is unchanged.');
    }
    check(!input.picture && !input.photo);
    if(input.otherSections){
      check(Array.isArray(input.otherSections) && input.otherSections.length<=500);
      draft.otherSections=input.otherSections.map(item=>{
        check(typeof item?.heading==='string' && typeof item.notes==='string');
        check(Object.entries(item).every(([key,value])=>!key.endsWith('Visible')||typeof value==='boolean'));
        return Object.fromEntries(Object.entries(item).filter(([k,v])=>
          /^(heading|borderSection|borderNotes|(?:section|notes)[a-zA-Z]*)$/.test(k) && ['boolean','string','number'].includes(typeof v)));
      });
    }
    if(template.id==='radio' && input.radioStreams?.length)draft.radioStreams=Welcome.streamsOf(input);
    if(input.blockOrder)draft.blockOrder=Welcome.blockOrder({...draft,blockOrder:input.blockOrder},Welcome.sectionsOf(draft).length);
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
      const same=id=>JSON.stringify(Welcome.palettes[id])===JSON.stringify(file.palette);
      const match=same(draft.palette)?draft.palette:Object.keys(Welcome.palettes).find(same);
      if(match)draft.palette=match;
      else{
        let n=1;
        while(Object.hasOwn(Welcome.palettes,draft.palette))draft.palette='custom-'+n++;
        palette=file.palette;
      }
    }else check(Object.hasOwn(Welcome.palettes,draft.palette));
    return {template,draft,palette};
  }

  return {serialize,decode,maxBytes,positionWarning};
})();
if(typeof module!=='undefined')module.exports=WelcomeExchange;
