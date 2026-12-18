package com.prosub.app;

import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.core.app.NotificationCompat;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.HashMap;

public class ProSubService extends Service {
    static final String RUN = "prosub_run", DONE = "prosub_done";
    static volatile boolean queueActive = false;
    static volatile boolean runnerOn = false;
    static volatile String cmd = "";
    static WebView runner;
    private PowerManager.WakeLock wl;

    static void channels(Context c) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            m.createNotificationChannel(new NotificationChannel(RUN, "Working", NotificationManager.IMPORTANCE_LOW));
            m.createNotificationChannel(new NotificationChannel(DONE, "Finished", NotificationManager.IMPORTANCE_DEFAULT));
        }
    }

    static PendingIntent open(Context c) {
        Intent i = new Intent(c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static PendingIntent act(Context c, String a, int code) {
        Intent i = new Intent(c, CmdReceiver.class);
        i.setAction(a);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static Notification note(Context c, String t, int dn, int tt, boolean q) {
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, RUN)
                .setSmallIcon(android.R.drawable.stat_notify_sync)
                .setContentTitle("ProSub").setContentText(t)
                .setOngoing(true).setOnlyAlertOnce(true).setContentIntent(open(c))
                .setProgress(tt, dn, tt <= 0);
        if (q) {
            b.addAction(0, "Pause", act(c, "pause", 1));
            b.addAction(0, "Stop", act(c, "stop", 2));
        }
        return b.build();
    }

    static void done(Context c, String title, String text) {
        channels(c);
        Notification n = new NotificationCompat.Builder(c, DONE)
                .setSmallIcon(android.R.drawable.stat_sys_download_done)
                .setContentTitle(title).setContentText(text)
                .setAutoCancel(true).setContentIntent(open(c)).build();
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE))
                .notify((int) (System.currentTimeMillis() % 100000) + 10, n);
    }

    static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        return "application/octet-stream";
    }

    @Override
    public int onStartCommand(Intent i, int f, int id) {
        channels(this);
        String t = (i != null && i.getStringExtra("text") != null) ? i.getStringExtra("text") : "ProSub is working";
        int dn = i != null ? i.getIntExtra("done", 0) : 0;
        int tt = i != null ? i.getIntExtra("total", 0) : 0;
        boolean q = i != null && i.getBooleanExtra("queue", false);
        queueActive = q;
        Notification n = note(this, t, dn, tt, q);
        if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC);
        else startForeground(1, n);
        if (q && wl == null) {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            wl = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "prosub:run");
            wl.acquire(10L * 60 * 60 * 1000);
        }
        return START_NOT_STICKY;
    }

    @Override
    public void onTaskRemoved(Intent r) {
        if (queueActive) {
            startRunner();
        } else {
            done(this, "ProSub paused", "The app was closed. Tap to continue.");
            stopSelf();
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    void startRunner() {
        if (runnerOn) return;
        runnerOn = true;
        final Context ctx = getApplicationContext();
        final ProSubService svc = this;
        new Handler(Looper.getMainLooper()).post(new Runnable() {
            @Override
            public void run() {
                try {
                    WebView w = new WebView(ctx);
                    WebSettings s = w.getSettings();
                    s.setJavaScriptEnabled(true);
                    s.setDomStorageEnabled(true);
                    w.addJavascriptInterface(new Bg(svc), "ProSubBg");
                    w.setWebViewClient(new WebViewClient() {
                        @Override
                        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest rq) {
                            Uri u = rq.getUrl();
                            if (!"localhost".equals(u.getHost())) return null;
                            String p = u.getPath();
                            if (p == null || p.equals("/")) p = "/index.html";
                            try {
                                InputStream in = ctx.getAssets().open("public" + p);
                                return new WebResourceResponse(mime(p), "UTF-8", in);
                            } catch (Exception e) {
                                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
                            }
                        }
                    });
                    runner = w;
                    w.loadUrl("https://localhost/runner.html");
                } catch (Exception e) {
                    runnerOn = false;
                }
            }
        });
    }

    static void stopRunnerNow() {
        final WebView w = runner;
        runner = null;
        runnerOn = false;
        if (w != null) {
            new Handler(Looper.getMainLooper()).post(new Runnable() {
                @Override
                public void run() {
                    try { w.loadUrl("about:blank"); w.destroy(); } catch (Exception e) { }
                }
            });
        }
    }

    static class Bg {
        final ProSubService svc;
        Bg(ProSubService s) { svc = s; }

        @JavascriptInterface
        public void progress(String text, int dn, int tt) {
            NotificationManager m = (NotificationManager) svc.getSystemService(Context.NOTIFICATION_SERVICE);
            m.notify(1, note(svc, text, dn, tt, true));
        }

        @JavascriptInterface
        public String cmd() {
            String c = ProSubService.cmd;
            ProSubService.cmd = "";
            return c;
        }

        @JavascriptInterface
        public void finish(String title, String text) {
            if (title != null && title.length() > 0) done(svc, title, text);
            new Handler(Looper.getMainLooper()).post(new Runnable() {
                @Override
                public void run() { svc.stopSelf(); }
            });
        }
    }

    @Override
    public void onDestroy() {
        stopRunnerNow();
        if (wl != null && wl.isHeld()) wl.release();
        wl = null;
        queueActive = false;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent i) { return null; }
}
