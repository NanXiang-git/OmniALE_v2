from legacy import truth,split,csv,Path
import xml.etree.ElementTree as X
from engrave import render

def add(p,k,t=None,**a):
    e=X.SubElement(p,k,**a)
    if t is not None:e.text=str(t)
    return e

def part(i,rows,dest,mode=''):
    tag=f'P{i}';name=['Violin','Violin','Viola','Viola','Cello'][i-1]
    root=X.Element('score-partwise',version='4.0');add(add(add(root,'part-list'),'score-part',id=tag),'part-name',tag+' - '+name)
    p=add(root,'part',id=tag);t=[];step=.625/8
    for j,x in enumerate(rows):
        tick=round((x.start-2)/step * (1.06 if mode=='drift' else 1))
        if mode=='rhythm':tick=j*4
        t.append(max(t[-1]+1 if t else 0,tick))
    N=max(48*24,(t[-1]+24)//24*24);spans=[];cursor=0
    for x,a,b in zip(rows,t,t[1:]+[N]):
        if cursor<a:spans.append((cursor,a,None))
        d=(x.end-x.start)/step
        cursor=b if d>=.67*(b-a) else min(b,a+max(1,round(d)))
        if mode=='rhythm':cursor=a+2
        spans.append((a,cursor,x.pitch+(1 if mode=='wrong' else 0)))
    if cursor<N:spans.append((cursor,N,None))
    bars=[add(p,'measure',number=str(k+1)) for k in range(N//24)]
    att=add(bars[0],'attributes');add(att,'divisions',8);add(add(att,'key'),'fifths',0);tm=add(att,'time');add(tm,'beats',3);add(tm,'beat-type',4)
    c=add(att,'clef');add(c,'sign','GGCCF'[i-1]);add(c,'line','22334'[i-1])
    met=add(add(add(bars[0],'direction',placement='above'),'direction-type'),'metronome');add(met,'beat-unit','quarter');add(met,'per-minute',96)
    sizes={24:'half',16:'half',12:'quarter',8:'quarter',6:'eighth',4:'eighth',3:'16th',2:'16th',1:'32nd'}
    for a,b,pitch in spans:
        u=a
        while u<b:
            limit=min(b-u,24-u%24,8-u%8 if u%8 else 24)
            n=next(z for z in sizes if z<=limit and (z==1 or u%min(z & -z,8)==0))
            if mode=='equiv' and n==8 and pitch is not None:n=4
            e=add(bars[u//24],'note');ties=[]
            if pitch is None:add(e,'rest')
            else:
                pp=add(e,'pitch');add(pp,'step','CCDDEFFGGAAB'[pitch%12]);
                if pitch%12 in (1,3,6,8,10):add(pp,'alter',1)
                add(pp,'octave',pitch//12-1)
                if u>a:ties.append('stop')
                if u+n<b:ties.append('start')
            add(e,'duration',n)
            for k in ties:add(e,'tie',type=k)
            add(e,'type',sizes[n]);
            if n in (3,6,12,24):add(e,'dot')
            if ties:
                no=add(e,'notations')
                for k in ties:add(no,'tied',type=k)
            u+=n
    for bar in bars:
        u=0;groups={}
        for e in bar.findall('note'):
            n=int(e.findtext('duration'))
            if n<8 and e.find('pitch') is not None:groups.setdefault(u//8,[]).append(e)
            else:groups.setdefault(u//8,[]).append(None)
            u+=n
        for group in groups.values():
            for j,e in enumerate(group):
                if e is None:continue
                left=j>0 and group[j-1] is not None;right=j+1<len(group) and group[j+1] is not None
                if left or right:
                    beam=X.Element('beam',number='1');beam.text='continue' if left and right else 'begin' if right else 'end';e.insert(len(e)-int(e.find('notations') is not None),beam)
    xml=dest/f'player_{i}.musicxml';X.ElementTree(root).write(xml,encoding='utf-8',xml_declaration=True);render(xml);print(xml,flush=True)
if __name__=='__main__':
    out=Path('reference');data=truth()
    with (out/'notes.csv').open('w') as fp:
        w=csv.writer(fp);w.writerow(['performer_id','midi_pitch','onset_sec','offset_sec']);w.writerows((f'P{x.seat}',x.pitch,x.start,x.end) for x in sorted(data,key=lambda x:x.start))
    for i,rows in split(data).items():part(i,rows,out)
