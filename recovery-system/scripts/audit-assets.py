import os, glob

roots = ['app', 'components', 'lib', 'messages']
text = ''
for r in roots:
    for p in glob.glob(r + '/**/*', recursive=True):
        if os.path.isfile(p) and p.endswith(('.tsx', '.ts', '.json', '.css', '.js')):
            try:
                text += open(p, encoding='utf-8').read() + '\n'
            except Exception:
                pass

assets = []
for base in ['public/images', 'public/videos']:
    for p in glob.glob(base + '/**/*', recursive=True):
        if os.path.isfile(p):
            assets.append(p)

unref = []
for p in assets:
    rel = '/' + p.replace('public/', '').replace(os.sep, '/')
    name = os.path.basename(p)
    if rel in text or name in text:
        continue
    unref.append(p)

print('UNREFERENCED', len(unref))
for p in unref:
    print(p)
