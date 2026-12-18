import { Picture, W, PI, sin, cos, round, noise, random, ramp, step, vgrad, hgrad } from './raster.mjs'
import { oak, teal, metal, green, wood, band, carpet, lantern, windowFrame, floorboards, finish, nail, gem, brass, ivory } from './millwork.mjs'
import { table, book, paper } from './objects.mjs'

const fern=[0x050f1c,0x092327,0x0c3931,0x196343,0x2e8951,0x61ba59,0xace678]
const lime=[0x0a1d23,0x133831,0x245638,0x477c35,0x79a643,0xadcd56,0xeeef8b]
const blueleaf=[0x07101e,0x0b2330,0x0d3b41,0x115a56,0x1a7d73,0x31a889,0x68d9a2]
const fruit=[0x611436,0xa72642,0xe33e52,0xff754f,0xffb067,0xffd38b]
const orchid=[0x3a1142,0x822c6e,0xbf4a86,0xf87e99,0xffbeaf,0xffefc3]
const sun=[0x96372a,0xe06417,0xff9935,0xffda57,0xfff092,0xfff8c3]
export function leaf(g,x,y,a,len,w,bend,level,pal=fern,split=false){
  const pos=(t,s=0)=>[x+len*t*cos(a)-sin(a)*(sin(t*PI)*bend+s), y+len*t*sin(a)+cos(a)*(sin(t*PI)*bend+s)]
  const n=round(len*1.7)
  for(let j=0;j<=n;j++){
    const t=j/n,wd=(sin(t*PI)**.8)*w*(1.33-.7*t)
    for(const side of [-1,1]){
      const l=level*(.8+.21*sin(a*2.5+.4)+side*cos(a-.36)*.2)
      const val=l*(.52+.29*t+.1*cos(t*17))+.05*noise(j,7)
      const k=split&&t>.22&&(round(t*len)%8===1)?.42:1
      g.line(...pos(t),...pos(t,wd*side*k),ramp(pal,step(val,20)))
    }
  }
  if(w<4)return
  for(let i=1;i<7;i++){
    const t=i*.122,wd=sin(t*PI)*w
    for(const s of [-1,1])g.line(...pos(t-.045),...pos(t+.07,s*.78*wd),ramp(pal,level*.94),.39)
  }
  g.line(...pos(0),...pos(.02),ramp(pal,level*.88))
  g.curve([pos(0),pos(.3,bend*.43),pos(.66,bend*.43),pos(1)],ramp(pal,.96*level),.82)
}

function cluster(g,x,y,z,seed,brightness=1,bearing=-PI/2,n=20){
  const r=random(seed)
  for(let j=0;j<n;j++){
    const a=bearing+r(-1.62,1.62),k=z*r(.54,1.17)*(1-j/n*.64)
    const pal=[fern,blueleaf,fern,lime][round(r(0,3))]
    leaf(g,x+r(-12,12),y,a,k,r(.09,.31)*k,k*r(-.25,.25),r(.52,1)*brightness,pal,k>51&&r()>.58)
  }
}

function flower(g,x,y,k,pal=orchid,petals=6){
  const r=random(round(x*89+y))
  for(let i=0;i<petals;i++) {
    const a=i*PI*2/petals-.33
    leaf(g,x,y,a,k*r(.78,1.28),k*.36,k*.11,.93,pal)
  }
  g.oval(x,y,k*.24,k*.24,0xffc840);g.oval(x-1,y-1,k*.13,k*.12,0xffffaa)
  g.glow(x,y,k,k,0xff6932,.43)
}

function vine(g,x,y,h,d,n,seed=43) {
  const r=random(seed)
  let px=x,py=y
  for(let i=1;i<=n;i++) {
    const t=i/n,f=x+d*t+sin(t*9)*12,b=y+t*h
    g.line(px,py,f,b,0x0a2529,1,2);g.line(px,py,f,b,0x559142)
    if(i%2===0)leaf(g,f,b,r(.3,.91),r(10,24),r(4,9),r(-8,8),.81,fern)
    else leaf(g,f,b,PI-r(.3,.91),r(11,21),r(4,8),r(-6,6),.91,blueleaf)
    if(r()>.85)flower(g,f,b,r(5,10),i%2===0?fruit:orchid,5)
    px=f;py=b
  }
}

