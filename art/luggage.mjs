import { Picture, W, PI, cos, sin, round, shadow, vgrad, hgrad } from './raster.mjs'
import { oak, teal, claret, green, metal, wood, band, panel, lantern, windowFrame, beams, floorboards, finish, nail, gem, gold } from './millwork.mjs'
import { trunk, table, paper, luggageTag } from './objects.mjs'

function crate(g,x,y,w,h,seed=71) {
  g.rect(x-2,y-3,w+4,h+6,0x160f1a)
  g.rect(x,y,w,h,wood(oak,.48,false,seed))
  const t=round(h*.14)
  for(let a=x+16;a<x+w-10;a+=16){
    g.rect(a,y,1,h,0x30131b);g.rect(a+1,y,1,h,0xc06738,.5)
  }
  g.poly([[x,y+t],[x+t,y],[x+w,y+h-t],[x+w-t,y+h]],wood(oak,.62,true))
  g.line(x,y+t,x+w-t,y+h,0x341722)
  for(let i=0;i<2;i++){
    const u=x+(w-t)*i,v=y+(h-t)*i
    g.rect(x,v,w,t,wood(oak,.54,true,seed))
    g.rect(u,y,t,h,wood(oak,.59,false,seed))
    g.edge(x,v,w,t,0x31131b)
    g.edge(u,y,t,h,0x432121)
    nail(g,u+t/2,y+5,.76,2);nail(g,u+t/2,y+h-7,.76,2)
  }
  g.line(x+1,y+1,x+w-1,y+1,0xec9e59)
  for(const u of [x+w*.3,x+w*.78]) {
    g.rect(u,y,4,h,0x241525)
    g.rect(u+1,y,1,h,0x714634)
    nail(g,u+2,y+t-3,.68)
  }
}

function balance(g,x,y) {
  g.rr(x-65,y-18,130,23,6,0x110d19)
  g.rr(x-62,y-16,124,18,5,hgrad(x-62,x+61,0x234543,0x3d6252,0x0e201f))
  g.rect(x-58,y-12,114,2,0xae6534)
  g.rr(x-38,y-47,77,40,5,vgrad(y-47,y-7,0x4c6251,0x18403b,0x0b1e24))
  band(g,[x-70,y-61],[x+70,y-61],14,metal,.75)
  g.oval(x,y-41,38,38,0x120e18)
  g.oval(x,y-42,37,37,hgrad(x-37,x+37,0x723822,0xfbc65f,0x633621))
  g.oval(x,y-42,34,34,0x241118)
  g.oval(x,y-42,31,31,vgrad(y-73,y-11,0xffbc60,0xf7d680,0x9b472f))
  const cy=y-42
  for(let i=-15;i<=15;i++){
    const t=i*PI/20,b=i%5===0?20:25
    g.line(x+sin(t)*b,cy-cos(t)*b,x+sin(t)*28,cy-cos(t)*28,0x471a1a)
  }
  g.arc(x,cy,18,18,-3.65,.64,0x7c381d)
  g.line(x-4,cy+6,x+11,cy-23,0x9b1914,1,2);nail(g,x,cy,1,3)
  g.rect(x-7,cy+11,15,3,0x642417)
  g.ring(x,cy,35,35,gold,.58)
  for(const sign of [-1,1])nail(g,x+sign*48,y-9,.94,2)
}

function locker(g,x,y) {
  const w=176,h=103
  g.rr(x-5,y-8,w+10,h+17,7,0x100c18)
  panel(g,x-2,y-8,w+4,h+12,.58)
  g.rr(x,y,w,h,6,0x191327)
  g.rr(x+2,y+2,w-4,h-4,5,wood(teal,.32,true))
  g.edge(x+6,y+5,w-12,h-11,0xc99454)
  g.edge(x+9,y+8,w-18,h-17,0x8a5633)
  for(const a of [x+16,x+w-16]) {
    for(const b of [y+16,y+h-16]){
      g.oval(a,b,5,5,0x35232b);nail(g,a,b,.89,3)
    }
    band(g,[a-1,y+28],[a-1,y+h-25],6,metal,.94)
  }
  const cx=x+w/2,cy=y+h*.47
  for(const a of [-1,1]){
    for(let i=0;i<5;i++) {
      const u=cx+a*(66-i*6),v=cy-18+i*7
      g.chain([[u,v],[u-a*5,v+4],[cx+a*20,v+4]],0xc78345,1,2)
      g.line(u,v,cx+a*18,v,0xffcd75)
    }
  }
  g.oval(cx,cy,29,29,0x1a141f)
  g.oval(cx,cy,27,27,vgrad(cy-27,cy+27,0xffd77e,0xba7536,0x4c231e))
  g.oval(cx,cy,24,24,0x201520)
  g.ring(cx,cy,21,21,0xfcc673)
  for(let i=0;i<24;i++)g.p(cx+sin(i*PI/12)*18,cy-cos(i*PI/12)*18,0xffcb64)
  g.oval(cx,cy-4,6,6,0xffb32e)
  g.poly([[cx,cy-7],[cx-6,cy+10],[cx+6,cy+10]],0xffb32e)
  g.glow(cx,cy,24,24,0xff740e,.55)
  g.rect(cx-29,cy+32,58,10,0x1b0f19)
  g.edge(cx-29,cy+32,58,10,0xb66b30)
  for(let i=-2;i<=2;i++)gem(g,cx+i*9,cy+37,2,0xc18a4f)
  band(g,[x-7,y-10],[x+w+7,y-10],8,oak,.93)
}

