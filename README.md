# Filetopia Welcome Suite

Create room welcomes for Filetopia FX. Start from an illustrated template in **Welcome Creator** or arrange text, photos and layers in **Welcome Designer**. Exchange editable designs between the two with a `.ftwelcome` file.

## Open an editor

Extract the ZIP first if you downloaded one. Open either HTML file from the table below in your browser. Each page works offline without a server or a build step. The Linux launchers also need an installed Filetopia FX runtime and libraries.

| Application | Browser | Linux with Filetopia FX 904 |
|---|---|---|
| **Welcome Creator** · 10 templates, palettes and SVG artwork | [Open Creator](dist/index.html) | `"./dist/Welcome Creator FX"` |
| **Welcome Designer** · free placement, photos, rich text and layers | [Open Designer](dist/welcome-designer.html) | `"./dist/Welcome Designer FX"` |

Run the [FX launchers](fx/README.md) from the project directory. They read the installed runtime and libraries without changing Filetopia. Neither launcher connects to a room. Both applications work offline with bundled or embedded artwork.

The apps keep separate drafts, defaults, saved colours and preview settings. Each app reads its own designs from the earlier combined workspace when it has no saved workspace yet. This works in the same browser and storage location. The original data remains intact. For another device, transfer Designer work using an editable project.

## Develop and integrate

