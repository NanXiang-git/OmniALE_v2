import sys,hashlib,json
from pathlib import Path
from statistics import mean,median
from legacy import truth,read_csv,core,note_f1,split,lcs
from notation import parse
from timeline import timeline,midi
from paper import analyze
from judge import judge,store

def evaluate(src,dest,vlm=False):
    dest.mkdir(exist_ok=True,parents=True);ref=truth();r=split(ref);errs={};S={};meta={};papers={};matrix={};seen=set();valid=[];pending=[]
    try:pred=read_csv(src/'notes.csv')
    except Exception as e:errs['csv']=str(e);pred=[]
    old,per,hard=core(ref,pred);P=split(pred);assert len(ref)==1005 and hard['target_notes']==345
    for i in r:
        f=src/f'player_{i}.musicxml';p=f.with_suffix('.pdf')
        try:S[i],meta[i]=parse(f,i)
        except Exception as e:errs[f.name]=str(e);S[i]=[];meta[i]={'E':[0]*3}
        try:
            if not S[i]:raise ValueError('no valid XML')
            z=analyze(p,f,Path('cache/engravings'));papers[i]=z
            if not all(z['F'][:3]) or z['similarity']<.55:raise ValueError('blank, missing staff or unrelated PDF')
            if z['fingerprint'] in seen:raise ValueError('duplicate part')
            seen.add(z['fingerprint']);valid.append(i)
        except Exception as e:errs[p.name]=str(e)
    D,fit,M=timeline(r,S,meta);midi(M,dest/'playback.mid')
    # Reweight summary and per-part diagnostics; matching and fitting are unchanged.
    D=[1.25*z for z in D]
    for k,vals in fit.get('parts',{}).items():fit['parts'][k]=[1.25*z for z in vals]
    for m in meta.values():m['E']=[.5*z for z in m['E']]
    E=[mean(m['E'][j] for m in meta.values()) for j in range(3)]
    F=[sum(papers[i]['F'][j] for i in valid)/5 for j in range(5)]
    G=[sum(lcs([x.pitch for x in P[i]],[x.pitch for x in S[i]]) for i in r),sum(min(1,(papers[i]['similarity']-.55)/.37) for i in valid)]
    sub=dict(A=[10*note_f1(ref,pred,identity=False),5*note_f1(ref,pred,identity=False,release=True)],B=[old['player_onset']/2],C=[old['paired']*4/3],D=D,E=E,F=F,G=[.5*z for z in G])
    scores={k:sum(v) for k,v in sub.items()};total=sum(scores.values());cap=20*len(valid)
    store(dest/'timeline.json',{i:[list(n[:4]) for n in s] for i,s in M.items()})
    report=dict(revision='1.1.1',scores=scores,detail=sub,players=per,hard=hard,fit=fit,notation=meta,pdf=papers,valid=valid,cap=cap,program=total,errors=errs,score=None)
    store(dest/'program.json',report)
    for i in valid:
        p=src/f'player_{i}.pdf';folder=dest/'judge'/p.stem
        if vlm:
            try:matrix[i]=judge(p,folder)
            except Exception as e:errs[f'judge{i}']=str(e)
        if not matrix.get(i):pending.append(i)
    scores['H']=None if pending else sum(v['v'] for row in matrix.values() for v in row.values())/5
    report.update(matrix=matrix,pending=pending,score=None if pending else min(cap,total+scores['H']),bounds=[min(cap,total),min(cap,total+2*len(valid))]);store(dest/'grade.json',report);return report
if __name__=='__main__':
    g=evaluate(Path(sys.argv[1]),Path(sys.argv[2]),'--judge' in sys.argv);print(g['scores'],g['score'],g['errors'],g['pending'])
