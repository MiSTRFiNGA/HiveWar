package com.eric.hivewar.vr;

import android.app.Activity;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.Choreographer;
import android.view.Surface;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/**
 * HiVE WAR VR. The game page ships inside the APK (assets/game) and runs in a WebView on the headset;
 * nothing is streamed. Native code (libhivewar_vr.so) owns the OpenXR session: it hands us the Surface of the
 * VR "screen" and we draw the WebView into it every vsync. Controls come back to the page through
 * {@code QuestNative.pad()}, which quest.js polls each frame. For the tabletop and first-person views the page
 * also sends the scene ({@code QuestNative.world()} / {@code scene()}, see quest_scene.js), and native code
 * loads the game's pictures through {@link #loadImage}.
 */
public class MainActivity extends Activity implements Choreographer.FrameCallback {
    private static final String TAG = "HiveWarVR";
    // Must match kScreenPixelsW / kScreenPixelsH in hive_xr.cpp.
    private static final int LONG_SIDE = 1920, SHORT_SIDE = 1080, CITY_W = 2560, CITY_H = 1280;
    private static volatile int SCREEN_W = SHORT_SIDE, SCREEN_H = LONG_SIDE;
    // The test app with the 3D city (CITY=1 quest/build_quest.sh): its own app id, a wide screen, the page's ?city.
    private static final String CITY_SUFFIX = ".city";

    static { System.loadLibrary("hivewar_vr"); }

    private native void nativeStart(String filesDir);
    private native void nativeSetResumed(boolean resumed);
    private native void nativeStop();
    private static native String nativePad();
    private static native void nativeWorld(String text);
    private static native void nativeScene(String text);
    private static native void nativeForge(String text);
    private static native void nativeFireworks(String line);
    private static native void nativeSetVr(boolean on);

    private static volatile android.content.res.AssetManager assets;

    private static volatile MainActivity self;  // for captureScreen (XR thread)
    private final Handler ui = new Handler(Looper.getMainLooper());
    private WebView web;
    private volatile Surface screen;
    private boolean drawing;
    // The city's rounds: the page draws both eyes and that goes to a texture the headset code turns with your head (vr_page.h).
    private static final int VR_TAIL = 4;  // a flat picture reaches us a few frames after the page asks for it
    private volatile android.graphics.SurfaceTexture vrTexture;
    private volatile Surface vrSurface;
    private boolean vrWanted, vrOn;
    private int vrTail;
    private int drawn;
    private long drawnAt;

    /** The page's window.QuestNative. Called on a WebView thread. */
    public static final class Bridge {
        @JavascriptInterface
        public String pad() { return nativePad(); }
        @JavascriptInterface
        public void world(String text) { if (text != null) nativeWorld(text); }
        @JavascriptInterface
        public void scene(String text) { if (text != null) nativeScene(text); }
        /** The Forge screen asks for something (quest/cpp/forge_link.h). */
        @JavascriptInterface
        public void forge(String text) { if (text != null) nativeForge(text); }
        /** One rocket of a cleared level's fireworks (quest/cpp/fireworks.h). */
        @JavascriptInterface
        public void fireworks(String line) { if (line != null) nativeFireworks(line); }
        /** The page starts (or stops) drawing the round for both eyes. */
        @JavascriptInterface
        public void vr(boolean on) {
            final MainActivity a = self;
            if (a != null) a.ui.post(() -> { a.vrWanted = on; a.vrTail = VR_TAIL; });
        }
    }

    /** Called by native code (XR thread): a game picture as {width, height, ARGB pixels...}, or null. */
    @SuppressWarnings("unused")
    public static int[] loadImage(String path) {
        return SceneImages.load(assets, path);
    }

