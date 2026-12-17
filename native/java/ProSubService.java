package com.prosub.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import androidx.core.app.NotificationCompat;

public class ProSubService extends Service {
    static final String RUN = "prosub_run", DONE = "prosub_done";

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

    static void done(Context c, String title, String text) {
        channels(c);
        Notification n = new NotificationCompat.Builder(c, DONE)
                .setSmallIcon(android.R.drawable.stat_sys_download_done)
                .setContentTitle(title).setContentText(text)
                .setAutoCancel(true).setContentIntent(open(c)).build();
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE))
                .notify((int) (System.currentTimeMillis() % 100000) + 10, n);
    }

    @Override
    public int onStartCommand(Intent i, int f, int id) {
        channels(this);
        String t = (i != null && i.getStringExtra("text") != null) ? i.getStringExtra("text") : "ProSub is working";
        int dn = i != null ? i.getIntExtra("done", 0) : 0, tt = i != null ? i.getIntExtra("total", 0) : 0;
        Notification n = new NotificationCompat.Builder(this, RUN)
                .setSmallIcon(android.R.drawable.stat_notify_sync)
                .setContentTitle("ProSub").setContentText(t)
                .setOngoing(true).setOnlyAlertOnce(true).setContentIntent(open(this)).setProgress(tt, dn, tt <= 0).build();
        if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC);
        else startForeground(1, n);
        return START_NOT_STICKY;
    }

    @Override
    public void onTaskRemoved(Intent r) {
        done(this, "ProSub paused", "The app was closed. Tap to continue.");
        stopSelf();
    }

    @Override
    public IBinder onBind(Intent i) { return null; }
}
