#!/usr/bin/env python3
"""Offline print workshop for the four SS Code Hub service folios.

Install Pillow, numpy and opencv-python-headless to regenerate. No image-processing
library is required by the website. Rendered WebP plates are committed to public/.
All source reproductions are public-domain/CC0. Devices and masks are original.

Usage: python3 scripts/illustrations/build-folios.py --cache /tmp/art-research
"""
from pathlib import Path
from urllib.request import Request, urlopen
from io import BytesIO
import argparse, base64, json, math
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'art' / 'folios'
OUT.mkdir(parents=True, exist_ok=True)
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--cache', type=Path, default=Path('/tmp/sscodehub-art-sources'))
args = parser.parse_args()
CACHE = args.cache
CACHE.mkdir(parents=True, exist_ok=True)
S = 2
W,H = 800,610
R = Image.Resampling
INK = '#222523'
CREAM = '#f1e8d2'
GOLD = '#b6a580'

SOURCES = {
    'web': ('170881-hi.jpg', 'https://openaccess-cdn.clevelandart.org/2013.348.a/2013.348.a_print.jpg', (.33,.22,.71,.79)),
    'apps': ('princess-hi.jpg', 'https://www.artic.edu/iiif/2/38619dcc-7b32-1aba-e8b0-77624d1904fd/full/1686,/0/default.jpg', (0,0,1,1)),
    'ai': ('170778-hi.jpg', 'https://openaccess-cdn.clevelandart.org/2013.289.a/2013.289.a_print.jpg', (.31,.17,.78,.67)),
    'automation': ('170787-hi.jpg', 'https://openaccess-cdn.clevelandart.org/2013.294/2013.294_print.jpg', (.13,.11,.8,.62)),
}

def source(key):
    filename,url,window = SOURCES[key]
    f = CACHE/filename
    if not f.exists():
        b = urlopen(Request(url,headers={'User-Agent':'SS Code Hub illustration workshop / support@sscodehub.in'}),timeout=45).read()
        Image.open(BytesIO(b)).convert('RGB').save(f,quality=97)
    original=Image.open(f).convert('RGB')
    bw,bh=original.size
    cropped=original.crop(tuple(round(v*(bw if i%2==0 else bh)) for i,v in enumerate(window)))
    width=round(750*cropped.width/cropped.height)
    return cropped.resize((width*S,750*S),R.LANCZOS)

def pt(point): return tuple(round(n*S) for n in point)
def poly_mask(size, polygons):
    out=Image.new('L',size,0);d=ImageDraw.Draw(out)
    for p in polygons:d.polygon([pt(v) for v in p],fill=255)
    return out

def matte(src, polygons, refine=3):
    shape=poly_mask(src.size,polygons)
    if refine:
        rgb=np.array(src);base=np.array(shape)
        kernel=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(refine*S*2+1,refine*S*2+1))
        dilated=cv2.dilate(base,kernel);eroded=cv2.erode(base,kernel)
        init=np.zeros(base.shape,'uint8');init[dilated>0]=cv2.GC_PR_BGD;init[base>0]=cv2.GC_PR_FGD;init[eroded>0]=cv2.GC_FGD
        bg=np.zeros((1,65),np.float64);fg=np.zeros((1,65),np.float64)
        cv2.setRNGSeed(46)
        cv2.grabCut(cv2.cvtColor(rgb,cv2.COLOR_RGB2BGR),init,None,bg,fg,4,cv2.GC_INIT_WITH_MASK)
        shape=Image.fromarray(np.where((init==1)|(init==3),255,0).astype('uint8'))
    return shape.filter(ImageFilter.GaussianBlur(.45*S))

def make_portrait(src,polygons,refine=3):
    art=ImageEnhance.Color(src).enhance(1.15)
    art=ImageEnhance.Contrast(art).enhance(1.055).convert('RGBA')
    art.putalpha(matte(src,polygons,refine))
    return art

