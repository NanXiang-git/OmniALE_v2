import argparse, csv, json, math, re
from collections import defaultdict, deque
from pathlib import Path
from typing import NamedTuple
from fractions import Fraction as F
import mido
import numpy as np
from defusedxml import ElementTree as ET
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import maximum_bipartite_matching

class Note(NamedTuple):
    seat: int
    pitch: int
    start: float
    end: float
    allowed: tuple = ()

def parse_id(name):
    match = re.fullmatch(r'P([1-5])', name.strip(), re.I)
    if not match: raise ValueError('expected P1-P5')
    return int(match[1])

def check_file(path):
    if path.is_symlink() or not path.is_file() or not 0 < path.stat().st_size <= 16*1024**2:
        raise ValueError('missing, empty or oversized file')
    return path

def read_csv(path):
    with check_file(path).open(encoding='utf-8-sig',newline='') as fp:
        r=csv.reader(fp)
        if next(r)!=['performer_id','midi_pitch','onset_sec','offset_sec']:raise ValueError('bad header')
        out=[]
        for row in r:
            if not row: continue
            player,midi,on,off=row
            x=Note(parse_id(player),int(midi),float(on),float(off))
            if not (0<=x.pitch<=127 and 2<=x.start<92 and x.start<x.end<=94):raise ValueError(f'out of range row {r.line_num}')
            out.append(x)
            if len(out)>10000:raise ValueError('too many notes')
    if not out:raise ValueError('empty transcription')
    return sorted(out,key=lambda x:x.start)

def truth():
    rows=json.loads(Path(__file__).with_name('ground_truth').joinpath('events.json').read_text())
    return [Note(x['seat'],x['pitch'],x['start'],x['end'],tuple(x['allowed'])) for x in rows]

def f1(hits,n,m):return 2*hits/(n+m) if n+m else 0.

def match(ref,pred,identity=True,release=False):
    index=defaultdict(list)
    for j,x in enumerate(pred):index[(x.seat if identity else 0,x.pitch)].append(j)
    rows=[];cols=[]
    for i,y in enumerate(ref):
        for p in y.allowed or (y.pitch,):
            for j in index[y.seat if identity else 0,p]:
                x=pred[j]
                if abs(x.start-y.start)>.080000001:continue
                if release and abs(x.end-y.end)>max(.10,.2*(y.end-y.start))+1e-9:continue
                rows.append(i);cols.append(j)
    if not rows:return set()
    mat=csr_matrix((np.ones(len(rows)),(rows,cols)),shape=(len(ref),len(pred)))
    return set(maximum_bipartite_matching(mat,perm_type='column'))-{-1}

def note_f1(ref,pred,**kw):return f1(len(match(ref,pred,**kw)),len(ref),len(pred))

def split(notes):return {i:[x for x in notes if x.seat==i] for i in range(1,6)}

def grid(events):
    frames=np.zeros(4500,dtype=int)
    for x in events:
        a,b=[max(0,min(4500,math.ceil((v-2)*50-.5-1e-8))) for v in [x.start,x.end]]
        frames[a:b]=x.pitch+1
    return frames

def core(ref,pred):
    r,s=split(ref),split(pred)
    per={};bins=set();g={i:grid(t) for i,t in r.items()}
    for i in r:
        a,b=g[i]>0,grid(s[i])>0
        act=sum(f1(int((x&y).sum()),int(x.sum()),int(y.sum())) for x,y in [(a,b),(~a,~b)])/2 if s[i] else 0.
        per[i]=dict(expected=len(r[i]),submitted=len(s[i]),onset=note_f1(r[i],s[i]),release=note_f1(r[i],s[i],release=True),activity=act)
    for i,j in [(1,2),(3,4)]:
        x,y=g[i],g[j]
        mask=((x>0)^(y>0))|((x>0)&(x<=y))
        for k in np.flatnonzero(mask.reshape(90,50).sum(axis=1)>=10):
            bins.update([(i,int(k)+2),(j,int(k)+2)])
    def selected(x):return (x.seat,int(x.start)) in bins
    rr=[x for x in ref if selected(x)]
    # Prefer within-bin matches, then augment across the edges by counting only used outside predictions.
    ordered=sorted(pred,key=lambda x:not selected(x))
    used=match(rr,ordered)
    n=sum(selected(x) or j in used for j,x in enumerate(ordered))
    mean=lambda key:sum(x[key] for x in per.values())/5
    scores=dict(global_onset=15*note_f1(ref,pred,identity=False),player_onset=30*mean('onset'),
                player_release=20*mean('release'),paired=15*f1(len(used),len(rr),n),activity=10*mean('activity'))
    return scores,per,dict(target_notes=len(rr),predictions=n,matches=len(used),bins=sorted(bins))