function gauge(g,cx,cy,r,value) {
  g.oval(cx,cy+3,r+3,r+3,0x110d1c)
  g.oval(cx,cy,r+2,r+2,vgrad(cy-r,cy+r,0xffd379,0x7a321e,0xba6d36))
  g.oval(cx,cy,r,r,0x2d181d)
  g.oval(cx,cy,r-3,r-3,vgrad(cy-r,cy+r,0xffb558,0xffdd94,0xb7753c))
  for(let i=-7;i<=7;i++){
    const a=i/10*PI
    g.line(cx+sin(a)*(r-5),cy-cos(a)*(r-5),cx+sin(a)*(r-(i%2===0?9:7)),cy-cos(a)*(r-(i%2===0?9:7)),0x562522)
  }
  g.line(cx,cy,cx+sin(value)*(r-7),cy-cos(value)*(r-7),0xb8171a,1,2)
  nail(g,cx,cy,.9,2)
}

function valve(g,x,y,r){
  for(let i=0;i<6;i++) {
    const t=i*PI/3
    g.line(x,y,x+cos(t)*r,y+sin(t)*r,0x57222a,1,5)
    g.line(x-1,y-1,x-1+cos(t)*r,y-1+sin(t)*r,0xd3552c,1,2)
  }
  for(let i=3;i>=-2;i--) g.ring(x,y,r+i,r+i,[0x551623,0x901822,0xbf352a,0xf17535,0x9b2629,0x330f20][i+2])
  g.oval(x,y,10,10,0x4b1721);nail(g,x,y,.95,6)
  g.ring(x,y,7,7,0xc75a21)
}

function controls(g,x,y) {
  const pipes=[-48,0,48]
  for(const [i,u] of pipes.entries()) {
    const n=x+u
    g.rr(n-9,y-62,18,187,7,hgrad(n-9,n+9,0x431c20,0xd16b33,0xffbd5b,0xae5627,0x4c1f1a))
    for(let v=y-55;v<y+126;v+=23)band(g,[n-12,v],[n+12,v],6,metal,.89)
    gauge(g,n,y-49,21,(i-1)*1.41+.2)
  }
  g.rr(x-80,y-20,160,93,8,0x0a131c)
  g.rr(x-78,y-18,156,86,7,wood(teal,.36))
  g.edge(x-74,y-15,148,80,0xab7241)
  for(const u of pipes) {
    g.rect(x+u-13,y+35,26,15,0x140f1a)
    g.edge(x+u-13,y+35,26,15,0xbf8545)
    for(let i=-1;i<=1;i++)gem(g,x+u+i*6,y+42,2,i===0?0x9ac14e:0xea932a)
    valve(g,x+u,y+9,18)
  }
  band(g,[x-83,y+71],[x+83,y+71],7,metal,.82)
}

