package com.prosub.app;

import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.hardware.biometrics.BiometricPrompt;
import android.os.Build;
import android.os.CancellationSignal;
import android.speech.tts.TextToSpeech;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.concurrent.Executor;

@CapacitorPlugin(name = "ProSubNative")
public class ProSubPlugin extends Plugin {
    private TextToSpeech tts;
    private boolean ttsReady = false;
    static volatile int dlPct = 0;
    static volatile boolean dlDone = false;
    static volatile String dlErr = "";

    @PluginMethod
    public void startService(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getContext().checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
            getActivity().requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 77);
        }
        Intent i = new Intent(getContext(), ProSubService.class);
        i.putExtra("text", call.getString("text", "ProSub is working"));
        i.putExtra("done", call.getInt("done", 0));
        i.putExtra("total", call.getInt("total", 0));
        i.putExtra("queue", call.getBoolean("queue", false));
        try { ContextCompat.startForegroundService(getContext(), i); } catch (Exception e) { }
        call.resolve();
    }

    @PluginMethod
    public void stopService(PluginCall call) {
        getContext().stopService(new Intent(getContext(), ProSubService.class));
        call.resolve();
    }

    @PluginMethod
    public void stopRunner(PluginCall call) {
        boolean was = ProSubService.runnerOn;
        ProSubService.stopRunnerNow();
        JSObject r = new JSObject();
        r.put("wasActive", was);
        call.resolve(r);
    }

    @PluginMethod
    public void getCmd(PluginCall call) {
        JSObject r = new JSObject();
        r.put("cmd", ProSubService.cmd);
        ProSubService.cmd = "";
        call.resolve(r);
    }

    @PluginMethod
    public void showDone(PluginCall call) {
        ProSubService.done(getContext(), call.getString("title", "ProSub"), call.getString("text", ""));
        call.resolve();
    }

    @PluginMethod
    public void getShared(PluginCall call) {
        JSArray a = new JSArray();
        synchronized (Shared.list) {
            for (String[] f : Shared.list) {
                JSObject o = new JSObject();
                o.put("name", f[0]);
                o.put("text", f[1]);
                a.put(o);
            }
            Shared.list.clear();
        }
        JSObject r = new JSObject();
        r.put("files", a);
        call.resolve(r);
    }

    @PluginMethod
    public void biometric(final PluginCall call) {
        final boolean[] fin = {false};
        if (Build.VERSION.SDK_INT < 28) {
            JSObject r = new JSObject();
            r.put("ok", false);
            call.resolve(r);
            return;
        }
        final Executor ex = ContextCompat.getMainExecutor(getContext());
        getActivity().runOnUiThread(() -> {
            BiometricPrompt bp = new BiometricPrompt.Builder(getContext())
                    .setTitle("Unlock ProSub")
                    .setNegativeButton("Use PIN", ex, (d, w) -> {
                        if (!fin[0]) { fin[0] = true; JSObject r = new JSObject(); r.put("ok", false); call.resolve(r); }
                    }).build();
            bp.authenticate(new CancellationSignal(), ex, new BiometricPrompt.AuthenticationCallback() {
                @Override
                public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult res) {
                    if (!fin[0]) { fin[0] = true; JSObject r = new JSObject(); r.put("ok", true); call.resolve(r); }
                }
                @Override
                public void onAuthenticationError(int c, CharSequence m) {
                    if (!fin[0]) { fin[0] = true; JSObject r = new JSObject(); r.put("ok", false); call.resolve(r); }
                }
            });
        });
    }

    private void say(PluginCall call, String text, String lang) {
        JSObject r = new JSObject();
        if (!ttsReady) { r.put("ok", false); r.put("reason", "engine"); call.resolve(r); return; }
        java.util.Locale loc = new java.util.Locale(lang);
        int a = tts.isLanguageAvailable(loc);
        if (a < TextToSpeech.LANG_AVAILABLE) { r.put("ok", false); r.put("reason", "data"); call.resolve(r); return; }
        tts.setLanguage(loc);
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "prosub");
        r.put("ok", true);
        call.resolve(r);
    }

    @PluginMethod
    public void speak(final PluginCall call) {
        final String text = call.getString("text", "");
        final String lang = call.getString("lang", "si");
        if (tts == null) {
            tts = new TextToSpeech(getContext(), new TextToSpeech.OnInitListener() {
                @Override
                public void onInit(int status) {
                    ttsReady = status == TextToSpeech.SUCCESS;
                    say(call, text, lang);
                }
            });
        } else {
            say(call, text, lang);
        }
    }

    @PluginMethod
    public void ttsBusy(PluginCall call) {
        JSObject r = new JSObject();
        r.put("busy", tts != null && tts.isSpeaking());
        call.resolve(r);
    }

    @PluginMethod
    public void stopSpeak(PluginCall call) {
        if (tts != null) tts.stop();
        call.resolve();
    }

    @PluginMethod
    public void installVoice(PluginCall call) {
        Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            getContext().startActivity(i);
        } catch (Exception e) {
            try {
                Intent s = new Intent("com.android.settings.TTS_SETTINGS");
                s.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(s);
            } catch (Exception e2) { }
        }
        call.resolve();
    }

    @PluginMethod
    public void downloadApk(PluginCall call) {
        final String url = call.getString("url", "");
        dlPct = 0; dlDone = false; dlErr = "";
        new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    String u = url;
                    java.net.HttpURLConnection c;
                    int hops = 0;
                    while (true) {
                        c = (java.net.HttpURLConnection) new java.net.URL(u).openConnection();
                        c.setInstanceFollowRedirects(false);
                        int rc = c.getResponseCode();
                        if (rc >= 300 && rc < 400 && hops < 6) { u = c.getHeaderField("Location"); hops++; c.disconnect(); continue; }
                        if (rc != 200) throw new Exception("HTTP " + rc);
                        break;
                    }
                    long total = c.getContentLengthLong();
                    java.io.File f = new java.io.File(getContext().getCacheDir(), "prosub-update.apk");
                    java.io.InputStream in = c.getInputStream();
                    java.io.FileOutputStream o = new java.io.FileOutputStream(f);
                    byte[] b = new byte[32768];
                    int n;
                    long got = 0;
                    while ((n = in.read(b)) > 0) { o.write(b, 0, n); got += n; if (total > 0) dlPct = (int) (got * 100 / total); }
                    o.close();
                    in.close();
                    dlPct = 100;
                    dlDone = true;
                } catch (Exception e) {
                    dlErr = String.valueOf(e.getMessage());
                    dlDone = true;
                }
            }
        }).start();
        call.resolve();
    }

    @PluginMethod
    public void progress(PluginCall call) {
        JSObject r = new JSObject();
        r.put("pct", dlPct);
        r.put("done", dlDone);
        r.put("err", dlErr);
        r.put("inst", InstallReceiver.msg);
        call.resolve(r);
    }

    @PluginMethod
    public void installApk(PluginCall call) {
        JSObject r = new JSObject();
        try {
            android.content.Context ctx = getContext();
            if (Build.VERSION.SDK_INT >= 26 && !ctx.getPackageManager().canRequestPackageInstalls()) {
                Intent s = new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, android.net.Uri.parse("package:" + ctx.getPackageName()));
                s.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(s);
                r.put("needPermission", true);
                call.resolve(r);
                return;
            }
            InstallReceiver.msg = "";
            java.io.File f = new java.io.File(ctx.getCacheDir(), "prosub-update.apk");
            PackageInstaller pi = ctx.getPackageManager().getPackageInstaller();
            PackageInstaller.SessionParams sp = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            if (Build.VERSION.SDK_INT >= 31) sp.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
            int sid = pi.createSession(sp);
            PackageInstaller.Session s = pi.openSession(sid);
            java.io.InputStream in = new java.io.FileInputStream(f);
            java.io.OutputStream out = s.openWrite("prosub", 0, f.length());
            byte[] b = new byte[65536];
            int n;
            while ((n = in.read(b)) > 0) out.write(b, 0, n);
            s.fsync(out);
            in.close();
            out.close();
            Intent it = new Intent(ctx, InstallReceiver.class);
            it.setAction("com.prosub.app.INSTALL_DONE");
            int fl = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
            PendingIntent p = PendingIntent.getBroadcast(ctx, sid, it, fl);
            s.commit(p.getIntentSender());
            s.close();
            r.put("needPermission", false);
            call.resolve(r);
        } catch (Exception e) {
            call.reject(String.valueOf(e.getMessage()));
        }
    }
}
