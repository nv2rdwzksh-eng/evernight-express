import { Picture, W, H, PI, abs, round, floor, cos, sin, pow, sqrt, min, max, clamp, mix, tone, step, noise, random, ramp, hill, vgrad, hgrad, shadow, S } from './raster.mjs'

export const iron=0x121426, ebony=0x150f1a, umber=0x45202a, brass=0xbe8052, gold=0xffd481, ivory=0xffe7ab
export const oak=[0x130f1b,0x221524,0x3d1e27,0x652e29,0xa05232,0xdb8746,0xffbd61]
export const metal=[0x1f141e,0x572f2c,0x985332,0xd58e46,0xffcf76,0xffebb2]
export const teal=[0x060f1c,0x0c1d2b,0x153245,0x1b4954,0x316466,0x458887,0x8ec6a2]
export const claret=[0x150e20,0x2a1020,0x531327,0x882033,0xae363b,0xe15b3c,0xff9758]
export const green=[0x09111d,0x11232d,0x16353b,0x205248,0x377555,0x639357,0xa9b965]
export const midnight=[0x09091a,0x11132b,0x1d2545,0x334474,0x50689a,0x7798b7,0xa6cbcd]
const around=[0,.3,1,.64,.2,0,.3,.11,.7,.4,.29,0]

