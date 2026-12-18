import { PI, abs, round, floor, cos, sin, pow, max, clamp, mix, tone, light, step, noise, random, ramp, hill, vgrad, hgrad, shadow, S, quad } from './raster.mjs'
import { nail, metal, oak, ebony, brass, ivory, wood, gem } from './millwork.mjs'

export function trunk(g,x,y,w,h,level=1,pal=oak,tag=false) {
  const k=w/140,r=max(3,round(k*8)), seam=round(h*.32),t=round(k*14),l=round(.09*w)
  const a=y+seam
  const shine=(u,v)=>level*(.26+.23*(1-(u-x)/w)+.1*clamp(1-(v-y)/(h*.36))+(v<a?.02:-.1))
  g.dark(x+w/2,y+h+1,w*.75,h*.27,shadow,.9)
  g.rr(x-2,y-2,w+5,h+5,r+1,0x090911)
  g.rr(x,y,w,h,r,(u,v)=>ramp(pal,shine(u,v)+noise(u,v)*.052))
  g.rr(x+2,y+1,w-4,h-3,r-1,(_u,v)=>ramp(pal,(.22+.28*clamp(1-(v-y-1)/7))*level),.32)
  g.line(x+r,y,x+w-r,y,tone(0xd3965a,level))
  for(let u=x+r;u<x+w-r;u+=4){
    g.rect(u,y+4,2,1,tone(0xe6a551,level),.64)
    g.rect(u,y+h-4,2,1,tone(0xa56e4c,level),.54)
  }
  g.rect(x,y+seam,w,2,0x0c0a16)
  g.rect(x+2,y+seam+2,w-4,1,tone(0xa36539,level))
  const cx=x+w/2
  g.rr(cx-.16*w,y-6*k,.32*w,7*k+1,4*k,0x1f141a)
  g.rr(cx-.14*w,y-7*k,.28*w,6*k,3*k,vgrad(y-7*k,y-1,tone(0xb56c34,level),tone(0x42201e,level),0x160e17))
  g.rect(cx-.1*w,y-2*k,.2*w,2*k,ebony)
  for(const sign of [-1,1]){
    const u=cx+sign*.14*w
    g.rr(u-3*k,y-4*k,6*k,6*k,2*k,tone(0x9e5a2d,level))
    nail(g,u,y-2*k,level,1)
    const p=cx+sign*.295*w
    g.rr(p-t*.5-1,y-1,t+3,h+2,2,0x130e18)
    g.rr(p-t*.5,y,t,h,2,hgrad(p-t*.5,p+t*.5,...[0x401c1a,0x8f4b2c,0x4a291e,0x552920,0x261321].map(c=>tone(c,level))))
    for(let v=y+2;v<y+h-3;v+=4)for(const s of [-1,1])g.p(p+s*(t*.5-2),v,tone(0xbc7c45,level))
    const bh=t+3
    g.rect(p-t*.5-2,a-1,t+4,bh+3,0x110b14)
    g.edge(p-t*.5-1,a,t+2,bh,tone(0xd79343,level))
    g.edge(p-t*.5,a+1,t,bh-2,tone(0x9a5622,level))
    g.rect(p-t*.5+1,a+2,t-2,bh-4,tone(0x62301d,level))
    g.line(p-t*.5,a,p+1,a,tone(0xffdd89,level))
    g.rect(p-1,a+1,2,bh*.62,tone(0xf8b450,level))
    g.rect(p-t*.5,a+bh+3,t,round(4*k),0x25161a)
    for(let b=a+bh+round(10*k);b<y+h-5;b+=max(3,round(7*k)))g.p(p,b,ebony)
    for(let j=0;j<2;j++) {
      const c=sign<0?x:x+w-1,d=j?y+h-1:y,v=j?-1:1
      const P=(m,n)=>[c-sign*m*l,d+v*n*l]
      const pts=[P(.31,0),P(1.26,0),P(1.26,.34),P(.46,.76),P(.28,1.27),P(0,1.27),P(0,.42)]
      g.poly(pts,wood(metal,.44*level,true))
      g.chain(pts,tone(0x3a191b,level))
      g.line(...P(.27,0),...P(1.25,0),tone(0xfaba56,level))
      nail(g,...P(.45,.35),level,1)
    }
  }
  g.rr(cx-l*.8,a-l*.45,l*1.6,l*1.64,3,tone(0x2a1017,level))
  g.rr(cx-l*.7,a-l*.52,l*1.4,l*1.54,2,hgrad(cx-l*.68,cx+l*.68,...[0x9d5530,0xf5b763,0xb77130,0x6c361c].map(c=>tone(c,level))))
  g.oval(cx,a+1,round(l*.17),round(l*.17),0x351623)
  g.rect(cx-1,a+1,3,l*.49,0x351623)
  const hy=a+h*.37
  g.rr(cx-w*.142,hy-3*k,w*.28,12*k,5*k,0x0b0a11)
  g.rr(cx-w*.134,hy-4*k,w*.268,10*k,5*k,vgrad(hy-4*k,hy+5*k,tone(0xeb9d43,level),tone(0x622d1b,level),ebony))
  for(const s of [-1,1])nail(g,cx+w*.116*s,hy,level,round(2*k))
  if(tag){
    g.chain([[cx+w*.28,y+2],[cx+w*.245,y+9],[cx+w*.23,a+10],[cx+w*.15,a+15]],0xd3a05c)
    luggageTag(g,cx+w*.15,a+15,21*k,32*k,.37,level)
  }
}

