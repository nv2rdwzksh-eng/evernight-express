import { Picture, W, H, mix, ramp, clamp, noise, random, rolling, hill, step, sin, cos, PI, min, max, round, floor, abs } from './raster.mjs'

export function moon(g,x,y,r,colors) {
  const [high,mid,low,glo] = colors
  const rng=random(46)
  g.glow(x,y,r*5.5,r*5.5,glo,.24)
  g.glow(x,y,r*2.35,r*2.35,glo,.4)
  g.glow(x,y,r+9,r+9,high,.6)
  g.oval(x,y,r,r,(a,b)=>{
    const n=noise(a>>1,b>>1)+noise(a>>2,b>>2)*1.3+noise(a,b)*.6+noise(a>>3,b>>3)*.65
    return mix(high,mid,step(.12+.65*((a-x)/r*.55+(b-y)/r*.4)+n*.29,7))
  })
  for(let i=0;i<100;i++){
    const a=rng(0,PI*2),d=rng(.22,.96)*r,s=rng(.018,.135)*r
    if(s+d>=r) continue
    g.oval(x+d*cos(a),y+d*sin(a),s,s*.78,low,rng(.08,.27))
  }
  g.arc(x,y,r,r,.8*PI,1.7*PI,high,.94)
  g.glow(x,y,r*1.6,r*1.6,0xffefc2,.11)
}

export function stars(g,limit,seed=3) {
  const rng=random(seed)
  for(let i=0;i<780;i++){
    const x=floor(rng(0,W)),y=floor(rng(0,limit)), tint=rng()
    const c=tint>.82?0xffe5ac:tint>.5?0xbffaff:0x76bcf8
    g.p(x,y,c,rng(.2,1))
    if(rng()>.969) {
      const w=round(rng(1,2))
      g.rect(x-w,y,w*2+1,1,c,.42);g.rect(x,y-w-1,1,w*2+3,c,.5)
      g.glow(x,y,6,6,c,.21)
      g.p(x,y,0xffffff)
    }
  }
}
export function clouds(g,level,seed,palette,alpha=.72) {
  const rng=random(seed)
  for(let i=0;i<23;i++){
    const x=rng(-120,W+100),y=level+rng(-27,21),w=rng(25,126),h=rng(2,12)
    const f=round(rng(10,400))
    for(let a=max(0,round(x-w));a<x+w;a++){
      const s=(a-x)/w,shape=(1-s*s)
      const b=round(y+shape*rolling(a,43,f)*h*.61+s*3)
      const t=round(b-shape*(.72*rolling(a,33,f+1)+.21*hill(a,6,f+2)+noise(a,3)*.07)*h)
      for(let j=t;j<=b;j++) g.p(a,j,ramp(palette,step((j-t)/max(1,b-t),4)),alpha*min(1,shape*3))
    }
  }
}

function crags(g,coords,pal,seed,base) {
  const top=[]
  for(let x=0,j=0;x<W;x++) {
    if(j<coords.length-2 && x>=coords[j+1][0]) j++
    const [x0,y0]=coords[j],[x1,y1]=coords[j+1]
    top[x]=round(y0+(y1-y0)*(x-x0)/(x1-x0)+(rolling(x,17,seed)-.45)*15+noise(x,seed)*2)
  }
  for(let x=0;x<W;x++) {
    for(let y=top[x];y<=base;y++) {
      const d=y-top[x], side=x<185?1:-1
      const m=x+side*d*.46+rolling(y,13,x>>5)*2
      const i=round(m), a=top[max(0,min(W-1,i-3))], b=top[max(0,min(W-1,i+3))]
      const cracks=hill(m+y*.1,4,seed+8)+.47*hill(m-y*.12,10,seed+3)+noise(x,y)*.24
      const snow=clamp(1-d/31+side*(b-a)*.041+cracks*.25)
      let l=clamp(.52+(b-a)*side*.063+(cracks-.9)*.76+sin(m*.3)*.1)
      l*=snow
      if(d<=1)l=.93
      if(snow<.3) l+=hill(m,13)*.15
      const col=mix(ramp(pal,step(l,pal.length-1)),pal[1],clamp((d-17)/46)*.68)
      g.p(x,y,col)
    }
  }
}
export function pine(g,x,y,h,bark,high,snow,seed=8,lean=0) {
  const rng=random(floor(noise(x,y,seed)*1e8))
  g.line(x,y,x+lean,y-h,bark)
  const width=h*rng(.13,.225)
  for(let r=0;r<h*.86;r+=max(.64,h*.024)) {
    const k=r/h, j=y-h+r, cx=x+lean*(1-k)
    const w=(.02+k)*width
    for(const side of [-1,1]) {
      const d=max(.2,rng(.4,1.5))*w,drop=rng(.08,.59)*d+h*.031
      const c=mix(bark,high,rng(.04,side===1?.4:.85))
      g.poly([[cx,j-1],[cx+d*side,j+drop],[cx,j+drop+h*.07]],c)
      if(h<13) continue
      for(let b=0;b<d+.3;b+=1) {
        const yy=j+b/d*drop+rng(-.015,.015)*h
        const size=rng(.03,.09)*h*(1-b/d*.62)
        const col=mix(bark,c,rng(.1,.97))
        g.line(cx+side*(b-1),yy-size*.54,cx+side*b,yy+size*.5,col)
        if(snow && rng()>.85) g.p(cx+side*b,yy-size*.43,snow,rng(.27,.9))
      }
    }
  }
}
function roofs(g,x,y,w,h,wall,roof,cold,win,seed) {
  const rng=random(seed)
  g.rect(x,y-h,w,h,wall)
  g.poly([[x-2,y-h],[x+w*.25,y-h-w*.28],[x+w*.82,y-h-w*.28],[x+w+1,y-h]],roof)
  g.line(x-2,y-h,x+w*.25,y-h-w*.28,cold)
  g.line(x+w*.25,y-h-w*.28,x+w*.82,y-h-w*.28,cold)
  g.rect(x+w*.7,y-h-w*.35,1,w*.33,wall)
  for(let i=x+1;i<x+w-1;i+=3) for(let j=y-h+1;j<y-1;j+=4) {
    if(rng()>.39) {
      g.rect(i,j,1,2,win)
      g.glow(i,j,4,3,0xff8332,.44)
    }
  }
}

