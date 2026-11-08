import json,pathlib,shutil
from PIL import Image
root=pathlib.Path(__file__).parent
assets=json.loads((root/'gallery-assets.json').read_text())
by_url={}
for p in json.loads((root/'asset-manifests.json').read_text()):
    if not pathlib.Path(p).exists():continue
    data=json.loads(pathlib.Path(p).read_text())
    rows=data.get('assets',[]) if isinstance(data,dict) else data
    for r in rows:by_url[r['url']]=r
saved=json.loads((root/'saved-assets.json').read_text()) if (root/'saved-assets.json').exists() else []
known={r['id']:r for r in saved}
(root/'images').mkdir(exist_ok=True)
missing=[]
for asset in assets:
    if asset['id'] in known:continue
    source=by_url.get(asset['url'])
    if not source:missing.append(asset['id']);continue
    source_path=pathlib.Path(source.get('path') or source.get('localPath') or source.get('filePath'))
    target=root/'images'/(asset['id']+'.png')
    with Image.open(source_path) as im:im.convert('RGB').save(target)
    known[asset['id']]={**asset,'path':str(target),'contentType':'image/png'}
(root/'saved-assets.json').write_text(json.dumps(list(known.values()),indent=2))
(root/'missing-assets.json').write_text(json.dumps(missing,indent=2))
print(json.dumps({'saved':len(known),'missing':len(missing)}))
