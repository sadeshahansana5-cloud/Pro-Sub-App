package com.prosub.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class CmdReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if ("stop".equals(a) || "pause".equals(a)) ProSubService.cmd = a;
    }
}
