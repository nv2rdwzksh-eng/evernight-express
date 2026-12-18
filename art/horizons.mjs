import { Picture, W, H, PI, sin, cos, abs, pow, round, clamp, step, ramp, random, noise, rolling, hill, vgrad, mix, light } from './raster.mjs'
import { moon, stars, clouds, pine } from './landscape.mjs'

export function dunes(){
  const g=new Picture(),r=random(725)
  g.rect(0,0,W,H,vgrad(0,255,0x0b0b23,0x342054,0x844067,0xe97855,0xffbc60))
  stars(g,196,33)
  clouds(g,132,9,[0x74325f,0x9c475b,0xf9976b],.52)
  // The corona remains just above the drifting dunes.
  g.glow(440,152,165,165,0xf45325,.49)
  g.glow(440,152,70,71,0xfc8a26,.89)
  g.oval(440,152,35,35,0xff9c43)
  g.oval(440,152,34,34,0xffe981)
  g.oval(441,151,32,32,vgrad(119,185,0x48234a,0x88324c))
  g.arc(440,152,35,35,0,PI*.84,0xffefc2)
  g.glow(417,178,21,21,0xff9c21,.65)
  clouds(g,187,133,[0xb44944,0xea6544,0xffb646],.6)
  for(let i=0;i<6;i++){
    const base=201+18*i,amplitude=12+i*4
    const col1=[0xbb5750,0xd3754d,0x9b3840,0x621e35,0x391732,0x21172b][i]
    const col2=[0xa34955,0xe58e58,0xdf5a41,0xab3030,0x572238,0x35142c][i]
    let prev=0
    for(let x=0;x<W;x++){
      const y=base+sin(x/(49+i*4)+i*17)*amplitude+sin(x/(23+i*3)+i*89)*amplitude*.28
      const c=mix(col1,col2,step((prev-y)*2+.56,6))
      g.rect(x,y,1,H-y,(_x,a)=>mix(light(c,0x481a04,clamp(1-(a-y)/3)),col1,clamp((a-y)/26)+noise(x,a)*.08))
      g.p(x,y,light(c,0x552706))
      prev=y
    }
    if(i===0) {
      for(let j=0;j<45;j++){
        const x=round(r(220,346)),y=206-round(r(2,18)),w=r(3,11)
        g.rect(x,y,w,36,0x743045);g.rect(x,y,w,1,0xff994b)
        if(r()>.6)g.oval(x+w*.5,y,w*.45,w*.55,0x803144)
        for(let a=0;a<5;a++)g.p(x+r(1,w-1),y+r(1,7),0xffdd62)
      }
      for(const x of [244,305,317]){
        g.rect(x,167,5,42,0x652c45)
        g.oval(x+2,168,4,7,0x6a2942);g.rect(x+2,151,1,14,0x67263f)
        g.rect(x-1,172,7,1,0xffb54e)
      }
    }
  }
  return g
}
export function sand(){
  const g=new Picture(W,325),r=random(457)
  for(let i=0;i<27;i++){
    const x=round(r(7,W-10)),y=284+r(-12,8)
    g.rect(x,y,2,34,0x21162d)
    for(let j=0;j<13;j++)g.line(x,y+12,x+r(-10,9),y+r(-18,4),0x432033)
  }
  for(let i=0;i<170;i++) {
    const x=r(0,W),y=r(211,305)
    g.rect(x,y,r(1,8),1,0xffb15d,r(.16,.64))
  }
  return g
}
export function glacier(){
  const g=new Picture()
  g.rect(0,0,W,H,vgrad(0,231,0x080e2b,0x221c57,0x47448b,0x86acd9,0xcdeeff))
  stars(g,202,26)
  moon(g,531,128,29,[0xfffdef,0xa3c4ea,0x8c9bde,0x8687ff])
  clouds(g,172,53,[0x51569a,0x6c6ea9,0xb1c4f7],.71)
  for(let i=0;i<5;i++){
    const p=[0x595d95,0x434f84,0x283970,0x192752,0x0e1839][i]
    const l=[0xcbd4fd,0xb4dbfc,0x86c3ee,0x498bd6,0x29498b][i]
    const edge=x=>189+i*18-(rolling(x,43+i*5,i+3)-.4)*83+cos(x/57+i)*14
    for(let x=0;x<W;x++){
      const b=round(edge(x))
      g.rect(x,b,1,H-b,(u,v)=>{
        const d=v-b,m=x-d*.22,n=rolling(m,7,i*513)
        const side=step(.55+(edge(m+3)-edge(m-3))*.04+.36*(n-.5),6)
        const cap=1-clamp((d-2)/26)
        return mix(p,l,step(cap*(.28+.5*side)+side*.38+.13*n,7))
      })
      g.p(x,b,l)
    }
  }
  for(let i=0;i<38;i++) {
    const x=13+i*20
    pine(g,x,286,49+noise(i,2)*37,0x0a1738,0x335297,0x7dacdb,19)
  }
  return g
}

