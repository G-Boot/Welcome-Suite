import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.lang.reflect.Proxy;
import java.util.Base64;
import java.util.Map;
import javax.imageio.ImageIO;

/**
 * Attach once to the trusted Welcome Studio WebView, after its document loads.
 * This uses the host's JavaFX classes at runtime, so the adapter can be built
 * with a stock JDK without redistributing JavaFX or Filetopia libraries.
 */
public final class StudioClipboard {
    private final Object engine;
    private final String location;

    static Class<?> fx(String name) throws ReflectiveOperationException {
        return Class.forName("javafx." + name);
    }
    static Object call(Object receiver, String name, Class<?> param, Object arg) throws ReflectiveOperationException {
        return receiver.getClass().getMethod(name, param).invoke(receiver, arg);
    }
    static Object get(Object receiver, String name) throws ReflectiveOperationException {
        return receiver.getClass().getMethod(name).invoke(receiver);
    }
    private Object js(String script) throws ReflectiveOperationException {
        return call(engine, "executeScript", String.class, script);
    }
    private boolean current() throws ReflectiveOperationException {
        return location.equals(get(engine, "getLocation"));
    }
    private StudioClipboard(Object view) throws ReflectiveOperationException {
        engine = get(view, "getEngine");
        location = String.valueOf(get(engine, "getLocation"));
        if (!location.startsWith("file:") && !location.startsWith("jar:file:"))
            throw new IllegalArgumentException("Attach only to the local Studio document");
    }

    /** Keep a strong reference for the lifetime of the Studio window. */
    public static StudioClipboard install(Object view) throws ReflectiveOperationException {
        return install(view, true);
    }

    public static StudioClipboard install(Object view, boolean images) throws ReflectiveOperationException {
        var adapter = new StudioClipboard(view);
        Object window = adapter.js("window");
        Class.forName("netscape.javascript.JSObject")
            .getMethod("setMember", String.class, Object.class).invoke(window, "studioClipboard", adapter);
        if (!images) return adapter;
        Class<?> handler = fx("event.EventHandler");
        Object listener = Proxy.newProxyInstance(handler.getClassLoader(), new Class<?>[]{handler},
            (proxy, method, args) -> {
                if (method.getName().equals("hashCode")) return System.identityHashCode(proxy);
                if (method.getName().equals("equals")) return proxy == args[0];
                if (method.getName().equals("toString")) return "Welcome Designer image paste";
                if (method.getName().equals("handle")) {
                    Object event = args[0];
                    if ("V".equals(String.valueOf(get(event, "getCode"))) &&
                        Boolean.TRUE.equals(get(event, "isShortcutDown")) &&
                        Boolean.FALSE.equals(get(event, "isShiftDown")) &&
                        Boolean.FALSE.equals(get(event, "isAltDown")) && adapter.pasteImage())
                        get(event, "consume");
                }
                return null;
            });
        view.getClass().getMethod("addEventFilter", fx("event.EventType"), handler).invoke(
            view, fx("scene.input.KeyEvent").getField("KEY_PRESSED").get(null), listener);
        return adapter;
    }

    private static Object clipboard() throws ReflectiveOperationException {
        return fx("scene.input.Clipboard").getMethod("getSystemClipboard").invoke(null);
    }
    private static boolean put(String method, Class<?> type, Object value) throws ReflectiveOperationException {
        Object content = fx("scene.input.ClipboardContent").getConstructor().newInstance();
        call(content, method, type, value);
        return Boolean.TRUE.equals(call(clipboard(), "setContent", Map.class, content));
    }

    /** No polling or plain-text reads. Ordinary paste stays with WebKit. */
    public boolean pasteImage() {
        try {
            if (!current() || !Boolean.TRUE.equals(js("window.ftCanPasteImage && window.ftCanPasteImage()"))) return false;
            Object image = get(clipboard(), "getImage");
            if (image == null) return false;
            double w = ((Number)get(image, "getWidth")).doubleValue();
            double h = ((Number)get(image, "getHeight")).doubleValue();
            if (w < 1 || h < 1 || w*h > 48000000) return false;
            BufferedImage pixels = (BufferedImage)fx("embed.swing.SwingFXUtils")
                .getMethod("fromFXImage", fx("scene.image.Image"), BufferedImage.class).invoke(null, image, null);
            ByteArrayOutputStream bytes = new ByteArrayOutputStream();
            ImageIO.write(pixels, "png", bytes);
            // The only variable data sent to WebKit is the standard Base64 alphabet.
            String data = Base64.getEncoder().encodeToString(bytes.toByteArray());
            return Boolean.TRUE.equals(js("window.ftPasteImage('data:image/png;base64," + data + "')"));
        } catch (Exception ex) { return false; }
    }
    public boolean copyImage(String data) {
        try {
            if (!current() || data == null || data.length() > 60000 ||
                !(data.startsWith("data:image/png;base64,") || data.startsWith("data:image/jpeg;base64,"))) return false;
            byte[] bytes = Base64.getDecoder().decode(data.substring(data.indexOf(',')+1));
            Class<?> image = fx("scene.image.Image");
            Object result = image.getConstructor(java.io.InputStream.class).newInstance(new ByteArrayInputStream(bytes));
            return Boolean.FALSE.equals(get(result, "isError")) && put("putImage", image, result);
        } catch (Exception ex) { return false; }
    }
    public boolean copyHtml(String html, String text) {
        try {
            if (!current() || html == null || html.length() > 60000) return false;
            Object content = fx("scene.input.ClipboardContent").getConstructor().newInstance();
            call(content, "putHtml", String.class, html);
            call(content, "putString", String.class, text);
            return Boolean.TRUE.equals(call(clipboard(), "setContent", Map.class, content));
        } catch (Exception ex) { return false; }
    }
    public boolean copyText(String text) {
        try { return current() && put("putString", String.class, text); }
        catch (Exception ex) { return false; }
    }
}
