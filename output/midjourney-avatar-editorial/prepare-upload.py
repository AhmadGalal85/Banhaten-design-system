import json,pathlib
root=pathlib.Path(__file__).parent
uploaded={r['job'] for p in root.glob('upload-batch-*-receipts.json') for r in json.loads(p.read_text()) if r.get('success')}
targets={}
for p in root.glob('figma-targets-*.json'):
    data=json.loads(p.read_text()); rows=data.get('targets',[]) if isinstance(data,dict) else data
    targets.update({(r['style'],r['kind']):r for r in rows})
batch=[]
for a in json.loads((root/'saved-assets.json').read_text()):
    if a['job'] not in uploaded and (a['style'],a['kind']) in targets:
        batch.append(dict(a,**targets[(a['style'],a['kind'])]))
        if len(batch)==60:break
print(json.dumps(batch))
