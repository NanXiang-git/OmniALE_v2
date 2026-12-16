import cv2 as cv,numpy as np,pymupdf as pdf,hashlib,subprocess,sys,tempfile
from pathlib import Path
from legacy import check_file
import engrave
cv.setNumThreads(1)
def inspect(src):
    imgs=[];flags=[True]*5;lines=[]
    with pdf.open(check_file(src)) as doc:
        if not doc.is_pdf or doc.needs_pass or not 1<=len(doc)<=24:raise ValueError('invalid PDF')
        for page in doc:
            w,h=page.rect.width,page.rect.height
            if not .4<w/h<2:raise ValueError('aspect ratio')
            pix=page.get_pixmap(matrix=pdf.Matrix(1200/w,1200/w),colorspace=pdf.csGRAY)
            gray=cv.resize(np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width),(1200,1696));ink=(gray<190).astype('uint8')
            horizontal=cv.morphologyEx((gray<226).astype("uint8"),cv.MORPH_OPEN,np.ones((1,90),np.uint8));ys=np.where(horizontal.mean(1)>.075)[0];y=[int(np.mean(g)) for g in np.split(ys,np.where(np.diff(ys)>2)[0]+1) if len(g)]
            groups=[]
            for k in range(len(y)-4):
                d=np.diff(y[k:k+5]);
                if min(d)>=4 and max(d)-min(d)<=2 and (not groups or y[k]>groups[-1][1]):groups.append((y[k],y[k+4]))
            lines.append(groups);flags[1]&=bool(ink[95:].mean()>.0003 and ink.mean()<.34);flags[2]&=bool(groups)
            flags[3]&=bool(475<=w<=910 and 670<=h<=1280 and groups and all(4.2<=(b-a)*h/1696*25.4/72<=10.5 for a,b in groups))
            flags[4]&=not bool(ink[:7].any() or ink[-7:].any() or ink[:,:7].any() or ink[:,-7:].any())
            # remove running title and long staff lines, then normalize music ink extents
            ink[:98]=0;ink-=cv.morphologyEx(ink,cv.MORPH_OPEN,np.ones((1,65),np.uint8))
            if ink.sum()<180:flags[1]=False
            x,y,w,h=cv.boundingRect(ink);imgs.append(cv.resize(ink[y:y+h,x:x+w],(1080,1440),interpolation=cv.INTER_NEAREST) if w*h else np.zeros((1440,1080),np.uint8))
    return flags,imgs,lines

def sim(a,b):
    def frac(x,y):return cv.countNonZero(x & cv.dilate(y,np.ones((5,5),np.uint8)))/max(1,cv.countNonZero(x))
    return sum(min(frac(x,y),frac(y,x)) for x,y in zip(a,b))/max(len(a),len(b))
def analyze(src,xml,cache):
    cache.mkdir(exist_ok=True,parents=True);flags,imgs,lines=inspect(src)
    digest=hashlib.sha256(b''.join(a.tobytes() for a in imgs)).hexdigest()
    conf=Path(engrave.__file__);key=hashlib.sha256(conf.read_bytes()+check_file(xml).read_bytes()).hexdigest();copy=cache/(key+'.pdf')
    if not copy.exists():
        with tempfile.TemporaryDirectory() as td:
            x=Path(td)/'input.musicxml';x.write_bytes(xml.read_bytes())
            subprocess.run([sys.executable,str(conf),str(x)],check=True,timeout=120,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);copy.write_bytes(x.with_suffix('.pdf').read_bytes())
    similarity=sim(imgs,inspect(copy)[1]);return dict(F=flags,similarity=similarity,fingerprint=digest,lines=lines)
