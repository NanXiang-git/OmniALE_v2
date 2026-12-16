from legacy import Note,F,ET,check_file,re
from statistics import mean
UNITS={k:F(8,2**j) for j,k in enumerate('breve whole half quarter eighth 16th 32nd 64th 128th 256th 512th 1024th'.split())}
def parse(path,i):
    root=ET.parse(check_file(path)).getroot()
    if root.tag!='score-partwise' or len(root.findall('part'))!=1 or len(root.findall('part-list/score-part'))!=1:raise ValueError('expected one independent part')
    bars=root.findall('part/measure');name=root.findtext('part-list/score-part/part-name','').lower()
    if not 1<=len(bars)<=500:raise ValueError('invalid measure count')
    if any(root.find('.//'+k) is not None for k in ('backup','forward','grace','chord','transpose','repeat','octave-shift','image','play','listen','notehead-text','staff-tuning','measure-repeat','slash','scordatura')):raise ValueError('use explicit single-line notation')
    for e in root.iter():
        if e.tag in ('note','notehead','pitch','rest','tied','measure','part','staff-details','type','metronome') and (e.get('print-object')=='no' or e.get('print-dot')=='no' or e.get('color','').upper() not in ('','#000000','#FF000000') or e.get('font-size')=='0' or (e.tag=='notehead' and e.text=='none')):raise ValueError('hidden or styled note')
        if e.tag=='sound' and (len(e) or set(e.attrib)-{'tempo','dynamics'}):raise ValueError('playback override')
    out=[];div=meter=None;cur=F(0);pending=None;complete=[];legal=[];markers=[];bpm=None;measure_ids=[];issues=[]
    for j,bar in enumerate(bars):
        start=cur;beams=set();measure_ids.append(bar.get('number'))
        for e in bar:
            if e.tag=='attributes':
                if e.find('divisions') is not None:div=F(e.findtext('divisions'))
                if e.find('time') is not None:meter=sum(sum(F(k) for k in a.text.split('+'))*4/int(b.text) for a,b in zip(e.findall('time/beats'),e.findall('time/beat-type')))
                if int(e.findtext('staves','1'))!=1:raise ValueError('multiple staves')
            if e.tag=='direction' and bpm is None and e.get('print-object')!='no':
                m=e.find('direction-type/metronome')
                if m is not None and m.find('per-minute') is not None:bpm=float(m.findtext('per-minute'))*float(UNITS[m.findtext('beat-unit')])*(1.5 if m.find('beat-unit-dot') is not None else 1)
                elif w:=re.search(r'(?:quarter|q|♩|bpm)\s*=?\s*(\d+)',e.findtext('direction-type/words',''),re.I):bpm=float(w[1])
            if e.tag!='note':continue
            if not div or div<0 or not meter or meter<=0:raise ValueError('missing meter or divisions')
            dur=F(e.findtext('duration'))/div;kind=e.findtext('type');r=e.find('rest');p=e.find('pitch')
            if (p is None)==(r is None) or not 0<dur<=64:raise ValueError('invalid note or rest')
            if r is not None and r.get('measure')=='yes':shown=meter
            else:
                dots=len(e.findall('dot'));shown=UNITS[kind]*(2-F(1,2**dots))*F(int(e.findtext('time-modification/normal-notes','1')),int(e.findtext('time-modification/actual-notes','1')))
            if abs(shown-dur)>F(1,200) or shown<=0:raise ValueError('duration disagrees with visible type/dots/tuplet')
            dur=shown;ok=True
            for beam in e.findall('beam'):
                k=int(beam.get('number',1));v=beam.text
                ok &= 1<=k<=8 and UNITS.get(kind,8)<=F(1,2**k) and v in ('begin','continue','end','forward hook','backward hook')
                if v=='begin':ok &= k not in beams;beams.add(k)
                elif v in ('continue','end'):
                    ok &= k in beams
                    if v=='end':beams.discard(k)
            ties={a.get('type') for a in e.findall('notations/tied')};sound={a.get('type') for a in e.findall('tie')}
            ok &= (not sound or ties==sound) and ties<={'start','stop'}
            if p is None:ok &= pending is None and not ties and (not beams or e.find('beam') is not None);pending=None
            else:
                h=12*(1+int(p.findtext('octave')))+dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)[p.findtext('step')]+F(p.findtext('alter','0'))
                if h.denominator!=1 or not 0<=h<=127:raise ValueError('pitch')
                if pending==h and 'stop' in ties:out[-1]=out[-1]._replace(end=float(cur+dur))
                else:
                    ok &= pending is None and 'stop' not in ties
                    out.append(Note(i,int(h),float(cur),float(cur+dur)))
                pending=h if 'start' in ties else None
            cur+=dur;legal.append(bool(ok))
            if not ok:issues.append(j+1)
        if beams:legal.append(False);issues.append(j+1)
        length=cur-start;complete.append(bool(length and (length==meter or (j in (0,len(bars)-1) and length<meter))));markers.append(float(start))
    if pending is not None:legal.append(False);issues.append(len(bars))
    if not 1<=len(out)<=10000:raise ValueError('no pitches or oversized')
    c=bars[0].find('attributes/clef');clef='' if c is None else c.findtext('sign','')+c.findtext('line','')
    info=[bool(re.search(rf'\bp(?:layer|erformer)?[ _-]*{i}\b',name)),bool(re.search((r'\b(?:violin|vln)\b' if i<=2 else r'\b(?:viola|vla)\b' if i<=4 else r'\b(?:violoncello|cello|vc)\b'),name)),clef in (['G2'] if i<=2 else ['C3','G2'] if i<=4 else ['F4','C4','G2']),bars[0].find('attributes/key') is not None and bars[0].find('attributes/time') is not None,bool(bpm and 20<=bpm<=400),all(measure_ids) and len(set(measure_ids))==len(bars)]
    return out,dict(bpm=bpm if info[4] else None,info=info,bars=markers,length=float(cur),incomplete=[k+1 for k,x in enumerate(complete) if not x],issues=issues,E=[3*mean(info),3*mean(complete),4*mean(legal)])
