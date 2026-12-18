import { Picture, W, PI, cos, sin, sqrt, round, random, mix, hgrad, vgrad, shadow } from './raster.mjs'
import { oak, metal, midnight, teal, brass, wood, band, panel, nail, gem, lantern, beams, floorboards, finish } from './millwork.mjs'
import { table, book, paper } from './objects.mjs'

function porthole(g,cx,cy,r){
  const reflect=(a,b,k=1)=>(x,y)=>mix(a,b,.5+k*(.36*(cy-y)/r+.28*sin((cx-x)/r*4.6)))
  g.oval(cx,cy+5,r+24,r+24,0x100d19)
  g.oval(cx,cy,r+22,r+22,reflect(0x211224,0x91452b))
  g.oval(cx,cy,r+20,r+20,reflect(0x472220,0xffc464))
  g.oval(cx,cy,r+18,r+18,reflect(0x421d25,0xa3572c))
  g.oval(cx,cy,r+8,r+8,reflect(0xffab4e,0x5d2a21))
  g.oval(cx,cy,r+6,r+6,0x281624)
  for(let y=-r;y<=r;y++){
    const w=round(sqrt(r*r-y*y))
    for(let x=-w;x<=w;x++)g.rgba(cx+x,cy+y,0,0)
  }
  for(let i=0;i<20;i++){
    const a=i*PI/10
    nail(g,cx+(r+14)*cos(a),cy+(r+14)*sin(a),.91,2)
  }
  g.arc(cx,cy,r+3,r+3,0,PI,0xf89f56)
  g.arc(cx,cy,r-6,r-6,-PI*.97,-PI*.65,0xf5c6bd,.58,2)
  g.arc(cx,cy,r-10,r-10,.15,1.04,0xe3a8bd,.31)
}

function mailBoxes(g,x,y,w,h,cols,rows) {
  const r=random(99),dx=round(w/cols),dy=round(h/rows)
  g.rect(x-6,y-6,w+13,h+18,wood(oak,.41))
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const a=x+i*dx,b=y+j*dy
    g.rect(a,b,dx-4,dy-8,vgrad(b,b+dy,0x090e1e,0x371821))
    if(r()>.21){
      const n=r(1,5)
      for(let k=0;k<n;k++){
        const p=paper(g,a+3+r(0,7),b+dy-12-k*3,dx*.7,4,r(-.08,.025),r()>.5?0xffcb8c:0xd99956)
        g.line(...p(.7,.2),...p(.81,.2),0x7d2422)
      }
    }
    band(g,[a-1,b+dy-7],[a+dx-1,b+dy-7],7,oak,.73)
    g.rect(a+dx*.28,b+dy-7,dx*.41,5,0xc58c48)
    g.rect(a+dx*.32,b+dy-6,dx*.31,3,0x5a291a)
    g.line(a+dx*.4,b+dy-4,a+dx*.51,b+dy-4,0xfac17a)
  }
  for(const a of [x-8,x+w-1])band(g,[a,y-6],[a,y+h+7],9,metal,.74)
  band(g,[x-9,y-8],[x+w+7,y-8],9,oak,1)
  band(g,[x-9,y+h],[x+w+7,y+h],10,oak,.86)
}
function envelope(g,x,y,w,h,a=0){
  const p=paper(g,x,y,w,h,a,0xffdc96)
  const c=0xac622e
  g.chain([p(.03,.98),p(.46,.39),p(.97,.98)],c,.8)
  g.poly([p(0,.01),p(.5,.61),p(1,.01)],0xffdb8e)
  g.chain([p(.01,0),p(.5,.61),p(.99,0)],c)
  g.oval(...p(.5,.54),w*.1,h*.15,0x701121)
  g.oval(...p(.5,.51),w*.087,h*.14,0xb62022)
  g.ring(...p(.5,.51),w*.061,h*.1,0xe55927)
  gem(g,...p(.5,.51),w*.03,0x781110)
}
function signalLamp(g,x,y) {
  g.dark(x+8,y+1,76,20,shadow,.94)
  g.arc(x,y-93,38,52,PI,2*PI,0x201428,1,5)
  g.arc(x,y-93,39,54,PI,2*PI,0xf5b052,1,2)
  g.rr(x-40,y-96,81,87,10,hgrad(x-40,x+41,0x21101b,0x5c3330,0x3c2424,0x1d1326))
  for(const s of [-1,1]){
    const a=x+s*36
    band(g,[a-3,y-97],[a-3,y-15],8,metal,.93)
    nail(g,a,y-87,1,4);nail(g,a,y-22,1,4)
  }
  g.oval(x,y-6,46,10,0x170f20)
  g.oval(x,y-9,44,8,0x8c4c2b)
  g.oval(x,y-12,43,7,0xf6983e)
  g.oval(x,y-15,39,7,0x422021)
  g.rr(x-25,y-118,50,22,6,wood(metal,.26))
  for(let i=0;i<6;i++)g.rect(x-19+7*i,y-114,4,9,0x120d16)
  g.oval(x,y-100,40,7,0x271523);g.oval(x,y-103,38,5,0xb4622b)
  g.oval(x,y-104,34,4,0x6e3424)
  g.oval(x,y-55,37,37,vgrad(y-93,y-17,0xffcf70,0x6b2820,0xed923e))
  g.oval(x,y-55,32,32,0x1f111c)
  g.oval(x,y-55,29,29,vgrad(y-84,y-26,0x174230,0x39dfa1,0x086452))
  for(let i=0;i<7;i++)g.ring(x,y-55,4+i*4,4+i*4,0xafffa4,.28)
  g.oval(x,y-55,11,11,0xc5ffad)
  g.arc(x,y-55,23,23,3.63,4.79,0xfffba2,1,2)
  g.glow(x,y-55,51,55,0x37fcac,.52)
  g.glow(x,y-55,123,129,0x12f9bd,.13)
}

