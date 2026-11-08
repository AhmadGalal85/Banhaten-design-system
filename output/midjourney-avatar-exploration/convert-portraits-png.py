import json,pathlib
from PIL import Image
root=pathlib.Path(__file__).parent
path=root/'saved-assets.json'
assets=json.loads(path.read_text())
backup=root/'saved-assets-original-formats.json'
if not backup.exists(): backup.write_text(json.dumps(assets,indent=2))
count=0
for asset in assets:
    if asset['kind']!='portrait': continue
    source=pathlib.Path(asset['path']); target=source.with_suffix('.png')
    if not target.exists():
        with Image.open(source) as im: im.convert('RGB').save(target)
    asset['path']=str(target);asset['contentType']='image/png';count+=1
path.write_text(json.dumps(assets,indent=2))
print(json.dumps({'convertedPortraits':count}))
