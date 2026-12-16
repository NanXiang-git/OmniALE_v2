from PIL import Image,ImageDraw
from pathlib import Path
from io import BytesIO
from base64 import b64encode

def render_reference(rows):
    images=[]
    for seq in rows:
        lo=min(x[2] for x in seq)-3;hi=max(x[2] for x in seq)+3
        img=Image.new('RGB',(9400,236),'white');draw=ImageDraw.Draw(img)
        for a,b,p,k in seq:
            y=round(12+(hi-p)*198/(hi-lo));x=round(a*100);draw.rectangle((x,y,max(x+1,round(b*100)-2),y+8),fill={'hit':'#06765c','miss':'#b62d28'}.get(k,'#b4600a'))
        f=BytesIO();img.save(f,'PNG');images.append(dict(lo=lo,hi=hi,src='data:image/png;base64,'+b64encode(f.getvalue()).decode(),n=len(seq),miss=sum(x[3]=='miss' for x in seq),hit=sum(x[3]=='hit' for x in seq),wrong=sum(x[3].startswith('P') for x in seq)))
    return images
