"""Persist this task's already-observed tool output, avoiding manual transcription."""
import ast
import json
import pathlib
import re

root = pathlib.Path(__file__).parent
transcript = pathlib.Path(r'C:/Users/Ahmed Galal/.codex/sessions/2026/11/08/rollout-2026-11-08T02-27-22-01a1b81f-9d72-7c10-baf6-47eb509ab1a1.jsonl')
chunks = {}
parameters = None
likes = None
for raw in transcript.open(encoding='utf-8'):
    item = json.loads(raw).get('payload', {})
    if item.get('type') not in ('function_call_output', 'custom_tool_call_output'):
        continue
    output = item.get('output', [])
    contents = output if isinstance(output, list) else [{'text': output}]
    for content in contents:
        text = content.get('text', '') if isinstance(content, dict) else ''
        for match in re.finditer(r'MJ_OWN_ROWS_(\d+)\n', text):
            try:
                rows, _ = json.JSONDecoder().raw_decode(text[match.end():])
                chunks[int(match.group(1))] = rows
            except json.JSONDecodeError:
                pass
        param_start = text.find('[\n  [ 1, \' --exp 10')
        if param_start >= 0:
            try:
                parameters = ast.literal_eval(text[param_start:])
            except (ValueError, SyntaxError):
                pass
        if text.startswith("[\n  '/jobs/4d74b57a"):
            try:
                value = ast.literal_eval(text)
                if len(value) == 100:
                    likes = value
            except (ValueError, SyntaxError):
                pass

by_job = {}
for start in sorted(chunks):
    for row in chunks[start]:
        by_job[row['job']] = row
rows = list(by_job.values())
(root / 'observed-jobs.json').write_text(json.dumps(rows, indent=2), encoding='utf-8')
if parameters:
    expected = [{'ordinal': i, 'parameters': p.strip(), 'source': 'https://www.midjourney.com' + likes[i-1] if likes else None} for i, p in parameters]
    (root / 'expected-styles.json').write_text(json.dumps(expected, indent=2), encoding='utf-8')
print(json.dumps({'observedJobs': len(rows), 'chunks': sorted(chunks), 'expectedStyles': len(parameters or []), 'sourceLikes': len(likes or [])}))
