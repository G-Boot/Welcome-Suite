package filetopiafx;

import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Base64;
import java.util.EnumMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import javax.imageio.ImageIO;

import javafx.application.Platform;
import javafx.embed.swing.SwingFXUtils;
import javafx.geometry.Rectangle2D;
import javafx.scene.Scene;
import javafx.scene.control.Alert;
import javafx.scene.control.ButtonType;
import javafx.scene.image.Image;
import javafx.scene.input.Clipboard;
import javafx.scene.input.ClipboardContent;
import javafx.scene.input.KeyEvent;
import javafx.scene.layout.BorderPane;
import javafx.scene.web.WebView;
import javafx.stage.FileChooser;
import javafx.stage.Modality;
import javafx.stage.Stage;
import org.filetopia.core.util.Log;
import org.filetopia.core.util.Utils;
import org.filetopia.gui.web.ClipboardImage;
import org.filetopia.gui.web.WebViewHost;
import org.filetopia.gui.web.WebViewPaintFix;
import org.json.JSONObject;

/**
 * The windows of Welcome Creator and Welcome Designer, two editors of room welcomes by Gumboot that
 * exchange {@code .ftwelcome} files. Each is one self-contained page, {@code home/web/<page>/}, kept
 * exactly as it was delivered: what the client needs to add is in {@code home/web/shared/welcome-host.js}.
 *
 * <p>Each editor has its own window and its own file of drafts. The first time, it starts from the
 * drafts of {@link WelcomeStudioWindow}, whose file is only read.
 */
final class WelcomeSuiteWindow {

    enum App {
        CREATOR("welcome-creator", "Welcome Creator"),
        DESIGNER("welcome-designer", "Welcome Designer");

        final String page, title;

        App(String page, String title) {
            this.page = page;
            this.title = title;
        }

        boolean available() { return WebViewHost.available(page); }

        Path stateFile() { return Path.of(Utils.getHomeFolder(), page + ".json"); }

        /** The designs that the welcomes of the last rooms were made with. */
        Path roomsFile() { return Path.of(Utils.getHomeFolder(), page + "-rooms.json"); }
    }

    /** The limit of the editors for a welcome or a project, which can include photos. */
    static final int MAX_PROJECT_BYTES = 3_000_000;
    /** The limit of the editors for a photo. */
    static final int MAX_OPEN_BYTES = 27_000_000;
    private static final int MAX_LAYER_CHARS = 60_000;
    private static final long MAX_PASTE_PIXELS = 48_000_000;

    private static final Map<App, WelcomeSuiteWindow> OPEN = new EnumMap<>(App.class);

    private final App app;
    private final Stage stage = new Stage();
    private final WebView view = new WebView();
    private final BorderPane root = new BorderPane(view);
    private final WebViewHost host;
    private final FileDialogs dialogs = new FileDialogs(stage);
    /** WebKit does not keep it alive. */
    private final Bridge bridge = new Bridge();
    private String room = "", roomKey = "";
    /** The page has the script of the host. */
    private boolean hosted;

    private WelcomeSuiteWindow(App app) {
        this.app = app;
        WebViewPaintFix.install(view);
        host = new WebViewHost(view.getEngine(), app.page);
        // The pages have one appearance, and would take a change of it for a window without a room.
        host.ignoreAppearance();

        Stage owner = FiletopiaFX.getStage();
        Rectangle2D bounds = WelcomeStudioWindow.fitWindowBounds(WelcomeStudioWindow.activeVisualBounds(owner),
            WelcomeStudioWindow.PREFERRED_WIDTH, WelcomeStudioWindow.PREFERRED_HEIGHT);
        stage.setScene(new Scene(root, bounds.getWidth(), bounds.getHeight()));
        stage.setMinWidth(Math.min(WelcomeStudioWindow.MIN_WIDTH, bounds.getWidth()));
        stage.setMinHeight(Math.min(WelcomeStudioWindow.MIN_HEIGHT, bounds.getHeight()));
        stage.setX(bounds.getMinX());
        stage.setY(bounds.getMinY());
        if (owner != null) {
            stage.initOwner(owner);
            stage.getIcons().addAll(owner.getIcons());
        }
        if (app == App.DESIGNER) view.addEventFilter(KeyEvent.KEY_PRESSED, event -> {
            if (ClipboardImage.isPasteShortcut(event.getCode(), event.isShortcutDown(), event.isShiftDown(),
                event.isAltDown(), event.isControlDown(), event.isMetaDown()) && bridge.pasteImage()) event.consume();
        });
        // The page is waiting for the answer of the dialog.
        stage.setOnCloseRequest(event -> { if (root.isDisable()) event.consume(); });
        stage.setOnHidden(event -> {
            OPEN.remove(app);
            dialogs.close();
            WebViewHost.disposeWebView(view, host);
            root.setCenter(null);
        });
    }

