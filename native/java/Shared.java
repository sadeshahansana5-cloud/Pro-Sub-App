package com.prosub.app;

import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;

public class Shared {
    static final ArrayList<String[]> list = new ArrayList<>();

    static void add(String n, String t) {
        synchronized (list) { list.add(new String[]{n, t}); }
    }

    static void take(Context c, Intent i) {
        if (i == null || i.getAction() == null) return;
        String a = i.getAction();
        if ("android.intent.action.PROCESS_TEXT".equals(a)) {
            CharSequence pt = i.getCharSequenceExtra("android.intent.extra.PROCESS_TEXT");
            if (pt != null) add("__quick__", pt.toString());
            i.setAction(null);
            return;
        }
        ArrayList<Uri> us = new ArrayList<>();
        if (Intent.ACTION_SEND.equals(a)) {
            Uri u = (Uri) i.getParcelableExtra(Intent.EXTRA_STREAM);
            if (u != null) us.add(u);
            else {
                String t = i.getStringExtra(Intent.EXTRA_TEXT);
                if (t != null) add("shared.srt", t);
            }
        } else if (Intent.ACTION_SEND_MULTIPLE.equals(a)) {
            ArrayList<Uri> l = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
            if (l != null) us.addAll(l);
        } else if (Intent.ACTION_VIEW.equals(a) && i.getData() != null) {
            us.add(i.getData());
        }
        for (Uri u : us) {
            try {
                String name = null;
                Cursor q = c.getContentResolver().query(u, null, null, null, null);
                if (q != null) {
                    if (q.moveToFirst()) {
                        int k = q.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                        if (k >= 0) name = q.getString(k);
                    }
                    q.close();
                }
                if (name == null) name = u.getLastPathSegment() == null ? "shared.srt" : u.getLastPathSegment();
                InputStream in = c.getContentResolver().openInputStream(u);
                ByteArrayOutputStream o = new ByteArrayOutputStream();
                byte[] b = new byte[8192];
                int n, tot = 0;
                while ((n = in.read(b)) > 0 && tot < 8000000) { o.write(b, 0, n); tot += n; }
                in.close();
                byte[] d = o.toByteArray();
                String s = new String(d, "UTF-8");
                if (s.indexOf('\uFFFD') >= 0) s = new String(d, "windows-1252");
                add(name, s);
            } catch (Exception e) { }
        }
        i.setAction(null);
    }
}