export function alpine() {
  const g=new Picture()
  const rng=random(125)
  g.shade((x,y)=>ramp([0x050d25,0x122552,0x163a72,0x397fb6,0x97bdce],(y+.5*noise(x,y)*2)/211))
  stars(g,177)
  // A powder-blue cloud band behind the moon and a faint meteor.
  clouds(g,114,8,[0x629dd6,0x4272ab,0x97cded],.28)
  moon(g,179,115,26,[0xfffeed,0xa6c5d7,0x547eaa,0x59a5e9])
  g.line(257,71,234,81,(_x,_y,t)=>mix(0x234b89,0xe4fbff,t))
  g.glow(234,81,4,4,0x7ccaff,.6)
  clouds(g,156,9,[0x8cbfe5,0x609ecc,0xd0e7f4],.44)
  crags(g,[[0,155],[54,124],[98,159],[116,146],[157,171],[183,164],[208,177],[248,145],[277,154],[303,131],[370,164],[391,141],[490,163],[632,130],[684,170],[706,143],[760,176],[790,154]],
    [0x294f88,0x4377a7,0x578db9,0x70a1c6,0x96c0da,0xb8dcf0],31,247)
  crags(g,[[0,129],[21,155],[39,139],[79,178],[97,165],[150,197],[194,202],[229,181],[264,143],[279,159],[294,153],[323,172],[399,148],[462,201],[572,177],[640,186],[692,158],[713,175],[747,146],[770,161]],
    [0x123164,0x194177,0x255893,0x3a6fab,0x5d91bb,0x8ebddc,0xa2d9f8],186,246)
  for(let x=0;x<W;x++) {
    const h=round(191+rolling(x,71,72)*24+12*sin(x*.023+3.66))
    g.rect(x,h,1,252-h,0x133861)
    if(rng()>.35) pine(g,x,h+3,rng(3,10),0x143466,0x224773,0,11)
  }
  g.glow(179,183,160,56,0x437fb9,.18)
  for(let i=0;i<110;i++) {
    const x=round(rng(0,W)),y=round(208+rng(-5,8))
    roofs(g,x,y,rng(4,9),rng(3,6),0x1b3556,0x375281,0x92b6d0,0xffce7b,i+40)
  }
  const spire=(x,y,h)=>{
    g.rect(x-2,y-h,6,h,0x152749)
    g.rect(x-3,y-h-2,8,2,0x101d3b)
    g.poly([[x-3,y-h-2],[x,y-h-16],[x+4,y-h-2]],0x102044)
    g.line(x-3,y-h-2,x,y-h-16,0x85b6d1)
    g.rect(x,y-h+1,2,3,0xffcd62);g.glow(x,y-h+2,7,7,0xec8635,.54)
    g.p(x,y-h-17,0xffe39e)
  }
  spire(154,213,14);spire(242,212,9);spire(683,210,12)
  for(let x=0;x<W;x++) for(let y=210;y<310;y++) {
    const n=noise(x>>2,y)+noise(x,y)*.33
    const k=(1-clamp((abs(x-179)-n*14)/48))**3
    g.p(x,y,mix(ramp([0x39619a,0x1e4472,0x133761],(y-210)/44),0xb3e2fa,(.07+k*.6)*step(n*.66,6)))
  }
  for(let i=0;i<340;i++) {
    const x=round(rng(0,W)),y=rng(209,224)
    g.p(x,208+rng(-4,1),0xffdc85,rng(.3,1))
    g.rect(x,y,rng(1,5),1,0xffbb68,rng(.13,.61))
  }
  for(let i=0;i<1100;i++) {
    const x=round(rng(-1,W+1)),y=round(257+sin(x*.027+3)*8)
    pine(g,x,y,rng(9,24)+(1-clamp((x-46)/87))*33,0x0d2546,0x1e4672,0x2d5980,42)
  }
  g.rect(0,263,W,H-263,0x0c1c37)
  return g
}

export function passingPines(){
  const g=new Picture(W,316),r=random(922)
  for(let i=0;i<132;i++) {
    const x=round(r(12,W-12)),h=r(19,63)
    pine(g,x,round(293+sin(x/50)*9),h,0x08172d,0x102440,0x356080,1)
  }
  for(let i=0;i<14;i++) {
    const x=round(r(34,W-33)),h=r(64,114)
    pine(g,x,310,h,0x061227,0x0b2344,0x295080,16)
  }
  g.rect(0,302,W,14,0x08162d)
  return g
}
