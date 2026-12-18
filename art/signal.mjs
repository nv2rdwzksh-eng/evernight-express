import { Picture, W, PI, abs, round, max, sqrt, sin, cos, ramp, vgrad } from './raster.mjs'
import { metal, oak, teal, wood, brass, band, panel, gem, lantern, windowFrame, finish, nail } from './millwork.mjs'
import { paper, table } from './objects.mjs'

const navy=[0x080d1c,0x121630,0x222442,0x3a385c,0x54547c,0x8c7da6,0xc19cb4]
function toggle(g,x,y,on){
  g.rr(x-8,y-16,16,32,4,0x131022)
  g.edge(x-6,y-14,12,28,0x975331)
  g.rr(x-2,y-11,5,22,2,0x0b0915)
  const k=on?-7:7
  g.line(x,y,x,y+k-4,0xbd7942,1,3)
  g.oval(x,y+k,5,5,on?0x35ba8f:0xad2326)
  g.oval(x-1,y+k-2,2,1,on?0xc8ffd4:0xffdb6e)
  g.glow(x,y+k,19,20,on?0x46fac9:0xff3821,.15)
}
function dial(g,cx,cy,n){
  const p=[0xf7ae54,0x7bd6be,0xeb6950]
  g.oval(cx,cy,23,23,0x100f19)
  g.oval(cx,cy-1,21,21,vgrad(cy-21,cy+20,0xe3a348,0x693529,0xc8853e))
  g.oval(cx,cy-1,18,18,0x141227)
  g.arc(cx,cy-1,15,15,PI*.78,PI*2.22,p[n],.8)
  for(let j=0;j<12;j++){
    const a=PI*(.78+j*.13)
    g.line(cx+12*cos(a),cy+12*sin(a),cx+15*cos(a),cy+15*sin(a),p[n])
  }
  const a=PI*(1.1+n*.45)
  g.line(cx,cy-1,cx+13*cos(a),cy-1+13*sin(a),p[n],1,2)
  nail(g,cx,cy,1,2)
  g.glow(cx,cy,26,26,p[n],.15)
}

