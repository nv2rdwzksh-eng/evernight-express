import { Picture, PI, abs, sin, cos, round, noise, ramp, step, shadow } from './raster.mjs'
import { oak, teal, claret, metal, wood, band, panel, clock, carpet, door, seat, curtain, lantern, windowFrame, beams, floorboards, finish, nail, gem, brass, gold } from './millwork.mjs'
import { trunk, token, teacup, deskLamp, table, book, validator } from './objects.mjs'

export function observation(){
  const g=new Picture()
  const cx=493
  beams(g,cx,74,85)
  floorboards(g,cx,183,260)
  carpet(g,cx,183,266,50)
  g.rect(420,77,160,187,wood(oak,.38))
  g.rect(414,77,22,186,wood(oak,.42))
  g.rect(580,71,25,198,wood(oak,.48))
  for(const a of [413,550]){
    panel(g,a,88,35,80,.39)
    panel(g,a,169,35,93,.34)
    band(g,[a-1,81],[a-1,263],9,oak,.75)
  }
  door(g,cx,110,264,86)
  g.glow(cx,219,72,151,0xee5612,.11)
  g.dark(cx,67,96,54,shadow,.38)
  for(const s of [-1,1]) {
    const x=cx+s*31
    g.line(cx,84,x+s*25,84,0x58272a,1,5)
    g.line(cx,85,x+s*25,85,brass)
    g.line(cx,88,x+s*20,88,0x966234)
    gem(g,x+s*18,85,3,0xc77e3c)
    g.curve([[x,92],[x+s*5,83],[x+s*7,104],[x+s*24,88]],0x995328)
  }
  clock(g,cx,82,22,23,47,.99)
  for(let i=0;i<4;i++) {
    panel(g,7+i*104,199,100,135,.38)
    panel(g,592+i*58,178,58,131,.32)
  }
  for(let a=0;a<7;a++) g.line(0,20+a*4,422,95+a*2,a%3===0?0x885331:0x190f19)
  windowFrame(g,10,333,45,91,282,225,13)
  windowFrame(g,365,415,99,111,221,212,8)
  windowFrame(g,596,781,111,54,215,259,10)
  g.line(25,45,311,88,0xffbd60,.74)
  g.line(9,39,339,90,0xb68454,.7)
  band(g,[331,83],[331,243],25,oak,.56)
  band(g,[412,93],[412,257],14,oak,.71)
  band(g,[578,78],[578,270],17,oak,.73)
  band(g,[0,12],[424,94],14,metal,.5)
  curtain(g,9,34,304,73,1,teal,1.18)
  curtain(g,328,89,261,61,-1,teal,1.16)
  curtain(g,362,97,263,26,1,teal,.85)
  curtain(g,414,112,249,22,-1,teal,.84)
  curtain(g,595,109,270,39,1,teal,.92)
  curtain(g,759,56,298,76,-1,teal,1)
  for(const [a,b] of [[0,40],[333,96],[595,92],[752,52]])nail(g,a,b,1,4)
  // Luggage shelf, brass rail and the stacked leather cases.
  g.poly([[565,78],[767,4],[767,85],[592,110]],wood(oak,.18))
  trunk(g,648,5,107,71,.54,oak)
  trunk(g,582,44,76,45,.68,claret)
  trunk(g,749,-2,82,79,.36,teal)
  for(let i=0;i<5;i++){
    const a=587+i*48,b=95-i*5
    g.line(a,b-10,a+10,b+6,0x603423,1,3)
    g.line(a,b-10,a+10,b+6,0xe3a24c)
  }
  band(g,[576,92],[767,68],16,oak,.93)
  band(g,[584,87],[767,63],5,metal,.88)
  for(let i=0;i<24;i++) {
    const a=589+i*8,b=88-i
    g.line(a,b+13,a+5,b+23,0x0c0c16,1,2)
    g.line(a,b+12,a+5,b+20,0xad683d,.59)
  }
  g.line(594,108,767,87,0x301921,1,3)
  g.line(594,108,767,87,0xc07836)
  const lightX=348
  lantern(g,lightX,140,1.15)
  lantern(g,584,127,.75)
  g.glow(431,183,85,109,0xfd6312,.19)
  g.glow(493,91,77,70,0xff7a25,.16)
  g.glow(583,180,128,182,0xef5618,.12)
  // Carriage console set into the pillar.
  panel(g,541,150,59,117,.44)
  band(g,[542,150],[542,269],6,metal,.56)
  band(g,[596,150],[596,267],5,metal,.56)
  validator(g,567,205)
  // Reflections and shadows in the runner.
  g.dark(409,342,78,118,shadow,.89)
  g.dark(606,368,79,164,shadow,.78)
  g.glow(493,286,22,51,0xff7025,.22)
  for(let i=0;i<32;i++){
    const x=484+sin(i*71)*13,y=269+(i*19%59)
    g.rect(x,y,1+i%10,1,0xffba64,(1-i/35)*.16)
  }
  // Upholstery and bag opposite the unclaimed cup.
  seat(g,198,206,215,97,claret,1.02)
  g.dark(369,289,111,91,0x101124,.59)
  g.glow(229,221,84,71,0xfc5b1a,.18)
  scarf(g,352,202)
  seat(g,612,206,205,111,claret,.88)
  g.dark(663,304,111,58,0x0c0d1c,.78)
  trunk(g,621,223,132,88,1.04,oak,true)
  g.glow(644,256,101,108,0xff6320,.12)
  g.dark(713,379,144,114,0x141020,.8)
  // Right front partition recedes into the aisle.
  const rp=[[611,318],[817,321],[818,389],[557,405]]
  table(g,rp,688,345,oak,.26)
  book(g,646,334,77,47,-.115,0x124040)
  g.glow(673,343,67,47,0xff8f28,.14)
  for(const a of [731,732,733,734])g.line(a,373,a+10,335,a===732?gold:0x37201d)
  g.line(733,376,736,366,0xffa449)
  nail(g,743,335,1,2)
  g.dark(493,407,240,143,0x090b16,.49)
  table(g,[[-14,278],[297,284],[393,389],[-21,425]],127,304)
  // A small stack of books catches light at the very edge of the booth.
  book(g,12,363,113,71,-.11,0x2c242d)
  book(g,4,351,100,67,-.07,0x602021)
  deskLamp(g,102,304,1.11)
  teacup(g,190,312,1.1)
  token(g,218,326,89,36,-.16)
  g.glow(265,342,112,54,0xffb737,.14)
  g.dark(402,362,120,72,0x121327,.41)
  g.dark(743,419,268,106,0x0c0f23,.8)
  g.dark(0,423,253,146,0x0c1024,.7)
  g.dark(44,29,348,96,0x070f26,.66)
  g.dark(704,17,311,105,0x0b1223,.61)
  g.dark(475,0,137,86,0x070f24,.45)
  g.glow(194,280,110,72,0xff8b23,.085)
  return finish(g)
}

