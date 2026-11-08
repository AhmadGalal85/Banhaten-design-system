import html,json,pathlib
root=pathlib.Path(__file__).parent
jobs=json.loads((root/'observed-jobs.json').read_text())
source_count=len(json.loads((root/'observed-styles.json').read_text()))
slots={}
for r in jobs:
    if r.get('status') or not 1<=r['style']<=source_count:continue
    r['image']=r.get('image') or (r.get('images') or [''])[r.get('selectedIndex',0)]
    if r['image'].startswith('https:'):slots.setdefault((r['style'],r['kind']),r)
selected=list(slots.values())
(root/'selected-jobs.json').write_text(json.dumps(selected,indent=2))
kinds=['avatar-38','avatar-30','avatar-22','editorial-workspace','editorial-landscape','editorial-architecture']
missing=[{'style':style,'kind':kind} for style in range(1,source_count+1) for kind in kinds if (style,kind) not in slots]
(root/'missing-slots.json').write_text(json.dumps(missing,indent=2))
assets=[{'id':'image_'+r['job'],'job':r['job'],'style':r['style'],'kind':r['kind'],'url':r['image']} for r in selected]
(root/'gallery-assets.json').write_text(json.dumps(assets,indent=2))
saved=json.loads((root/'saved-assets.json').read_text()) if (root/'saved-assets.json').exists() else []
urls={r['url'] for r in saved}
pending=[r for r in assets if r['url'] not in urls]
doc='<!doctype html><meta charset="utf-8"><title>Avatar and editorial image review</title><style>body{font:14px Segoe UI;background:#f3f5f8;padding:24px}main{display:grid;grid-template-columns:repeat(10,1fr);gap:12px}figure{background:white;padding:8px;margin:0;border-radius:8px;min-width:0}img{width:100%;height:120px;object-fit:cover}figcaption{font-size:10px;overflow-wrap:anywhere}</style><h1>Avatar and editorial image review</h1><main>__CARDS__</main>'
for i in range(0,len(pending),20):
    cards=''.join('<figure><img src="'+html.escape(r['url'],quote=True)+'" alt="'+r['id']+'"><figcaption>Style '+str(r['style'])+' · '+r['kind']+'</figcaption></figure>' for r in pending[i:i+20])
    (root/('pending-'+str(i//20)+'.html')).write_text(doc.replace('__CARDS__',cards),encoding='utf-8')
print(json.dumps({'selectedImages':len(selected),'pendingAssets':len(pending),'pendingPages':(len(pending)+19)//20}))
