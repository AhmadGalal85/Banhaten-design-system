import hashlib
import html
import json
import pathlib
import re
root=pathlib.Path(__file__).parent
jobs=json.loads((root/'observed-jobs.json').read_text(encoding='utf-8'))
styles=json.loads((root/'expected-styles.json').read_text(encoding='utf-8'))
ambiguous=json.loads((root/'ambiguous-groups.json').read_text(encoding='utf-8'))
needed=set(n for g in ambiguous for n in g['candidateStyles'])
assets=[{'id':'portrait_'+j['job'],'kind':'portrait','job':j['job'],'url':j['image']} for j in jobs if j['image'].startswith('https:')]
previous=json.loads((root/'gallery-assets.json').read_text(encoding='utf-8')) if (root/'gallery-assets.json').exists() else []
assets.extend(a for a in previous if a['kind']=='source')
needed.add(66)
for s in styles:
    if s['ordinal'] in needed:
        for url in re.findall(r'https://cdn\.midjourney\.com/\S+',s['parameters']):
            assets.append({'id':'source_'+str(s['ordinal']),'kind':'source','style':s['ordinal'],'url':url})
for url in dict.fromkeys(u for j in jobs for u in j['refs']):
    assets.append({'id':'reference_'+hashlib.sha256(url.encode()).hexdigest()[:16],'kind':'reference','url':url})
assets=list({a['id']:a for a in assets}.values())
(root/'gallery-assets.json').write_text(json.dumps(assets,indent=2),encoding='utf-8')
cards=''.join('<figure><img id="'+a['id']+'" src="'+html.escape(a['url'],quote=True)+'" alt="'+a['id']+'"><figcaption>'+a['id']+'</figcaption></figure>' for a in assets)
doc='<!doctype html><html><head><meta charset="utf-8"><title>MidJourney avatar collection review</title><style>body{font:14px Segoe UI,Arial;background:#f3f5f8;color:#17243b;padding:24px}main{display:grid;grid-template-columns:repeat(10,1fr);gap:12px}figure{background:white;padding:8px;margin:0;border-radius:8px;min-width:0}img{width:100%;height:100px;object-fit:cover;border-radius:50%}figcaption{font-size:9px;overflow-wrap:anywhere;margin-top:8px}</style></head><body><h1>MidJourney avatar collection review</h1><p>Observed generated portraits and style references for import into Banhaten Figma.</p><main>'+cards+'</main></body></html>'
(root/'gallery.html').write_text(doc,encoding='utf-8')
for start in range(0,len(assets),20):
    subset=assets[start:start+20]
    items=''.join('<figure><img id="'+a['id']+'" src="'+html.escape(a['url'],quote=True)+'" alt="'+a['id']+'"><figcaption>'+a['id']+'</figcaption></figure>' for a in subset)
    (root/('gallery-'+str(start//20)+'.html')).write_text(doc.replace(cards,items),encoding='utf-8')
saved_urls={a['url'] for a in json.loads((root/'saved-assets.json').read_text(encoding='utf-8'))} if (root/'saved-assets.json').exists() else set()
pending=[a for a in assets if a['url'] not in saved_urls]
for start in range(0,len(pending),20):
    subset=pending[start:start+20]
    items=''.join('<figure><img id="'+a['id']+'" src="'+html.escape(a['url'],quote=True)+'" alt="'+a['id']+'"><figcaption>'+a['id']+'</figcaption></figure>' for a in subset)
    (root/('pending-'+str(start//20)+'.html')).write_text(doc.replace(cards,items),encoding='utf-8')
print(json.dumps({'pendingAssets':len(pending),'pendingPages':(len(pending)+19)//20}))
print(json.dumps({'portraits':len(jobs),'assets':len(assets)}))
