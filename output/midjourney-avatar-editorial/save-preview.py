import base64,json,pathlib
transcript=pathlib.Path(r'C:/Users/Ahmed Galal/.codex/sessions/2026/11/08/rollout-2026-11-08T02-27-22-01a1b81f-9d72-7c10-baf6-47eb509ab1a1.jsonl')
found=None;decoder=json.JSONDecoder()
for line in transcript.open(encoding='utf-8'):
    payload=json.loads(line).get('payload',{})
    if payload.get('type') not in ('function_call_output','custom_tool_call_output'):continue
    output=payload.get('output',[])
    for content in output if isinstance(output,list) else [{'text':output}]:
        text=content.get('text','') if isinstance(content,dict) else ''
        position=text.find('{"content":')
        if position<0:continue
        try:
            value,_=decoder.raw_decode(text[position:])
            for block in value.get('content',[]):
                if block.get('type')=='image':found=block.get('data')
        except (ValueError,TypeError):pass
if found:
    target=pathlib.Path(__file__).parent/'figma-style-001.png'
    target.write_bytes(base64.b64decode(found));print(str(target))
