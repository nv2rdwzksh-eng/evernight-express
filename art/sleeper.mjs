import { Picture, W, H, PI, sin, cos, abs, round, max, clamp, noise, random, ramp, step, mix, shadow, vgrad, hgrad, hill } from './raster.mjs'
import { oak, teal, metal, midnight, wood, band, panel, lily, clock, curtain, lantern, windowFrame, beams, floorboards, finish, nail, gem } from './millwork.mjs'
import { trunk, table, book, paper } from './objects.mjs'
const ice=[0x263454,0x5976aa,0x99c7e5,0xd1e8ed,0xe6f9f9]
const frostWood=[0x0b0e20,0x191931,0x343253,0x594571,0x986984,0xeead8d]

function crystal(g,cx,cy,size,rot=0,c=0xd4f5ff,alpha=.98) {
  for(let j=0;j<6;j++){
    const t=j*PI/3+rot
    const p=(s,a=0)=>[cx+size*(s*cos(t)-a*sin(t)),cy+size*(s*sin(t)+a*cos(t))]
    g.line(cx,cy,...p(1),c,alpha)
    if(size>5){
      for(const k of [-1,1]){
        g.line(...p(.52),...p(.79,k*.24),c,.85*alpha)
        if(size>12)g.line(...p(.34),...p(.51,k*.19),c,.77*alpha)
      }
    }
  }
}

function frost(g,x,y,w,h,seed=99){
  const r=random(seed)
  for(let i=0;i<650;i++){
    const k=r(),u=x+w*k,v=y+r(0,h)
    const d=pow2(r())*max(0,abs(k-.5)-.16)*98
    let a,b
    if(i%3===0){
      a=x+(i%2?w:-1)*(i%2?1:0)+(i%2?-1:1)*pow2(r())*19
      b=v
    }else{
      a=u;b=i%2===0?y+h-d:y+d*.69
    }
    const s=round(r(.6,8))
    if(r()>.33)crystal(g,a,b,s,r(0,1.5),r()>.34?0x9ac9ff:0xcbeaff,r(.21,.83))
    else g.oval(a,b,r(.8,5.2),s*.43,0xc3e3ff,.52)
  }
  for(let i=0;i<w;i++) {
    const n=(noise(i>>1,2)*.8+noise(i,7)*.2)
    const len=4+33*n**4
    const c=mix(0x93baff,0xe4fcff,n)
    g.rect(x+i,y,1,len,c,.47)
    g.rect(x+i,y+h-n*7,1,n*7,c,.64)
    if(n>.9)g.rect(x+i,y+3,1,len*1.18,0xdcf5ff,.73)
  }
}
const pow2=a=>a*a

function pillow(g,x,y,w,h,tilt,pal) {
  g.dark(x,y+12,w*1.39,h*1.5,0x191c32,.84)
  const a=cos(tilt),b=sin(tilt)
  for(let j=-round(h+w*.24);j<=h+w*.24;j++)for(let i=-w-8;i<=w+8;i++){
    const u=(i*a+j*b)/w,v=(j*a-i*b)/h
    const t=abs(u)**4+abs(v)**3
    if(t>1.02)continue
    const stitch=t>.68&&t<.78
    let l=.49+.29*(1-t)-.18*v+.09*u+.034*noise(i,j)+.12*(t>.58?sin(u*35+v*24):0)
    if(stitch)l*=.67
    g.p(x+i,y+j,ramp(pal,step(l,19)))
  }
}

function covers(g){
  // Rumpled striped wool coverlet; the corner hangs over the bottom berth.
  for(let i=98;i<=632;i++){
    const u=(i-98)/534,w=sin(u*24)+.46*cos(u*21+1)
    const top=round(250-w*6+u*8)
    const bottom=round(359+cos(u*17)*7-21*max(0,u-.87)*5)
    for(let j=top;j<bottom;j++) {
      const v=(j-top)/(bottom-top),d=j-top
      const p=i+v*5+sin(v*12+u*38)*3
      let lux=.48+.08*cos(17*u)+.14*cos(43*u+sin(v*4))+.06*sin(67*u+v*4)+.03*noise(i,j)
      lux*=.35+.65*clamp((.82-v)*3)
      if(v<.15) lux*=.78+.43*cos(v*11)
      const seam=abs((p%58)-29)
      const pattern=abs((p%29)-14.5)+abs(((j+w*5)%23)-11.5)
      const spec=abs(v-.125)<.014||seam<.68||abs(seam-4)<.6
      let c=ramp(teal,step(lux,22))
      if(spec||abs(pattern-9)<.83)c=mix(c,0xb3b1bc,lux*.58)
      if(d<3)c=ramp(ice,lux*.95)
      g.p(i,j,c)
    }
  }
  for(let a=114;a<615;a+=42)crystal(g,a,283+10*sin(a/45),8,PI/6,0x99d7dd,.37)
}

