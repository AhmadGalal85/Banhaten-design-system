import json
import pathlib
import re
import shutil
root=pathlib.Path(__file__).parent
transcript=pathlib.Path(r'C:/Users/Ahmed Galal/.codex/sessions/2026/11/08/rollout-2026-11-08T02-27-22-01a1b81f-9d72-7c10-baf6-47eb509ab1a1.jsonl')
manifests=set()
for raw in transcript.open(encoding='utf-8'):
    q=json.loads(raw).get('payload',{})
    if q.get('type') not in ('function_call_output','custom_tool_call_output'):continue
    o=q.get('output',[])
    for c in o if isinstance(o,list) else []:
        t=c.get('text','')
        for m in re.finditer('MJ_ASSET_MANIFESTS\n',t):
            try:manifests.update(json.JSONDecoder().raw_decode(t[m.end():])[0])
            except json.JSONDecodeError:pass
available={}
for path in manifests:
    value=json.loads(pathlib.Path(path).read_text(encoding='utf-8'))
    for a in value['assets']:
        if pathlib.Path(a['path']).is_file():available[a['url']]=a
assets=json.loads((root/'gallery-assets.json').read_text(encoding='utf-8'))
saved=[]
missing=[]
for a in assets:
    if a['url'] not in available:
        missing.append(a);continue
    original=available[a['url']]
    suffix=pathlib.Path(original['path']).suffix
    dest=root/'images'/(a['id']+suffix)
    shutil.copy2(original['path'],dest)
    saved.append({**a,'path':str(dest),'contentType':original['contentType']})
(root/'saved-assets.json').write_text(json.dumps(saved,indent=2),encoding='utf-8')
(root/'missing-assets.json').write_text(json.dumps(missing,indent=2),encoding='utf-8')
base=(root/'gallery.html').read_text(encoding='utf-8')
start=base.index('<main>')+len('<main>');end=base.index('</main>')
for offset in range(0,len(missing),20):
    subset=missing[offset:offset+20]
    cards=''.join('<figure><img id="'+a['id']+'" src="'+a['url']+'" alt="'+a['id']+'"><figcaption>'+a['id']+'</figcaption></figure>' for a in subset)
    (root/('missing-'+str(offset//20)+'.html')).write_text(base[:start]+cards+base[end:],encoding='utf-8')
print(json.dumps({'saved':len(saved),'portraits':sum(a['kind']=='portrait' for a in saved),'missing':len(missing)}))