export function paper(g,x,y,w,h,angle=.1,base=0xfbd183) {
  const c=cos(angle),s=sin(angle)
  const p=(u,v)=>[x+u*w*c-v*h*s,y+v*h*c+u*w*s]
  const pts=[p(0,0),p(1,0),p(1,1),p(0,1)]
  g.poly(pts.map(([x,y])=>[x+2,y+3]),shadow,.82)
  g.poly(pts,(a,b)=>tone(base,.9+.08*noise(a,b)+.075*hill(a,8)))
  g.chain(pts,tone(base,.66),1,1,true)
  g.line(...p(0,0),...p(1,0),light(base,0x442d25))
  return p
}
export function luggageTag(g,x,y,w,h,angle=.14,level=1) {
  const s=sin(angle),c=cos(angle)
  const p=(u,v)=>[x+u*w*c-v*h*s,y+v*h*c+u*w*s]
  const pts=[p(-.27,-.14),p(.27,-.14),p(.5,.08),p(.5,.89),p(-.5,.89),p(-.5,.08)]
  g.poly(pts.map(([u,v])=>[u+2,v+3]),shadow,.77)
  g.poly(pts,(a,b)=>tone(0xffd48e,level*(.81+.14*noise(a,b))))
  g.chain(pts,tone(0xa1592a,level),1,1,true)
  g.oval(x,y,w*.097,w*.097,0x481d1b);g.p(x,y,0x180c13)
  g.poly([p(-.46,.64),p(.46,.64),p(.46,.73),p(-.46,.73)],0x992c22)
  for(let i=0;i<3;i++)g.line(...p(-.3,.24+i*.11),...p(i===2?.17:.33,.24+i*.11),0x713322,.82)
}
export function token(g,x,y,w=81,h=35,angle=-.16) {
  const p=paper(g,x,y,w,h,angle,0xffde9e)
  const ink=0x76301f
  g.chain([p(.04,.12),p(.96,.12),p(.96,.86),p(.04,.86)],ink,.81,1,true)
  g.poly([p(.065,.16),p(.19,.16),p(.19,.86),p(.065,.86)],0xb33122)
  g.line(...p(.21,.28),...p(.58,.28),ink)
  g.line(...p(.24,.44),...p(.66,.44),ink,1,2)
  g.line(...p(.25,.68),...p(.39,.68),ink)
  g.line(...p(.49,.68),...p(.69,.68),ink)
  for(let i=0;i<7;i++)g.p(...p(.74,i/7+.04),0x752d25)
  g.ring(...p(.85,.48),round(h*.16),round(h*.18),0xbc3624)
  gem(g,...p(.85,.48),2,0xbd3d21)
  for(const s of [0,1])g.oval(...p(s,.52),2,2,0x40221b)
}
export function book(g,x,y,w,h,angle=-.2,col=0x522122) {
  const a=sin(angle),b=cos(angle),hh=round(h*.15)+2
  const p=(u,v,z=0)=>[x+u*w*b-v*h*a,y+u*w*a+v*h*b+z]
  const corners=z=>[p(0,0,z),p(1,0,z),p(1,1,z),p(0,1,z)]
  g.poly(corners(hh+2),shadow,.84)
  for(let i=hh;i>=0;i--) {
    const c=i===hh||i===0?col:tone(0xf3c787,.49-.26*i/hh+.02*cos(i*4))
    g.poly(corners(i),c)
    g.chain(corners(i),i===hh||i===0?0x140d16:c,1,1,true)
  }
  g.poly([p(0,0),p(.13,0),p(.13,1),p(0,1)],tone(col,.53))
  g.chain([p(.17,.09),p(.92,.09),p(.92,.92),p(.17,.92)],brass,.78,1,true)
  g.line(...p(.02,.99),...p(.02,.99,hh),col,1,3)
  for(const k of [.12,.25,.8,.88])g.line(...p(.01,k),...p(.12,k),brass)
  gem(g,...p(.56,.5),w*.112,brass,false,1.24);gem(g,...p(.56,.5),w*.06,0xc78942)
  g.line(...p(.03,.02),...p(.96,.02),light(col,0x79361b))
  g.poly([p(.71,.98,hh*.48),p(.82,.98,hh*.48),p(.85,1.24),p(.75,1.16),p(.71,1.24)],0x991d23)
  g.rr(...p(.86,.42),w*.17,h*.14,1,0xaf6a2c)
  nail(g,...p(.94,.46),.95)
}
export function teacup(g,x,y,k=1) {
  const o=(a,b,w,h,c,alpha=1)=>g.oval(x+a*k,y+b*k,w*k,h*k,c,alpha)
  g.dark(x+6*k,y+4*k,45*k,14*k,0x150b14,.96)
  o(0,1,25,8,0x391e23);o(0,0,25,8,0xb36131);o(0,-1,25,8,0xffdb93)
  o(0,-2,22,6,0xb26129);o(0,-2,21,5,0xf8af58);o(1,-2,17,4,0x984020)
  o(0,-3,10,3,0x562c22);o(0,-4,9,2,0xf1aa4f)
  g.ring(x+14*k,y-14*k,7*k,6*k,0xd87733,1,2)
  g.arc(x+14*k,y-14*k,7*k,6*k,3.3,6.9,0xffdd75)
  for(let i=0;i<16*k;i++) {
    const w=k*(6+8*S(1-i/(k*15)))
    g.rect(x-w,y-i-4*k,2*w,1,hgrad(x-w,x+w,0xb66b2b,0xffedb5,0xffcd74,0xae572d,0x782f24))
  }
  o(0,-20,14,5,0x74341a);o(0,-20,14,4,0xffefb0);o(0,-20,12,3,0xc46225)
  o(0,-19,11,2,0x532219);o(-4,-19,4,.7,0xe18631)
  g.arc(x,y-17*k,14*k,4*k,0,PI,0xbb5a25)
  g.arc(x,y-16*k,14*k,4*k,.2,2.8,0xffdb71)
}

