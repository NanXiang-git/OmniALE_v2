from engine import *
from judge import KEYS
from pathlib import Path
results={}
for mode in json.load(open('qa/calibration.json')):
    dst=Path('qa/cases')/mode;g=evaluate(dst/'files',dst);results[mode]={k:g[k] for k in ('scores','program','cap','bounds','valid','detail')};print(mode,round(g['program'],3),g['cap'],flush=True)
for k in ('blank','no_pdf','csv_only','hidden','mismatch'):assert results[k]['cap']==0
for k in ('reference','equiv','divisions_x2','rhythm','drift','wrong','swap_both'):assert results[k]['cap']==100,k
assert results['one_missing']['cap']==80 and results['duplicate']['cap']==20
for k in ('equiv','divisions_x2'):assert results[k]['program']==results['reference']['program']
assert results['rhythm']['scores']['D']<17.5 and results['drift']['detail']['D'][3]<1.25
assert results['swap_both']['program']<55 and results['duplicate_notes']['scores']['C']<14.666667
for k in ('no_numbers','crowded'):
    p=Path('qa/cases')/k/'judge/player_1/majority.json';results[k]['probe']=json.loads(p.read_text());print(k,[v for v,x in results[k]['probe'].items() if not x['v']])
store(Path('qa/calibration.json'),results)
g=evaluate(Path('reference'),Path('qa'),True);print('oracle',g['score']);assert not g['pending']
