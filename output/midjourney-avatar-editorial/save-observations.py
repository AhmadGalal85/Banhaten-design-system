import json,pathlib,re
root=pathlib.Path(__file__).parent
transcript=pathlib.Path(r'C:/Users/Ahmed Galal/.codex/sessions/2026/11/08/rollout-2026-11-08T02-27-22-01a1b81f-9d72-7c10-baf6-47eb509ab1a1.jsonl')
chunks={}
for raw in transcript.open(encoding='utf-8'):
    item=json.loads(raw).get('payload',{})
    if item.get('type') not in ('function_call_output','custom_tool_call_output'):continue
    output=item.get('output',[])
    for content in output if isinstance(output,list) else [{'text':output}]:
        text=content.get('text','') if isinstance(content,dict) else ''
        for m in re.finditer(r'MJ2_(LIKES|STYLES|JOBS|MANIFESTS|REQUESTS|CODES)_(\d+)\n',text):
            try:rows,_=json.JSONDecoder().raw_decode(text[m.end():]);chunks[(m[1],int(m[2]))]=rows
            except json.JSONDecodeError:pass
for kind,name,key in [('LIKES','liked-sources.json','href'),('STYLES','observed-styles.json','source'),('JOBS','observed-jobs.json','job'),('REQUESTS','requests.json','key')]:
    unique={}
    for (k,start),rows in sorted(chunks.items()):
        if k==kind:
            for r in rows:
                if kind=='JOBS' and isinstance(r,list):
                    style,kind_index,url=r
                    r={'style':style,'kind':['avatar-38','avatar-30','avatar-22','editorial-workspace','editorial-landscape','editorial-architecture'][kind_index],'job':url.split('/')[3],'image':url,'status':None}
                unique[r[key]]=r
    if unique:(root/name).write_text(json.dumps(list(unique.values()),indent=2),encoding='utf-8')
    print(kind,len(unique))
codes=list(dict.fromkeys(p for (k,_),rows in sorted(chunks.items()) if k=='CODES' for p in rows))
if codes:
    styles=json.loads((root/'observed-styles.json').read_text())
    styles.extend({'ordinal':131+i,'source':'https://www.midjourney.com'+source,'params':['--sref '+source.split('_')[-1],'--v 7'],'refs':[],'image':None,'category':'liked-style-code'} for i,source in enumerate(codes))
    (root/'observed-styles.json').write_text(json.dumps(styles,indent=2),encoding='utf-8')
    print('TOTAL SOURCES',len(styles))
paths=list(dict.fromkeys(p for (k,_),rows in sorted(chunks.items()) if k=='MANIFESTS' for p in rows))
(root/'asset-manifests.json').write_text(json.dumps(paths,indent=2),encoding='utf-8')
plan={}
for name,file in [('styles','observed-styles.json'),('jobs','observed-jobs.json'),('requests','requests.json')]:
    p=root/file
    plan[name]=json.loads(p.read_text()) if p.exists() else []
plan['counters']={kind:max((index for (k,index) in chunks if k==kind),default=0)+1 for kind in ['JOBS','REQUESTS','MANIFESTS']}
individual=[r['requestImage'] for r in plan['requests'] if 'requestImage' in r and r.get('submitted') and not r.get('queueRejected')]
plan['nextIndividualImage']=max(individual,default=1293)+1
(root/'browser-recovery.json').write_text(json.dumps({'counters':plan['counters'],'nextIndividualImage':plan['nextIndividualImage']},indent=2),encoding='utf-8')
(root/'plan.html').write_text('<!doctype html><meta charset="utf-8"><title>Generation plan</title><pre id="plan">'+json.dumps(plan).replace('&','&amp;').replace('<','&lt;')+'</pre>',encoding='utf-8')
