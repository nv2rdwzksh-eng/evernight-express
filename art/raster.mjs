// Small colour and raster primitives used by the hand-placed scene artwork.
// This module runs only when regenerating the illustrations, never in the game.
import { deflateSync, crc32 } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'

export const W = 768, H = 448
export const {sin, cos, round, floor, ceil, max, min, abs, PI, sqrt, hypot, pow} = Math
export const clamp = a => a < 0 ? 0 : a > 1 ? 1 : a
export function random(seed=3) {
  let s = seed | 0
  return (a=0,b=1) => {
    s = (Math.imul(s,1664525)+1013904223) | 0
    return a+(b-a)*((s>>>0)/4294967296)
  }
}
export function noise(x,y,z=0) {
  let n = (Math.imul(x,1597334677)^Math.imul(y,3812015801)^z) | 0
  n = Math.imul(n ^ n >>> 16,0x7feb352d)
  n = Math.imul(n ^ n >>> 15,0x846ca68b)
  return ((n ^ n >>> 16) >>> 0) / 4294967296
}
const byte = a => a > 255 ? 255 : a < 0 ? 0 : (a+.5)|0
export const rgb = (r,g,b) => (byte(r)<<16)|(byte(g)<<8)|byte(b)
export const red = a => (a>>16)&255
export const green = a => (a>>8)&255
export const blue = a => a&255
export function mix(a,b,t) {
  t = clamp(t)
  const k = 1-t
  return rgb(red(a)*k+red(b)*t, green(a)*k+green(b)*t, blue(a)*k+blue(b)*t)
}
export const light = (a,b,t=1) => rgb(red(a)+red(b)*t,green(a)+green(b)*t,blue(a)+blue(b)*t)
export const tone = (a,v) => rgb(red(a)*v,green(a)*v,blue(a)*v)
export function ramp(colors,t) {
  const s = clamp(t)*(colors.length-1)
  const j = min(colors.length-2,s|0)
  return mix(colors[j], colors[j+1],s-j)
}
export const step = (a,n=8) => round(a*n)/n
export function hill(x,z=20,seed=8) {
  const p=floor(x/z),t=x/z-p
  return noise(p,seed)*(1-t)+noise(p+1,seed)*t
}
export function rolling(x,k,seed=2) {
  return hill(x,k,seed)*.54+hill(x,k/2,seed+14)*.24+hill(x,k/4,seed+63)*.13+hill(x,k/9,seed+39)*.065+hill(x,k/24,seed+49)*.025
}
export function quad(pts,u,v) {
  const [a,b,c,d] = pts
  return [(a[0]+(b[0]-a[0])*u)*(1-v)+(d[0]+(c[0]-d[0])*u)*v,
    (a[1]+(b[1]-a[1])*u)*(1-v)+(d[1]+(c[1]-d[1])*u)*v]
}
const ink = (color,x,y,i) => typeof color==='function' ? color(x,y,i) : color
export const vgrad = (y0,y1,...colors) => (_x,y) => ramp(colors,(y-y0)/(y1-y0))
export const hgrad = (x0,x1,...colors) => x => ramp(colors,(x-x0)/(x1-x0))
export const shadow = 0x080813
export const inkBlue = 0x0c0c1c
export const S = (v) => Math.sqrt(max(0,1-v*v))