function clipboard(g,x,y) {
  g.rr(x-6,y-6,90,121,5,0x170e16)
  g.rr(x-4,y-5,86,117,4,wood(oak,.53,true))
  paper(g,x+2,y+3,72,100,.02,0xf2c37b)
  const p=paper(g,x,y+7,75,99,-.065,0xffdb87)
  g.rr(x+21,y-7,34,20,5,0x653920)
  g.rr(x+23,y-9,30,20,4,vgrad(y-9,y+11,0xf4a847,0x703620,0xe8a03a))
  g.rect(x+27,y-6,22,6,0x2b101a)
  nail(g,x+38,y-4,.9,2)
  g.line(...p(.21,.16),...p(.74,.16),0x88321e,1,3)
  g.chain([p(.1,.27),p(.88,.27),p(.88,.78),p(.1,.78)],0x893820,1,1,true)
  for(let i=1;i<=3;i++){
    const v=.26+i*.13
    g.line(...p(.09,v),...p(.88,v),0x893820)
    g.line(...p(.17,v-.06),...p(.38,v-.06),0x652016,.78)
    for(let j=0;j<4;j++) g.line(...p(.52+j*.08,v-.06),...p(.55+j*.08,v-.06),0x553021,.89)
  }
  g.line(...p(.45,.27),...p(.45,.78),0x893820)
  g.line(...p(.12,.87),...p(.48,.87),0x893820)
  g.ring(...p(.73,.84),10,10,0xc13419)
  g.ring(...p(.73,.84),8,8,0xc13419)
  gem(g,...p(.73,.84),4,0xc13419)
}

export function baggage() {
  const g=new Picture()
  const cx=392
  beams(g,cx,68,169)
  floorboards(g,cx,158,271)
  g.rect(0,59,W,230,wood(oak,.28))
  for(let i=-1;i<=8;i++)panel(g,24+87*i,64,86,202,.34)
  windowFrame(g,204,569,85,85,268,268,16)
  for(const x of [225,548]){
    g.rect(x,86,2,181,0x3c2024)
    g.rect(x+2,86,1,181,0xbf7e4d)
  }
  for(const y of [102,230,243]) {
    g.rect(205,y,364,3,0x351d21)
    g.rect(205,y,364,1,0xf49447)
  }
  g.rect(202,259,369,29,wood(oak,.27))
  band(g,[206,259],[567,259],15,metal,.46)
  for(const a of [186,575]) {
    band(g,[a,45],[a,302],22,oak,.86)
    for(let b=70;b<263;b+=24)nail(g,a+11,b,.85,2)
  }
  // Baggage shelves. Three claim tags share a brass hook under the lantern.
  for(const a of [-8,587]){
    g.rect(a,28,187,285,wood(oak,.18))
    g.rect(a+11,41,164,236,0x130c18)
    for(const u of [a+1,a+169])band(g,[u,33],[u,295],18,oak,.62)
    for(const v of [28,103,187,274])band(g,[a-5,v],[a+196,v],18,oak,.88)
  }
  trunk(g,-20,42,94,59,.82,midBrown)
  trunk(g,80,47,79,53,.73,green)
  trunk(g,3,122,152,63,1,claret)
  trunk(g,8,207,85,65,.73,teal)
  trunk(g,97,213,62,57,.7,oak)
  trunk(g,613,42,126,60,.62,oak)
  trunk(g,612,120,84,64,.85,oak)
  trunk(g,697,130,66,54,.97,teal)
  trunk(g,615,202,128,66,.71,claret,true)
  lantern(g,192,108,.98)
  lantern(g,580,108,.98)
  // The cargo lashings run through the two ceiling hooks.
  for(const s of [-1,1]){
    const a=387+s*128
    for(let i=0;i<3;i++){
      const p=[[a+i*4,31],[a+s*12,103+i*5],[a+s*47,171+i*5],[a+s*118,205+i*5]]
      g.curve(p,0x110f1b,1,4);g.curve(p,i===1?0x925127:0x5f3423,1,2)
    }
    g.ring(a,49,8,10,0xe09942,1,2)
  }
  g.glow(424,230,202,172,0xf75c1b,.26)
  crate(g,-30,286,210,107)
  crate(g,-14,186,169,117)
  crate(g,621,276,168,118)
  g.line(685,147,685,182,0xe4a762,1,2)
  nail(g,685,149,1,3)
  clipboard(g,647,184)
  g.glow(678,231,97,103,0xff9b27,.19)
  g.dark(363,340,182,49,0x110814,.98)
  locker(g,297,226)
  g.line(125,169,206,190,0x743b25,1,3)
  g.line(125,168,206,189,0xffc763)
  for(let i=0;i<3;i++){
    const x=142+i*26,y=195+i*5
    g.line(x,173+i*7,x,y,0xe4a96b)
    luggageTag(g,x,y,25,37,.32-i*.22,.95)
  }
  table(g,[[2,327],[237,319],[303,415],[-33,447]],124,359,oak,.6)
  balance(g,137,355)
  g.dark(592,389,181,72,shadow,.69)
  trunk(g,548,305,154,102,.88,claret,true)
  trunk(g,488,343,99,86,.77,teal)
  crate(g,716,307,138,123)
  g.dark(369,447,431,118,0x140c1d,.7)
  g.dark(23,67,205,130,0x090a1d,.58)
  g.dark(752,44,342,134,0x0b0c1c,.81)
  return finish(g)
}
const midBrown=[0x0d0912,0x34201a,0x5b281a,0x974519,0xe39149]