export function wood(pal=oak,value=.36,h=false,k=34,tint=0) {
  return (x,y)=>{
    const a=(h?x:y)+tint,b=(h?y:x)+tint
    const w=b+sin(a/50+b/15)*1.3+sin(a/23+b/36)*.69
    const grain=(hill(w,2,k)-.5)*.134+(hill(w,7,k+31)-.5)*.127+(noise(round(w),a>>3,k)-.5)*.054+(noise(x,y,k)-.5)*.038
    const v=typeof value==='function'?value(x,y):value
    return ramp(pal,step(v+grain,45))
  }
}
export function band(g,a,b,thick,pal=oak,amt=.7,lit=true) {
  const dx=abs(a[0]-b[0]),dy=abs(a[1]-b[1]),h=dx>=dy
  for(let i=0;i<thick;i++) {
    const l=around[round(i/(thick-1)*(around.length-1))]||0
    const u=h?0:i, v=h?i:0
    g.line(a[0]+u,a[1]+v,b[0]+u,b[1]+v,(x,y,t)=>ramp(pal,l*amt*(lit?.76+.24*sin(t*8):1)+.04*noise(x,y)))
  }
}
export function nail(g,x,y,dim=1,r=1) {
  g.oval(x,y+1,r+1,r,ebony)
  g.oval(x,y,r,r,tone(0x92512d,dim))
  g.p(x,y,tone(0xffdd8c,dim))
  if(r>1) g.p(x-1,y-1,tone(0xfff0af,dim))
}
export function gem(g,x,y,s,c,fill=true,h=1) {
  const pts=[[x,y-s*h],[x+s,y],[x,y+s*h],[x-s,y]]
  if(fill)g.poly(pts,c)
  g.chain(pts,c,1,1,true)
}
export function lily(g,x,y,r,c,dir=1) {
  for(const k of [-1,1]){
    g.curve([[x,y],[x+k*r*1.5,y+dir*r*.15],[x+k*r*.9,y-dir*r],[x+k*r*.43,y-dir*r*.53]],c)
    g.line(x,y,x+k*r*.51,y-dir*r*.33,c)
    g.line(x+k*r*.22,y-dir*r*.7,x,y-dir*r*1.28,c)
  }
  gem(g,x,y-dir*r*1.07,max(1,r*.16),c,true,1.7)
  g.line(x,y+dir*r*.33,x,y-dir*r*.81,c)
}
export function panel(g,x,y,w,h,level=.4,pal=oak) {
  g.rect(x,y,w,h,wood(pal,level-.05,false,83))
  for(let i=0;i<3;i++) {
    g.edge(x+i,y+i,w-i*2,h-i*2,ramp(pal,[.08,.65,.18][i]*level*1.7))
  }
  const k=min(8,round(min(w,h)/5))
  g.rect(x+k,y+k,w-2*k,h-2*k,wood(pal,level*.76,false,2))
  g.edge(x+k-1,y+k-1,w-2*k+2,h-2*k+2,ramp(pal,level*1.2))
  g.line(x+k,y+k,x+k,y+h-k-1,ramp(pal,level*.3))
  g.line(x+k,y+k,x+w-k-1,y+k,ramp(pal,level*.3))
  g.line(x+k,y+h-k,x+w-k-1,y+h-k,ramp(pal,level*1.6))
}
export function bead(g,cx,y0,y1) {
  const points=[.7,1,.95,.5,.65,.4,.41,.6,.3,.34,.2,.28,.3,.68,.9,.8,1,.62]
  for(let y=y0;y<y1;y++) {
    const r=points[round((y-y0)/(y1-y0)*(points.length-1))]*9
    g.rect(cx-r,y,round(r*2)+1,1,(x)=>ramp(metal,.08+.7*(.5+.5*sin(2.3+(x-cx)/r*5))**2))
  }
}
export function clock(g,cx,cy,r,h=23,m=47,brightness=.9) {
  const ring=(size,a,b,off=0)=>{
    const R=round(r*size)
    g.oval(cx,cy+off,R,R,(x,y)=>tone(mix(a,b,clamp(.5+(cx-x)/R*.32+(cy-y)/R*.57)),brightness))
  }
  g.dark(cx,cy+r*.4,r*1.6,r*1.6,shadow,.91)
  ring(1.15,0x100c14,0x241424,2)
  ring(1.1,0x643223,0xffc973)
  ring(1.03,0x130e19,0x36212a)
  ring(.98,0xdf8d50,0xffd57b)
  ring(.91,0xffc273,0x7b3930)
  ring(.87,0x392032,0x110d14)
  ring(.815,0xffdf91,0xffc865)
  const hr=r*.705
  for(let i=0;i<60;i++){
    const t=i/30*PI,dx=sin(t)*hr,dy=-cos(t)*hr
    if(i%5 && r<27)continue
    const k=i%5?.92:i%15?.77:.68
    g.line(cx+dx*k,cy+dy*k,cx+dx,cy+dy,0x3a1d20)
  }
  g.ring(cx,cy,round(r*.45),round(r*.45),0x89422c,.47)
  for(const [v,len] of [[h/12+m/720,.46],[m/60,.65]]) {
    const dx=sin(v*PI*2)*r,dy=-cos(v*PI*2)*r
    g.line(cx-dx*.15,cy-dy*.15,cx+dx*len,cy+dy*len,0x2b1016)
    if(r>=18)g.line(cx+1,cy,cx+dx*len,cy+dy*len,0x3e1619)
  }
  g.oval(cx,cy,2,2,0x381920);g.p(cx,cy,gold)
  g.arc(cx,cy,r*.97,r*.97,PI*1.11,PI*1.57,ivory,.9)
  g.glow(cx,cy-1,r*2,r*2,0xff8423,.09)
}

