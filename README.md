# Welcome Scenes

Welcome Scenes is an offline editor for Filetopia FX room welcomes. Choose from 17 illustrated scenes, customise the artwork and greeting, and preview the result before applying it.

[Download the standalone HTML](https://raw.githubusercontent.com/G-Boot/Welcome-Suite/development/dist/index.html) from the development branch using your browser’s **Save As** command, or open [dist/index.html](dist/index.html) from an extracted copy of this repository. The built-in artwork works offline. Linked images need a connection.

## Make a room welcome

1. Choose a scene. City Lights appears first. You can move the ferry, change the sky or hide the train. Each scene has its own controls under **Image settings**.
2. Select one of 24 palettes or create your own. Write a greeting using `$nick` for the visitor and `$channel` for the room. The preview substitutes sample names.
3. Try a narrow preview and a longer greeting. Check the message size before copying.
4. Choose **Copy HTML** and paste it into **Room Properties → Welcome Message → Edit HTML** in Filetopia FX. If you opened Scenes from Room Properties, review the result with **Apply**. Save the room to publish the change.

Use the room welcome for illustrated messages. Direct chat can strip embedded images and text shadows.

The Welcome Scenes **HTML** tab numbers lines, indents nested tags and highlights tags, attributes, values, CSS properties and Filetopia variables. Use the triangles to fold nested HTML or embedded image data. Collapse all and Expand all change the whole view. Copy HTML includes hidden lines. Line numbers, indentation and highlighting stay in the editor.

When you resume a draft, **Apply** compares it with the welcome supplied by Filetopia. If the client supports live checks and the welcome changes during review, reopen the room and review the changes again. Save unfinished work with **Save welcome…** before reopening.

Choosing a fresh scene and applying it without edits keeps the previous draft until Room Properties accepts the welcome. After a successful Apply, **Undo** restores the previous local draft. It leaves Room Properties unchanged.

## Scene gallery

| Page | Scenes in display order |
| --- | --- |
| 1 | City Lights · Garden Gate · Ocean Depths · Postcards |
| 2 | Night Express · Butterfly Vale · Midnight Café · Lantern Festival |
| 3 | Autumn Woods · Backyard BBQ · Aurora Skies · Enchanted Forest |
| 4 | Film Society · Clockwork Emporium · Stained Glass · Screenprint |
| 5 | Mandala |

In **Autumn Woods**, choose **Open clearing** to hide the fox and its Coat and Scarf menus. **Curled up** keeps Coat available. Choose a seated pose to restore both menus with their previous selections.

In **Butterfly Vale**, open **Image settings → Flying visitors**. Choose a number of butterflies or **Say Hello to My Little Friends** to show as many as will fit as you edit. **Butterfly size**, **Bee size**, **Hummingbird size** and **Firefly size** start at 100%. Try a single Red admiral at 200% for a close-up. At higher counts or with a centrepiece, visitors can move or stay smaller to leave room for each other.

**Shuffle Visitors** changes the sizes and positions of the visitors you have turned on. It keeps your choice of butterflies, their requested number, the other visitor switches, centrepiece and scenery. **Shuffle Valley** also changes the scenery and visitor selection. Use **Undo** to return to a favourite arrangement. Drafts, saved defaults and editable welcome files remember the sizes and positions. Earlier designs keep their original appearance.

Butterfly Vale hides wing colour and rotation without a centrepiece, and butterfly type and size without flying butterflies. The other sizes appear with their visitors. **Lantern Festival** hides density when floating lanterns are off. **Aurora Skies** hides the colour menu when the northern lights are off. Each control remembers its value when hidden.

**Postcards** offers the Amalfi Coast, Santorini, Mount Fuji, the Moon and Palm Cove. **Screenprint** hides the caption field when **Show caption** is off and the warm swatch when **One ink** is selected. Your caption and warm colour return when you switch back. **Big Talk** shows **Cool ink** only when the ink set or drawn lettering uses it. Hiding the swatch keeps your colour. **Backyard BBQ** lets you choose a setting and build a plate.

## Keep an editable copy

Choose **Save welcome…** to keep a private `.ftwelcome` file. It can include hidden text and images. Use **Open welcome…** to review the file and **Open in editor** to replace the scene’s draft. Use **Undo** to reverse that replacement. Share the exported room HTML with visitors and keep the project file for editing.

Welcome Scenes replaces Welcome Templates. The previous Postcard Creator and Mandala Maker 2 selections are now called Postcards and Mandala. Their saved scene identifiers remain the same. The original Mandala Creator and Stained Glass Studio are absent from the gallery. Keep older projects and drafts for use with a compatible version.

## Drafts and defaults

**Draft saved locally** means the browser has remembered your work. **Session only** means the browser could not save it. Each template has its own **Undo** (Ctrl+Z) and **Redo** (Ctrl+Y or Ctrl+Shift+Z) history of up to 60 edits, including resets. History lasts until you reload or close the Studio. A new edit clears that template’s redo steps.

Choose **Reset** in the Message editor for three options.

- **Restore saved default** replaces the draft with the text and design you saved.
- **Restore original template** restores the built-in welcome and keeps your saved default.
- **Clear saved default** removes your saved version and restores the original gallery thumbnail. Your current draft stays as it is.

The saved-default options are disabled until you save a default for that template. The Studio asks before replacing or clearing a saved default and before restoring the original template. Undo applies to draft changes only. Saved defaults, shared palette definitions and preview preferences are separate.

## Build and integrate

- Edit [the Scenes source](src/creator/) and run `node build.cjs creator` to regenerate the portable page. The internal `creator` name preserves existing profile and integration settings.
- The [Linux JavaFX launcher](fx/README.md) uses the same page. From the repository root run `"./dist/Welcome Creator FX"` with a compatible Filetopia runtime installed.
- [Support’s client integration](client/README.md) loads the host separately. The existing client also references a legacy Designer page. That dependency is separate from the standalone Scenes download.
- See [Contributing](CONTRIBUTING.md) for tests, checksums and the development branch. [Optional artwork and archived scenes](archive/creator-templates/README.md) can be restored in a working copy.

## Licence

Welcome Suite is available under the [MIT licence](LICENSE). The Filetopia FX client and its runtime are separate projects.
