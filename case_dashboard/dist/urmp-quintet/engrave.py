"""python /workspace/materials/engrave.py /workspace/output/player_1.musicxml [...]"""
import sys,re,io
from pathlib import Path
from defusedxml import ElementTree as ET
import verovio,cairosvg,pymupdf as pdf
OPTIONS=dict(header='none',footer='none',pageWidth=2100,pageHeight=2800,pageMarginLeft=105,pageMarginRight=105,pageMarginTop=100,pageMarginBottom=100,spacingSystem=9,mnumInterval=1,breaks='auto',adjustPageHeight=False,svgViewBox=True)
def render(src,dst=None,numbers=True):
    src=Path(src);dst=dst or src.with_suffix('.pdf')
    root=ET.parse(src).getroot()
    title=' '.join(root.findtext('part-list/score-part/part-name','').split())[:54]
    v=verovio.toolkit();v.setOptions(OPTIONS);v.resetXmlIdSeed(42)
    if not v.loadData(ET.tostring(root,encoding='unicode')) or not 1<=v.getPageCount()<=24: raise ValueError('engraving failed or page count outside 1..24')
    out=pdf.open()
    for i in range(1,v.getPageCount()+1):
        svg=v.renderToSVG(i)
        if not numbers:svg=re.sub(r'<g [^>]*class="mNum".*?</g>', '', svg,flags=re.S)
        data=cairosvg.svg2pdf(bytestring=svg.encode(),output_width=2100,output_height=2800)
        with pdf.open(stream=data,filetype='pdf') as p:
            page=out.new_page(width=595.28,height=841.89)
            page.show_pdf_page(pdf.Rect(0,39,595.28,832.71),p,0)
            page.insert_text((31,32),title,fontsize=15,fontname='hebo')
            page.insert_text((535,32),f'{i} / {v.getPageCount()}',fontsize=10)
    out.save(dst,garbage=4,deflate=True,no_new_id=True);out.close()
if __name__=='__main__':
    for file in sys.argv[1:]:render(file)