def paper(base,seed):
    rng=np.random.default_rng(seed)
    hh,ww=H*S,W*S
    noise=rng.normal(0,1.65,(hh,ww))
    for scale,amp in [(8,2.2),(37,.9),(110,.5)]:
        field=rng.normal(0,amp,(scale,round(scale*ww/hh)))
        noise+=cv2.resize(field,(ww,hh),interpolation=cv2.INTER_CUBIC)
    y,x=np.meshgrid(np.arange(hh),np.arange(ww),indexing='ij')
    light=3*(1-(x/ww)*.6-y/hh*.45)
    pix=np.array(base)[None,None,:]+(noise+light)[:,:,None]
    return Image.fromarray(np.clip(pix,0,255).astype(np.uint8),'RGB').convert('RGBA')

def line(draw,points,fill,width): draw.line([pt(p) for p in points], fill=fill, width=max(1,round(S*width)),joint='curve')
def polygon(draw,points,fill):draw.polygon([pt(p) for p in points],fill=fill)
def ellipse(draw,box,fill,stroke=None,width=1): draw.ellipse(pt(box),fill=fill,outline=stroke,width=max(1,round(width*S)))
def bezier(points,steps=80):
    pts=np.array(points);result=[]
    for t in np.linspace(0,1,steps):
        arr=pts.copy().astype(float)
        while len(arr)>1:arr=(1-t)*arr[:-1]+t*arr[1:]
        result.append(tuple(arr[0]))
    return result

def decorate(canvas,seed):
    """A restrained engraved page rule and one little hand-printed margin ornament."""
    over=Image.new('RGBA',canvas.size);d=ImageDraw.Draw(over)
    line(d,[(16,16),(W-16,16),(W-16,H-16),(16,H-16),(16,16)],(240,228,192,65),.7)
    line(d,[(20,20),(W-20,20),(W-20,H-20),(20,H-20),(20,20)],(240,228,192,28),.5)
    for x,y in [(16,16),(W-16,16),(W-16,H-16),(16,H-16)]:
        polygon(d,[(x-2.8,y),(x,y-2.8),(x+2.8,y),(x,y+2.8)],(243,234,210,175))
    canvas.alpha_composite(over)

def dust(canvas,start,end,seed,width=75):
    """Small irregular islands of print, not a texture over the painting."""
    r=np.random.default_rng(seed);over=Image.new('RGBA',canvas.size);d=ImageDraw.Draw(over)
    a,b=np.array(start),np.array(end)
    for _ in range(170):
        t=r.random()**.88
        x,y=a+(b-a)*t+r.normal(0,1,2)*[10+20*t,8+width*t]
        sz=max(.5,(1-t*.7)*r.uniform(.65,2.9));alpha=int(r.uniform(35,160)*(1-.65*t))
        if r.random()>.22:d.rectangle(pt((x,y,x+sz,y+sz)),fill=(241,235,211,alpha))
        else:ellipse(d,(x,y,x+sz,y+sz),(23,36,32,alpha))
    canvas.alpha_composite(over)

