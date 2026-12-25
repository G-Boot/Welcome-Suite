# Filetopia Welcome Suite development

## Start here

This snapshot contains two independent offline editors. Read README.md for the user workflow and fx/README.md for the JavaFX bridge. If asked to integrate these editors, expose two distinct entry points and keep the existing client editor available until the developer approves replacement. Work in a development checkout with disposable profiles. Do not overwrite an installed client, apply changes to a live room or publish builds during testing.

| App | Entry source | Browser and WebView page | Standalone Linux launcher |
|---|---|---|---|
| Creator | src/creator/index.html | dist/index.html | dist/Welcome Creator FX |
| Designer | src/designer/index.html | dist/welcome-designer.html | dist/Welcome Designer FX |

## Shared repository

- Follow [CONTRIBUTING.md](CONTRIBUTING.md). Check the working tree, fetch the latest remote state and compare with `origin/development` before editing. Preserve both maintainers’ changes. Keep unrelated files and personal data out of commits.
- Base work on `development`. Target it with focused pull requests. Reserve `main` for agreed, tested changes. Keep the two portable editors and the matching client integration together.
- Check the staged diff, regenerate `SHA256SUMS` with `node tools/checksums.cjs --write` after staging any new files, and stage the manifest too. Check author and committer details before pushing. Publish only when requested.
- Check GitHub Actions for the exact commit. Report editor regressions, browser integration, Java compilation and manual checks separately. The client tests under `client/tests/` require the Filetopia client project.

## Build and verify

Run from the project root with Node 24. There are no npm dependencies. The Java build uses a JDK supporting --release 17. The archive tests also need a POSIX shell and GNU patch. The client smoke test requires Chrome or Chromium. Set `CHROME_BIN` if needed.

```sh
node build.cjs
sh fx/build.sh
node --test tests/*.test.cjs
node --test tests/client-browser.cjs
```

Edit src, never the generated pages. For an isolated editor change use node build.cjs creator or node build.cjs designer. Rebuild both after shared changes. Rebuild the JAR and both launcher scripts after editing fx. Set JAVAC and JAR if needed. Keep the two HTML pages self-contained. The JavaFX runtime and Filetopia libraries come from the host.

- Creator has ten active cards. Its gallery lives in src/creator/gallery.js. The archive directory preserves optional artwork and older cards. Leave these shelved unless requested.
- Designer uses src/designer/canvas.html, designer.js and designer.css for direct editing, picture.js for photos and project.js for editable projects. Preserve the stable picture ID, old Picture Studio files and the shared draft between canvas and Form view.
- Shared editor controls and bridge hooks live in src/shared/editor.html and studio.js. The model, validation, artwork and export are in templates.js. Storage routing is in workspace-state.js.

## Client compatibility

Read [Support’s integration notes](client/README.md) before changing exported markup, shared globals, file inputs, the exchange dialog or draft storage. The host relies on the version 1 exchange format and the two independent workspace entries. Coordinate incompatible changes with the client maintainer. Keep the room and file integration in `client/` separate from the portable pages. The client tests require the upstream test harness.

## Integrate into Filetopia FX

1. Load the selected bundled HTML resource in its own trusted WebView. Verify the exact resource before attaching native objects and prevent navigation to other documents. Never give native access to previews, pasted content or external pages. Keep strong Java references to the bridge objects.
2. On the FX thread after successful loading, attach the client's window.app. Install StudioClipboard.install(view, false) for Creator and StudioClipboard.install(view, true) for Designer once per view. See fx/README.md for details. StudioWindow is the standalone example. No second JavaFX application is needed inside a running client.
3. Call window.ftBridgeReady() then window.ftConfigure({room: roomName, roomTheme: themeId}) using safely serialised values. Omit room when unavailable. app.applyWelcome(html) stages the validated HTML in Room Properties and returns an empty string on success or an error message. Leave saving to the user.
4. If the host provides loadState() and saveState(json), preserve the entire JSON envelope including workspaces.creator, workspaces.designer and legacy fields. Return a truthy result after a successful save. Keep the existing standalone WebView profile paths in StudioWindow.java. Never reset a real profile to test migration.
5. Keep drafts, saved defaults and colours independent. Treat editable projects and source images as private. Never include a project file in a room export. Preserve native bitmap paste, ordinary text paste and browser file fallbacks.

## Acceptance checks

- Use the same built files in a browser and the target WebView. Open both apps, edit and reopen drafts, change colours and defaults, and check isolation with both windows open.
- In Creator switch templates, test a palette and preview a narrow room with long text. In Designer paste an image as a layer and as a backdrop, undo, save and reopen a project, and check the right scrollbar clearance.
- Compare Designer's highlighted HTML selection and Copy HTML with the raw export byte for byte. Visual line breaks, numbers and highlighting must stay out of the output. Check $nick and $channel substitution in preview only.
- Preserve both limits of 60,000 UTF-16 units and 60,000 UTF-8 bytes. Keep SVG sanitisation and host validation intact. Check StaticSvg, RICH and CHAT separately against the target build. Direct CHAT can strip SVGs or separate images from captions.
- Report versions, tests, compatibility differences and remaining gaps. The included tests are focused regressions. Client integration, full policy validation and catalogue-wide layout verification remain separate. Earlier long-text testing found wrapping failures, so recheck narrow layouts before release.

## Two-way .ftwelcome exchange

1. Replace both bundled HTML resources together and review fx/README.md for the new saveWelcome hook. For the standalone pair keep the new welcome-fx.jar next to the pages. Use the native save dialog and a standard file input for Open. The two apps must retain separate user profiles.
2. In Creator, Save welcome exports the selected design. Open it from Designer’s three-dot menu, edit the message or palette, save a second file and open it back in Creator. Check Open in editor and Undo. Repeat starting with a layered Designer project. Verify both unchanged exports byte for byte. Never send the editable file to Room Properties.
3. The shared exchange editor renders the source model. Designer’s separate Make canvas copy action reflows template copy into layers. It is a conversion, so preserve the template file for exact recovery. No direct window-to-window API is required. Deny unsupported formats and missing libraries. Confirm external images before loading and preserve both HTML limits.
4. See src/shared/exchange.js, exchange-ui.js, studio.js and tests/exchange.test.cjs. The included tests exercise both native renderers, rich text, scene data, hidden layers, palette conflicts and invalid inputs. Test host file dialogs inside your client before release.
