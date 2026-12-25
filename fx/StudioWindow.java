import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.FutureTask;
import java.util.concurrent.TimeUnit;

/** Offline launcher using the same WebView runtime as Filetopia FX. */
public final class StudioWindow {
    private static Object engine, view, stage;
    private static String title;
    private static boolean designer;
    private static StudioClipboard clipboard;
    private static final StudioWindow actions=new StudioWindow();
    private static void enableConfirm() throws Exception {
        Class<?> callback=fx("util.Callback");
        Object handler=java.lang.reflect.Proxy.newProxyInstance(callback.getClassLoader(),new Class<?>[]{callback},
            (proxy,method,args)->{
                if(!method.getName().equals("call"))return null;
                Class<?> kind=fx("scene.control.Alert$AlertType");
                var dialog=fx("scene.control.Alert").getConstructor(kind).newInstance(kind.getField("CONFIRMATION").get(null));
                StudioClipboard.call(dialog,"initOwner",fx("stage.Window"),stage);
                StudioClipboard.call(dialog,"setHeaderText",String.class,title);
                StudioClipboard.call(dialog,"setContentText",String.class,String.valueOf(args[0]));
                var choice=(java.util.Optional<?>)StudioClipboard.get(dialog,"showAndWait");
                return choice.isPresent() && choice.get().equals(fx("scene.control.ButtonType").getField("OK").get(null));
            });
        StudioClipboard.call(engine,"setConfirmHandler",callback,handler);
    }

    private static Class<?> fx(String name) throws Exception { return StudioClipboard.fx(name); }
    private static Object run(String script) throws Exception { return StudioClipboard.call(engine,"executeScript",String.class,script); }
    private static <T> T onFX(java.util.concurrent.Callable<T> task) throws Exception {
        var future = new FutureTask<T>(task);
        fx("application.Platform").getMethod("runLater",Runnable.class).invoke(null,future);
        return future.get(30,TimeUnit.SECONDS);
    }
    public static void main(String[] args) {
        try {
            if (args.length!=1 || (!"Creator".equals(args[0]) && !"Designer".equals(args[0])))
                throw new IllegalArgumentException("Choose Creator or Designer");
            designer="Designer".equals(args[0]);
            title="Welcome "+args[0];
            Path base=Path.of(StudioWindow.class.getProtectionDomain().getCodeSource().getLocation().toURI()).getParent();
            Path page=base.resolve(designer ? "welcome-designer.html" : "index.html").toRealPath();
            fx("application.Platform").getMethod("startup",Runnable.class).invoke(null,(Runnable)()->{});
            onFX(()->{
                view=fx("scene.web.WebView").getConstructor().newInstance();
                engine=StudioClipboard.get(view,"getEngine");
                // The original standalone FX launcher opened the canvas. Retain
                // that WebView profile so Designer can import its previous draft.
                File profile=new File(System.getProperty("user.home"),designer
                    ? ".local/share/filetopia-welcome-studio/webview"
                    : ".local/share/filetopia-welcome-creator/webview");
                Files.createDirectories(profile.toPath());
                StudioClipboard.call(engine,"setUserDataDirectory",File.class,profile);
                var scene=fx("scene.Scene").getConstructor(fx("scene.Parent"),double.class,double.class).newInstance(view,1350.,855.);
                stage=fx("stage.Stage").getConstructor().newInstance();
                StudioClipboard.call(stage,"setTitle",String.class,title+" · Filetopia FX");
                StudioClipboard.call(stage,"setScene",fx("scene.Scene"),scene);
                StudioClipboard.get(stage,"show");
                enableConfirm();
                StudioClipboard.call(engine,"load",String.class,page.toUri().toString());
                return null;
            });
            for(int i=0;i<300;i++) {
                Thread.sleep(80);
                if(onFX(()->Boolean.TRUE.equals(run("typeof window.ftBridgeReady === 'function' && document.readyState === 'complete'")))){
                    onFX(()->{
                        clipboard=StudioClipboard.install(view,designer);
                        Object window=run("window");
                        Class.forName("netscape.javascript.JSObject").getMethod("setMember",String.class,Object.class)
                            .invoke(window,"studioWindow",actions);
                        return null;
                    });
                    return;
                }
            }
            throw new IllegalStateException(title+" did not finish loading.");
        } catch(Exception error) { error.printStackTrace();System.exit(1); }
    }
    public void toggleFullscreen() {
        try {
            StudioClipboard.call(stage,"setFullScreen",boolean.class,!Boolean.TRUE.equals(StudioClipboard.get(stage,"isFullScreen")));
        } catch(Exception ignored) {}
    }
    public boolean save(String name,String text) {
        if(!"welcome.ftwelcome".equals(name)&&!name.matches("[a-z0-9-]+-welcome[.]html")&&!(designer && "welcome-designer.json".equals(name)))return false;
        try {
            var dialog=fx("stage.FileChooser").getConstructor().newInstance();
            StudioClipboard.call(dialog,"setInitialFileName",String.class,name);
            File file=(File)StudioClipboard.call(dialog,"showSaveDialog",fx("stage.Window"),stage);
            if(file==null)return false;
            Files.writeString(file.toPath(),text);
            return true;
        }catch(Exception ex){return false;}
    }
}