Use [main](https://github.com/G-Boot/Welcome-Suite/tree/main) for the agreed build and [development](https://github.com/G-Boot/Welcome-Suite/tree/development) for ongoing work. See [Contributing](CONTRIBUTING.md) for pull requests, local tests and checksums. Check the [latest automated runs](https://github.com/G-Boot/Welcome-Suite/actions/workflows/checks.yml) before merging.

- Edit the application files under [src](src/). Run `node build.cjs` to regenerate both pages. Keep them together when updating the Filetopia client.
- Run `node --test tests/*.test.cjs` with Node.js 24, a POSIX shell and GNU patch. Run `sh fx/build.sh` with JDK 17 or later to rebuild the standalone launchers. See [development notes](AGENTS.md) and [JavaFX setup](fx/README.md).
- [Support’s client integration](client/README.md) includes the [JavaFX window](client/WelcomeSuiteWindow.java), [host script](client/welcome-host.js), [browser simulator](client/try-in-browser.js), samples and client tests. The Filetopia client loads the host script separately. Its Java window and test suites require the client development project. The standalone editors work independently.
- Before rebuilding, you can verify the supplied files on Linux with `sha256sum -c SHA256SUMS`. The manifest covers the contents of this snapshot.

Keep editable welcomes, personal projects and private room data out of the source tree. When reporting a problem, use a fictional room and sample text.

## Exchange welcomes between Creator and Designer

Choose **Save welcome…** at the top of Creator or in Designer’s **…** menu. In the other app choose **Open welcome…** and select the `.ftwelcome` file. Both apps can edit text and the palette, preview the result, copy the room HTML and save the file again. This window edits a separate copy. Save changes before closing it. Use a new filename to retain the original.

Open the file in its original app and choose **Open in editor** for all controls. This replaces the corresponding draft and supports Undo. Designer also offers **Make canvas copy** for supported Creator layouts. It creates movable layers and can change spacing, formatting and special layouts such as departure tables. Keep the Creator file for exact recovery. Use **Save welcome…** directly in the exchange window to preserve the template.

A welcome file is private editable data up to 3 MB. It can contain the working photo, hidden layers, text and links. Check before sharing. Linked images need a connection and require confirmation before loading. **Copy HTML** remains the room export. Designer’s **Open editable project** and **Save editable project** still handle JSON projects.

## Welcome Creator

The [Creator template archive](archive/creator-templates/README.md) holds 11 older templates. Their drafts and defaults stay saved while the cards are away. Run `sh archive/creator-templates/library.sh restore` to bring them back or `sh archive/creator-templates/library.sh shelve` to return to ten. The separate Designer app and the shared artwork picker work with either set.

1. Pick one of the 10 templates and select one of 24 built-in color palettes or create your own. Each swatch shows the message background and accent. The gallery order is **Garden Gate → Aurora Skies → Butterfly Vale → Autumn Woods → Film Society → Stained Glass Studio → Mandala Creator → Ocean Depths → City Lights → Night Express**. Creator opens on Garden Gate until you save a selection in this browser.
2. Edit the fields. Leave a field empty to omit it. Each template remembers its own draft in the current browser when local storage is available. **Save as default** stores the current text and design and updates the template thumbnail. Gallery thumbnails fill the card width and may crop the bottom of taller welcomes. The thumbnail uses the built-in settings until you save a default in this browser. Later draft edits leave the thumbnail unchanged.
3. Choose a room theme to preview the surrounding chat. Choose a personal preset to preview a visitor’s override. Select **Use room theme** to restore the remembered room, or pick any item in **Room themes** to switch directly to it. Both dropdowns open the live preview when you make a selection. These selections affect only the preview. The preview substitutes Guest for `$nick` and The Lounge for `$channel`. The export preserves both tokens.
4. Choose **Copy HTML**. In Filetopia FX, open **Room Properties › Welcome Message › <> (Edit HTML)**. Replace the source, click **Ok**, then **Save**. **Download HTML** saves the same room fragment for later use.

On wider screens the right-hand preview stays in view as you scroll the editor. Scroll inside the preview to inspect a tall welcome. On narrow screens the preview stays above the editor in the page flow.

Both apps use a confirmation dialog for changes such as deleting a palette or replacing a saved default. **Cancel** is focused first. Press Escape to leave the current settings untouched.

In Film Society, Ocean Depths and Mandala Creator, long words can wrap. If Filetopia inserts a name wider than its field, scroll sideways in the field to read it. The minimum aspect ratio follows the room width and the welcome grows to fit longer text.

## Welcome Designer

Open [Welcome Designer](dist/welcome-designer.html) to start on the canvas. The bundled Neon Tide scene is the starting backdrop. The sliders at the top left open **Form view** and room settings. **Return to canvas** resumes the same design.

The **HTML** tab highlights the generated code. Its row numbers, indentation and wrapping stay out of the copied HTML.

Older Picture Studio projects still open through **Open editable project**. New project downloads use `welcome-designer.json`. The finished room fragment downloads as `designer-welcome.html`. Use **Copy HTML** to paste directly into Room Properties.

#### Work on the canvas

- **Edit text directly.** Click a heading or message to type. Select a phrase to change its typeface, size, colour, highlight or emphasis. Use Ctrl+B, Ctrl+I, Ctrl+U and Ctrl+K for bold, italic, underline and links. Paste formatted text, insert symbols or start bulleted and numbered lines. The toolbar also inserts `$nick` and `$channel`. **Room** shows the sample names and **HTML** shows the actual source.
- **Paste an image.** Ctrl+V adds an embedded layer. Open **Backdrop** first to replace the background. Dropping a file onto the canvas adds a layer, and Alt-drop replaces the backdrop. The **Image** and **Backdrop → Photo** file choosers work without clipboard access. Layer images use a separate compression budget and support PNG transparency. The size meter counts every exported image.
- **Compose the welcome.** Insert text, side-by-side panes, stacks, dividers, images or space. Drag the move handle to reposition a layer, its edges for width or the centre handle for pane balance. Use the Layers list for order, visibility and locking. Shift-click multiple layer names to group them. Ctrl+D duplicates the selection. **Save block** keeps a reusable copy in **My saved blocks**.
- **Choose how layers respond to room width.** Use flowing positions before, over and after the image for longer text. Choose **Over · free** for a logo or short caption you want to place precisely. These positions scale with the backdrop. Free layers can overlap and do not increase its height. Scroll inside a tall free layer to reach the last line. **Space above** scrolls with its content. The last free layer appears in front. Check **Room** at 291 px and at wider sizes.
- **Keep an editable copy.** Use the three-dot menu to save and open project files. Ctrl+S saves a project in a browser or the companion. **Save default** updates the template default. Local files and desktop apps can have separate draft storage, so use a project to move between them. Projects include the working photo and hidden layers. Keep them private. Share the final welcome with **Copy HTML**.
- **Open Form view** with the sliders at the top left. It uses the same draft. Edits in a standard field preserve formatting on unchanged words.

#### Background and layout controls

1. Under **Photo**, choose, drop or paste a JPEG, PNG or WebP. The browser prepares an editable copy locally and fills transparency with the current welcome colour. Only the compressed JPEG of the final crop is embedded in the export. Anyone with the welcome can recover that image. The other source tabs accept a linked image, a checked SVG file or bundled artwork.
2. Choose a wallpaper ratio, rotate or mirror the photo, zoom and move the focus. Try a **Photo look** and **Palette from photo**, then fine-tune the colours as usual. **Reset crop & look** keeps your blocks. The Small, Balanced and Detailed budgets target up to 16, 26 or 36 KB of JPEG data before Base64 encoding. Leave room for the markup, text and shading. If the export exceeds either 60,000-unit or 60,000-byte limit, reduce the budget or simplify the layout.
3. Start with **Caption**, **Spotlight**, **Side panel**, **Two panes**, **Photo first** or **Full bleed**. Presets reposition the header, first text block and footer and adjust the first block’s formatting. Other blocks and the wording stay editable. Use **Undo** to go back.
4. In Form view, pick a block in **Welcome blocks** or click its text in the live preview. Add, duplicate, hide, rename, delete or reorder blocks. The header and footer can be moved or hidden. Choose **Before image**, **Over · top**, **Over · centre**, **Over · bottom**, **Over · free** or **After image** for each block. The arrows change reading order. Block names stay in the editor.
5. Set the block width, alignment, typeface, spacing and pane gap. Use the familiar pane controls to edit each side, swap their content and styles or stack them. **Inset over image** moves the overlay away from the edges. **Clear space** reserves a strip of the picture between blocks. Longer copy can extend the frame onto the welcome colour. Check the narrow preview before copying.

Use **Copy HTML** for the room. Filetopia 904 RICH retains the embedded photo and layout. Direct CHAT can put the JPEG ahead of its caption and strips embedded SVGs, including shading. Linked pictures require network access. The optional **Cover the frame without stretching (904)** uses a CSS property absent from the older archive policy. For an offline welcome choose Photo, SVG file or Gallery.

## Drafts and defaults

**Draft saved locally** means the browser has remembered your work. **Session only** means the browser could not save it. Each template has its own **Undo** (Ctrl+Z) and **Redo** (Ctrl+Y or Ctrl+Shift+Z) history of up to 60 edits, including resets. History lasts until you reload or close the Studio. A new edit clears that template’s redo steps.

Choose **Reset** in the Message editor for three options.

- **Restore saved default** replaces the draft with the text and design you saved.
- **Restore original template** restores the built-in welcome and keeps your saved default.
- **Clear saved default** removes your saved version and restores the original gallery thumbnail. Your current draft stays as it is.

The saved-default options are disabled until you save a default for that template. The Studio asks before replacing or clearing a saved default and before restoring the original template. Undo applies to draft changes only. Saved defaults, shared palette definitions and preview preferences are separate.

## Licence

Welcome Suite is available under the [MIT licence](LICENSE). The Filetopia FX client and its runtime are separate projects.