    /**
     * Opens the editor for a room, or brings its window to the front, with the welcome that Room Properties has.
     *
     * @param roomKey what tells the room from others with its name, as the key of its settings
     */
    static void open(App app, String room, String roomKey, String roomTheme) {
        if (!app.available()) {
            Main.ErrorNotify(Main.i18n.tr("Welcome Studio files are missing from the installation."));
            return;
        }
        WelcomeSuiteWindow window = OPEN.get(app);
        boolean created = window == null;
        if (created) OPEN.put(app, window = new WelcomeSuiteWindow(app));
        window.show(room, roomKey, roomTheme, created);
    }

    private void show(String room, String roomKey, String roomTheme, boolean load) {
        this.room = room == null ? "" : room;
        this.roomKey = roomKey;
        stage.setTitle(this.room.isEmpty() ? app.title : app.title + " - #" + this.room);
        JSONObject config = new JSONObject().put("roomTheme", WelcomeStudioWindow.mapRoomTheme(roomTheme));
        if (!this.room.isEmpty()) config.put("room", this.room);
        if (load) host.load(app.page, bridge, config, this::addHost);
        else {
            host.call("ftConfigure", config.toString());
            openWelcome();
        }
        stage.show();
        stage.toFront();
        stage.requestFocus();
    }

    private void addHost() {
        try {
            view.getEngine().executeScript(Files.readString(WebViewHost.pagePath(app.page).resolveSibling("../shared/welcome-host.js")));
            hosted = true;
            openWelcome();
        } catch (IOException | RuntimeException ex) {
            Log.error("WelcomeSuite: " + ex);
        }
    }

    private void openWelcome() {
        String html = RoomProperties.currentWelcome(room);
        if (hosted && html != null) host.call("ftOpenRoomWelcome", roomKey, html);
    }

    // ---- Tested without a display ------------------------------------------

    /** The drafts of an editor or, until it saves its own, those of Welcome Studio. */
    static String readState(Path own, Path legacy) {
        return WelcomeStudioWindow.readStateFile(Files.exists(own) ? own : legacy);
    }

    /** What a file dialog shows for the {@code accept} of a file field. */
    static List<String> patterns(String accept) {
        List<String> patterns = new ArrayList<>();
        for (String kind : (accept == null ? "" : accept).toLowerCase(Locale.ROOT).split(",")) {
            kind = kind.trim();
            switch (kind) {
                case "image/jpeg" -> patterns.addAll(List.of("*.jpg", "*.jpeg"));
                case "image/svg+xml" -> patterns.add("*.svg");
                default -> {
                    if (kind.matches("\\.[a-z0-9]+")) patterns.add("*" + kind);
                    else if (kind.matches("(image|application)/[a-z0-9]+")) patterns.add("*." + kind.substring(kind.indexOf('/') + 1));
                }
            }
        }
        return patterns.stream().distinct().toList();
    }

    /** The type a browser would give to a file, by its name. */
    static String mimeType(String name) {
        return switch (extension(name)) {
            case ".png" -> "image/png";
            case ".jpg", ".jpeg" -> "image/jpeg";
            case ".webp" -> "image/webp";
            case ".svg" -> "image/svg+xml";
            case ".json" -> "application/json";
            default -> "application/octet-stream";
        };
    }

