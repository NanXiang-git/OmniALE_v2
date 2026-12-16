from pathlib import Path
import json,shutil,sys,datetime,hashlib,base64,html
import pymupdf as pdf
from legacy import *
from judge import CHECK
from visual import render_reference
from scipy.optimize import linear_sum_assignment
out=Path('dashboard/dist');out.mkdir(exist_ok=True);sol=Path('runs/sol');qa=Path('qa')
load=lambda p:json.loads(p.read_text())
def dump(p,obj):p.write_text(json.dumps(obj,ensure_ascii=False,allow_nan=False,indent=2))
def copy(a,b):b.parent.mkdir(exist_ok=True,parents=True);shutil.copyfile(a,b)
def diagnostics(ref,pred):
    # First maximize fixed-seat matches; only then pair unmatched events across seats.
    rr=set(range(len(ref)));pp=set(range(len(pred)));a=['miss']*len(ref);b=['extra']*len(pred)
    for stage in (0,1):
        r=sorted(rr);s=sorted(pp);cost=np.full((len(r),len(s)),1e5)
        for u,j in enumerate(r):
            x=ref[j]
            for v,k in enumerate(s):
                y=pred[k];dt=abs(x.start-y.start)
                if (x.seat!=y.seat)==bool(stage) and y.pitch in x.allowed and dt<=.080000001:cost[u,v]=dt
        for u,v in zip(*linear_sum_assignment(cost)):
            if cost[u,v]>=1e5:continue
            j,k=r[u],s[v];rr.remove(j);pp.remove(k);a[j]=f'P{pred[k].seat}' if stage else 'hit';b[k]=f'P{ref[j].seat}' if stage else 'hit'
    def rows(t,tags):return [[[round(x.start,4),round(x.end,4),x.pitch,tag] for x,tag in zip(t,tags) if x.seat==i] for i in range(1,6)]
    return dict(ref=render_reference(rows(ref,a)),pred=rows(pred,b))

def bundle(run,src,alias):
    g=load(run/'grade.json');d=out/alias;d.mkdir(exist_ok=True);pics={};actual=[];xml=[]
    for i in range(1,6):
        p=src/f'player_{i}.pdf';x=p.with_suffix('.musicxml');imgs=[]
        if p.is_file():
            with pdf.open(p) as doc:
                for j,page in enumerate(doc,1):
                    name=f'{alias}/p{i}-{j}.jpg';page.get_pixmap(matrix=pdf.Matrix(2,2)).save(out/name,jpg_quality=91);imgs.append(name)
            copy(p,d/p.name);actual.append(i)
        if x.is_file():copy(x,d/x.name);xml.append(i)
        pics[i]=imgs
    for name in ['playback.mid','grade.json']:copy(run/name,d/name)
    if alias=='model' and (src/'notes.csv').is_file():copy(src/'notes.csv',d/'notes.csv')
    for p in (run/'judge').glob('player_*/*.json'):
        if p.name.startswith(('vote','manifest','majority')):copy(p,d/p.relative_to(run))
    t=load(run/'timeline.json');events=[Note(*x) for s in t.values() for x in s]
    mid=midi_notes(run/'playback.mid');midi=[[x.seat,x.pitch,round(x.start,3),round(x.end,3)] for x in mid]
    try:csvnotes=read_csv(src/'notes.csv')
    except Exception:csvnotes=[]
    return dict(grade=g,alias=alias,pics=pics,pdfs=actual,xml=xml,midi=midi,scoreEvents=diagnostics(truth(),events),csvEvents=diagnostics(truth(),csvnotes) if alias=='model' else None)

status=load(sol/'status.json');api=[json.loads(x) for x in (sol/'api.jsonl').read_text().splitlines() if x];status['requests']=len(api);status['completed']=sum(a.get('response_status')=='completed' for a in api);status['errors']=len(api)-status['completed'];status['started']=datetime.datetime.fromtimestamp(status['first_started_at'],datetime.timezone(datetime.timedelta(hours=8))).isoformat(timespec='seconds')
obj=dict(status=status,checks=CHECK.splitlines(),oracle=bundle(qa,Path('reference'),'oracle'),calibration=load(qa/'calibration.json'),model=None)
if (sol/'grade.json').exists():
    assert status['candidate_unchanged'] and status['status']=='exited'
    for k,v in status['sealed_sha256'].items():assert hashlib.sha256((sol/'sealed'/k).read_bytes()).hexdigest()==v
    obj['model']=bundle(sol,sol/'sealed','model')
dump(out/'run.json',status)
for k in ('calibration.json','freeze.sha256','frozen_at'):copy(qa/k,out/k)
for name in ['instruction.md','materials/format.md','materials/engrave.py']:copy(Path('candidate')/name,out/Path(name).name)
for name in ('oracle.py','calibrate.py','verify.py','env.sh','dashboard/build.py','dashboard/visual.py','dashboard/template.html','task/task.toml','task/tests/requirements.txt','task/tests/notation.py','task/tests/timeline.py','task/tests/paper.py','task/tests/judge.py','task/tests/evaluator.py','task/tests/legacy.py'):
    copy(Path(name),out/'source'/name)
prev=Path('../dashboard/graded.html').read_text();assert 'const published={' in prev
(out/'v1.html').write_text(prev.replace('<header>','<header><a href="index.html">返回 V1.1 分谱重建</a>'))
page=Path('dashboard/template.html').read_text().replace('/*PAYLOAD*/',json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'));(out/'index.html').write_text(page)
print('Built dashboard',len(page),'model',bool(obj['model']),status['completed'])
