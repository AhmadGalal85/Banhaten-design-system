import concurrent.futures,json,pathlib,sys,threading,urllib.request
root=pathlib.Path(__file__).parent
request_path=pathlib.Path(sys.argv[1]);request=json.loads(request_path.read_text())
assets={a['job']:a for a in json.loads((root/'saved-assets.json').read_text())}
out=root/(request_path.stem+'-receipts.json');receipts=json.loads(out.read_text()) if out.exists() else []
completed={r['job'] for r in receipts if r.get('success')};lock=threading.Lock()
def upload(pair):
    job,entry=pair
    if job['job'] in completed:return
    asset=assets[job['job']]
    record={k:job.get(k) for k in ['job','style','kind','nodeId','circleId']}
    try:
        req=urllib.request.Request(entry['submitUrl'],data=pathlib.Path(asset['path']).read_bytes(),headers={'Content-Type':'image/png'},method='POST')
        with urllib.request.urlopen(req,timeout=90) as response:record['receipt']=json.load(response)
        record['success']=record['receipt'].get('success',True)
    except Exception as exc:record.update(success=False,error=str(exc))
    with lock:receipts.append(record);out.write_text(json.dumps(receipts,indent=2))
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:list(pool.map(upload,zip(request['batch'],request['upload']['uploads'])))
print(json.dumps({'batch':request_path.name,'success':sum(r.get('success',False) for r in receipts),'failed':[r for r in receipts if not r.get('success')]}))