def texture(w,h,seed=3,space=14,rad=3.3,bg=INK):
    """Each dot follows the object's face in perspective rather than a screen-space grid."""
    img=Image.new('RGBA',(w,h));d=ImageDraw.Draw(img)
    radius=int(min(w,h)*.036)
    mask=Image.new('L',(w,h));ImageDraw.Draw(mask).rounded_rectangle((1,1,w-2,h-2),radius,fill=255)
    d.rounded_rectangle((1,1,w-2,h-2),radius,fill=bg,outline='#bdbaab',width=max(2,int(w*.005)))
    r=np.random.default_rng(seed)
    for j,y in enumerate(range(10,h-8,space)):
        for x in range(9+(j%2)*space//2,w-8,space):
            rr=rad*(.9+.2*r.random());c=int(r.uniform(197,238));d.ellipse((x-rr,y-rr,x+rr,y+rr),fill=(c+3,c,c-12,255))
    img.putalpha(mask)
    return img

def warp(dest,tex,quad):
    """Perspective warp, with premultiplied alpha so the print keeps a clean edge."""
    w,h=tex.size;src=np.array(tex).astype(np.float32);src[:,:,:3]*=src[:,:,3:4]/255
    m=cv2.getPerspectiveTransform(np.float32([(0,0),(w-1,0),(w-1,h-1),(0,h-1)]),np.float32([pt(p) for p in quad]))
    buf=cv2.warpPerspective(src,m,dest.size,flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    buf[:,:,:3]=np.divide(buf[:,:,:3]*255,buf[:,:,3:4],out=np.zeros_like(buf[:,:,:3]),where=buf[:,:,3:4]>0)
    dest.alpha_composite(Image.fromarray(np.clip(buf,0,255).astype(np.uint8),'RGBA'))

def device_face(dest,tex,quad,depth=(0,2),edge='#1a211e',shadow=False):
    under=[(x+depth[0],y+depth[1]) for x,y in quad]
    if shadow:
        mat=Image.new('RGBA',dest.size);md=ImageDraw.Draw(mat);polygon(md,[(x+1,y+4.7) for x,y in quad],(10,19,14,70));dest.alpha_composite(mat.filter(ImageFilter.GaussianBlur(3*S)))
    polygon(ImageDraw.Draw(dest),quad+under[::-1],edge)
    warp(dest,tex,quad)

def restore(dest,src,pts,blur=.35):
    # The most important layer: actual fingertips lie over the newly printed object.
    rgb=ImageEnhance.Contrast(ImageEnhance.Color(src).enhance(1.15)).enhance(1.055).convert('RGBA')
    mask=poly_mask(src.size,[pts]).filter(ImageFilter.GaussianBlur(blur*S));rgb.putalpha(mask);dest.alpha_composite(rgb)

def pad_subject(src,extra=200):
    base=Image.new('RGBA',(src.width+extra*S,src.height));base.alpha_composite(src);return base

def place(canvas,layer,scale,offset,flip=False):
    if flip:layer=layer.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    img=layer.resize((round(layer.width*scale),round(layer.height*scale)),R.LANCZOS)
    canvas.alpha_composite(img,pt(offset))

def incline(fig, pivot, degrees, from_y, to_y):
    """Tilt the gaze toward the tool. A smooth neck-to-shoulder falloff keeps sleeves and hands registered."""
    buf=np.array(fig).astype(np.float32);buf[:,:,:3]*=buf[:,:,3:4]/255
    yy,xx=np.indices(buf.shape[:2],dtype=np.float32)
    t=np.clip((yy/S-from_y)/(to_y-from_y),0,1);angle=np.deg2rad(-degrees)*(1-t*t*(3-2*t))
    px,py=pt(pivot);dx=xx-px;dy=yy-py
    srcx=(np.cos(angle)*dx-np.sin(angle)*dy+px).astype(np.float32);srcy=(np.sin(angle)*dx+np.cos(angle)*dy+py).astype(np.float32)
    out=cv2.remap(buf,srcx,srcy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    out[:,:,:3]=np.divide(out[:,:,:3]*255,out[:,:,3:4],out=np.zeros_like(out[:,:,:3]),where=out[:,:,3:4]>0)
    return Image.fromarray(np.clip(out,0,255).astype('uint8'),'RGBA')

REGISTER = {
    'web': (1.22, (45,-42)), 'apps': (1.05,(221,-112)),
    'ai': (1.35,(20,-172)), 'automation': (1.22,(12,-115))
}

def archive(src,key):
    # Sample the original at the same magnification/registration, for the interactive print proof.
    # Source pixels are not retouched; uncovered mounting paper stays outside the album page.
    filename,_,rect=SOURCES[key];orig=Image.open(CACHE/filename).convert('RGB');ow,oh=orig.size
    left,top,_,bottom=[round(v*(ow if i%2==0 else oh)) for i,v in enumerate(rect)]
    scale,(x,y)=REGISTER[key];zoom=750/(bottom-top)*scale*1.8
    matrix=np.float64([[zoom,0,x*1.8-left*zoom],[0,zoom,y*1.8-top*zoom]])
    rgb=cv2.warpAffine(np.array(orig),matrix,(1440,1098),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT,borderValue=(225,216,193))
    Image.fromarray(rgb).save(OUT/f'{key}-source.webp','WEBP',quality=86,method=6)

def save(canvas,key):
    im=canvas.convert('RGB').resize((1440,1098),R.LANCZOS)
    im.save(OUT/f'{key}-edition.webp','WEBP',quality=88,method=6)
    print('Printed',key,round((OUT/f'{key}-edition.webp').stat().st_size/1024),'KiB')

# I. The Webmaker: two hands that formerly poured and held a tiny cup now carry an open laptop.
WEB_BODY=[(21,735),(23,559),(21,453),(22,334),(30,281),(37,222),(30,188),(29,163),(36,147),(52,132),(72,100),(86,81),(103,66),(128,56),(155,51),(177,53),(200,59),(214,70),(222,80),(225,92),(231,108),(234,119),(230,127),(232,139),(236,150),(238,162),(246,174),(243,180),(235,181),(233,189),(237,193),(231,199),(231,207),(227,219),(220,224),(215,226),(222,251),(226,273),(246,291),(260,318),(272,351),(275,382),(267,403),(262,428),(286,435),(303,439),(318,443),(328,450),(333,456),(329,461),(330,467),(322,471),(315,478),(307,481),(294,476),(283,474),(270,463),(253,457),(248,481),(238,510),(250,523),(276,507),(299,509),(310,501),(318,492),(325,480),(335,476),(344,467),(356,468),(363,477),(375,469),(384,471),(389,480),(389,499),(380,509),(373,518),(356,522),(340,522),(319,520),(302,528),(261,538),(265,572),(271,623),(275,684),(276,750),(24,750)]
# The forearm mask extends beyond the keyboard corner; its edge is anatomically continuous.
WEB_HAND=[(142,459),(178,447),(209,435),(232,427),(245,421),(261,424),(262,429),(278,431),(292,435),(304,439),(318,442),(323,443),(322,446),(328,449),(333,453),(332,459),(332,464),(328,468),(323,470),(316,470),(315,473),(310,476),(303,479),(297,481),(290,478),(282,472),(272,467),(260,462),(250,456),(233,454),(221,460),(201,470),(177,481),(145,496)]
WEB_LOWER_FINGERS=[(365,482),(363,477),(364,473),(370,468),(373,464),(374,459),(377,457),(380,458),(382,465),(381,470),(384,474),(387,480),(389,486),(388,496),(385,504),(380,509),(374,515),(368,516),(367,509),(368,503),(367,499),(365,494),(363,490),(361,486)]

def web():
    src=source('web');fig=make_portrait(src,[WEB_BODY],3);fig=pad_subject(fig,250)
    # Hide the old vessel where it meets the bodice; the keyboard sits below the upper hand.
    kb=Image.new('RGBA',(550,370),'#343a35');d=ImageDraw.Draw(kb)
    d.rounded_rectangle((3,3,546,366),13,outline='#a9aaa0',width=5)
    for j in range(5):
        for i in range(13):
            x=32+i*37+(j%2)*3;y=35+j*30
            d.rounded_rectangle((x,y,x+28,y+20),3,fill='#202620',outline='#798078',width=1)
            d.line((x+9,y+10,x+15,y+10),fill='#c4c5b7',width=1)
    d.rounded_rectangle((179,219,367,329),7,fill='#424a42',outline='#737b70',width=2)
    device_face(fig,kb,[(218,437),(355,405),(462,475),(313,518)],depth=(1,4),shadow=True)
    restore(fig,src,WEB_HAND)
    # The lid is seen from the back; its hinge and its lower supporting fingertips are separate layers.
    lid=texture(650,440,8,14,3.45)
    dd=ImageDraw.Draw(lid);dd.rounded_rectangle((250,194,402,249),5,fill='#242a25');dd.line((265,222,289,222,300,209,311,235,322,215,335,225,354,221,383,221),fill='#d6cfb6',width=4)
    device_face(fig,lid,[(354,346),(510,311),(462,476),(313,518)],depth=(1.4,2.1),shadow=False)
    restore(fig,src,WEB_LOWER_FINGERS)
    fig=incline(fig,(158,278),16,215,330)
    bg=paper((42,102,101),1);decorate(bg,1);dust(bg,(652,390),(742,154),1,44)
    place(bg,fig,1.22,(45,-42));save(bg,'web');archive(src,'web')

# II. The Messenger: the princess's red-tipped fingers curl over a dotted handset.
APPS_BODY=[(0,736),(0,569),(9,560),(16,551),(24,545),(34,549),(36,558),(32,568),(42,572),(54,560),(62,559),(65,568),(64,579),(80,597),(94,617),(105,635),(114,655),(117,627),(127,599),(135,571),(147,539),(166,514),(181,496),(208,480),(231,460),(245,437),(260,410),(262,404),(242,399),(222,392),(212,383),(212,365),(214,353),(205,347),(207,341),(217,340),(208,331),(205,326),(194,327),(187,324),(185,318),(193,305),(202,290),(210,277),(211,256),(213,242),(208,236),(207,228),(212,214),(215,202),(222,190),(228,181),(247,157),(259,148),(278,140),(300,134),(323,133),(342,136),(355,136),(369,141),(385,148),(404,157),(425,174),(441,197),(450,218),(457,250),(456,285),(455,303),(461,347),(468,404),(478,443),(492,477),(505,497),(516,505),(526,516),(543,538),(554,556),(562,576),(571,593),(571,750)]
# Painted fingers that sit closest to the viewer, separately traced to preserve the original ring and manicure.
APPS_GRIP=[(1,571),(9,560),(18,552),(30,546),(34,549),(34,554),(28,565),(28,575),(33,576),(42,569),(48,567),(50,570),(47,575),(39,582),(29,590),(18,601),(15,605),(20,604),(29,599),(38,592),(44,592),(45,596),(42,602),(31,611),(25,618),(21,626),(26,626),(38,618),(45,617),(48,620),(45,625),(32,640),(30,646),(36,648),(47,637),(50,637),(51,642),(41,654),(37,663),(42,674),(9,667),(0,650)]
APPS_THUMB=[(51,572),(54,564),(58,560),(62,560),(65,564),(65,571),(69,583),(78,594),(84,604),(91,618),(85,627),(73,617),(63,601),(57,590)]

def apps():
    src=source('apps');pixels=np.array(src)
    # Remove the white scan edge of the museum photograph at the cropped knuckle.
    pixels[:,:5*S]=pixels[:,5*S:10*S][:,::-1];src=Image.fromarray(pixels)
    raw=make_portrait(src,[APPS_BODY],3)
    # Pad to the left: the phone extends beyond the original artist's narrow portrait crop.
    pad=100;fig=Image.new('RGBA',(raw.width+pad*S,raw.height));fig.alpha_composite(raw,(pad*S,0))
    # Complete a few millimetres of the hand cropped by the original album's left edge.
    ext=src.crop((0,0,17*S,src.height)).transpose(Image.Transpose.FLIP_LEFT_RIGHT).convert('RGBA')
    ext.putalpha(poly_mask(ext.size,[[(17,570),(11,578),(7,588),(6,596),(4,606),(2,616),(3,628),(6,642),(10,653),(17,665),(18,663),(18,570)]]).filter(ImageFilter.GaussianBlur(S*.6)))
    fig.alpha_composite(ext,((pad-17)*S,0))
    phone=texture(250,495,7,15,3.7)
    d=ImageDraw.Draw(phone)
    d.rounded_rectangle((15,15,93,129),26,fill='#383d36',outline='#a8a899',width=3)
    for x,y,r in [(42,44,17),(67,82,17)]:
        d.ellipse((x-r,y-r,x+r,y+r),fill='#101713',outline='#babdae',width=3)
        d.ellipse((x-r*.7,y-r*.7,x+r*.7,y+r*.7),fill='#2d3530',outline='#5e6b5e',width=2)
        d.ellipse((x-5,y-8,x+1,y-2),fill='#afc0b9')
    d.ellipse((65,39,78,52),fill='#e7e0c8');d.ellipse((29,90,38,99),fill='#171b18')
    q=[(-31+pad,418),(41+pad,408),(81+pad,568),(10+pad,584)]
    device_face(fig,phone,q,depth=(2.8,1.4),shadow=True)
    # Extend the lower edge into the palm.
    for mask in [APPS_GRIP, APPS_THUMB]:
        hand=src.convert('RGBA');hand.putalpha(poly_mask(src.size,[mask]).filter(ImageFilter.GaussianBlur(.35*S)));fig.alpha_composite(hand,(pad*S,0))
    fig=incline(fig,(pad+296,436),-13,345,500)
    bg=paper((154,94,78),9);decorate(bg,2);dust(bg,(185,385),(52,201),8,52)
    place(bg,fig,1.05,(116,-112));save(bg,'apps');archive(src,'apps')

# III. The Listener: retain the lyre. Add a real over-ear monitor and a studio microphone.
AI_BODY=[(0,508),(21,474),(52,409),(79,375),(106,360),(125,353),(127,347),(100,347),(87,339),(88,324),(96,311),(99,291),(90,281),(86,258),(86,238),(97,224),(101,216),(106,211),(97,204),(105,195),(125,181),(149,177),(171,174),(192,178),(204,188),(199,204),(190,212),(191,218),(199,219),(201,232),(195,245),(198,253),(205,261),(215,268),(222,281),(237,287),(238,295),(229,301),(234,306),(229,311),(233,314),(232,322),(240,330),(236,339),(226,347),(212,350),(202,352),(204,362),(218,367),(235,376),(250,397),(256,414),(268,427),(278,411),(288,404),(293,373),(296,349),(303,340),(307,340),(309,347),(305,371),(317,352),(337,328),(346,318),(352,317),(352,325),(342,341),(350,337),(367,325),(372,326),(368,335),(351,351),(368,342),(373,342),(375,346),(362,361),(352,367),(370,359),(376,363),(377,368),(366,370),(353,382),(343,394),(326,412),(317,424),(327,439),(338,447),(353,465),(358,488),(356,511),(344,535),(329,551),(316,562),(316,592),(312,606),(320,629),(339,659),(365,696),(388,736),(393,750),(0,750)]
AI_LYRE=[(218,223),(214,232),(215,189),(220,171),(229,157),(236,150),(240,147),(246,136),(246,127),(250,124),(250,140),(257,151),(266,161),(271,179),(274,202),(273,230),(291,233),(303,239),(320,245),(333,251),(349,259),(368,265),(382,271),(390,279),(409,286),(418,279),(426,270),(443,263),(448,257),(453,256),(456,263),(451,272),(454,279),(455,293),(457,308),(450,318),(445,310),(441,318),(429,311),(352,473),(345,470),(337,467),(411,305),(397,301),(385,293),(364,285),(346,277),(327,269),(310,261),(289,252),(269,246),(269,436),(256,439),(246,427),(246,239),(233,232)]

def ai():
    src=source('ai');fig=make_portrait(src,[AI_BODY,AI_LYRE],2)
    # Reconstruct the narrow strings removed when the original tan ground was separated.
    d=ImageDraw.Draw(fig)
    for j in range(1,7):
        xx=266+j*23
        line(d,[(xx,236+j*9),(272+j*2.8,439+j*4)],(70,61,43,160),.65)
    # Restore the musician's hand in front of strings.
    restore(fig,src,[(290,410),(289,379),(295,352),(300,344),(305,341),(308,348),(304,370),(331,337),(346,319),(352,319),(350,326),(335,347),(353,337),(368,326),(372,327),(368,334),(350,351),(367,343),(373,343),(374,347),(355,368),(368,361),(374,361),(377,368),(361,375),(346,389),(318,424)])
    # A velvet-covered arch fits the turban. The fork and the padded cup meet over the ear.
    curve=bezier([(141,293),(108,235),(88,180),(146,177)])+bezier([(146,177),(163,173),(177,178),(186,186)])
    line(d,curve,'#202823',9.8);line(d,[(x-1.4,y-2.2) for x,y in curve],GOLD,1.6)
    line(d,[(133,274),(128,287),(130,304)],'#484d41',5)
    cup=texture(165,199,4,12,3.0);cd=ImageDraw.Draw(cup)
    mask=Image.new('L',cup.size);ImageDraw.Draw(mask).ellipse((2,2,162,196),fill=255);cup.putalpha(mask)
    cd.ellipse((2,2,162,196),outline='#2b3026',width=11);cd.ellipse((12,12,152,186),outline='#b9ac8c',width=4)
    warp(fig,cup,[(126,281),(166,274),(181,323),(140,334)])
    # The speaking boom follows the jaw, terminating at the lips, not suspended in empty space.
    line(d,bezier([(157,317),(183,346),(221,345),(241,317)]),'#222b24',4.4)
    line(d,bezier([(159,316),(183,342),(219,342),(239,315)]),'#b6b199',1.1)
    ellipse(d,(233,307,251,320),'#262e27','#9e9e85',.8)
    for i in range(4):
        for j in range(2):ellipse(d,(237+i*2.6,311+j*2.7,238+i*2.6,312+j*2.7),'#bebead')
    line(d,bezier([(150,329),(142,375),(193,395),(181,438)]),'#333b31',1.8)
    bg=paper((68,91,94),14);decorate(bg,3)
    # A printed breath: a tapering band of ink dots translates the voice into a signal.
    layer=Image.new('RGBA',bg.size);ld=ImageDraw.Draw(layer);rand=np.random.default_rng(33)
    for n in range(62):
        x=385+n*5.5;mag=1+int(6*abs(math.sin(n*.24)*math.sin(n*.075))*(1-n/72))
        for k in range(-mag,mag+1):
            y=253+k*4.7+math.sin(n*.13)*6;a=int(60+60*rand.random());ellipse(ld,(x,y,x+1.9,y+1.9),(233,225,195,a))
    bg.alpha_composite(layer);dust(bg,(566,275),(749,234),14,26)
    place(bg,fig,1.35,(20,-172));save(bg,'ai');archive(src,'ai')

# IV. The Bookkeeper: a ledger, reimagined as a palm-sized thermal order printer.
AUTO_BODY=[(177,749),(194,674),(205,626),(219,544),(232,480),(236,473),(223,459),(206,435),(184,411),(169,399),(154,396),(138,386),(120,380),(105,369),(101,359),(101,351),(105,348),(122,353),(140,356),(158,357),(170,363),(182,375),(193,383),(204,391),(220,400),(242,416),(259,425),(269,406),(280,391),(281,362),(283,331),(289,314),(300,306),(327,294),(350,285),(359,278),(357,267),(340,272),(327,273),(319,270),(318,264),(324,255),(326,248),(328,240),(328,235),(323,229),(324,225),(320,224),(320,221),(330,207),(336,197),(337,186),(348,174),(348,164),(345,158),(346,152),(341,145),(352,140),(358,134),(373,124),(396,123),(410,128),(418,137),(440,141),(461,153),(467,168),(468,183),(458,195),(448,203),(441,211),(431,223),(416,229),(416,246),(425,266),(442,268),(458,273),(484,284),(511,297),(532,311),(548,331),(561,353),(569,380),(568,400),(579,416),(587,445),(591,476),(584,501),(567,527),(542,558),(525,582),(514,605),(524,630),(533,665),(534,698),(537,736),(540,750)]
AUTO_FINGERS=[(102,353),(107,351),(126,360),(142,366),(140,359),(133,348),(137,345),(146,350),(154,357),(163,360),(175,372),(184,380),(185,389),(176,396),(168,395),(159,392),(150,387),(139,384),(126,380),(113,372),(103,365)]

def automation():
    src=source('automation');fig=make_portrait(src,[AUTO_BODY],2)
    # Trace the old object's actual outline. A tight colour-guided matte retains
    # individual finger contours, rather than inventing skin hidden in the original.
    grid=lambda points:[(92+x/5,329+y/5) for x,y in points]
    old=grid([(291,101),(304,75),(313,56),(327,51),(345,57),(381,72),(422,96),(435,109),(437,125),(432,144),(422,156),(406,161),(371,148),(339,133),(315,122),(317,136),(329,157),(352,180),(370,198),(374,214),(357,235),(336,256),(309,279),(285,300),(262,324),(237,348),(208,375),(174,404),(148,426),(135,433),(132,426),(140,403),(148,371),(158,344),(167,316),(179,285),(191,258),(202,238),(214,215),(232,193),(249,174),(262,160),(245,148),(232,135),(222,117),(213,101),(207,87),(211,78),(224,84),(244,96),(266,101),(284,105)])
    removed=np.array(matte(src,[old],2)).astype(float)/255
    cleaned_alpha=np.array(fig.getchannel('A'))*(1-removed)
    fig.putalpha(Image.fromarray(np.uint8(cleaned_alpha)))
    d=ImageDraw.Draw(fig)
    # Compact receipt roll, modelled as three faces and a curved sheet in perspective.
    q=[(55,285),(133,271),(184,317),(102,339)]
    top=texture(400,270,10,14,3.4);td=ImageDraw.Draw(top)
    td.rounded_rectangle((52,63,343,96),9,fill='#131914',outline='#c5bfaa',width=3);td.ellipse((322,173,344,195),fill='#bd694e')
    device_face(fig,top,q,depth=(1,3));
    front=texture(400,175,13,16,3.7)
    warp(fig,front,[(102,339),(184,317),(182,382),(100,404)])
    side=Image.new('RGBA',(200,170),'#353b33');sd=ImageDraw.Draw(side)
    for j in range(8):sd.rounded_rectangle((22+j*18,65,30+j*18,129),2,fill='#171d18')
    warp(fig,side,[(55,285),(102,339),(100,404),(54,348)])
    # Receipt paper lifts out of the slot; curved bands and tiny thermal rows are ink, not UI chrome.
    sheet=Image.new('RGBA',(245,440),'#eee7cd');dd=ImageDraw.Draw(sheet)
    try:
        heading=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',26);small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',16)
    except OSError:heading=small=ImageFont.load_default()
    dd.text((25,18),'SS / 004',font=heading,fill='#2d342c');dd.line((21,62,223,62),fill='#6a7062',width=3)
    dd.text((24,78),'ORDER RECEIVED',font=small,fill='#3d4438')
    for j in range(4):
        yy=133+j*40;dd.rectangle((23,yy,38,yy+14),outline='#464e40',width=2);dd.line((24,yy+7,29,yy+12,38,yy),fill='#365745',width=3)
        dd.rectangle((52,yy+3,156+(j%2)*37,yy+7),fill='#626a5a');dd.rectangle((52,yy+11,134-j*8,yy+14),fill='#a1a18e')
    dd.line((20,311,224,311),fill='#7a806f',width=2)
    for j in range(55):dd.rectangle((22+j*3.65,332,22+j*3.65+(1 if j%3 else 2.7),375),fill='#31382f')
    dd.text((23,393),'FULFILLED',font=small,fill='#3e473c')
    warp(fig,sheet,[(35,167),(104,152),(140,292),(75,308)])
    # The lower case covers the old object. Both sets of original fingers lie
    # over the printed face; the palm and sleeve continue outside its silhouette.
    grip_outline=[(100,355),(105,350),(113,351),(123,355),(134,356),(142,356),(150,353),(154,351),(164,355),(175,359),(181,363),(187,370),(191,378),(202,382),(207,399),(194,402),(184,400),(178,396),(172,398),(157,397),(143,394),(131,391),(123,386),(113,381),(104,374),(100,366)]
    visible=np.minimum(np.array(poly_mask(src.size,[grip_outline])),cleaned_alpha)
    hand=ImageEnhance.Contrast(ImageEnhance.Color(src).enhance(1.15)).enhance(1.055).convert('RGBA')
    hand.putalpha(Image.fromarray(np.uint8(visible)).filter(ImageFilter.GaussianBlur(.3*S)))
    fig.alpha_composite(hand)
    fig=incline(fig,(391,273),-12,199,326)
    bg=paper((145,123,78),19);decorate(bg,4);dust(bg,(109,147),(26,63),5,35)
    place(bg,fig,1.22,(12,-115));save(bg,'automation');archive(src,'automation')

if __name__=='__main__':
    web();apps();ai();automation()
    for key,name,box in [('ai','listener',(200,170,605,590)),('apps','messenger',(310,490,665,1010))]:
        im=Image.open(OUT/f'{key}-edition.webp').crop(box);im.thumbnail((520,650),R.LANCZOS)
        im.save(OUT/f'{name}-detail.webp','WEBP',quality=87,method=6)

    previews={}
    for key in SOURCES:
        previews[key]={}
        for kind in ['edition','source']:
            im=Image.open(OUT/f'{key}-{kind}.webp');im.thumbnail((48,37),R.LANCZOS)
            buffer=BytesIO();im.save(buffer,'WEBP',quality=56,method=6)
            previews[key][kind]='data:image/webp;base64,'+base64.b64encode(buffer.getvalue()).decode()
    (ROOT/'src/lib/folio-previews.ts').write_text('/* Low-resolution, colour-matched previews of the actual prints. */\nexport const folioPreviews = '+json.dumps(previews,indent=2)+' as const;\n')