export function curtain(g,edge,y0,y1,w,side,pal=teal,exposure=.92) {
  const tie=y0+.61*(y1-y0)
  const fy=y=>clamp((y-y0)/(y1-y0))
  const size=y=>w*(.37+pow(abs(fy(y)-.61)*1.59,1.32)*(fy(y)<.61?1:1.66))
  const start=y=>edge-side*size(y)*.22
  const end=y=>start(y)+side*size(y)
  for(let y=y0;y<=y1;y++){
    const u=fy(y),dx=size(y)
    const a=start(y),b=end(y)
    for(let i=0;i<dx;i++) {
      const x=round(a+side*i),t=i/dx
      if(y>y1-6+cos(t*23)*3)continue
      const fold=t*4+.17*sin(u*8+t*13)+.32*sin(u*3+t*3)
      const k=(1+sin(fold*2*PI))/2
      const band=pow(k,.8)+.21*sin(t*54+u*4)
      const color=.1+band*.34+.09*t+.14*pow(t,3)+.018*noise(x,y)
      const depth=.58+.42*clamp(u*4)
      const occl=1-.4*clamp(1-abs(y-tie)/25)
      let c=ramp(pal,step(color*exposure*depth*occl,27))
      if(i===floor(dx)-1 || i===floor(dx)-4)c=ramp(metal,.22+k*.27+u*.14)
      if(y>y1-10+cos(t*23)*3)c=ramp(metal,.14+k*.39)
      g.p(x,y,c)
    }
    g.p(b,y,tone(0xad7a47,.5+.35*sin(u*18)))
  }
  for(let i=0;i<11;i++){
    g.line(start(tie),tie-4+i,end(tie)+side,tie-9+i,ramp(metal,[.19,.83,.55,.38,.23,.31,.73,.51,.25,.53,.16][i]))
  }
  const x=end(tie)+side*2
  for(let i=0;i<2;i++){
    const xx=x+side*(i*6+1), yy=tie+19+i*6
    g.curve([[x,tie-5],[x+side*4,tie-4],[xx,tie+7],[xx,yy]],brass)
    nail(g,xx,yy,.94,2)
    g.poly([[xx,yy],[xx+4,yy+15],[xx-4,yy+15]],hgrad(xx-4,xx+4,0x572724,0xfab34d,0x59232a))
    g.line(xx-2,yy+4,xx+2,yy+4,ivory)
  }
}

export function upholstery(g,x,y,w,h,pal=claret,bright=1) {
  // Deep buttons pinch the fabric where four seams meet.
  const dx=max(16,round(w/6)),dy=max(10,round(dx*.54))
  g.rr(x-4,y-5,w+8,h+12,14,ebony)
  g.rr(x-3,y-4,w+6,h+10,14,wood(oak,bright*.5,true))
  g.rr(x-1,y-3,w+2,h+10,13,0x24101a)
  g.rr(x,y,w,h,12,(a,b)=>{
    const t=a-x,j=b-y
    const u=t/dx-.5,v=(j-6)/dy-.5
    const i=abs((u+v)-round(u+v)),k=abs((u-v)-round(u-v))
    const dist=sqrt(i*i+k*k)
    const seam=min(i,k)
    const curve=clamp(1-(j/h)**2*.91)
    const edge=clamp(min(h-j,t,w-t,j)/14)
    let lux=.39+.053*step(sin(v*PI*2+.7)*cos(u*PI*2)+.42*cos(u*PI),8)+.11*dist
    lux+=.13*max(0,1-j/34)+.19*pow(abs((t-w*.66)/w),2)
    lux-=.13*(1-clamp(seam*21))+.29*pow(1-clamp(dist*2.27),2)
    lux+=noise(a,b)*.034+hill(a+j*.48,2,17)*.033
    if(j<18)lux=.26+.42*S((j-7)/12)+noise(a,b)*.04-.26*clamp((j-8)/8)
    if(j===14||j===17) lux=.25
    if(j===15) lux=.65
    if(j===3)lux=.94
    lux*=.57+.43*edge
    return ramp(pal,step(lux*bright*(.42+curve*.64),40))
  })
  for(let j=0;j<9;j++)for(let i=0;i<9;i++){
    const a=x+round((i+.5+(j%2)*.5)*dx),b=y+round(6+(j*.5+.5)*dy)
    if(a>x+w-5 || b>=y+h-5||b<y+19)continue
    g.oval(a,b,2,2,ramp(pal,.08))
    g.line(a-1,b+1,a+1,b+1,ramp(pal,.36*bright))
    g.p(a,b,ramp(pal,.52*bright))
  }
  g.line(x+11,y-2,x+w-11,y-2,tone(0xff9143,bright*.84))
  for(const a of [x-3,x+w-3]){
    g.rr(a,y+9,7,h+4,3,hgrad(a,a+6,ebony,0x99462c,0x431b22,0x110e1c))
    for(let j=y+14;j<y+h;j+=9)nail(g,a+3,j,.66)
  }
}
export function seat(g,x,y,w,h,pal=claret,bright=1) {
  upholstery(g,x,y,w,h,pal,bright)
  const yy=y+h-8
  g.rr(x-13,yy-4,w+16,82,14,wood(oak,.2))
  g.rr(x-16,yy,w+16,42,12,vgrad(yy,yy+42,...[.18,.56,.49,.36,.07].map(c=>ramp(pal,c*bright))))
  g.line(x-12,yy+16,x+w-3,yy+16,ramp(pal,.33))
  g.line(x-12,yy+17,x+w-3,yy+17,ramp(pal,.57*bright))
  g.line(x-8,yy+41,x+w-8,yy+41,0x693226)
  const a=x+w-14
  g.rr(a-3,yy-21,22,94,9,hgrad(a-3,a+18,0x160e18,0x643322,0x220f1b,0x261420,0x0a0e19))
  g.rr(a,yy-2,11,68,4,hgrad(a,a+11,0x170e1a,0x311620,0x491e21,0x0a0b16))
  g.oval(a+6,yy-8,10,10,0x0f0b16)
  g.oval(a+6,yy-9,9,9,vgrad(yy-18,yy,0xd47a36,0x702f20,0x311722,0x130b17))
  g.ring(a+6,yy-9,6,6,0x99562e)
  g.ring(a+6,yy-9,4,4,0x180f1c)
  nail(g,a+6,yy-10,.91,2)
  g.line(a+1,yy+2,a+1,yy+40,0x86442a,.71)
  g.line(a+15,yy-11,a+15,yy+60,0x73402c,.57)
}

