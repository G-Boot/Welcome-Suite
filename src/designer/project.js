'use strict';

// Read old drafts and editable projects using the same stable picture ID.
const DesignerProject = (() => {
  const format = 'filetopia-welcome-designer';

  function restoreDraft(draft) {
    draft.picture = Welcome.pictureSettings(draft.picture);
    if (draft.photo) {
      const p = Welcome.picturePhoto(draft.photo);
      if (!p || draft.backgroundUrl?.trim() || draft.backgroundSvg || draft.backgroundArtwork !== 'none') delete draft.photo;
      else draft.photo = p;
    }
  }

  function restoreBlocks(blocks) {
    return blocks.slice(0,24).flatMap(item => {
      const rows = [Welcome.pictureRow('header'),item,Welcome.pictureRow('footer')];
      const block = Welcome.pictureSettings({active:0,rows}).rows[1];
      return block?.kind===item?.kind && (!item.image || block.image) ? [block] : [];
    });
  }

  function serialize(draft) {
    return JSON.stringify({format,version:1,draft,palette:Welcome.palettes[draft.palette]});
  }

  // Project files are untrusted. Only restore the Welcome Designer model and
  // validate images and links again before allowing the draft to render.
  async function read(file, {customPalettes, sanitizeSvg, svgDataUrl, confirmLink}) {
    const {newDraft,fields,palettes} = Welcome;
    const input=file?.draft;
    if(![format,'filetopia-picture'].includes(file?.format)||file.version!==1||!input?.picture ||
       !fields.every(k=>typeof input[k]==='string') || !Array.isArray(input.picture.rows))return null;
    const d=newDraft(Welcome.templates[0]);
    for(const [k,v] of Object.entries(input)){
      if(!Object.hasOwn(d,k)&&!/^(left|right|header|footer|border)[A-Z][A-Za-z]*$/.test(k)&&
         !['welcomeBackground','focusX','focusY','pictureCover','backgroundTransparency'].includes(k))continue;
      if(typeof d[k]==='string'&&typeof v!=='string')return null;
      if(['string','number','boolean'].includes(typeof v))d[k]=v;
    }
    d.picture=Welcome.pictureSettings(input.picture);
    if(d.picture.rows.length!==input.picture.rows.length||
       d.picture.rows.some((r,i)=>r.kind!==input.picture.rows[i]?.kind||r.kind==='image'&&!r.image))return null;
    for(const scene of ['glass','mandala','city','aurora','butterfly','express','garden','autumn','equalizer']){
      if(input[scene])d[scene]=Welcome[scene+'Settings'](input[scene]);
    }
    if(d.backgroundSvg) {
      if(!Welcome.svgImageSource(d.backgroundSvg))return null;
      d.backgroundSvg=svgDataUrl(sanitizeSvg(new TextDecoder().decode(Uint8Array.from(atob(d.backgroundSvg.split(',')[1]),c=>c.charCodeAt(0)))));
    }
    if(input.photo){
      d.photo=Welcome.picturePhoto(input.photo);
      if(!d.photo)return null;
    }
    if(d.backgroundUrl){
      const href=Welcome.imageUrl(d.backgroundUrl);
      if(!href)return null;
      // Cancellation is distinct from an invalid file. No palette has been imported yet.
      if(!await confirmLink(new URL(href).origin))return undefined;
    }
    if(d.palette.startsWith('custom-')){
      if(!Welcome.validCustomPalette(d.palette,file.palette))return null;
      // Two devices can both have a different custom-1. Reuse a matching
      // palette or allocate a fresh ID without recolouring any other draft.
      const match=Object.keys(customPalettes).find(id=>JSON.stringify(customPalettes[id])===JSON.stringify(file.palette));
      if(match)d.palette=match;
      else{
        let n=1;
        while(Object.hasOwn(palettes,d.palette))d.palette='custom-'+n++;
        customPalettes[d.palette]=palettes[d.palette]=file.palette;
      }
    }else if(!Object.hasOwn(palettes,d.palette))return null;
    restoreDraft(d);
    return d;
  }

  return {restoreDraft,restoreBlocks,read,serialize};
})();