    /**
     * Called by native code (XR thread) for a snapshot: the game screen as {width, height, ARGB pixels...}, or null.
     * Copies the last frame posted to the screen surface (PixelCopy), so the hardware-drawn game canvas is in it;
     * that frame is stored upside down for the compositor, so it is flipped back here. Waits up to 1 s.
     */
    @SuppressWarnings("unused")
    public static int[] captureScreen() {
        final MainActivity a = self;
        final Surface source = a == null ? null : a.screen;
        if (source == null || !source.isValid()) return null;
        final Bitmap bm = Bitmap.createBitmap(SCREEN_W, SCREEN_H, Bitmap.Config.ARGB_8888);
        final int[] result = {-1};
        final java.util.concurrent.CountDownLatch done = new java.util.concurrent.CountDownLatch(1);
        try {
            android.view.PixelCopy.request(source, bm, r -> { result[0] = r; done.countDown(); }, a.ui);
            done.await(1, java.util.concurrent.TimeUnit.SECONDS);
        } catch (IllegalArgumentException e) {
            Log.w(TAG, "snapshot screen copy failed: " + e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        if (result[0] != android.view.PixelCopy.SUCCESS) {
            Log.w(TAG, "snapshot screen copy result " + result[0]);
            bm.recycle();
            return null;
        }
        int[] px = new int[2 + SCREEN_W * SCREEN_H];
        px[0] = SCREEN_W;
        px[1] = SCREEN_H;
        for (int y = 0; y < SCREEN_H; ++y)  // flip back upright
            bm.getPixels(px, 2 + y * SCREEN_W, SCREEN_W, 0, SCREEN_H - 1 - y, SCREEN_W, 1);
        bm.recycle();
        return px;
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        self = this;
        QuestLog.start(this);
        assets = getAssets();
        final boolean city = getPackageName().endsWith(CITY_SUFFIX);
        if (city) { SCREEN_W = CITY_W; SCREEN_H = CITY_H; }
        java.io.File files = getExternalFilesDir(null);
        // Dev switch: an empty files/debug_webview (adb shell touch) opens the page to chrome://inspect.
        if (new java.io.File(files, "debug_webview").exists()) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setBackgroundColor(Color.BLACK);
        web.addJavascriptInterface(new Bridge(), "QuestNative");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                Log.i(TAG, "[page] " + m.messageLevel() + " " + m.message() + " @" + m.sourceId() + ":" + m.lineNumber());
                return true;
            }
        });
        FrameLayout root = new FrameLayout(this);
        root.addView(web, new FrameLayout.LayoutParams(SCREEN_W, SCREEN_H));
        setContentView(root);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return GameAssets.serve(assets, request.getUrl());
            }
        });
        web.loadUrl(GameAssets.START_URL + (city ? "" : "?flat"));
        new java.io.File(files, "logs").mkdirs();
        nativeStart(files.getAbsolutePath());
    }

    /** Called by native code (XR thread) once the screen swapchain exists. */
    @SuppressWarnings("unused")
    public void onScreenSurface(Surface surface) {
        screen = surface;
        ui.post(this::startDrawing);
        Log.i(TAG, "screen surface ready");
    }

    /** Called by native code (XR thread, its GL context current): the page's VR picture goes into this texture. */
    @SuppressWarnings("unused")
    public void onVrTexture(int texture, int width, int height) {
        android.graphics.SurfaceTexture t = new android.graphics.SurfaceTexture(texture);
        t.setDefaultBufferSize(width, height);
        vrTexture = t;
        vrSurface = new Surface(t);
    }

    /** Called by native code (XR thread) each frame of a VR round: the newest picture, and how to read it. */
    @SuppressWarnings("unused")
    public void latchVr(float[] transform) {
        vrTexture.updateTexImage();
        vrTexture.getTransformMatrix(transform);
    }

    /** Which surface this frame goes to. Leaving VR waits a few frames, so no side-by-side picture lands on the flat screen. */
    private Surface pickTarget() {
        final Surface vr = vrSurface;
        if (vr == null) return screen;
        if (vrWanted) vrOn = true;
        else if (vrOn && --vrTail <= 0) vrOn = false;
        return vrOn ? vr : screen;
    }

    /** Called by native code when the XR session has ended for good. */
    @SuppressWarnings("unused")
    public void onXrFinished() {
        vrSurface = null;  // nobody takes pictures from it any more
        ui.post(this::finish);
    }

    private void startDrawing() {
        if (drawing) return;
        drawing = true;
        Choreographer.getInstance().postFrameCallback(this);
    }

    @Override
    public void doFrame(long frameTimeNanos) {
        if (!drawing) return;
        Surface target = pickTarget();
        if (target != null && target.isValid()) {
            try {
                Canvas c = target.lockHardwareCanvas();
                try {
                    c.drawColor(Color.BLACK);
                    // The compositor reads Android-surface swapchains bottom-up: flip so the page is upright.
                    if (target == screen) c.scale(1f, -1f, SCREEN_W / 2f, SCREEN_H / 2f);
                    web.draw(c);
                } finally {
                    target.unlockCanvasAndPost(c);
                }
                nativeSetVr(target != screen);  // after the first picture is there
                drawn++;
                if (frameTimeNanos - drawnAt > 10_000_000_000L) {
                    Log.i(TAG, "[draw] " + drawn + " frames, web " + web.getWidth() + "x" + web.getHeight()
                        + " shown=" + web.isShown() + " hw=" + c.isHardwareAccelerated());
                    drawn = 0;
                    drawnAt = frameTimeNanos;
                }
            } catch (RuntimeException e) {
                Log.w(TAG, "screen draw failed: " + e);
            }
        }
        Choreographer.getInstance().postFrameCallback(this);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.resumeTimers();
        nativeSetResumed(true);
        if (screen != null) startDrawing();
    }

    @Override
    protected void onPause() {
        nativeSetResumed(false);
        drawing = false;
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        drawing = false;
        nativeStop();
        web.destroy();
        super.onDestroy();
    }
}
