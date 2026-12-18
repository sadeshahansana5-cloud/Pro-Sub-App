# Finds your subtitle font anywhere in the repo and wires it into the app.
import os, shutil, json
SKIP = {'node_modules', 'android', '.git', 'dist', 'native'}
found = []
for r, d, f in os.walk('.'):
    d[:] = [x for x in d if x not in SKIP]
    for n in f:
        if n.lower().endswith(('.ttf', '.otf', '.woff', '.woff2')):
            found.append(os.path.join(r, n))
os.makedirs('www/fonts', exist_ok=True)
pref = [p for p in found if any(k in os.path.basename(p).lower() for k in ('sinhala', 'iskoola', 'subtitle', 'noto', 'abhaya', 'malithi', 'yaldevi'))]
pick = (pref or found)
info = {'found': [os.path.basename(p) for p in found]}
css = '/* no font found */\n'
if pick:
    src = pick[0]
    ext = os.path.splitext(src)[1].lower()
    inside = os.path.abspath(src).startswith(os.path.abspath('www/fonts'))
    name = os.path.basename(src) if inside else 'subtitle' + ext
    if not inside:
        shutil.copy(src, os.path.join('www/fonts', name))
    fmt = {'.ttf': 'truetype', '.otf': 'opentype', '.woff': 'woff', '.woff2': 'woff2'}[ext]
    css = "@font-face{font-family:'ProSubSub';src:url(\"%s\") format('%s');font-display:block}\n" % (name, fmt)
    info['used'] = os.path.basename(src)
open('www/fonts/font.css', 'w').write(css)
json.dump(info, open('www/fonts/font.json', 'w'))
print('Subtitle font:', info)
