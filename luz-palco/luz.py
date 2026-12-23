import sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter as G, shift
I=str(Path(__file__).resolve().parent.parent/'img')+'/';hx=lambda s:(np.array([int(s[i:i+2],16) for i in(1,3,5)],np.float32)/255)**2.2
V={'a':dict(foto='juarez-microfone-alto',c1='#1f8bff',c2='#a8dcff',c3='#0a35c9',base='#010716',key=1.25,rk='#fff1e6'),
   'b':dict(foto='juarez-microfone',c1='#ff5a1a',c2='#ffc24a',c3='#c4122e',base='#120206',key=.92,rk='#ffe9d2'),
   'c':dict(foto='juarez-dedos',c1='#ff2f92',c2='#2fd8ff',c3='#6a22e0',base='#0c0118',key=1.2,rk='#fff0ea')}
def ruido(w,h,rng,cel=5,oit=5,estica=1.0):
    o=np.zeros((h,w),np.float32);A=1;t=0
    for k in range(oit):
        n=cel*2**k;m=rng.random((max(2,int(n*h/w*estica))+2,n+2)).astype(np.float32)
        o+=A*np.asarray(Image.fromarray(m).resize((w,h),Image.BICUBIC));t+=A;A*=.55
    o/=t;return np.clip((o-.3)/.4,0,1)
