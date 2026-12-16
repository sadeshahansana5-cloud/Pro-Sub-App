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
}
