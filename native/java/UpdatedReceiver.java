package com.prosub.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class UpdatedReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        ProSubService.done(c, "ProSub was updated", "Tap to open the new version.");
        try {
            Intent a = new Intent(c, MainActivity.class);
            a.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            c.startActivity(a);
        } catch (Exception e) { }
    }
}
