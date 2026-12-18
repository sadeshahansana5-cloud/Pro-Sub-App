# Adds the native extras (background service, share-to-ProSub, fingerprint, notifications) to the generated Android project.
import shutil
J = 'android/app/src/main/java/com/prosub/app/'
M = 'android/app/src/main/AndroidManifest.xml'
G = 'android/app/build.gradle'
MAIN = '''package com.prosub.app;

import android.content.Intent;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle b) {
        registerPlugin(ProSubPlugin.class);
        super.onCreate(b);
        Shared.take(this, getIntent());
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        Shared.take(this, i);
    }
}
'''
for f in (M, G, J + 'MainActivity.java'):
    shutil.copy(f, f + '.orig')
for n in ('ProSubPlugin', 'ProSubService', 'Shared', 'CmdReceiver', 'InstallReceiver', 'UpdatedReceiver'):
    shutil.copy('native/java/%s.java' % n, J + n + '.java')
open(J + 'MainActivity.java', 'w').write(MAIN)
m = open(M).read()
perms = ''.join('<uses-permission android:name="android.permission.%s" />\n    ' % p for p in
                ('FOREGROUND_SERVICE', 'FOREGROUND_SERVICE_DATA_SYNC', 'POST_NOTIFICATIONS', 'USE_BIOMETRIC', 'WAKE_LOCK', 'REQUEST_INSTALL_PACKAGES'))
filters = '''
            <intent-filter>
                <action android:name="android.intent.action.SEND" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="*/*" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.SEND_MULTIPLE" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="*/*" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.PROCESS_TEXT" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="text/plain" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="content" />
                <data android:scheme="file" />
                <data android:mimeType="*/*" />
            </intent-filter>
        '''
rcv = '''<receiver android:name=".CmdReceiver" android:exported="false" />
    <receiver android:name=".InstallReceiver" android:exported="false" />
    <receiver android:name=".UpdatedReceiver" android:exported="true">
        <intent-filter><action android:name="android.intent.action.MY_PACKAGE_REPLACED" /></intent-filter>
    </receiver>
    '''
qry = '<queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n    '
svc = '<service android:name=".ProSubService" android:exported="false" android:foregroundServiceType="dataSync" />\n    '
m = m.replace('<application', perms + qry + '<application', 1)
m = m.replace('</activity>', filters + '</activity>', 1)
m = m.replace('</application>', svc + rcv + '</application>', 1)
open(M, 'w').write(m)
print('native extras added')
