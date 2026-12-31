# The title font (Unbounded Black, OFL) has no Ө and Ү: this makes a small companion font with both, cut from its own О and Y.
#   python3 mnfont.py <folder with the Unbounded files> <out.woff2>
import sys
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.boundsPen import BoundsPen
D,OUT=sys.argv[1:3];cy=TTFont(f'{D}/unbounded-cyrillic-900-normal.woff2');la=TTFont(f'{D}/unbounded-latin-900-normal.woff2')
def glyph(f,ch):
    n=f.getBestCmap()[ord(ch)];gs=f.getGlyphSet();p=DecomposingRecordingPen(gs);gs[n].draw(p);b=BoundsPen(gs);gs[n].draw(b);return p,b.bounds,f['hmtx'][n]
Y,yb,ym=glyph(la,'Y');O,ob,om=glyph(cy,'О');H,hb,hm=glyph(cy,'Н')
def build(rec,extra=None):
    q=TTGlyphPen(None);rec.replay(q)
    if extra:
        x0,y0,x1,y1=extra
        # the bar must turn the same way as the outer outline
        q.moveTo((x0,y0));q.lineTo((x0,y1));q.lineTo((x1,y1));q.lineTo((x1,y0));q.closePath()
    return q.glyph()
h=ob[3]-ob[1];w=ob[2]-ob[0];m=(ob[1]+ob[3])/2;t=h*.115
fb=FontBuilder(cy['head'].unitsPerEm,isTTF=True);fb.setupGlyphOrder(['.notdef','uni04AE','uni04E8']);fb.setupCharacterMap({0x4AE:'uni04AE',0x4AF:'uni04AE',0x4E8:'uni04E8',0x4E9:'uni04E8'})
e=TTGlyphPen(None).glyph();fb.setupGlyf({'.notdef':e,'uni04AE':build(Y),'uni04E8':build(O,(round(ob[0]+w*.16),round(m-t),round(ob[2]-w*.16),round(m+t)))});fb.setupHorizontalMetrics({'.notdef':(500,0),'uni04AE':ym,'uni04E8':om})
hh=cy['hhea'];fb.setupHorizontalHeader(ascent=hh.ascent,descent=hh.descent);fb.setupNameTable({'familyName':'UB Titles MN','styleName':'Black'});fb.setupOS2(sTypoAscender=hh.ascent,sTypoDescender=hh.descent,usWinAscent=hh.ascent,usWinDescent=-hh.descent);fb.setupPost();f=fb.font;f.flavor='woff2';f.save(OUT);print('ok',yb,ob)
