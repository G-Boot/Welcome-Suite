# Welcome Scenes in Filetopia FX

## Run locally

Run Welcome Scenes with the existing Creator launcher. Its filename and profile directory stay the same so previous drafts remain available. The legacy Designer launcher is listed for existing client installations.

| Launcher | Page | Use |
|---|---|---|
| `"./dist/Welcome Creator FX"` | [index.html](../dist/index.html) | Choose a scene and customise the welcome |
| `"./dist/Welcome Designer FX"` | [welcome-designer.html](../dist/welcome-designer.html) | Create a layered welcome on the canvas |

Keep each launcher with its own HTML file and `welcome-fx.jar`. Each application can be copied separately with those two dependencies. The launchers read the installed Java runtime and Filetopia 904 libraries. They do not replace installed files or open a live room. Set `FXJAVA` to the runtime's Java executable and `FLIB` to the directory of Filetopia JavaFX jars if installed elsewhere.

Welcome Scenes uses `~/.local/share/filetopia-welcome-creator/webview`. Designer retains `~/.local/share/filetopia-welcome-studio/webview` so it can recover the earlier FX canvas draft, saved blocks and defaults. Close the previous Picture Studio FX window before launching Designer. Creator and Designer can run together.

In **Welcome Designer**, press Ctrl+V in **Design** to insert an image layer. To replace the background, select **Backdrop** before pasting. **Layer → Copy image** puts a layer on the system clipboard. Ctrl+S saves an editable project. Both applications support **Copy HTML** for **Room Properties → Welcome Message → Edit HTML**. Save the room there.

## Integrate with the built-in Welcome Studio

The existing installed client keeps its own bundled page. Updating the built-in editor is a separate client build. The standalone launchers demonstrate the WebView integration.

1. Bundle the chosen page from the table above as the trusted local document. Retain the client's `window.app` bridge. Call `window.ftBridgeReady()` once the bridge is installed, then `window.ftConfigure({room: roomName, roomTheme: themeId})` with the current context. Leave out the room when there is none. The **Apply** button requires a room and `app.applyWelcome(html)`. The user still saves the change in Room Properties.
2. For Designer image paste, include [StudioClipboard.java](StudioClipboard.java) in the host source package. Hold a strong reference to the adapter for as long as the WebView is open. On the JavaFX application thread, after the trusted Studio document finishes loading, install the adapter once per WebView.

   ```java
   // Field in the Studio window
   private StudioClipboard pictureClipboard;

   // In the Studio page's successful load handler
   pictureClipboard = StudioClipboard.install(view, true);  // false for Creator text and HTML copy
   ```

3. Restrict that WebView to the bundled Studio page. Never expose the adapter or the desktop bridge to chat content, imported HTML or other pages. The adapter accepts local `file:` or `jar:file:` pages, checks the page location and uses JavaFX Graphics, Web, Swing and the JDK desktop image codecs. It does not poll the clipboard. The shortcut filter consumes a paste only when the designer accepts an image. Ordinary text paste continues through WebKit.

JavaFX 27 on this system did not expose the native bitmap through the page's ordinary paste event. The adapter passes a PNG to `window.ftPasteImage` after checking `window.ftCanPasteImage()`. The browser and WebView use the same compression, layer, size and undo code. When a client shares one state file between both views, keep the full JSON returned by the page. The `workspaces.creator` and `workspaces.designer` entries hold the two independent states. Earlier top-level data is preserved for migration. The optional `window.studioWindow` file chooser and fullscreen hooks belong to the standalone launcher.

## Rebuild

Use Node and a JDK with Java 17 support. Set `JAVAC` and `JAR` if the tools are outside the normal search path.

```sh
node build.cjs
sh fx/build.sh
node --test tests/workspaces.test.cjs tests/designer.test.cjs
```

The Java archive contains the launcher and adapter only. The Filetopia runtime and libraries stay in the user's installation.

## Welcome file exchange

Ship both updated pages together. The standalone JavaFX bridge allows the fixed filename `welcome.ftwelcome` in both apps. Rebuild the launcher JAR with the pages. In the client, expose `window.app.saveWelcome(name, json)` on the trusted page to show a save dialog and write UTF-8, returning true on success and false on cancellation. Require a user-selected destination and enforce the 3,000,000-byte project limit. The browser fallback uses a Blob download. Opening uses a standard file input and local validation. No shared profile or network service is required.

The version 1 JSON envelope has format `filetopia-welcome`, a stable template ID in `template`, one native `draft` and an optional custom `palette`. See src/shared/exchange.js and exchange-ui.js. Treat files as untrusted. Keep SVG and linked-image checks in place and never execute supplied HTML. The private exchange files are separate from the 60,000-unit and 60,000-byte room limits.