def fundo(v,W,H,cx,cy):
    p=V[v];w,h=W//2,H//2;rng=np.random.default_rng(ord(v)+W);c1,c2,c3,base=(hx(p[k]) for k in('c1','c2','c3','base'))
    Y,X=np.mgrid[0:h,0:w].astype(np.float32);X/=h;Y/=h;R=w/h
    f=np.zeros((h,w,3),np.float32)+base
    nz=ruido(w,h,rng);nz2=ruido(w,h,rng,9)
    ad=lambda m,c,k:np.add(f,(m*k)[...,None]*c,out=f)
    # névoa de fundo e contraluz atrás do artista
    d=np.hypot((X-cx*R)/1.1,Y-cy);ad(np.exp(-(d/.46)**2)*(.1+.9*nz),c3,.42);ad(np.exp(-(d/.24)**2)*(.4+.6*nz2),c1,.34)
    ad(np.exp(-((Y-1.0)/.3)**2)*nz,c3,.12)
    ty=.055;n=7 if R<1 else 13;xs=np.linspace(.03*R,.97*R,n)
    alvo={'a':lambda i,t:(t-.5)*-.55,'b':lambda i,t:(t-.5)*1.5+(.16 if i%2 else -.16),'c':lambda i,t:(.62 if i%2 else -.62)*(1-.5*abs(t-.5))}[v]
    fix=[]
    for i,x0 in enumerate(xs):
        t=i/(n-1);an=alvo(i,t)+rng.normal(0,.03);cor=[c1,c2,c1,c3][i%4] if v!='c' else (c1 if i%2 else c2)
        dx,dy=np.sin(an),np.cos(an);u=(X-x0)*dx+(Y-ty)*dy;q=(X-x0)*dy-(Y-ty)*dx
        s=.007+.075*np.clip(u,0,None);m=np.exp(-(q/s)**2)*np.where(u>0,1/(.35+2.1*np.clip(u,0,None)),0)*(.45+.95*nz)
        ad(m,cor,(.62 if i%2 else .42));m2=np.exp(-(q/(s*.34))**2)*np.where(u>0,1/(.3+3.4*np.clip(u,0,None)),0);ad(m2,cor*.6+.4,.2);fix.append((x0,ty,cor))
    # luzes de chão subindo, atrás dele
    for sx in(-1,1):
        for k in range(3 if R<1 else 5):
            x0=(.5+sx*(.2+.13*k*(1 if R<1 else .9)))*R;an=np.pi-sx*(-.12-.16*k);dx,dy=np.sin(an),np.cos(an);y0=.86;u=(X-x0)*dx+(Y-y0)*dy;q=(X-x0)*dy-(Y-y0)*dx
            s=.006+.04*np.clip(u,0,None);ad(np.exp(-(q/s)**2)*np.where(u>0,1/(.4+3*np.clip(u,0,None)),0)*(.5+.8*nz2),[c2,c1,c3][k%3],.24);fix.append((x0,y0,[c2,c1,c3][k%3]))
    f=np.stack([np.asarray(Image.fromarray(f[...,k]).resize((W,H),Image.BICUBIC)) for k in range(3)],-1)
    # objetos nítidos: treliça, aparelhos e painéis de lâmpadas
    S=2;tr=Image.new('L',(W,H));D=ImageDraw.Draw(tr);T=int(ty*H);e=int(.017*H)
    for y in(T-3*e,T-e):D.line((0,y,W,y),fill=255,width=max(4,H//330))
    for x in range(-e,W+e,2*e):D.line((x,T-e,x+e,T-3*e),fill=255,width=max(2,H//600));D.line((x+e,T-3*e,x+2*e,T-e),fill=255,width=max(2,H//600))
    for x0,y0,_ in fix[:n]:
        x,y=x0*H,y0*H;D.rounded_rectangle((x-e*.75,y-e*1.1,x+e*.75,y+e*.35),e*.3,fill=255)
    tm=np.asarray(tr,np.float32)/255;f*=(1-tm*.93)[...,None];f+=(np.clip(tm-shift(tm,(3,0),order=1),0,1)[...,None]*c1)*.22
    esp=np.zeros((H,W,3),np.float32)
    def lamp(x,y,r,c,k):
        x0,x1,y0,y1=max(0,int(x-r*2)),min(W,int(x+r*2)+1),max(0,int(y-r*2)),min(H,int(y+r*2)+1)
        if x1<=x0 or y1<=y0:return
        yy,xx=np.mgrid[y0:y1,x0:x1];m=np.clip((r-np.hypot(xx-x,yy-y))/2+.5,0,1);esp[y0:y1,x0:x1]+=m[...,None]*(c*.35+.65)*k
    for x0,y0,c in fix:lamp(x0*H,y0*H,.0085*H if y0<.5 else .006*H,c,3.2)
    if v=='b':
        for sx in(.09,.91) if R<1 else(.07,.2,.8,.93):
            for a in range(2):
                for b in range(4):lamp(sx*W+(a-.5)*.05*H,(.2+b*.05)*H,.0165*H,c2,1.25+rng.random()*.7)
        for k in range(150 if R<1 else 260):   # fagulhas
            lamp(rng.random()*W,(.98-rng.random()**1.6*.85)*H,rng.uniform(.0007,.0016)*H,c2,rng.uniform(.4,2.2))
    if v=='a':
        nb=12 if R<1 else 26
        for k in range(nb):
            x=(k+.5)/nb*W;L=(.10+.2*abs(np.sin(k*1.7)))*H;yb=.72*H;ww=.0028*H
            if abs(x/W-cx)*R<.2:continue
            y0=int(yb-L);seg=np.zeros((H,),np.float32);seg[y0:int(yb)]=1;seg*=(np.arange(H)%int(.014*H)<.009*H);esp[:,int(x-ww):int(x+ww)]+=seg[:,None,None]*(c1*.6+c2*.4)*.95
    if v=='c':
        j=Image.open(I+'jf-branco.webp').convert('RGBA').split()[3];hh=int((.60 if R<1 else .86)*H*(.62 if R<1 else .8));j=j.resize((int(hh*600/580),hh),Image.LANCZOS);P=Image.new('L',(W,H));P.paste(j,(int(cx*W-j.width/2),int(cy*H-hh*.52)));al=np.asarray(P,np.float32)/255
        b=G(al,H/230);ed=np.clip(1-np.abs(b-.5)*2.5,0,1)**1.4;gx=np.linspace(0,1,W,dtype=np.float32)[None,:,None];cor=c1*(1-gx)+c2*gx;esp+=ed[...,None]*(cor*.75+.25)*1.3
    q=lambda s,k:np.stack([np.asarray(Image.fromarray(G(np.asarray(Image.fromarray(esp[...,i]).resize((W//4,H//4),Image.BOX)),s*H/4)).resize((W,H),Image.BICUBIC)) for i in range(3)],-1)*k
    tint=(c1*.6+c2*.4)[None,None];f+=esp+q(.006,1.1)*(tint*.6+.4)+q(.022,1.2)*tint*1.4+q(.07,.9)*tint*1.2
    out=1-np.exp(-f*1.25);out=np.clip(out,0,1)**(1/2.2)
    yy=np.linspace(0,1,H,dtype=np.float32)[:,None,None];out*=1-.8*np.clip((yy-.52)/.4,0,1)**.8;out*=1-.3*np.clip(np.abs(np.linspace(-1,1,W,dtype=np.float32)[None,:,None])-.55,0,1)
    out+=rng.normal(0,.011,(H,W,1)).astype(np.float32)
    return Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
def artista(v):
    p=V[v];im=np.asarray(Image.open(I+p['foto']+'.webp').convert('RGBA'),np.float32)/255;rgb=im[...,:3]**2.2;a=np.clip((im[...,3]-.22)/.7,0,1);h,w=a.shape
    c1,c2,c3,rk=(hx(p[k]) for k in('c1','c2','c3','rk'));Lm=rgb@np.array([.21,.72,.07],np.float32)
    pad=80;A=np.pad(a,pad);A[-pad:]=A[-pad-1]  # a foto continua para baixo: sem brilho no corte
    def rim(s,dx,dy):
        b=G(A,s);gy,gx=np.gradient(b);r=(gx*dx+gy*dy)*s*2.5;return np.clip(r,0,1)[pad:-pad,pad:-pad]
    X=np.linspace(0,1,w,dtype=np.float32)[None,:];Y=np.linspace(0,1,h,dtype=np.float32)[:,None]
    fx,fy={'a':(.70,.18),'b':(.64,.2),'c':(.43,.12)}[v]
    d=np.hypot((X-fx)*w/h,(Y-fy));key=.16+.95*np.exp(-(d/{'a':.40,'b':.33,'c':.40}[v])**2)
    amb=(c1*(1-X[...,None])+c2*X[...,None])*.5+c3*.35
    s=np.clip(rgb,0,1);s=s*(.55+.9*np.clip(Lm,0,1)[...,None]**.5) # contraste
    if v=='b':s=s*np.clip(Lm/.62,.35,1.05)[...,None]**1.6
    out=s*(key[...,None]*rk*p['key']+amb*.4)
    det=(.35+1.3*np.clip(Lm,0,1)**.45)[...,None]
    for sg,k in((w/22,.16),(w/70,.55),(w/260,.75)):
        out+=rim(sg,1,.35)[...,None]*c1*det*k*1.25;out+=rim(sg,-1,.35)[...,None]*c2*det*k*(1.0 if v=='c' else .8)
    out+=rim(w/90,0,1)[...,None]*(c2*.6+.3)*det*.35
    o=np.clip(1-np.exp(-out*1.12),0,1)**(1/2.2);
    return Image.fromarray((np.dstack([o,a])*255).astype(np.uint8))
if __name__=='__main__':
    v=sys.argv[1];art=artista(v);art.save(f'{I}noite-{v}-juarez.webp',quality=88,method=5)
    for n,W,H,cx,cy in(('alto',1080,1920,.5,.34),('largo',2200,1240,.35 if v=='b' else .68,.42)):fundo(v,W,H,cx,cy).save(f'{I}noite-{v}-{n}.webp',quality=80,method=5)