def midi_notes(path):
    mid=mido.MidiFile(check_file(path))
    if mid.type!=1 or mid.ticks_per_beat<=0:raise ValueError('expected format 1')
    timeline=[];seats=set()
    for tr in mid.tracks:
        has=any(m.type=='note_on' and m.velocity for m in tr)
        seat=parse_id(tr.name) if has else 0
        if has and seat in seats:raise ValueError('repeated note track')
        if has:seats.add(seat)
        tick=0
        for m in tr:
            tick+=m.time
            if m.type in ['set_tempo','note_on','note_off']:timeline.append((tick,seat,m))
    t=0;last=0;tempo=500000;pending=defaultdict(deque);out=[]
    for tick,i,m in sorted(timeline,key=lambda a:a[0]):
        t+=mido.tick2second(tick-last,mid.ticks_per_beat,tempo);last=tick
        if m.type=='set_tempo':tempo=m.tempo;continue
        key=i,m.channel,m.note
        if m.type=='note_on' and m.velocity:pending[key].append(t)
        elif pending[key]:
            start=pending[key].popleft()
            if start>=t:raise ValueError('zero-length note')
            out.append(Note(i,m.note,start,t))
    if any(pending.values()):raise ValueError('unclosed MIDI note')
    return out

def lcs(a,b):
    masks=defaultdict(int)
    for j,p in enumerate(b):masks[p]|=1<<j
    state=0
    for p in a:
        combined=masks[p]|state
        state=combined&~(combined-((state<<1)|1))
    return f1(state.bit_count(),len(a),len(b))

def pitches(part):
    div=meter=None;shift=0;out=[];ties=set()
    measures=part.findall('measure')
    for j,bar in enumerate(measures):
        pos=F(0);end=F(0);last=F(0)
        for el in bar:
            if el.tag=='attributes':
                if el.find('divisions') is not None:div=F(el.findtext('divisions'))
                if el.find('time') is not None:
                    meter=sum(F(a.text)*4/int(b.text) for a,b in zip(el.findall('time/beats'),el.findall('time/beat-type')))
                if el.find('transpose') is not None:shift=int(el.findtext('transpose/chromatic','0'))+12*int(el.findtext('transpose/octave-change','0'))
            if el.tag not in ('note','backup','forward'):continue
            if not div or div<0 or not meter:raise ValueError('meter or divisions missing')
            grace=el.find('grace') is not None
            d=F(el.findtext('duration','0'))/div
            if d<=0 and not grace:raise ValueError('duration')
            if el.tag=='backup':pos-=d
            elif el.tag=='forward':pos+=d
            else:
                chord=el.find('chord') is not None
                if not chord:last=pos;pos+=d
                if el.find('rest') is None:
                    p=el.find('pitch')
                    if p is None:raise ValueError('missing pitch')
                    key=12*(1+int(p.findtext('octave')))+dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)[p.findtext('step')]+F(p.findtext('alter','0'))+shift
                    if key.denominator!=1 or not 0<=key<=127:raise ValueError('invalid pitch')
                    kinds={a.get('type') for a in el.findall('tie')+el.findall('notations/tied')}
                    if 'stop' in kinds:ties.remove(key)
                    else:out.append(int(key))
                    if 'start' in kinds:ties.add(key)
                end=max(end,last+d)
            if pos<0:raise ValueError('negative cursor')
            end=max(end,pos)
        if not end or not meter or end>meter or (0<j<len(measures)-1 and end!=meter):raise ValueError(f'bad length at measure {j+1}')
    if ties:raise ValueError('unclosed ties')
    return out

def xml_parts(path):
    root=ET.parse(check_file(path)).getroot()
    for e in root.iter():e.tag=e.tag.split('}')[-1]
    if root.tag!='score-partwise':raise ValueError('expected score-partwise')
    names={x.get('id'):x.findtext('part-name','') for x in root.findall('part-list/score-part')}
    parts={}
    for el in root.findall('part'):
        key=el.get('id')
        if key not in names:raise ValueError('undeclared part')
        try:i=parse_id(names[key])
        except ValueError:i=parse_id(key)
        if i in parts:raise ValueError('duplicate player')
        parts[i]=el
    return parts

def evaluate(submission):
    result=dict(task_id='visual-grounded-ensemble-transcription',revision='quintet-1',score=0.,passed=None,status='invalid_csv',errors={})
    errors=result['errors']
    try:pred=read_csv(submission/'notes.csv')
    except Exception as e:errors['csv']=str(e);return result
    scores,per,detail=core(truth(),pred);p=split(pred)
    try:m=split(midi_notes(submission/'performance.mid'))
    except Exception as e:errors['midi']=str(e);m=split([])
    try:parts=xml_parts(submission/'score.musicxml')
    except Exception as e:errors['xml']=str(e);parts={}
    scores.update(midi=0.,musicxml=0.)
    for i,row in per.items():
        row['midi']=note_f1(p[i],m[i],release=True)
        if not m[i]:errors[f'track{i}']='missing notes'
        try:row['musicxml']=lcs([x.pitch for x in p[i]],pitches(parts[i]))
        except Exception as e:errors[f'part{i}']=str(e);row['musicxml']=0.
        for k in ['midi','musicxml']:scores[k]+=row['onset']*row[k]
    result.update(score=round(sum(scores.values()),6),status='ok' if not errors else 'partial',components=scores,players=per,paired=detail)
    return result

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--submission',type=Path,required=True)
    parser.add_argument('--report','--output',type=Path,default=Path('eval_result.json'))
    args=parser.parse_args();result=evaluate(args.submission)
    args.report.parent.mkdir(exist_ok=True,parents=True)
    args.report.write_text(json.dumps(result,indent=2)+'\n')
    print(result['status'],result['score'],result['errors'])