export function deskLamp(g,x,y,k=1) {
  const z=(u,v)=>[x+u*k,y+v*k]
  const o=(u,v,a,b,c,alpha=1)=>g.oval(...z(u,v),a*k,b*k,c,alpha)
  // Weighted brass foot, turned shaft and silk shade with separate pleats.
  g.dark(x+7,y+5,k*62,k*15,0x221115,.95)
  o(0,1,31,9,0x1d0e16);o(0,-2,30,9,0x71351d)
  o(0,-4,29,8,0xe4822e);o(0,-5,29,7,0x57231b)
  const rt=(cy,rx,ry,b=.87)=>o(0,cy,rx,ry,(u,v)=>{
    const p=(x-u)/(k*rx),q=(y+cy*k-v)/(k*ry)
    return ramp(metal,step(clamp(.18+sin(p*5+2)*.21+q*.34+.37*pow(abs(sin(p*9-.4)),7))*b,16))
  })
  rt(-7,27,7);o(0,-9,19,5,0x4f201a);rt(-11,17,6)
  o(0,-11,12,5,0xbd6126);o(0,-12,12,5,0x411a14)
  for(let i=0;i<72*k;i++) {
    const v=i/k
    let w=4+.44*sin(v*.2)
    if(v<11)w=12-.8*v
    if(v>12&&v<32)w=4+5*S((v-22)/10)
    if(v>47&&v<58)w=3+(v-47)*.84
    if(v>=58)w=12-.75*(v-58)
    if([10,11,31,32,34,45,46].includes(round(v)))w+=2
    const V=clamp(.4+v*.008)
    g.rect(x-w*k,y-i-12*k,w*k*2+1,1,(a)=>{
      const u=(a-x)/(w*k)
      return ramp(metal,step(V*(.65+cos(u*5+2)*.37+.42*pow(abs(sin(u*7-2)),6))+.085*sin(v*.8),26))
    })
  }
  for(const [v,a] of [[23,7],[25,7],[43,7],[46,8],[58,8],[69,12]]) {
    o(0,-v,a,1.7,0x441516);o(0,-v-1,a,1.3,0xf5982e)
    g.line(...z(-a*.44,-v-1),...z(0,-v-1),0xffec8a)
  }
  g.line(...z(14,-82),...z(14,-45),0x47211d)
  for(let i=-82;i<-45;i+=3)g.p(...z(14,i),0xf6922e)
  o(14,-44,1.9,3,0xc78127)
  o(0,-114,3,8,0x56231e);o(0,-122,4,4,0x8b4726);o(-1,-123,2,2,0xffbf48)
  o(0,-117,10,3,0x834023)
  const top=-115,bot=-73
  o(0,bot,44,8,0x783018)
  o(0,bot-1,41,7,0xf7931f)
  o(0,bot,20,5,0xffef90)
  const pleats=18
  const width=t=>k*(27+17*t-.37*sin(t*3))
  for(let i=0;i<=round((bot-top)*k)+5*k;i++) {
    const t=i/((bot-top)*k), w=width(t),yy=y+top*k+i
    for(let a=round(-w);a<=w;a++) {
      const u=a/w,p=(Math.asin(clamp((u+1)/2)*2-1)/PI+.5)*pleats
      const v=p-floor(p),amp=1-abs(u)
      const q=t-(1-u*u)*.076
      if(q>1.01 || q<-.07)continue
      let c=ramp([0xb34314,0xf7790e,0xffab1c,0xffcd45,0xffe96b,0xfff697,0xfff9bc],.012+.29*amp+.36*t+.23*(v>.5?.95-v*.3:.15+v)+.012*noise(a,i))
      if(q<.025||q>.942)c=mix(0x7a2918,0xffb527,.22+amp*.55+.23*v)
      if(q>.98||abs(q-.04)<.015)c=0xffcf42
      if(v<.12)c=mix(c,0xab3308,.26)
      g.p(x+a,yy,c)
    }
  }
  o(0,top-1,27,3,0x76301a);o(0,top-2,26,2,0xd5781f);o(0,top-2,24,1,0xf7ab38)
  for(let u=-.97;u<=.975;u+=.048) {
    const a=x+43*k*u,b=y+(bot+(1-u*u)*3)*k
    g.line(a,b,a,b+k*(4+sin(u*19)*1.2),0xd57719)
    g.p(a,b+5*k,0xffcc43)
  }
  g.glow(x,y-76*k,178*k,176*k,0xfe5e0d,.17)
  g.glow(x,y-91*k,106*k,106*k,0xfa660f,.16)
  g.glow(x,y-89*k,56*k,40*k,0xff851c,.34)
  g.glow(x,y-67*k,48*k,19*k,0xffbf3c,.37)
}

