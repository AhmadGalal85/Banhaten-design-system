import json
import pathlib
from PIL import Image, ImageChops, ImageOps, ImageStat
root=pathlib.Path(__file__).parent
assets=json.loads((root/'saved-assets.json').read_text(encoding='utf-8'))
def pixels(asset):
    with Image.open(asset['path']) as im:
        im=ImageOps.exif_transpose(im).convert('RGB').resize((64,64),Image.Resampling.LANCZOS)
        return im.copy()
sources=[a for a in assets if a['kind']=='source']
references=[(a,pixels(a)) for a in assets if a['kind']=='reference']
matches=[]
for source in sources:
    p=pixels(source)
    scores=sorted((sum(v*v for v in ImageStat.Stat(ImageChops.difference(p,q)).rms)/3,a['url']) for a,q in references)
    best,second=scores[:2]
    matches.append({'style':source['style'],'reference':best[1],'mse':round(best[0],3),'nextMse':round(second[0],3),'confident':best[0]<150 and second[0]>best[0]*4+50})
(root/'reference-matches.json').write_text(json.dumps(matches,indent=2),encoding='utf-8')
print(json.dumps(matches))
