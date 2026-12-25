# What the Filetopia FX client adds to Welcome Creator and Welcome Designer

For whoever continues the work on the suite. Base: the delivery with the two-way `.ftwelcome` exchange.

## The two pages were not changed

The client ships them byte for byte as delivered, so there is nothing to merge into `src/`:

| Page | SHA-256 |
|---|---|
| `dist/index.html` | `c61b3a78612f587e59ac338f7c66a77317ea52bc0267438e6175ebd6243a4615` |
| `dist/welcome-designer.html` | `39f612d270491b8af67b5325e06b3ef6cf7fc09efed277b05ba4e75ebc6721e1` |

Everything the client adds is in `welcome-host.js`, which it runs in the page after `ftBridgeReady()` and `ftConfigure()`.

## Files here

- `welcome-host.js`: the additions. This is the part to read.
- `try-in-browser.js`: a stand-in for the client, to use the script in a normal browser.
- `client/WelcomeSuiteWindow.java`: the window that hosts the pages. For reference: it needs the rest of the client.
- `tests/`: the tests of both. For reference: they run inside the client's repository.
- `samples/`: three handmade welcomes to try the reader with.

## How the client uses the editors

- In Room Properties, the **Welcome Studio** button opens **Creator** and the **`<>`** button opens **Designer**.
- Both open the welcome that the room has, not an example:
  1. Applied from the same editor before: its design opens again (the client keeps those of the last 12 rooms).
  2. A design that matches a saved draft: that draft opens.
  3. Any other HTML: Designer gets it as layers. Creator gets only its text, in the template in use.
- The design opens through the page's own **Open welcome** and **Open in editor**, so Undo goes back to the previous draft.
- **Apply** replaces a design directly. If the room has any other HTML, the client asks first.

## What the script adds to `window`

| Name | Use |
|---|---|
| `ftOpenRoomWelcome(room, html)` | Opens the welcome of a room, as above. Asynchronous |
| `ftReplacesOther(room, html)` | True if applying would replace HTML that is not a design |
| `ftWelcomeApplied(room, html)` | Remembers the design that the room has now |
| `ftFileChosen(name, type, base64)` | Gives the file that the user chose to the file field that asked for it |
| `ftWelcomeReader` | `read`, `layers`, `fingerprint` and `designed`, for tests |
| `studioWindow`, `studioClipboard` | Both are `window.app` |

It calls these on `window.app`, besides those the pages already use: `chooseFile(accept)`, `loadRooms()`,
`saveRooms(json)` and `welcomeNotRead(nothing)`.

## What it needs from the pages

If one of these changes, the client stops reading welcomes. Please keep them, or say so in the handoff.

- Elements: `#welcome-file` with its `onchange`, `#welcome-exchange`, `#exchange-use`, and `#ps-project` only in Designer.
- The globals `Welcome` and `WelcomeExchange`, declared in classic scripts.
- `Welcome`: `templates`, `palettes`, `exchangeTemplate`, `newDraft`, `generate`, `pictureRow`, `editPictureRows`,
  `picturePhoto`, `pictureImage`, `svgImageSource`, `imageUrl`, `httpUrl`, `luminance`.
- `WelcomeExchange.serialize(template, draft)` and version 1 of the `.ftwelcome` envelope.
- The saved state: `workspaces.creator` and `workspaces.designer`, each with `selected`, `drafts` and `customPalettes`.
- The Designer rows: kinds `header`, `footer`, `text`, `pair`, `divider` and `image`, their zones, and rich runs.
- In the exported HTML: the classes `POSITIONRELATIVE`, `POSITIONABSOLUTE` and `OPACITY1` to `OPACITY9`, a background
  colour on or around the root, and shades drawn as small SVG gradients.

## A better place for the reader

`read` and `layers` build a Designer draft from outside, so they depend on its model. They would be safer in
`src/shared/`, with their own tests. If you move them, offer one function in both pages, for example
`window.ftOpenWelcome(html)`, and tell us: the client would then keep only what is about rooms and files.

## Known limits

- A shade that fades out becomes a flat box with the same colour and transparency.
- Letter spacing, borders and some margins are lost.
- Emoticons and linked pictures inside the text become their caption. A linked picture without one is left out, with a notice.
- A table becomes two columns or lines of text.
- Creator takes the text only, without its format.
- Opening the welcome of a room replaces the draft in the editor. Undo brings it back only while the window is open.

## Checked

- The client's own tests pass: 607 in Java and 183 for its web pages.
- The full path, from Room Properties to the editor and back, on JavaFX 27 without a display.
- The reader alone on JavaFX 25, the version that the client ships.
- 36 designs of old and new templates and the three samples, compared side by side with how Designer opens them. Two of
  the 36 had a test photo that no browser can decode, so reading a real backdrop photo has not been checked.

Not checked yet by hand: the real file dialogs on Linux and Windows, and saving to a room on a server.

## Next delivery

Send the whole suite again, as last time, with both pages built together. The client replaces both pages at once.
