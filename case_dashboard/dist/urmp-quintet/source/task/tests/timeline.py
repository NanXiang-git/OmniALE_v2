from legacy import np,Note,mido,f1,lcs
from statistics import mean,median
from itertools import combinations
from math import exp,log

def align(r,s):
    # Minimum unit insert/delete/substitute cost. Diagonal ties preferred.
    a=np.zeros((len(r)+1,len(s)+1),np.int32);a[0]=np.arange(len(s)+1);a[:,0]=np.arange(len(r)+1)
    for j,y in enumerate(r,1):
        ok=y.allowed or (y.pitch,)
        for k,x in enumerate(s,1):a[j,k]=min(a[j-1,k]+1,a[j,k-1]+1,a[j-1,k-1]+int(x.pitch not in ok))
    j,k=len(r),len(s);links={}
    while j and k:
        same=s[k-1].pitch in (r[j-1].allowed or (r[j-1].pitch,))
        if a[j,k]==a[j-1,k-1]+int(not same):
            if same:links[j-1]=k-1
            j-=1;k-=1
        elif a[j,k]==a[j-1,k]+1:j-=1
        else:k-=1
    return 1-int(a[-1,-1])/max(len(r),len(s),1),links

def kernel(e,w):return 1/(1+(e/w)**2)
def timeline(R,S,meta):
    pairs={i:align(R[i],S[i]) for i in R}
    q=60/median([m['bpm'] for m in meta.values() if m.get('bpm')] or [100])
    anchors=[(S[i][k].start,R[i][j].start) for i,(_,links) in pairs.items() for j,k in links.items()]
    # All players share one affine map. Robust fit via a bounded grid with a fixed origin tolerance.
    x,y=np.array(anchors or [(0,2)]).T
    _,rate,origin=min((np.minimum(abs(y-x*t-b),1.5).mean(),float(t),float(b)) for t in np.linspace(.85*q,1.15*q,301) for b in [np.clip(np.median(y-x*t),1.75,2.25)])
    M={i:[Note(i,x.pitch,origin+x.start*rate,origin+x.end*rate) for x in s] for i,s in S.items()}
    detail={};syn=[]
    for i,(d,links) in pairs.items():
        r=R[i];s=M[i];den=max(len(s),len(r));io=duration=drift=0
        for j,k in links.items():
            x,y=r[j],s[k];dx=x.end-x.start;dy=y.end-y.start
            drift+=kernel(y.start-x.start,.22)
            duration+=.7*kernel(dy-dx,.065+.22*dx)
            if j+1==len(r) and k+1==len(s):duration+=.3
            elif links.get(j+1)==k+1:
                a=r[j+1].start-x.start;b=s[k+1].start-y.start
                io+=kernel(log(b/a),.17+.042/a)
                duration+=.3*kernel((a-dx)-(b-dy),.08+.1*a)
        detail[i]=[8*d,5*io/max(1,den-1),3*duration/den,2*drift/den]
    for i,h in combinations(R,2):
        for j,x in enumerate(R[i]):
            for k,y in enumerate(R[h]):
                if abs(x.start-y.start)<=.06:
                    a=pairs[i][1].get(j);b=pairs[h][1].get(k)
                    syn.append(0 if a is None or b is None else kernel(M[i][a].start-M[h][b].start,.08))
    score=[mean(t) for t in zip(*detail.values())];score.insert(3,2*mean(syn))
    return score,dict(origin=origin,sec_per_quarter=rate,nominal=q,simultaneous=len(syn),parts=detail),M

def midi(M,path):
    mid=mido.MidiFile(type=1,ticks_per_beat=500)
    for i,s in M.items():
        tr=mid.add_track(f'P{i}');tr.append(mido.Message('program_change',program=[40,40,41,41,42][i-1],channel=i-1));last=0
        for tick,typ,h in sorted((round(t*1000),k,n.pitch) for n in s for t,k in [(n.start,'note_on'),(n.end,'note_off')]):
            tr.append(mido.Message(typ,channel=i-1,note=h,velocity=86,time=tick-last));last=tick
    mid.save(path)
