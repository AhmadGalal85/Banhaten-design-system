import json
import pathlib
import shutil
import urllib.request
from concurrent.futures import ThreadPoolExecutor

root = pathlib.Path(__file__).parent
asset_dir = root / 'images'
asset_dir.mkdir(exist_ok=True)
base = pathlib.Path(r'C:\Users\Ahmed Galal\AppData\Local\Packages\sandbox.{713ba0e7-7351-4299-b563-863c2a40afb2}\AC\Temp\browser-use\assets')
assets = []
for folder in ['d1f22838-780d-4ae2-aea7-921d3e7f23a1', 'fcd240bf-c40a-42f3-9569-faa10f0b0e4a']:
    manifest = json.loads((base / folder / 'manifest.json').read_text(encoding='utf-8'))
    entries = manifest['assets'] if isinstance(manifest, dict) else manifest
    assets.extend(entries)
urls = [
    'https://mcp.figma.com/mcp/upload/d158abf9-bad8-4de0-9454-8ad3f6a741c6/submit?scaleMode=FILL',
    'https://mcp.figma.com/mcp/upload/c78e5dba-5343-4a15-8ba4-0954de7f89e5/submit?scaleMode=FILL',
    'https://mcp.figma.com/mcp/upload/b9b0ceb8-42b7-4263-871c-37dbbd819cfc/submit?scaleMode=FILL',
    'https://mcp.figma.com/mcp/upload/164eaf67-7163-4efd-9a2f-8a28a42fd197/submit?scaleMode=FILL',
    'https://mcp.figma.com/mcp/upload/aa68b33c-daef-4d6d-9bc0-2e1512ea8176/submit?scaleMode=FILL',
]

def upload(pair):
    asset, url = pair
    source = pathlib.Path(asset['path'])
    filename = asset['url'].split('/')[3] + '.webp'
    dest = asset_dir / filename
    shutil.copy2(source, dest)
    req = urllib.request.Request(url, data=source.read_bytes(), headers={'Content-Type': 'image/webp'}, method='POST')
    with urllib.request.urlopen(req, timeout=90) as response:
        receipt = json.load(response)
    return {'source': asset['url'], 'local': str(dest), 'receipt': receipt}

with ThreadPoolExecutor(max_workers=5) as pool:
    receipts = list(pool.map(upload, zip(assets, urls)))
(root / 'first-import-receipts.json').write_text(json.dumps(receipts, indent=2), encoding='utf-8')
print(json.dumps(receipts))
