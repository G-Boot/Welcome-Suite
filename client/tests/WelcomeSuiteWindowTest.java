package filetopiafx;

import static org.junit.jupiter.api.Assertions.*;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.FutureTask;
import java.util.concurrent.TimeUnit;

import javafx.application.Platform;
import javafx.scene.control.Button;
import javafx.scene.image.WritableImage;
import javafx.scene.input.Clipboard;
import javafx.scene.input.ClipboardContent;
import javafx.scene.web.WebView;
import javafx.stage.Stage;
import javafx.stage.Window;

import org.filetopia.core.others.OSUtils;
import org.json.JSONObject;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class WelcomeSuiteWindowTest {

    @Test
    void fileFieldsBecomeDialogFilters() {
        assertEquals(List.of("*.ftwelcome", "*.json"), WelcomeSuiteWindow.patterns(".ftwelcome,application/json"));
        assertEquals(List.of("*.jpg", "*.jpeg", "*.png", "*.webp"), WelcomeSuiteWindow.patterns("image/jpeg,image/png,image/webp"));
        assertEquals(List.of("*.svg"), WelcomeSuiteWindow.patterns(".svg,image/svg+xml"));
        assertEquals(List.of(), WelcomeSuiteWindow.patterns(null));
        assertEquals("image/jpeg", WelcomeSuiteWindow.mimeType("Año.JPG"));
        assertEquals("application/octet-stream", WelcomeSuiteWindow.mimeType("a.ftwelcome"));
    }

    @Test
    void anExtensionIsAddedWithoutReplacingAnotherFile(@TempDir Path dir) throws Exception {
        Path plain = dir.resolve("mine");
        assertEquals(dir.resolve("mine.ftwelcome"), WelcomeSuiteWindow.withExtension(plain, ".ftwelcome"));
        Files.createFile(dir.resolve("mine.ftwelcome"));
        assertEquals(plain, WelcomeSuiteWindow.withExtension(plain, ".ftwelcome"));
        assertEquals(dir.resolve("a.json"), WelcomeSuiteWindow.withExtension(dir.resolve("a.json"), ".ftwelcome"));
    }

    @Test
    void eachEditorStartsFromTheDraftsOfWelcomeStudioUntilItHasItsOwn(@TempDir Path dir) throws Exception {
        Path own = dir.resolve("welcome-creator.json"), legacy = dir.resolve("welcome-studio.json");
        assertEquals("", WelcomeSuiteWindow.readState(own, legacy));
        Files.writeString(legacy, "{\"drafts\":{}}");
        assertEquals("{\"drafts\":{}}", WelcomeSuiteWindow.readState(own, legacy));
        Files.writeString(own, "{\"workspaces\":{}}");
        assertEquals("{\"workspaces\":{}}", WelcomeSuiteWindow.readState(own, legacy));
        assertNotEquals(WelcomeSuiteWindow.App.CREATOR.stateFile(), WelcomeSuiteWindow.App.DESIGNER.stateFile());
    }

    /**
     * Takes a welcome from one window to the other and back in a separate JVM, on JavaFX's in-memory
     * platform (JavaFX 26 or newer) and with a program in place of zenity that answers for the user.
     */
    @Test
    void welcomesGoFromOneEditorToTheOtherAndBack(@TempDir Path home) throws Exception {
        assumeTrue(getClass().getResource("/com/sun/glass/ui/headless/HeadlessPlatformFactory.class") != null,
            "JavaFX has no headless platform before version 26");
        assumeTrue(OSUtils.isLinux(), "only Linux uses zenity");
        Path bin = Files.createDirectory(home.resolve("bin")), log = home.resolve("exchange.log");
        Path zenity = Files.writeString(bin.resolve("zenity"),
            "#!/bin/sh\necho \"$@\" >> '" + home + "/asked'\n[ -s '" + home + "/answer' ] || exit 1\ncat '" + home + "/answer'\n");
        assertTrue(zenity.toFile().setExecutable(true));
        ProcessBuilder builder = new ProcessBuilder(
            Path.of(System.getProperty("java.home"), "bin", "java").toString(),
            "-Duser.home=" + home, "-Dglass.platform=Headless", "-Dprism.order=sw",
            "--enable-native-access=ALL-UNNAMED",
            "-cp", System.getProperty("java.class.path"), Exchange.class.getName(), home.toString())
            .redirectErrorStream(true).redirectOutput(log.toFile());
        builder.environment().merge("PATH", bin.toString(), (path, first) -> first + ":" + path);
        Process process = builder.start();
        try {
            assertTrue(process.waitFor(60, TimeUnit.SECONDS), () -> "timed out: " + read(log));
            assertEquals(0, process.exitValue(), () -> read(log));
        } finally {
            process.destroyForcibly().waitFor();
        }
    }

    private static String read(Path file) {
        try {
            return Files.readString(file);
        } catch (Exception ex) {
            return ex.toString();
        }
    }

    public static final class Exchange {
        private static Path home;

        public static void main(String[] args) {
            home = Path.of(args[0]);
            try {
                Platform.startup(() -> Platform.setImplicitExit(false));
                run();
                System.exit(0);
            } catch (Throwable failure) {
                failure.printStackTrace();
                System.exit(1);
            }
        }

        private static void run() throws Exception {
            Path states = Path.of(org.filetopia.core.util.Utils.getHomeFolder());
            assertTrue(states.startsWith(home), "not the drafts of the user");
            WebView creator = open(WelcomeSuiteWindow.App.CREATOR), designer = open(WelcomeSuiteWindow.App.DESIGNER);
            until(creator, "!document.getElementById('apply-room').hidden");
            script(creator, "document.getElementById('body').value = 'Hola $nick 🌿';"
                + "document.getElementById('body').dispatchEvent(new Event('input', {bubbles: true}))");

            // Cancelling saves nothing, and leaves the window usable.
            click(creator, "[data-welcome=save]");
            until(() -> Files.exists(home.resolve("asked")) && onFx(() -> !creator.isDisabled()));
            assertTrue(Files.readString(home.resolve("asked")).contains("--save --confirm-overwrite"));

            Path first = home.resolve("de Creator.ftwelcome"), second = home.resolve("vuelta.ftwelcome");
            answer(first);
            click(creator, "[data-welcome=save]");
            until(() -> has(first, "}"));
            JSONObject saved = new JSONObject(Files.readString(first));
            assertEquals("filetopia-welcome", saved.getString("format"));
            assertEquals("Hola $nick 🌿", saved.getJSONObject("draft").getString("body"));

            click(designer, "[data-welcome=open]");
            until(designer, "document.getElementById('welcome-exchange').open");
            assertEquals(Boolean.TRUE, script(designer, """
                (() => {
                  const area = [...document.querySelectorAll('#exchange-fields textarea')].find(a => a.value === 'Hola $nick 🌿');
                  if (!area) return false;
                  area.value = 'De vuelta, $nick';
                  area.oninput();
                  return true;
                })()"""));
            answer(home.resolve("vuelta"));  // without the extension
            click(designer, "#exchange-save");
            until(() -> has(second, "}"));

            answer(second);
            click(creator, "[data-welcome=open]");
            until(creator, "document.getElementById('welcome-exchange').open");
            click(creator, "#exchange-use");
            until(creator, "document.getElementById('body').value === 'De vuelta, $nick'");

            // A design of Designer, with a pasted picture, opens in Creator.
            script(designer, "document.getElementById('welcome-exchange').close()");
            onFx(() -> {
                ClipboardContent content = new ClipboardContent();
                content.putImage(new WritableImage(40, 30));
                return Clipboard.getSystemClipboard().setContent(content);
            });
            assertEquals(Boolean.TRUE, script(designer, "window.studioClipboard.pasteImage()"));
            Path third = home.resolve("de Designer.ftwelcome");
            until(() -> has(WelcomeSuiteWindow.App.DESIGNER.stateFile(), "data:image/png;base64,"));
            answer(third);
            click(designer, "[data-welcome=save]");
            until(() -> has(third, "data:image/png;base64,"));
            click(creator, "[data-welcome=open]");
            until(creator, "document.getElementById('exchange-title').textContent === 'Welcome Designer'");

            // Its own projects need a dialog of the client too.
            Path project = home.resolve("proyecto.json");
            answer(project);
            onFx(() -> { Platform.runLater(() -> designer.getEngine().executeScript(
                "window.studioWindow.save('welcome-designer.json', '{}')")); return null; });
            until(() -> has(project, "{}"));

            // Each has its own drafts, and those of Welcome Studio were not written.
            assertTrue(Files.readString(WelcomeSuiteWindow.App.CREATOR.stateFile()).contains("De vuelta, $nick"));
            assertFalse(Files.readString(WelcomeSuiteWindow.App.DESIGNER.stateFile()).contains("De vuelta, $nick"));
            assertFalse(Files.exists(WelcomeStudioWindow.defaultStateFile()));

            // A change of theme in the client keeps the room.
            onFx(() -> { org.filetopia.gui.web.WebViewHost.refreshAppearance(); return null; });
            assertEquals("Apply to #probe", script(creator, "document.getElementById('apply-room').textContent"));

            // A window that is opened again has the last draft.
            onFx(() -> { List.copyOf(Window.getWindows()).forEach(window -> ((Stage) window).close()); return null; });
            open(WelcomeSuiteWindow.App.CREATOR);
            until(lastOpened(), "document.getElementById('body').value === 'De vuelta, $nick'");
            welcomeOfTheRoom();
        }

        /** The welcome of the room, from its editor to those of the suite and back. */
        private static void welcomeOfTheRoom() throws Exception {
            onFx(() -> { List.copyOf(Window.getWindows()).forEach(Window::hide); return null; });
            var status = org.filetopia.core.model.Status.getInstance();
            if (status.properties == null) status.properties = new org.filetopia.core.util.TagValues();
            var loader = new javafx.fxml.FXMLLoader(RoomProperties.class.getResource("RoomProperties.fxml"), Main.i18n.getResources());
            WebView editor = onFx(() -> {
                Stage stage = new Stage();
                stage.setScene(new javafx.scene.Scene(loader.load()));
                stage.show();
                var room = RoomProperties.class.getDeclaredField("FRoom");
                room.setAccessible(true);
                room.set(loader.getController(), "probe");
                return (WebView) loader.getNamespace().get("editView");
            });
            var studio = (Button) loader.getNamespace().get("btnWelcomeStudio");
            var canvas = (Button) loader.getNamespace().get("btnWelcomeDesigner");
            assertTrue(studio.isVisible());
            assertEquals(List.of(Main.i18n.tr("Edit HTML")), canvas.getContextMenu().getItems().stream().map(item -> item.getText()).toList());
            until(editor, "typeof getcurline === 'function' && typeof sethtml === 'function'");

            String own = "<div><b>Hola a todos</b></div><div>Normas en <a href=\"https://example.org/n\">la web</a></div>";
            onFx(() -> { RoomProperties.setWelcome("probe", own); return null; });
            until(() -> welcome().contains("Hola a todos"));

            // The canvas has it, and not its example.
            WebView designer = open(canvas, "Welcome Designer - #probe");
            String source = "document.getElementById('source').value";
            until(designer, source + ".includes('Hola a todos') && " + source + ".includes('https://example.org/n')");
            assertEquals(Boolean.FALSE, script(designer, source + ".includes('PHOTO CLUB')"));

            // Another welcome is replaced only if the user says so.
            click(designer, "#apply-room");
            answerWarning(javafx.scene.control.ButtonType.CANCEL);
            assertFalse(welcome().contains("POSITIONRELATIVE"));
            click(designer, "#apply-room");
            answerWarning(javafx.scene.control.ButtonType.OK);
            until(() -> welcome().contains("POSITIONRELATIVE"));

            // The design is replaced without asking, and opens again as it was after others were edited.
            Object made = script(designer, source);
            click(designer, "#apply-room");
            until(() -> has(WelcomeSuiteWindow.App.DESIGNER.roomsFile(), "\"applied\""));
            onFx(() -> { ((Stage) designer.getScene().getWindow()).close(); return null; });
            Files.delete(WelcomeSuiteWindow.App.DESIGNER.stateFile());
            Path rooms = WelcomeSuiteWindow.App.DESIGNER.roomsFile();
            Files.writeString(rooms, new JSONObject(Files.readString(rooms)).put("last", "other").toString());
            WebView again = open(canvas, "Welcome Designer - #probe");
            until(() -> made.equals(script(again, source)), "the design of the room");

            // The templates have its text.
            WebView creator = open(studio, "Welcome Creator - #probe");
            until(creator, "document.getElementById('body').value === 'Hola a todos\\nNormas en la web'");
        }

        private static String welcome() throws Exception { return onFx(() -> RoomProperties.currentWelcome("probe")); }

        private static WebView open(Button button, String title) throws Exception {
            onFx(() -> { button.fire(); return null; });
            WebView view = lastOpened();
            assertEquals(title, onFx(() -> ((Stage) view.getScene().getWindow()).getTitle()));
            until(view, "!!window.app && !!window.ftWelcomeReader");
            return view;
        }

        private static void answerWarning(javafx.scene.control.ButtonType answer) throws Exception {
            Callable<javafx.scene.control.DialogPane> dialog = () -> Window.getWindows().stream().map(window -> window.getScene().getRoot())
                .filter(root -> root instanceof javafx.scene.control.DialogPane).map(root -> (javafx.scene.control.DialogPane) root).findFirst().orElse(null);
            until(() -> onFx(dialog) != null, "the warning");
            onFx(() -> { ((Button) dialog.call().lookupButton(answer)).fire(); return null; });
            until(() -> onFx(dialog) == null, "the end of the warning");
        }

        private static WebView lastOpened() throws Exception {
            return onFx(() -> (WebView) Window.getWindows().getLast().getScene().getRoot().getChildrenUnmodifiable().getFirst());
        }

        private static WebView open(WelcomeSuiteWindow.App app) throws Exception {
            onFx(() -> { WelcomeSuiteWindow.open(app, "probe", "probe", "fxPro"); return null; });
            WebView view = lastOpened();
            until(view, "!!window.app && !!window.ftFileChosen");
            return view;
        }

        private static boolean has(Path file, String text) throws Exception { return Files.exists(file) && Files.readString(file).contains(text); }

        private static void answer(Path file) throws Exception { Files.writeString(home.resolve("answer"), file + "\n"); }

        /** Without waiting for it: a dialog keeps the click from returning. */
        private static void click(WebView view, String selector) {
            Platform.runLater(() -> view.getEngine().executeScript("document.querySelector('" + selector + "').click()"));
        }

        private static Object script(WebView view, String code) throws Exception {
            return onFx(() -> view.getEngine().executeScript(code));
        }

        private static void until(WebView view, String code) throws Exception {
            until(() -> Boolean.TRUE.equals(script(view, code)), code);
        }

        private static void until(Callable<Boolean> ready) throws Exception { until(ready, "a file"); }

        private static void until(Callable<Boolean> ready, String what) throws Exception {
            for (int i = 0; i < 100; i++) {
                if (ready.call()) return;
                Thread.sleep(80);
            }
            throw new AssertionError("still waiting for " + what);
        }

        private static <T> T onFx(Callable<T> task) throws Exception {
            FutureTask<T> future = new FutureTask<>(task);
            Platform.runLater(future);
            return future.get(20, TimeUnit.SECONDS);
        }
    }
}
