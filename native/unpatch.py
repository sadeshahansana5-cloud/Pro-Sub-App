# Puts the project back as it was, if the native extras did not compile.
import os, shutil
J = 'android/app/src/main/java/com/prosub/app/'
for f in ('android/app/src/main/AndroidManifest.xml', 'android/app/build.gradle', J + 'MainActivity.java'):
    if os.path.exists(f + '.orig'):
        shutil.copy(f + '.orig', f)
for n in ('ProSubPlugin', 'ProSubService', 'Shared', 'CmdReceiver', 'InstallReceiver', 'UpdatedReceiver'):
    if os.path.exists(J + n + '.java'):
        os.remove(J + n + '.java')
print('native extras removed')
