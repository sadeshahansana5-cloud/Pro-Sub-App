package com.prosub.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

public class InstallReceiver extends BroadcastReceiver {
    static volatile String msg = "";

    @Override
    public void onReceive(Context c, Intent i) {
        int st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, -1);
        if (st == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent n = (Intent) i.getParcelableExtra(Intent.EXTRA_INTENT);
            if (n != null) {
                n.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                c.startActivity(n);
            }
        } else if (st != PackageInstaller.STATUS_SUCCESS) {
            msg = String.valueOf(i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE));
        }
    }
}
