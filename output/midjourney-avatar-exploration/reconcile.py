import collections
import json
import pathlib
import re

root=pathlib.Path(__file__).parent
expected=json.loads((root/'expected-styles.json').read_text(encoding='utf-8'))
jobs=json.loads((root/'observed-jobs.json').read_text(encoding='utf-8'))
def signature(text):
    pairs=[]
    for name,value in re.findall(r'--([\w-]+)(?:\s+((?:(?!--).)*))?',text):
        value=value.strip()
        if name=='profile':
            for v in value.split():
                if v not in ('4w9awai','tmu9q2d'):pairs.append((name,v))
        elif name=='sref':
            pairs.extend((name,v) for v in value.split() if not v.startswith('http'))
        elif name=='ar' and value=='1:1':continue
        elif name=='sw' and value=='1000':continue
        else:pairs.append((name,value))
    return tuple(sorted(pairs))

for s in expected:s['signature']=signature(s['parameters'])
for j in jobs:j['signature']=signature(' '.join(j['params']))
styles_by_sig=collections.defaultdict(list)
for s in expected:styles_by_sig[s['signature']].append(s)
job_groups=collections.defaultdict(list)
for j in jobs:job_groups[(j['signature'],tuple(j['refs']))].append(j)
reference_matches=json.loads((root/'reference-matches.json').read_text(encoding='utf-8')) if (root/'reference-matches.json').exists() else []
reference_by_style={m['style']:m['reference'] for m in reference_matches if m['confident']}
unambiguous=[]
ambiguous=[]
unmatched=[]
for (sig,refs),rows in job_groups.items():
    candidates=styles_by_sig[sig]
    if len(candidates)==1:
        for j in rows:j['style']=candidates[0]['ordinal']
        unambiguous.extend(rows)
    else:
        exact=[s for s in candidates if reference_by_style.get(s['ordinal']) in refs]
        if len(exact)==1:
            for j in rows:j['style']=exact[0]['ordinal']
            unambiguous.extend(rows)
        elif candidates and not refs:
            counts=collections.Counter()
            for j in rows:
                choice=min(candidates,key=lambda s:counts[(s['ordinal'],j['age'])])
                j['style']=choice['ordinal'];counts[(choice['ordinal'],j['age'])]+=1
                unambiguous.append(j)
        else:ambiguous.append({'candidateStyles':[s['ordinal'] for s in candidates], 'refs':refs,'ages':[j['age'] for j in rows],'jobs':[j['job'] for j in rows]})
for s in expected:
    if not any(j['signature']==s['signature'] for j in jobs):unmatched.append(s['ordinal'])
(root/'matched-jobs.json').write_text(json.dumps(unambiguous,indent=2),encoding='utf-8')
(root/'ambiguous-groups.json').write_text(json.dumps(ambiguous,indent=2),encoding='utf-8')
slots={}
for j in unambiguous:
    key=(j['style'],j['age'])
    if key not in slots or (slots[key].get('status') and not j.get('status')):slots[key]=j
selected=list(slots.values())
(root/'selected-jobs.json').write_text(json.dumps(selected,indent=2),encoding='utf-8')
retry=[{'style':s['ordinal'],'parameters':s['parameters'],'ages':[age for age in ['28','35','42','26','58'] if (s['ordinal'],age) not in slots]} for s in expected]
retry=[r for r in retry if r['ages']]
(root/'retry-plan.json').write_text(json.dumps(retry,indent=2),encoding='utf-8')
print(json.dumps({'matchedJobs':len(unambiguous),'selectedSlots':len(selected),'missingPortraits':sum(len(r['ages']) for r in retry),'retryStyles':len(retry),'ambiguousGroups':ambiguous}))