function telegraph(g,x,y) {
  g.rr(x-92,y-28,184,44,8,0x170e19)
  g.rr(x-90,y-26,180,36,7,wood(oak,.44))
  g.rr(x-89,y-33,178,34,7,wood(teal,.42))
  g.edge(x-84,y-29,168,25,brass)
  for(let j=0;j<7;j++) {
    const a=x-70+j*22
    g.oval(a,y-17,8,6,0x130f21)
    g.oval(a,y-19,7,5,0xc5823b)
    g.oval(a,y-20,6,4,0x311c22)
    g.line(a-2,y-20,a+2,y-20,0xfac463)
  }
  for(const a of [x-57,x+9]) {
    g.rect(a-21,y-72,43,39,hgrad(a-21,a+22,0x381620,0xc5501a,0x6a291e,0x321422))
    for(let j=0;j<14;j++)g.rect(a-20,y-70+j*2.5,41,1,j%2===0?0xe76d23:0x8d3f20)
    g.oval(a,y-72,24,6,0x2d1320);g.oval(a,y-74,23,5,0xc37a34)
    g.oval(a,y-74,12,3,0x632921);nail(g,a,y-75,.95,3)
  }
  g.ring(x+58,y-57,24,25,brass,1,3)
  g.ring(x+58,y-57,21,22,0x5a2c1d)
  for(let j=0;j<5;j++){
    const a=j*PI*2/5
    g.line(x+58,y-57,x+58+22*cos(a),y-57+22*sin(a),brass,1,3)
  }
  nail(g,x+58,y-57,1,5)
  g.curve([[x-10,y-76],[x-13,y-123],[x-71,y-118],[x-72,y-75]],0x130f1b,1,4)
  g.curve([[x-13,y-71],[x-17,y-120],[x-68,y-117],[x-71,y-76]],0xaa6838,1,2)
}

export function postal(){
  const g=new Picture()
  beams(g,383,58,174)
  g.rect(0,50,W,280,wood(midnight,.24))
  for(let i=0;i<8;i++)panel(g,i*98-11,57,96,266,.36,teal)
  band(g,[0,49],[767,49],16,oak,.86)
  floorboards(g,390,179,314)
  porthole(g,197,183,105)
  porthole(g,504,181,106)
  mailBoxes(g,614,69,161,240,3,6)
  mailBoxes(g,-22,64,108,232,2,6)
  panel(g,314,67,71,244,.49)
  lantern(g,349,135,1.07)
  band(g,[316,187],[381,187],13,metal,.91)
  for(let i=0;i<3;i++) {
    const x=324+i*24
    g.rect(x,215,6,45,0x110d19)
    g.rect(x+2,216,1,42,0x814826)
    nail(g,x+3,223+8*i,.91,3)
  }
  g.dark(374,384,270,89,0x0d0b20,.91)
  table(g,[[-4,293],[273,291],[363,418],[-21,438]],172,352,oak,.48)
  table(g,[[403,287],[774,290],[771,428],[343,411]],547,343,oak,.57)
  telegraph(g,157,328)
  signalLamp(g,475,336)
  book(g,42,354,68,48,.07,0x502723)
  envelope(g,190,369,86,41,-.17)
  envelope(g,603,333,91,57,-.13)
  envelope(g,608,319,91,52,.04)
  g.glow(651,334,106,73,0xff7926,.19)
  g.dark(718,34,340,107,0x0a0a21,.68)
  g.dark(39,17,249,108,0x0a0a21,.74)
  g.dark(379,448,332,101,0x080e23,.74)
  return finish(g)
}