function mirror(g,x,y){
  g.rr(x-56,y-109,112,222,51,0x0b1024)
  g.rr(x-54,y-109,108,217,50,wood(oak,.58))
  g.rr(x-50,y-105,100,209,48,0xd1914c)
  g.rr(x-48,y-102,96,204,46,0x1e1325)
  g.rr(x-45,y-98,90,196,44,hgrad(x-45,x+45,0x557ca0,0x8bbbd8,0x446b9d))
  g.rr(x-44,y-96,88,191,44,(a,b)=>{
    const u=(a-x)/44,v=(b-y)/96,t=clamp(1-abs(u+v*.97))
    const k=t*.41+.16+.15*hill(b+a*1.64,7,293)+.06*noise(a,b)
    return ramp([0x25355c,0x426291,0x87a7d1,0xd9eff2],step(k,15))
  })
  const r=random(349)
  for(let i=0;i<130;i++){
    const t=r(0,PI*2),k=r(.66,1)
    crystal(g,x+44*k*cos(t),y+90*k*sin(t),r(2,12),r(),0xc4ecfc,r(.3,.97))
  }
  for(const a of [x-51,x+52])for(let i=0;i<4;i++)nail(g,a,y+i*24-37,.87,2)
  g.glow(x,y-9,96,123,0x3481ce,.23)
  lily(g,x,y-100,15,0xeaab5c)
  gem(g,x,y-101,5,0xfac071)
  crystal(g,x,y,15,PI/6,0xdeffff,.79)
}
export function berth() {
  const g=new Picture()
  beams(g,390,71,216)
  g.rect(0,51,W,308,wood(frostWood,.43))
  for(let x=-60;x<W;x+=91)panel(g,x,68,90,269,.34,frostWood)
  windowFrame(g,168,608,74,74,237,237,15)
  for(const v of [342,463]){
    band(g,[v,64],[v,244],8,frostWood,.88)
    g.rect(v,74,1,164,0xe0d9e8)
  }
  frost(g,171,75,436,159)
  band(g,[114,51],[658,51],20,metal,.56)
  curtain(g,152,62,308,87,1,midnight,1.09)
  curtain(g,621,62,308,84,-1,midnight,.98)
  for(let i=0;i<14;i++){
    const a=148+i*7,b=620-i*7
    for(const k of [a,b])g.ring(k,58,4,7,0xae7c4a)
  }
  g.glow(419,217,237,170,0x2c6493,.22)
  floorboards(g,387,169,340,H,frostWood)
  g.rect(66,279,592,121,wood(frostWood,.24))
  for(let j=0;j<5;j++)panel(g,70+j*118,312,114,75,.43,frostWood)
  g.rr(102,228,548,106,30,vgrad(228,334,0x7e8fb7,0x3b4f7c,0x2a355a,0x272045))
  g.rr(104,210,35,118,9,wood(oak,.54))
  pillow(g,204,222,73,33,-.12,ice)
  pillow(g,288,239,85,28,.18,midnight)
  pillow(g,200,252,68,29,.14,ice)
  covers(g)
  for(const a of [101,622]){
    band(g,[a-7,203],[a-7,390],15,oak,.98)
    g.oval(a,202,12,12,hgrad(a-12,a+12,0x622e2a,0xfdbb72,0xaf542c,0x482022))
    g.oval(a,214,10,3,0x341925)
    g.line(a-7,214,a+6,214,0xc18643)
  }
  band(g,[95,351],[626,351],12,frostWood,.91)
  band(g,[71,36],[71,374],29,oak,.8)
  band(g,[626,64],[626,334],15,oak,.84)
  mirror(g,696,198)
  panel(g,4,75,59,203,.36)
  lantern(g,83,133,1.21)
  g.glow(131,256,174,144,0xf5751f,.24)
  g.dark(490,397,199,78,shadow,.81)
  trunk(g,509,329,133,96,.83,oak)
  trunk(g,650,345,128,89,.62,teal)
  const pts=[[-17,285],[267,287],[358,416],[-49,441]]
  table(g,pts,155,322,oak,.57)
  book(g,22,306,92,64,.1,0x2a3f42)
  const p=paper(g,139,317,117,64,-.16,0xe2bc91)
  for(let a=0;a<6;a++) {
    g.line(...p(.1,.18+a*.12),...p(a%2===1?.9:.65,.18+a*.12),0x894739,.65)
  }
  for(let i=0;i<25;i++){
    const t=i/24
    const x=234+t*60,y=338+45*t+19*sin(t*PI)
    g.ring(x,y,3,2,i%2===0?0xb86f31:0xffcb71)
  }
  clock(g,211,337,29,0,2)
  g.rr(205,302,12,7,2,0xb76e2f)
  g.ring(211,299,6,6,0xffcc71,1,2)
  g.glow(207,338,92,74,0xfb7a25,.19)
  g.dark(700,412,273,141,0x08122e,.48)
  g.dark(24,11,390,125,0x080c24,.64)
  return finish(g)
}
