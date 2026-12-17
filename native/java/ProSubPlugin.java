package com.prosub.app;

import android.content.Intent;
import android.content.pm.PackageManager;
import android.hardware.biometrics.BiometricPrompt;
import android.os.Build;
import android.os.CancellationSignal;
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

    @PluginMethod
    public void startService(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getContext().checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
            getActivity().requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 77);
        }
        Intent i = new Intent(getContext(), ProSubService.class);
        i.putExtra("text", call.getString("text", "ProSub is working"));
        i.putExtra("done", call.getInt("done", 0));
        i.putExtra("total", call.getInt("total", 0));
        try { ContextCompat.startForegroundService(getContext(), i); } catch (Exception e) { }
        call.resolve();
    }

    @PluginMethod
    public void stopService(PluginCall call) {
        getContext().stopService(new Intent(getContext(), ProSubService.class));
        call.resolve();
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

    static volatile int dlPct = 0;
    static volatile boolean dlDone = false;
    static volatile String dlErr = "";

    @PluginMethod
    public void downloadApk(PluginCall call) {
        final String url = call.getString("url", "");
        final String tok = call.getString("token", "");
        dlPct = 0; dlDone = false; dlErr = "";
        new Thread(() -> {
            try {
                String u = url;
                java.net.HttpURLConnection c;
                int hops = 0;
                while (true) {
                    c = (java.net.HttpURLConnection) new java.net.URL(u).openConnection();
                    c.setInstanceFollowRedirects(false);
                    c.setRequestProperty("Accept", "application/octet-stream");
                    if (!tok.isEmpty() && hops == 0) c.setRequestProperty("Authorization", "Bearer " + tok);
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
                o.close(); in.close();
                dlPct = 100; dlDone = true;
            } catch (Exception e) { dlErr = String.valueOf(e.getMessage()); dlDone = true; }
        }).start();
        call.resolve();
    }

    @PluginMethod
    public void progress(PluginCall call) {
        JSObject r = new JSObject();
        r.put("pct", dlPct); r.put("done", dlDone); r.put("err", dlErr);
        call.resolve(r);
    }

    @PluginMethod
    public void installApk(PluginCall call) {
        try {
            android.content.Context ctx = getContext();
            JSObject r = new JSObject();
            if (Build.VERSION.SDK_INT >= 26 && !ctx.getPackageManager().canRequestPackageInstalls()) {
                Intent s = new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, android.net.Uri.parse("package:" + ctx.getPackageName()));
                s.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(s);
                r.put("needPermission", true);
                call.resolve(r);
                return;
            }
            java.io.File f = new java.io.File(ctx.getCacheDir(), "prosub-update.apk");
            android.net.Uri u = androidx.core.content.FileProvider.getUriForFile(ctx, ctx.getPackageName() + ".fileprovider", f);
            Intent i = new Intent(Intent.ACTION_VIEW);
            i.setDataAndType(u, "application/vnd.android.package-archive");
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(i);
            r.put("needPermission", false);
            call.resolve(r);
        } catch (Exception e) { call.reject(String.valueOf(e.getMessage())); }
    }
}