function scarf(g,x,y) {
  // Woollen scarf left across the empty seat.
  const palette=[0x0d1022,0x143142,0x256567,0x36978a,0x7dc0a2]
  for(let j=0;j<=109;j++){
    const offset=sin(j*.035)*6-j*.12, w=round(29+sin(j*.081)*2+j*.036)
    const left=x+offset-w/2
    for(let i=0;i<w;i++){
      const v=i/w,xx=round(left+i),yy=y+j+v*5-sin(v*PI)*3
      const t=j-v*5
      if(j>99 && (i%3===0 || j>104+noise(i,1)*5)) continue
      const l=.21+.21*abs(sin(v*7+j*.011))+.21*cos(2+v*18+j*.019)+.2*(1-j/115)+.08*noise(i,j)
      let c=ramp(palette,step(l,32))
      if(v<.05||v>.96||abs(t-83)<1.4||abs(t-89)<3||abs(t-95)<1)c=ramp(metal,.2+.65*l)
      if(t>97)c=ramp(palette,.24+noise(i,4)*.19)
      if(i>w-6)g.p(xx+5,yy+1,shadow,.72)
      g.p(xx,yy,c)
    }
  }
  for(let j=0;j<9;j++){
    g.line(x-19+j*.7,y+2+j,x-10+j*.4,y-4+j,0x143340)
    g.line(x-13,y-2+j,x+11-j*.18,y-2+j,ramp(palette,.31+.32*sin(PI*j/9)))
  }
}