    private static String extension(String name) {
        int dot = name.lastIndexOf('.');
        return dot < 0 ? "" : name.substring(dot).toLowerCase(Locale.ROOT);
    }

    /** Adds the extension if the user left it out, unless that would replace a file they were not asked about. */
    static Path withExtension(Path file, String extension) {
        if (!extension(file.getFileName().toString()).isEmpty()) return file;
        Path complete = file.resolveSibling(file.getFileName() + extension);
        return Files.exists(complete) ? file : complete;
    }

    // ------------------------------------------------------------------------

    private void problem(String text) {
        Alert alert = new Alert(Alert.AlertType.WARNING, text);
        alert.initOwner(stage);
        alert.initModality(Modality.WINDOW_MODAL);
        alert.setTitle(app.title);
        alert.setHeaderText(null);
        alert.showAndWait();
    }

    private boolean confirm(String text) {
        Alert alert = new Alert(Alert.AlertType.WARNING, text, ButtonType.CANCEL, ButtonType.OK);
        alert.initOwner(stage);
        alert.initModality(Modality.WINDOW_MODAL);
        alert.setTitle(app.title);
        alert.setHeaderText(null);
        return alert.showAndWait().orElse(ButtonType.CANCEL) == ButtonType.OK;
    }

    private static String tooLarge(int bytes) {
        return Main.i18n.tr("This file is too large. The limit is {0} MB.", String.valueOf(bytes / 1_000_000));
    }