function dialTable(g,x,y,r){
  g.oval(x,y+12,r+5,r+5,0x090d1b)
  for(let i=0;i<15;i++)g.ring(x,y,r+i-10,r+i-10,ramp(metal,.38+.31*sin(i*.78)))
  g.oval(x,y,r-9,r-9,vgrad(y-r,y+r,0x131831,0x0c2136,0x25233e))
  for(let i=0;i<3;i++)g.ring(x,y,24+i*23,24+i*23,0x9b6735)
  for(let i=0;i<60;i++){
    const t=i*PI/30
    g.line(x+cos(t)*(r-12),y+sin(t)*(r-12),x+cos(t)*(r-(i%5===0?22:15)),y+sin(t)*(r-(i%5===0?22:15)),0xffd06c)
  }
  for(let i=0;i<8;i++) {
    const t=i*PI/4
    const p=(d,w=0)=>[x+cos(t)*d-sin(t)*w,y+sin(t)*d+cos(t)*w]
    const v=i%2===0?61:32
    g.poly([p(8,-8),p(v),p(8,8)],0x9b602e)
    g.poly([p(8,-8),p(v),p(0)],0xffc362)
    g.line(...p(9),...p(v),0x4b221e)
    g.oval(...p(47),4,4,0x191322)
    g.oval(...p(47),2,2,0xffce57)
  }
  g.ring(x,y,18,18,0x7c4b31,1,3);g.ring(x,y,20,20,0xffd271)
  g.oval(x,y,15,15,0x163e4d)
  g.oval(x,y,10,10,0x4ee3be)
  gem(g,x,y,5,0xffffb8,true,1.65)
  g.glow(x,y,39,39,0x48f9cb,.45)
}
function lever(g,x,y){
  g.oval(x,y+12,36,17,0x1e111c)
  g.oval(x,y+8,35,17,0xe99647)
  g.oval(x,y+6,27,15,0x341322)
  for(let j=0;j<5;j++)g.oval(x,y-j*5,26-j*3,14-j,vgrad(y-15-j*4,y+11-j*4,0xe1823d,0x6d3421,0x311520))
  for(let i=-4;i<=4;i++)g.line(x+i,y-19,x+i-19,y-82,ramp(metal,[.2,.3,.5,1,.69,.4,.31,.14,.09][i+4]))
  const a=x-19,b=y-79
  g.oval(a,b,19,18,0x2a1020)
  g.oval(a,b-2,17,16,vgrad(b-16,b+14,0xf0742d,0xc01520,0x631120))
  g.oval(a-6,b-9,5,3,0xffca60)
  g.glow(a,b,36,36,0xff350e,.19)
}
export function signals(){
  const g=new Picture()
  windowFrame(g,0,767,0,0,281,281,15)
  // Receding track and the two gantry signals seen through the front windscreen.
  for(let i=0;i<35;i++){
    const k=i*i*.12
    g.line(384-k*2,211+k,384+k*2,211+k,0x172039,1,i>18?3:1)
  }
  for(const s of [-1,1]){
    g.line(384,211,384+s*188,322,0x8a9dc5,1,3)
    g.line(384,211,384+s*171,322,0x142239,1,3)
    for(let i=0;i<5;i++) {
      const x=384+s*(59+i*i*17),y=218-i*i*4
      g.line(x,y+i*i*8,x,y-35,0x111627,1,2)
      g.line(x-8,y-18,x+8,y-18,0x111627,1,2)
      const light=s<0?0xf23a29:0x39eba9
      g.rr(x-5,y-40,11,19,4,0x0a1020)
      g.oval(x,y-34,3,3,light);g.glow(x,y-34,12,12,light,.64)
    }
  }
  const centers=[-42,50,92]
  for(const v of centers) {
    const rx=462-v,ry=352-v
    for(let y=0;y<287;y++){
      const w=round(rx*sqrt(max(0,1-((y-321)/ry)**2)))
      for(const s of [-1,1]){
        const x=384+s*w
        if(v===92) {
          if(s===1)g.rect(x,y,781-x,1,wood(navy,.28))
          else g.rect(0,y,x,1,wood(navy,.28))
        }
      }
    }
  }
  for(const v of centers) {
    for(let i=0;i<13;i++)g.arc(384,321,462-v+i,352-v+i,PI,PI*2,ramp(i===2||i===10?metal:navy,.24+.4*abs(cos(i/3))))
    for(let i=0;i<29;i++){
      const a=PI*(1+i/28)
      nail(g,384+(468-v)*cos(a),321+(358-v)*sin(a),.79,2)
    }
  }
  for(const s of [-1,1]){
    const a=384+s*223
    for(let i=0;i<16;i++)g.line(a+i,274,384+s*147+i,70,ramp(navy,.1+.37*abs(sin(i/3))))
    for(const j of [1,11])g.line(a+j,274,384+s*147+j,79,0xe29342)
    g.rect(s<0?0:726,136,42,189,wood(navy,.36))
    lantern(g,s<0?27:740,190,.89)
  }
  g.rect(0,265,W,183,wood(navy,.23,true))
  band(g,[0,263],[767,263],16,metal,.73)
  panel(g,-3,276,774,160,.39,navy)
  table(g,[[-18,304],[771,304],[810,443],[-12,443]],450,356,navy,.11)
  for(const s of [-1,1]){
    const a=384+s*255
    g.rr(a-112,248,224,77,13,wood(navy,.46))
    g.edge(a-106,254,212,64,brass)
    for(let j=-1;j<=1;j++)dial(g,a+j*62,285,j+1)
    for(let j=-3;j<=3;j++)toggle(g,a+j*27,354,(j+s)%3===0)
  }
  g.rr(234,223,301,188,17,0x151527)
  g.rr(238,227,293,177,15,wood(oak,.36))
  g.rr(242,231,285,170,11,wood(teal,.32,true))
  for(let i=0;i<9;i++) {
    g.rect(253,251+i*13,29,5,0x090e1c)
    g.rect(488,251+i*13,29,5,0x090e1c)
  }
  dialTable(g,384,300,94)
  lever(g,586,340)
  const p=paper(g,97,329,136,56,-.06,0xffda96)
  for(let i=0;i<6;i++) {
    for(let j=0;j<14;j++) {
      const t=sin(i*51+j*34)
      if(t<-.52)continue
      const u=.07+j*.061,v=.14+i*.13
      g.line(...p(u,v),...p(u+(t>.6?.019:.043),v),0x5f241a,1,2)
    }
  }
  g.glow(154,358,105,83,0xfe9021,.2)
  g.dark(390,435,446,85,0x080f21,.84)
  g.dark(375,8,475,78,0x081122,.75)
  return finish(g)
}
