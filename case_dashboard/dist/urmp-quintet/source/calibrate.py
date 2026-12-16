from oracle import part
from legacy import *
import xml.etree.ElementTree as X
from evaluator import evaluate,store
import shutil,pymupdf as pdf
from engrave import render
base=Path('reference');R=split(truth());results=json.loads(Path("qa/calibration.json").read_text()) if Path("qa/calibration.json").exists() else {}
def case(mode,order=(1,2,3,4,5)):
    if mode in results:return
    dst=Path('qa/cases')/mode;src=dst/'files';shutil.copytree(base,src,dirs_exist_ok=True);csvfile=src/'notes.csv'
    def file(i):return src/f'player_{i}.pdf'
    if mode in ('no_pdf','csv_only','one_missing'):
        for i in range(1,2 if mode=='one_missing' else 6):
            file(i).unlink()
            if mode=='csv_only':file(i).with_suffix('.musicxml').unlink()
    if mode=='blank':
        for i in R:
            d=pdf.open();d.new_page();d.save(file(i))
    if mode=='duplicate':
        for i in range(2,6):shutil.copyfile(file(1),file(i))
    if mode=='mismatch':
        for i in R:shutil.copyfile(base/f'player_{i%5+1}.pdf',file(i))
    if mode in ('delayed_200ms','short_quarter','nan','duplicate_notes') or tuple(order)!=(1,2,3,4,5):
        with csvfile.open('w') as fp:
            w=csv.writer(fp);w.writerow(['performer_id','midi_pitch','onset_sec','offset_sec'])
            for i,j in enumerate(order,1):
                for n in R[j]:
                    a,b=n.start,n.end
                    if mode=='delayed_200ms':a+=.2;b+=.2
                    if mode=='short_quarter':b=a+.25*(b-a)
                    if a<92:w.writerow([f'P{i}',n.pitch,a,b])
                    if mode=='duplicate_notes':w.writerow([f'P{i}',n.pitch,a,b])
            if mode=='nan':w.writerow(['P1',69,'nan',4])
    for i,j in enumerate(order,1):
        xml=file(i).with_suffix('.musicxml')
        if not xml.exists():continue
        tree=X.parse(xml)
        if mode=='hidden':tree.find('.//note[pitch]').set('print-object','no');tree.write(xml)
        if mode=='divisions_x2':
            for e in tree.iter():
                if e.tag in ('duration','divisions'):e.text=str(int(e.text)*2)
            tree.write(xml,encoding='utf-8',xml_declaration=True)
        if mode in ('rhythm','wrong','equiv') or (mode=='drift' and i in [2,4]) or i!=j:part(i,R[j],src,mode)
    if mode=='no_numbers':
        d=pdf.open(file(1))
        for p in d:
            for w in p.get_text('words'):
                if w[4].isdigit() and w[1]>45:p.add_redact_annot(pdf.Rect(w[:4]),fill=False)
            p.apply_redactions(graphics=0)
        file(1).write_bytes(d.tobytes())
    if mode=='crowded':
        d=pdf.open(file(1));p=d[0];p.show_pdf_page(pdf.Rect(3,3,598,845),pdf.open(base/'player_1.pdf'),0);file(1).write_bytes(d.tobytes())
    g=evaluate(src,dst);results[mode]={k:g[k] for k in ('scores','program','cap','bounds','valid','detail')};store(Path('qa/calibration.json'),results);print(mode,round(g['program'],3),g['cap'],g['errors'],flush=True)
if __name__=='__main__':
    for k in ['reference','no_pdf','one_missing','duplicate','blank','csv_only','mismatch','hidden','nan','delayed_200ms','short_quarter','duplicate_notes','no_numbers','crowded','divisions_x2','rhythm','wrong','drift','equiv']:case(k)
    case('swap_violins',(2,1,3,4,5));case('swap_violas',(1,2,4,3,5));case('swap_both',(2,1,4,3,5));case('rotated',(2,3,4,5,1))