export function table(g,pts,cx,cy,pal=oak,amount=1) {
  // Inlaid bevels on the table rim, followed by foreshortened wood grain.
  for(let i=21;i>=0;i--) {
    const c=ramp(pal,[.28,.67,.45,.19,.42,.46,.35,.14,.29,.34,.24,.19,.25,.29,.39,.14,.3,.21,.12,.08,.09,.045][i])
    g.poly(pts.map(([x,y])=>[x,y+i]),c)
  }
  g.poly(pts,wood(pal,(x,y)=>{
    const xf=(x-cx)/190,yf=(y-cy)/89
    return .31+.23*clamp(1-xf*xf-yf*yf)+.04*sin(y*.24+sin(x/60))+.03*noise(x,y)
  },true,18))
  for(const v of [.1,.32,.6,.86]) {
    const a=quad(pts,0,v),b=quad(pts,1,v)
    g.line(...a,...b,0x160b17,.61)
    g.line(a[0],a[1]+1,b[0],b[1]+1,0xdd8136,.32)
  }
  const rng=random(44)
  for(let i=0;i<340;i++){
    const u=rng(.06,.95),v=rng(.05,.99)
    g.line(...quad(pts,u,v),...quad(pts,u+rng(.005,.055),v),rng()>.57?0x331023:0xf0a643,rng(.07,.24))
  }
  g.chain(pts,0xd78948,.9,1,true)
  for(const k of [.024,.032,.055]){
    const inlay=[[k,k*1.9],[1-k,k*1.9],[1-k,1-k*1.84],[k,1-k*1.84]]
    g.chain(inlay.map(([u,v])=>quad(pts,u,v)),k===.032?0x461519:0xc88141,.89,1,true)
  }
  g.glow(cx,cy,214,91,0xff6a12,.33*amount)
  g.glow(cx,cy+19,91,63,0xff7f18,.43*amount)
  g.glow(cx-7,cy+44,31,38,0xff9c27,.41*amount)
  for(let i=0;i<230;i++) {
    const x=round(rng(-41,41)),y=round(rng(0,65))
    g.rect(cx+x,cy+y,rng(1,9),1,0xffb446,rng(.03,.39)*clamp(1-abs(x)/45)*amount)
  }
}
export function validator(g,x,y) {
  // Framed red brass mechanism, with a perforating slot and hand crank.
  g.dark(x,y+5,34,59,shadow,.84)
  g.rr(x-22,y-37,45,77,6,0x0b0a13)
  g.rr(x-21,y-36,43,74,6,hgrad(x-21,x+21,0x7b3a22,0xffb547,0x934623,0x5d291b))
  g.rr(x-19,y-34,39,70,5,hgrad(x-19,x+21,0x551622,0x952325,0x72141e,0x41101f))
  g.rr(x-17,y-31,35,63,4,0x35131d)
  g.rr(x-15,y-29,31,59,4,0x771e22)
  g.oval(x,y-25,14,14,0x110e17)
  g.oval(x,y-26,13,13,vgrad(y-39,y-13,0xf8bb54,0x77311f,0xf0a044))
  g.oval(x,y-26,10,10,0x461616)
  g.oval(x,y-26,8,8,0xff4115);g.oval(x-2,y-29,3,2,0xffe6ad)
  g.glow(x,y-26,21,21,0xff3008,.56)
  g.rect(x-13,y-10,27,12,0x301421)
  g.edge(x-13,y-10,27,12,0xf2bc63)
  for(const i of [-5,5]) {
    g.edge(x+i-2,y-7,5,6,0x341627)
    g.rect(x+i-2,y-5,5,1,ivory)
  }
  g.rr(x-17,y+5,35,10,2,0xc97a39)
  g.rect(x-15,y+7,31,5,0x140d1a)
  g.rect(x-15,y+12,31,1,0xffcc61)
  g.rr(x-7,y+17,15,10,4,0x50151b)
  g.rr(x-6,y+17,13,9,4,0xf7ae4b);gem(g,x,y+21,3,0x67241a)
  for(const a of [-1,1])for(const b of [-1,1])nail(g,x+a*16,y+b*29,.82)
  g.line(x+21,y+19,x+26,y+16,0xcd7a31,1,3)
  g.rect(x+26,y+3,2,15,0xfba33f)
  g.oval(x+27,y+3,4,4,0x361320);nail(g,x+27,y+2,1,3)
  g.glow(x,y+12,41,22,0xff4912,.12)
}