export function greenhouse(){
  const g=new Picture(),r=random(712)
  windowFrame(g,12,756,17,17,293,293,17)
  floorboards(g,380,197,281)
  carpet(g,380,196,286,47,teal)
  g.rect(0,275,W,16,wood(oak,.38,true))
  for(const a of [4,138,283,467,625,745]){
    band(g,[a,0],[a,294],13,teal,1)
    g.rect(a+2,0,1,290,brass)
    for(const y of [44,165,257])band(g,[a-4,y],[a+15,y],8,metal,.9)
  }
  for(const y of [35,171,265])band(g,[5,y],[758,y],9,teal,.91)
  for(const size of [180,282,370]){
    const h=60+size*.46
    for(let j=0;j<10;j++)g.arc(380,185+size*.12,size+j,h+j,PI,PI*2,ramp(metal,[.15,.16,.77,.37,.27,.39,.2,.11,.41,.14][j]))
  }
  for(let i=0;i<18;i++) {
    const x=i<9?r(16,245):r(522,748)
    vine(g,x,-4,round(r(65,196)),r(-57,57),round(r(8,19)),round(r(3,981)))
  }
  for(let i=0;i<12;i++){
    const x=i<6?i*57:486+(i-6)*53
    cluster(g,x,289,r(69,156),i*3,.82)
  }
  lantern(g,290,132,.83)
  lantern(g,472,132,.83)
  g.dark(395,310,155,81,0x0b1a20,.8)
  g.oval(381,344,84,15,0x0c1222)
  for(const x of [333,381,429]){
    g.oval(x,343,18,6,0x452326);g.oval(x,340,16,5,0xbc7230);g.oval(x,338,14,5,0x723522)
  }
  controls(g,381,216)
  // A glass cloche protecting one last flower.
  table(g,[[7,265],[228,269],[310,399],[-9,428]],146,318,oak,.44)
  g.oval(166,316,74,17,0x12161d)
  g.oval(166,311,73,16,vgrad(294,327,0x9b5925,0xffc24a,0x72352b))
  g.oval(166,308,68,14,0x262322)
  cluster(g,164,304,48,639,1)
  g.chain([[163,299],[170,273],[158,244],[164,224]],0x86c844,1,3)
  leaf(g,167,274,-.44,39,9,-4,1,lime)
  leaf(g,165,262,-2.82,40,12,3,.99,fern)
  flower(g,164,224,26,sun,9)
  g.glow(164,224,67,74,0xffb31f,.31)
  g.glow(164,224,32,35,0xff8820,.16)
  for(const a of [103,229]){
    g.rect(a,225,2,84,0xb4fbf6,.64);g.rect(a+2,225,2,78,0x40b7dd,.46)
  }
  g.arc(166,226,63,61,PI,2*PI,0xaffefa,.9)
  g.arc(166,226,61,59,PI,2*PI,0x9bc3e2,.62)
  g.arc(166,226,57,55,PI*1.1,PI*1.37,0xcefff7,.8,2)
  g.oval(166,166,14,4,0x97421c);nail(g,166,157,1,6)
  g.rect(110,230,4,45,0x9cefee,.59);g.rect(116,256,1,32,0xdefafa,.62)
  g.rect(215,236,6,19,0xa3ffef,.42)
  for(let i=0;i<78;i++){const x=r(115,217),y=r(203,302);g.p(x,y,ivory,r(.21,.87))}
  table(g,[[521,273],[770,283],[788,426],[456,384]],590,316,oak,.42)
  book(g,628,264,81,49,.09,0x783022)
  const log=paper(g,547,289,108,72,-.056,0xffde90)
  for(let j=0;j<7;j++)g.line(...log(.13,.16+j*.1),...log(.36+.17*cos(j*.78)+.27,.16+j*.1),0x743323)
  leaf(g,612,343,-.97,43,10,3,.88,green)
  g.line(536,346,560,285,0x33231d,1,4)
  g.line(536,346,560,285,0xffc645)
  g.glow(597,320,96,54,0xfc8122,.25)
  for(const [x,y,size,seed,dir] of [[4,325,161,32,-.69],[750,362,128,15,-1.72],[34,422,119,89,-.93],[712,457,169,3,-2.01]]){
    cluster(g,x,y,size,seed,.83,dir)
    for(let j=0;j<3;j++)flower(g,x+r(-25,43),y-j*38,r(10,21),j%2===1?fruit:orchid,6)
  }
  cluster(g,358,507,151,46,.48,-1.56,13)
  g.dark(359,416,348,112,0x061124,.65)
  g.dark(667,36,379,132,0x031925,.6)
  g.dark(18,28,282,103,0x071220,.72)
  return finish(g)
}