export function lantern(g,x,y,scale=1,cold=false) {
  const p=new Picture(56,92)
  p.oval(28,33,13,19,iron)
  p.oval(28,33,11,17,hgrad(17,39,0x41202a,0x98552c,0x441f22,0x1c111e))
  p.ring(28,33,10,15,0xd49443)
  p.rr(23,45,10,22,3,0x381b20)
  p.edge(24,47,8,14,0x985b2c)
  p.curve([[28,56],[12,57],[13,70],[28,68]],0x824528,1,2)
  p.curve([[28,57],[44,57],[44,70],[28,68]],0x8a4928,1,2)
  bead(p,28,38,67)
  p.rr(14,16,29,30,8,0x311421)
  p.rr(16,15,25,30,9,0xf29436)
  p.rr(17,16,23,27,7,hgrad(17,40,0xff7821,0xffcb4c,0xfff3ac,0xffdb5b,0xff6b20))
  p.oval(28,33,6,9,0xfffacb)
  for(const a of [17,39])p.rect(a,18,1,23,0xae441b)
  p.oval(28,15,14,3,0x2d161c)
  p.oval(28,13,13,3,0x8e5128)
  p.line(18,12,36,12,0xe99740)
  p.oval(28,10,7,3,0x49221e);nail(p,28,7,1,2)
  p.oval(28,43,14,3,0x321320);p.line(15,42,40,42,0xffab35)
  p.oval(28,46,10,2,0xc16e2d)
  p.oval(28,48,7,2,0x57201e);p.line(24,48,28,48,0xffac43)
  for(let j=0;j<round(78*scale);j++)for(let i=0;i<round(56*scale);i++) {
    const c=p.get(i/scale,j/scale)
    if(c)g.p(x-28*scale+i,y-30*scale+j,cold?mix(c,0xa7dfff,.5):c)
  }
  g.glow(x,y,104*scale,100*scale,cold?0x278aff:0xff5411,.16)
  g.glow(x,y,60*scale,65*scale,cold?0x379dff:0xff6310,.35)
  g.glow(x,y,30*scale,36*scale,cold?0x379dff:0xff9320,.7)
  g.glow(x,y,17*scale,16*scale,cold?0x379dff:0xffde48,.66)
}
export function windowFrame(g,x0,x1,t0,t1,b0,b1,border=10) {
  // Recessed beveled windows. Transparent openings expose passing scenery.
  for(let x=x0-border;x<=x1+border;x++) {
    const f=(x-x0)/(x1-x0)
    const top=t0+f*(t1-t0), bot=b0+f*(b1-b0)
    for(let y=round(top)-border;y<=round(bot)+border;y++) {
      const dx=min(x-x0,x1-x), dy=min(y-top,bot-y)
      const r=min(13,(x1-x0)/4)
      const d=round(min(dx,dy,dx<r&&dy<r?r-Math.hypot(dx-r,dy-r):Math.max(dx,dy)))
      if(d>=0) {
        g.rgba(x,y,0x263b58,d<1?.35:0)
      } else {
        const k=round(-d/border*10)
        const val=[0,.12,.27,.46,.18,.09,.43,.29,.65,.21,.12][k]
        if(val==null)continue
        const l=(y>bot-9?1.38:.74)+sin(y/66+x/30)*.12
        g.p(x,y,ramp(k===6||k===8?metal:oak,val*l))
      }
    }
  }
  band(g,[x0-border,round(b0)+border],[x1+border,round(b1)+border],10,oak,.8)
  g.line(x0-border,b0+border+1,x1+border,b1+border+1,0x8d8c98,.58)
}
export function floorboards(g,cx,cy,y0,end=H,pal=oak) {
  const r=random(71)
  g.rect(0,y0,W,end-y0,wood(pal,(x,y)=>.24+.19*clamp((y-y0)/91),true))
  for(let u=-1000;u<1100;u+=68) {
    const x0=cx+u*(y0-cy)/(end-cy)
    g.line(x0,y0,cx+u,end,0x100f1c,.96)
    g.line(x0+1,y0,cx+u+1,end,0x994f36,.41)
    const y=r(y0,end),x=cx+u*(y-cy)/(end-cy)
    g.line(x,y,x+68*(y-cy)/(end-cy),y,0x170d19)
  }
  g.dark(cx,y0,520,90,0x100c1b)
}
export function carpet(g,cx,cy,y0,size=70,pal=teal) {
  const zb=y0-cy
  for(let y=y0;y<H;y++){
    const scale=(y-cy)/zb, w=round(size*scale)
    for(let i=-w;i<=w;i++){
      const u=i/scale,t=abs(u),v=cy*1.6/scale
      const mask=clamp((size-t)/15)
      const col=ramp(pal,(.13+.24*mask+.03*sin(v*.7)+.052*noise(i,y)+.03*noise(round(u),round(v)))*(.61+.39*clamp((y-y0)/32)))
      let c=col
      const m=abs(t-size*.79)
      if(abs(t-size+2)<.7||abs(m-3)<.42||abs(m-7)<.44)c=0x9e683d
      if(abs(m-4.5)<.7||abs(m-9)<.9)c=0x391724
      if(m<3 && m+abs(((v+5)%8)-4)<3.3) c=0xbd7d39
      if(t<size*.61 && abs(abs(t%20-10)+abs(v%20-10)-8)<.6)c=mix(c,0x97663c,.29)
      if(abs(t%20-10)+abs(v%20-10)<1.8)c=mix(c,0xcd9853,.38)
      g.p(cx+i,y,c)
    }
  }
}
export function door(g,cx,top,bottom,w,glass=0x4293be) {
  const y=top,x=cx-w/2,h=bottom-top
  const dark=0x10101e
  g.rect(x-12,y-8,w+24,h+12,dark)
  panel(g,x-10,y-7,w+20,h+9,.49)
  g.rect(x-3,y-3,w+6,h+4,0x130d18)
  g.rect(x,y,w,h,wood(oak,(a,b)=>.39+.16*cos((a-x)/w*PI*2)-.06*sin(b/24)))
  g.edge(x,y,w,h,0x9a542e)
  const wy=y+11,wh=round(h*.52),ww=w-21
  g.rr(x+6,wy-4,ww+8,wh+8,10,ebony)
  g.rr(x+7,wy-3,ww+6,wh+6,9,0xc27b37)
  g.rr(x+9,wy-1,ww+2,wh+2,8,0x190e19)
  g.rr(x+10,wy,ww,wh,7,(a,b)=>{
    const u=(a-cx)/ww*2,v=(b-wy)/wh
    const l=.19+.36*(v+1-u*u)+.1*hill(a,2)+.07*noise(a,b)
    return mix(0x0a1425,glass,step(l,17))
  })
  const left=x+14,right=x+w-15,center=wy+round(wh/2)
  for(const a of [left,right]) {
    const k=a<cx?1:-1
    g.line(a,wy+5,a,wy+wh-5,0x221926,.84)
    g.line(a+1,wy+5,a+1,wy+wh-5,0xcb974d,.67)
    for(const sign of [-1,1]) {
      const yy=center+sign*(wh/2-6)
      g.line(a,yy,cx,yy,0x351c1d)
      g.line(a,yy+1,cx,yy+1,0xaf7e3e)
      g.line(a,yy-sign*9,a+10*k,yy,0xe6b45c,.81)
      g.line(a,yy-sign*12,a+14*k,yy,0x563020)
      g.line(a+k*8,center,cx,center+sign*wh*.4,0x361923)
      g.line(a+k*10,center,cx,center+sign*wh*.35,0xffcd76,.7)
    }
    g.line(a,center,a+k*10,center,0x3a2123)
  }
  gem(g,cx,center,7,0x93532d,true,1.62);gem(g,cx,center,5,0xffd273,false,1.7)
  gem(g,cx,center,2,0xffbf5c,true,1.8)
  const sy=wy+wh+11
  band(g,[x+2,sy-3],[x+w-3,sy-3],7,oak,.93)
  panel(g,x+8,sy+7,w-15,bottom-sy-13,.42)
  g.edge(x+12,sy+11,w-23,bottom-sy-21,0x98542d)
  for(const sign of [-1,1]){
    const a=cx+sign*(w*.5-7)
    g.rr(a-3,sy+1,6,22,3,0x321822)
    g.rect(a-1,sy+2,3,19,vgrad(sy,sy+22,0xffc251,0x803d20,0xc5782f))
    nail(g,a,sy+6,.95,3)
    g.line(a,sy+5,a-sign*10,sy+5,0xeebe61,1,2)
    g.line(a,sy+7,a-sign*10,sy+7,0x713924)
  }
  band(g,[x-12,top-9],[x+w+12,top-9],8,oak,.79)
  g.rect(x-5,bottom,w+10,4,ebony)
  g.rect(x,bottom+1,w,1,0xfbc44f)
  g.glow(cx,bottom+2,w*.73,19,0xfe7822,.46)
  g.glow(cx,bottom+5,w*.95,69,0xed5b12,.16)
}
export function beams(g,cx,y,wide) {
  const bottom=y+32
  g.shade(wood(oak,.22))
  const side=wide+23
  g.poly([[0,0],[W,0],[cx+side,bottom],[cx-side,bottom]],wood(oak,.24,true))
  g.dark(cx,0,440,64,0x070a17,.7)
  const rx=round(wide*.85)
  for(let a=-6;a<=6;a++) {
    const x=cx+rx*a/6
    g.line(x,y+1,cx+(x-cx)*2.83,-10,0x1e1017,1,3)
    g.line(x,y+1,cx+(x-cx)*2.83,-10,0x69321f,.74)
  }
  for(const f of [2.7,2,1.43,1.06]) {
    const yy=y-(f-1)*57
    const a=cx-f*wide,b=cx+f*wide
    const h=round(f*14)
    const p=[[a-7,yy+h+2],[a+7*f,yy+1],[a+31*f,yy-9],[b-31*f,yy-9],[b-7*f,yy+1],[b+6,yy+h+2]]
    for(let i=0;i<h;i++) {
      const c=ramp(oak,.06+.57*around[round(i/h*(around.length-1))])
      g.chain(p.map(([x,v])=>[x,v+i-h]),c)
    }
  }
  for(const sign of [-1,1]){
    const start=cx+sign*(side+12), stop=cx+sign*500
    band(g,[start,bottom+7],[stop,-20],22,oak,.67)
    band(g,[start,bottom+21],[stop,-6],8,metal,.43)
  }
}
export function finish(g,seed=7) {
  // Deeper ink towards the corners, a little tooth on the broad flat surfaces.
  g.area(0,0,W-1,H-1,(x,y,c,a)=>{
    if(a<255)return
    const edge=clamp((((x-W/2)/(W/2))**2+((y-H/2)/(H/2))**2)*.5)
    const l=1-.48*edge*edge
    const n=(noise(x,y,seed)-.48)*.042
    return mix(tone(c,l+n),0x081124,edge**2*.47)
  })
  return g
}
