import json,pathlib,urllib.request
root=pathlib.Path(__file__).parent
data=json.loads((root/'test-png-upload.json').read_text())
url=data['uploads'][0]['submitUrl']
req=urllib.request.Request(url,data=(root/'images/portrait_8de2ab99-0ee8-47d3-b3f4-8644178177c6.png').read_bytes(),headers={'Content-Type':'image/png'},method='POST')
with urllib.request.urlopen(req,timeout=90) as r: print(r.read().decode())