export class Picture {
  constructor(w=W,h=H) {
    this.w=w; this.h=h
    this.pix=new Uint32Array(this.w*this.h)
  }
  get(x,y) {return this.pix[round(y)*this.w+round(x)]??0}
  p(x,y,c,a=1) {
    x=round(x);y=round(y)
    if(x<0 || x>=this.w || y<0 || y>=this.h || a<=0 || c==null) return
    const i=y*this.w+x
    if(a>=1) this.pix[i]=c|0xff000000
    else {
      const prev=this.pix[i], b=a+(prev>>>24)/255*(1-a)
      this.pix[i]=(round(b*255)<<24)|mix(prev,c,a/b)
    }
  }
  rgba(x,y,c,a) {
    if(x>=0 && x<this.w && y>=0 && y<this.h)
      this.pix[y*this.w+x]=(round(clamp(a)*255)<<24)|(c&0xffffff)
  }
  area(x0,y0,x1,y1,fn) {
    const bx=max(0,round(x0)), by=max(0,round(y0)), ex=min(this.w-1,round(x1)), ey=min(this.h-1,round(y1))
    for(let y=by;y<=ey;y++) for(let x=bx;x<=ex;x++) {
      const i=y*this.w+x,old=this.pix[i],color=fn(x,y,old&0xffffff,old>>>24)
      if(color!=null) this.pix[i]=color|0xff000000
    }
  }
  shade(fn) {this.area(0,0,this.w-1,this.h-1,fn)}
  rect(x,y,w,h,c,a=1) {
    const x1=max(0,round(x)), x2=min(this.w,round(x+w))
    const y1=max(0,round(y)), y2=min(this.h,round(y+h))
    if(x1>=x2 || y1>=y2) return
    if(typeof c!=='function' && a>=1) {
      for(let j=y1;j<y2;j++) this.pix.fill(c|0xff000000,j*this.w+x1,j*this.w+x2)
    } else {
      for(let j=y1;j<y2;j++) for(let i=x1;i<x2;i++) this.p(i,j,ink(c,i,j),a)
    }
  }
  rr(x,y,w,h,r,c,a=1) {
    r=min(r,w/2,h/2)
    for(let j=0;j<h;j++) {
      const d=max(r-j-.5,r+j-h+.5,0), inset=round(r-sqrt(r*r-d*d))
      this.rect(x+inset,y+j,w-inset*2,1,c,a)
    }
  }
  edge(x,y,w,h,c,a=1) {
    this.rect(x,y,w,1,c,a);this.rect(x,y+h-1,w,1,c,a)
    this.rect(x,y,1,h,c,a);this.rect(x+w-1,y,1,h,c,a)
  }
  line(x0,y0,x1,y1,c,a=1,size=1) {
    const n=max(1,round(max(abs(x1-x0),abs(y1-y0))))
    for(let i=0;i<=n;i++) {
      const t=i/n,x=round(x0+(x1-x0)*t),y=round(y0+(y1-y0)*t)
      const color=ink(c,x,y,t)
      if(size===1) this.p(x,y,color,a)
      else if(size===2) this.rect(x,y,2,2,color,a)
      else this.oval(x,y,size/2-.25,size/2-.25,color,a)
    }
  }
  chain(p,c,a=1,size=1,close=false) {
    for(let j=0;j<p.length-1;j++) this.line(...p[j],...p[j+1],c,a,size)
    if(close) this.line(...p.at(-1),...p[0],c,a,size)
  }
  curve(p,c,a=1,size=1) {
    const pts=[]
    for(let i=0;i<=60;i++) {
      const t=i/60,m=1-t
      pts.push([0,1].map(k=>m*m*m*p[0][k]+3*m*m*t*p[1][k]+3*m*t*t*p[2][k]+t*t*t*p[3][k]))
    }
    this.chain(pts,c,a,size)
  }
  poly(pts,c,a=1) {
    const ys=pts.map(p=>p[1]),y0=max(0,ceil(min(...ys))),y1=min(this.h-1,floor(max(...ys)))
    for(let y=y0;y<=y1;y++) {
      const xs=[]
      for(let i=0;i<pts.length;i++) {
        const [u,v]=pts[i],[x1,y1]=pts[(i+1)%pts.length]
        if((v<=y&&y1>y)||(v>y&&y1<=y)) xs.push(u+(x1-u)*(y-v)/(y1-v))
      }
      xs.sort((a,b)=>a-b)
      for(let i=0;i<xs.length-1;i+=2) {
        const x0=ceil(xs[i])
        this.rect(x0,y,floor(xs[i+1])-x0+1,1,c,a)
      }
    }
  }
  oval(cx,cy,w,h,c,a=1) {
    if(h<=0 || w<=0) {this.p(cx,cy,ink(c,round(cx),round(cy)),a);return}
    for(let y=max(0,ceil(cy-h));y<=min(this.h-1,floor(cy+h));y++) {
      const r=w*S((y-cy)/h),x=ceil(cx-r)
      this.rect(x,y,floor(cx+r)-x+1,1,c,a)
    }
  }
  arc(cx,cy,w,h,from,to,c,a=1,size=1) {
    const n=max(1,ceil(max(w,h)*abs(to-from)*1.3))
    let x0,y0
    for(let i=0;i<=n;i++) {
      const t=(to-from)*i/n+from,x=round(cx+w*cos(t)),y=round(cy+h*sin(t))
      if(x===x0&&y===y0) continue
      x0=x;y0=y
      if(size===1) this.p(x,y,ink(c,x,y),a)
      else this.rect(x,y,size,size,ink(c,x,y),a)
    }
  }
  ring(cx,cy,w,h,c,a=1,size=1) {this.arc(cx,cy,w,h,0,2*PI,c,a,size)}
  glow(cx,cy,w,h,c,strength=1,falloff=2) {
    this.area(cx-w,cy-h,cx+w,cy+h,(x,y,old,alpha)=>{
      if(!alpha) return
      const r=1-((x-cx)/w)**2-((y-cy)/h)**2
      if(r<=0) return
      const col=light(old,c,pow(r,falloff)*strength)
      if(alpha===255) return col
      this.rgba(x,y,col,alpha/255)
    })
  }
  dark(cx,cy,w,h,c=shadow,strength=.9,falloff=2) {
    this.area(cx-w,cy-h,cx+w,cy+h,(x,y,old,alpha)=>{
      if(!alpha) return
      const r=1-((x-cx)/w)**2-((y-cy)/h)**2
      if(r>0) return mix(old,c,pow(r,falloff)*strength)
    })
  }
  stamp(pic,x,y,flip=false,scale=1,alpha=1) {
    for(let j=0;j<pic.h;j++) for(let i=0;i<pic.w;i++) {
      const c=pic.pix[j*pic.w+i]
      if(!c) continue
      const X=x+(flip?pic.w-1-i:i)*scale,Y=y+j*scale
      if(scale===1) this.p(X,Y,c,alpha*(c>>>24)/255)
      else this.rect(X,Y,scale,scale,c,alpha*(c>>>24)/255)
    }
  }
  save(path) {
    // Standard PNG chunks with a horizontal predictor. No third-party build steps.
    const data=Buffer.alloc((1+this.w*4)*this.h)
    let off=0
    for(let y=0;y<this.h;y++) {
      data[off++]=1
      let prev=0
      for(let x=0;x<this.w;x++) {
        const c=this.pix[y*this.w+x]
        data[off++]=red(c)-red(prev)
        data[off++]=green(c)-green(prev)
        data[off++]=blue(c)-blue(prev)
        data[off++]=(c>>>24)-(prev>>>24)
        prev=c
      }
    }
    const chunk=(type,value)=>{
      const b=Buffer.alloc(12+value.length)
      b.writeUInt32BE(value.length)
      b.write(type,4)
      value.copy(b,8)
      b.writeUInt32BE(crc32(b.subarray(4,b.length-4)),b.length-4)
      return b
    }
    const header=Buffer.alloc(13)
    header.writeUInt32BE(this.w);header.writeUInt32BE(this.h,4)
    header[8]=8;header[9]=6
    const layer = basename(path,'.png')
    const origin = ['winter','pines'].includes(layer) ? 'landscape' :
      ['dunes','sand','glacier','humid','ocean','aurora'].includes(layer) ? 'horizons' : layer
    const credit = 'Original procedural pixel art for Evernight Express. Source art/build.mjs and art/' +
      origin + '.mjs. Layer ' + layer + '.png. Rebuild via npm run art.'
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,Buffer.concat([
      Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),
      chunk('tEXt',Buffer.from('Source\0Evernight Express | Original procedural illustration, art/*.mjs')),
      chunk('tEXt',Buffer.from('impeccable:prompt\0'+credit)),
      chunk('IDAT',deflateSync(data,{level:9})),chunk('IEND',Buffer.alloc(0))
    ]))
  }
}