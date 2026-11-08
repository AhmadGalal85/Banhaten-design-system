import json,pathlib,collections,datetime
root=pathlib.Path(__file__).parent
styles=json.loads((root/'observed-styles.json').read_text())
subjects=[
('avatar-38','a normal everyday 38-year-old man with olive skin and short dark hair and a neatly trimmed beard wearing a plain crew-neck shirt'),
('avatar-30','a normal everyday 30-year-old woman with warm medium skin wearing a plain hijab fully covering her hair and a modest top'),
('avatar-22','a normal everyday 22-year-old young man with warm brown skin and short black hair and a clean-shaven face wearing a plain T-shirt'),
('editorial-workspace','an editorial still life of an open notebook beside a ceramic coffee cup and a small potted plant on a tidy desk near a window'),
('editorial-landscape','an editorial landscape of a winding path through rolling green hills beneath an open sky'),
('editorial-architecture','an editorial architectural scene of a quiet modern courtyard with arches and a single tree')]
avatar='chest-up portrait; head and shoulders facing front; looking directly into the camera; eye-level view; complete head visible; centered face large in the frame; relaxed expression; simple uncluttered background'
editorial='wide composition suitable for an article cover; clear focal point and generous breathing room; no text and no lettering and no logos'
imported={(a['style'],a['kind']) for p in root.glob('upload-batch-*-receipts.json') for a in json.loads(p.read_text()) if a.get('success')}
rendered={(a['style'],a['kind']) for a in json.loads((root/'selected-jobs.json').read_text())}
requested={(a['style'],a['kind']) for a in json.loads((root/'requests.json').read_text()) if 'requestImage' in a and a.get('submitted') and not a.get('queueRejected')}
rows=[]
for s in styles:
    flags={}
    for raw in s['params']:
        parts=raw[2:].split(' ',1); key=parts[0]; value=parts[1] if len(parts)>1 else ''
        if key in ['ar','seed','tile','iw','fast','turbo','relax'] or s['ordinal']==51 and key=='sv':continue
        if key in ['sref','profile']:flags.setdefault(key,[]).append(value)
        else:flags[key]=[value]
    legacy=s['ordinal'] in [127,128,129]
    if 'sref' not in flags and 'style' not in flags and not legacy:flags['sref']=[s['image']]
    params=' '.join('--'+k+(' '+' '.join(filter(None,v)) if any(v) else '') for k,v in flags.items())
    for index,(kind,subject) in enumerate(subjects):
        key=(s['ordinal'],kind); aspect='1:1' if index<3 else '16:9'
        prompt=(s['image']+' ' if legacy else '')+subject+'; '+(avatar if index<3 else editorial)+' '+params+' --ar '+aspect+' --seed '+str(2026110800+s['ordinal'])+' --relax'
        rows.append({'style':s['ordinal'],'kind':kind,'source':s['source'],'status':'imported' if key in imported else 'rendered' if key in rendered else 'submitted' if key in requested else 'pending','prompt':prompt})
(root/'all-prompts.json').write_text(json.dumps(rows,indent=2),encoding='utf-8')
(root/'all-prompts.txt').write_text('\n\n'.join('Style '+str(r['style']).zfill(3)+' / '+r['kind']+' / '+r['status']+'\n'+r['source']+'\n'+r['prompt'] for r in rows),encoding='utf-8')
print(json.dumps({'prompts':len(rows),'styles':len(styles),'imported':len(imported),'rendered':len(rendered)}))
completed_counts=collections.Counter(style for style,kind in rendered)
imported_counts=collections.Counter(style for style,kind in imported)
requests=json.loads((root/'requests.json').read_text())
individual=[r['requestImage'] for r in requests if 'requestImage' in r and r.get('submitted') and not r.get('queueRejected')]
progress={'updatedUtc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'totalStyles':len(styles),'totalImages':len(rows),'renderedImages':len(rendered),'importedImages':len(imported),'completeRenderedStyles':sum(v==6 for v in completed_counts.values()),'completeImportedStyles':sum(v==6 for v in imported_counts.values()),'nextIndividualImage':max(individual,default=1293)+1,'executionMode':'single prompts with --relax','first200Complete':True,'requiredBreakCompleted':True}
(root/'progress.json').write_text(json.dumps(progress,indent=2),encoding='utf-8')