export function humid(){
  const g=new Picture()
  g.rect(0,0,W,H,vgrad(0,248,0x071930,0x103252,0x176275,0x49968e,0x819d74))
  moon(g,362,98,24,[0xd2ebcb,0x97d6c2,0x69bdbe,0x6fa8ae])
  clouds(g,109,172,[0x103753,0x175775,0x307684],.73)
  for(let i=0;i<4;i++){
    const color=[0x185365,0x103948,0x0d333c,0x0b222e][i]
    for(let x=0;x<W;x++) {
      const d=133+i*35+cos(x/51+i*2)*31+sin(x/18+i*2)*11+rolling(x,33,i)*26
      g.rect(x,d,1,H-d,color)
      if(x%5===0)g.oval(x,d,9,noise(x,i)*10+3,color)
      if(x%7===0) {
        const h=8+noise(x,i*6)*43
        g.line(x,d+6,x+4,d-h,color,1,2)
        for(let a=0;a<14;a++) {
          const angle=a/7*PI,r=12+noise(x,a)*12
          g.curve([[x+4,d-h],[x+r*.62*cos(angle),d-h-13],[x+r*cos(angle),d-h-10],[x+r*cos(angle),d-h+sin(angle)*11]],color,1,2)
        }
      }
    }
    g.glow(350,168+46*i,288,54,0x288583,.32)
  }
  return g
}

export function ocean(){
  const g=new Picture(),r=random(283)
  g.rect(0,0,W,H,vgrad(0,223,0x0c0f29,0x18183f,0x343970,0x574570,0xbb6678,0xf49a77))
  stars(g,186,38)
  clouds(g,126,72,[0x282a57,0x292959,0x635582],.94)
  clouds(g,164,120,[0x3d3461,0x443762,0xcb6381],.85)
  moon(g,498,162,27,[0xfff8cb,0xffc0ac,0xde838d,0xfd9878])
  clouds(g,184,82,[0xaa5871,0x8b456b,0xe08b82],.76)
  for(let x=0;x<W;x++) {
    const y=round(215+rolling(x,52,91)*18)
    g.rect(x,y,1,270-y,0x443051)
  }
  g.poly([[120,227],[191,198],[262,227]],0x221f43)
  const cx=206
  g.poly([[cx-9,217],[cx-5,159],[cx+5,159],[cx+9,217]],vgrad(159,218,0xffc699,0x824254,0x42284d,0x302146))
  g.rect(cx-7,171,14,9,0x602142);g.rect(cx-7,193,14,8,0x4a1a34)
  g.rect(cx-10,156,20,4,0x211932)
  g.rect(cx-6,142,12,15,0x2c2136);g.rect(cx-4,144,8,11,0xffdb7c)
  g.poly([[cx-11,142],[cx,131],[cx+11,142]],0x1e1834)
  g.line(cx,124,cx,136,0x161323)
  g.poly([[cx,148],[cx+226,93],[cx+226,135]],0xffdd96,.17)
  g.glow(cx,148,37,33,0xff9f3b,.87)
  for(let y=225;y<340;y++){
    const c=ramp([0x773858,0x2b2963,0x1b204a,0x161d3b],(y-224)/78)
    for(let x=0;x<W;x++){
      const t=abs(x-498)/(8+(y-225)*.84)
      g.p(x,y,mix(c,0xff9f65,(.1+clamp(1.2-t))*.79*noise(round(x/7),y)))
    }
    for(let i=0;i<57;i++) {
      const x=r(0,W)
      g.rect(x,y,r(1,13),1,r()>.36?0x231a43:0x5375af,r(.16,.72))
    }
  }
  return g
}
export function aurora(){
  const g=new Picture(),r=random(33)
  g.rect(0,0,W,H,vgrad(0,230,0x060922,0x151342,0x263079,0x2e72a3,0x74c1c1))
  stars(g,255,837)
  const colors=[0x3684ed,0x3cceb1,0x22ffa5]
  for(let i=0;i<3;i++) {
    for(let x=0;x<W;x++){
      const v=x/52+i*1.65,arc=144+sin(v)*26+sin(v*2.1)*13-12*i+sin(x/13)*3
      const a=.23+.42*pow(abs(sin(v*.9)),3)+.24*hill(x,3,57)
      const f=.54+.42*abs(cos(v*.41))
      for(let y=arc;y>arc-136;y--){
        const l=(arc-y)/136
        const k=(1-l)**2.35*clamp(l*21)
        const c=mix(colors[i],0x712eac,l*.91)
        const b=round(y)
        if(b>=0)g.p(x,b,light(g.get(x,b),c,k*a*f))
      }
    }
  }
  for(let i=0;i<450;i++) {
    const x=r(0,W),y=74+sin(x/162)*52+r(-36,32)
    g.p(x,y,0xe6fbff,r(.12,.92))
  }
  for(let x=0;x<W;x++){
    const y=round(218-rolling(x,54,27)*48+sin(x/87)*17)
    g.rect(x,y,1,H-y,0x10214b)
    g.rect(x,y,1,7+noise(x,85)*9,vgrad(y,y+14,0x3763a1,0x122655))
    if(x%3===0)pine(g,x,255,22+r(0,33),0x0a163b,0x163163,0x355888)
  }
  return g
}