    private boolean saveFile(String name, String text, String extension, int limit) {
        if (name == null || text == null) return false;
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > limit) {
            problem(tooLarge(limit));
            return false;
        }
        FileChooser chooser = new FileChooser();
        chooser.setInitialFileName(WelcomeStudioWindow.sanitizeDownloadFilename(name, extension));
        chooser.getExtensionFilters().add(new FileChooser.ExtensionFilter(app.title + " (*" + extension + ")", "*" + extension));
        File file;
        root.setDisable(true);
        try {
            file = dialogs.saveAndWait(chooser);
        } finally {
            root.setDisable(false);
            view.requestFocus();
        }
        if (file == null) return false;
        try {
            Files.write(withExtension(file.toPath(), extension), bytes);
            return true;
        } catch (IOException ex) {
            problem(Main.i18n.tr("It could not be saved: {0}", String.valueOf(ex.getMessage())));
            return false;
        }
    }

    private void openFile(File file) {
        Utils.RunInThread(() -> {
            String data = null, failed = null;
            try {
                if (Files.size(file.toPath()) > MAX_OPEN_BYTES) failed = tooLarge(MAX_OPEN_BYTES);
                else data = Base64.getEncoder().encodeToString(Files.readAllBytes(file.toPath()));
            } catch (IOException ex) {
                failed = Main.i18n.tr("It could not be opened: {0}", String.valueOf(ex.getMessage()));
            }
            String content = data, reason = failed;
            Platform.runLater(() -> {
                if (host.isDisposed()) return;
                if (content == null) problem(reason);
                else host.call("ftFileChosen", file.getName(), mimeType(file.getName()), content);
            });
        });
    }

    private static boolean copy(ClipboardContent content) { return Clipboard.getSystemClipboard().setContent(content); }

    /** What the page can ask for. It must be public for WebKit. */
    public final class Bridge {

        public String loadState() { return readState(app.stateFile(), WelcomeStudioWindow.defaultStateFile()); }

        public boolean saveState(String json) { return WelcomeStudioWindow.writeStateFile(app.stateFile(), json); }

        public String loadRooms() { return WelcomeStudioWindow.readStateFile(app.roomsFile()); }

        public boolean saveRooms(String json) { return WelcomeStudioWindow.writeStateFile(app.roomsFile(), json); }

        /** Asks first if the welcome of the room was not made with one of these editors. */
        public String applyWelcome(String html) {
            String current = RoomProperties.currentWelcome(room);
            if (current != null && Boolean.TRUE.equals(host.call("ftReplacesOther", roomKey, current)) && !confirm(Main.i18n.tr(
                "The welcome of #{0} was not made with this editor. Replace all of it with this design?", room)))
                return Main.i18n.tr("The welcome of the room was not changed.");
            String error = RoomProperties.applyWelcomeFromStudio(room, html);
            if (error.isEmpty()) host.call("ftWelcomeApplied", roomKey, RoomProperties.currentWelcome(room));
            return error;
        }

        /** The page could read only a part of the welcome of the room, or nothing. */
        public void welcomeNotRead(boolean nothing) {
            Platform.runLater(() -> {
                if (!host.isDisposed()) problem(nothing
                    ? Main.i18n.tr("The welcome of #{0} could not be opened here. It stays as it is until you apply another.", room)
                    : Main.i18n.tr("Some pictures of the welcome of #{0} could not be opened here. The room keeps them until you apply this design.", room));
            });
        }

        /** Asks where to save a welcome for the other editor. False if it was not saved. */
        public boolean saveWelcome(String name, String json) { return saveFile(name, json, ".ftwelcome", MAX_PROJECT_BYTES); }

        public boolean downloadHtml(String name, String html) { return saveFile(name, html, ".html", MAX_PROJECT_BYTES); }

        /** The pages use this one if there is a {@code studioWindow}. */
        public boolean save(String name, String text) {
            return switch (extension(name == null ? "" : name)) {
                case ".ftwelcome" -> saveWelcome(name, text);
                case ".html" -> downloadHtml(name, text);
                case ".json" -> saveFile(name, text, ".json", MAX_PROJECT_BYTES);
                default -> false;
            };
        }

        /** Answers with {@code ftFileChosen}, or not at all if the user cancels. */
        public void chooseFile(String accept) {
            List<String> patterns = patterns(accept);
            FileChooser chooser = new FileChooser();
            if (!patterns.isEmpty()) chooser.getExtensionFilters().add(new FileChooser.ExtensionFilter(String.join(", ", patterns), patterns));
            dialogs.open(chooser, WelcomeSuiteWindow.this::openFile);
        }

        public void toggleFullscreen() { stage.setFullScreen(!stage.isFullScreen()); }

        public boolean copyText(String text) {
            if (text == null) return false;
            ClipboardContent content = new ClipboardContent();
            content.putString(text);
            return copy(content);
        }

        public boolean copyHtml(String html, String text) {
            if (html == null) return false;
            ClipboardContent content = new ClipboardContent();
            content.putHtml(html);
            content.putString(text == null ? "" : text);
            return copy(content);
        }

        /** Copies a layer of the canvas. */
        public boolean copyImage(String data) {
            if (data == null || data.length() > MAX_LAYER_CHARS || !data.matches("data:image/(png|jpeg);base64,[A-Za-z0-9+/=]+")) return false;
            try {
                Image image = new Image(new ByteArrayInputStream(Base64.getDecoder().decode(data.substring(data.indexOf(',') + 1))));
                if (image.isError()) return false;
                ClipboardContent content = new ClipboardContent();
                content.putImage(image);
                return copy(content);
            } catch (IllegalArgumentException ex) {
                return false;
            }
        }

        /** Pastes a picture as a layer or background, which WebKit does not offer to the page. False leaves the paste to WebKit. */
        public boolean pasteImage() {
            try {
                if (!Boolean.TRUE.equals(view.getEngine().executeScript("!!window.ftCanPasteImage?.()"))) return false;
                Image image = Clipboard.getSystemClipboard().getImage();
                if (image == null || image.getWidth() < 1 || image.getHeight() < 1
                    || image.getWidth() * image.getHeight() > MAX_PASTE_PIXELS) return false;
                BufferedImage pixels = SwingFXUtils.fromFXImage(image, null);
                ByteArrayOutputStream png = new ByteArrayOutputStream();
                ImageIO.write(pixels, "png", png);
                return Boolean.TRUE.equals(host.call("ftPasteImage",
                    "data:image/png;base64," + Base64.getEncoder().encodeToString(png.toByteArray())));
            } catch (IOException | RuntimeException ex) {
                Log.warn("WelcomeSuite: image not pasted: " + ex);
                return false;
            }
        }
    }
}
