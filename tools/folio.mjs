// Render the manuscript, the actual game artwork and the pacing budget as an offline reading copy.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { cars } from '../src/model.ts'
import { pacing } from '../docs/pacing.mjs'

const read = path => readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const inline = s => esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
const text = read('docs/完整设计.md').trim()
const [opening,...chapters] = text.split(/^## /m)
const [title,deck] = opening.replace(/^# /,'').trim().split('\n\n')
const ids = ['scope','places','intro','open','pace','world','people','chronology','story','motifs','puzzles']
const names = chapters.map(c => c.split('\n')[0])
assert.equal(names.length, ids.length)
assert.equal(names[4],'通关时长与难度')
assert.equal(names.at(-1),'八道主线题与两次短选择')
const image = name => 'url(data:image/png;base64,'+readFileSync('public/art/'+name+'.png').toString('base64')+')'
const layers = cars.map(c => '--'+c.id+':'+image(c.id)+','+image(c.sky)).join(';\n')
const crest = read('src/Icons.tsx').match(/<svg className="train-mark"[\s\S]*?<\/svg>/)[0]
  .replace('className','class').replaceAll('strokeWidth','stroke-width').replace('strokeLinejoin','stroke-linejoin')
const number = i => String(i+1).padStart(2,'0')
const nav = names.map((name,i) =>
  `<a href="#${ids[i]}"><small>${number(i)}</small>${i===10?'谜题与短分支':name}</a>`).join('')
const sums = rows => [2,3,4,5,6,7].map(k => rows.reduce((s,r)=>s+r[k],0))
const [low,time,high,...budget] = sums(pacing)
const demo = sums(pacing.slice(0,3))
assert(text.includes(`完整主线 ${low}–${high} 分钟，典型路线约 ${time} 分钟`))
assert(text.includes(`当前序章 ${demo[0]}–${demo[2]} 分钟，典型约 ${demo[1]} 分钟`))
for(const [id,name,l,t,h,r,q,a] of pacing){
  assert(text.includes(`| ${id} | ${name} | ${l} | ${t} | ${h} | ${r} + ${q} + ${a} |`),id+' 的时长与 pacing.mjs 不符')
}

function gallery(rows) {
  assert.equal(rows.length,cars.length)
  const pictures = rows.map(([no,name,now,future],i) => {
    assert(name.includes(cars[i].name))
    return `<figure id="view-${no}" ${i===2?'':'hidden'}>
      <div class="still" role="img" aria-label="${name}" style="background-image:var(--${cars[i].id})"></div>
      <figcaption><h3>${no}　${name}</h3><p><b>现场调查</b>${now}</p><p><b>完整篇</b>${future}</p></figcaption></figure>`
  }).join('')
  const buttons = rows.map(([no],i) => `<button type="button" aria-pressed="${i===2}" aria-controls="view-${no}">
    <span class="tiny" style="background-image:var(--${cars[i].id})"></span>${no} · ${cars[i].climate}</button>`).join('')
  return `<div class="gallery"><div class="views" role="group" aria-label="切换车厢画面">${buttons}</div><div aria-live="polite">${pictures}</div></div>`
}

function diagram(){
  return `<figure class="times"><figcaption>典型首通的 ${time} 分钟</figcaption>
    <div class="strip">${budget.map(n=>`<span style="flex:${n}">${n} 分</span>`).join('')}</div>
    <div class="keys">${['阅读观察','推理','行动'].map((x,i)=>`<span style="flex:${budget[i]}">${x}</span>`).join('')}</div></figure>`
}
function table(lines,id) {
  const [labels,,...data] = lines.map(s=>s.slice(1,-1).split('|').map(cell=>inline(cell.trim())))
  assert(data.every(row=>row.length===labels.length))
  const head = labels.map(t=>`<th scope="col">${t}</th>`).join('')
  const body = data.map(row=>'<tr>'+row.map((t,i)=>
    i ? `<td data-col="${labels[i]}">${t}</td>` : `<th scope="row">${t}</th>`).join('')+'</tr>').join('\n')
  const grid = `<div class="wrap" tabindex="0" role="region" aria-label="${labels.join('、')}"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`
  if(id==='places')return gallery(data)+`<details class="everything"><summary>对照六节车厢的全部线索</summary>${grid}</details>`
  if(id==='pace')return diagram()+grid
  return grid
}

const puzzleLinks = text.split('\n').filter(s=>/^### (P\d|选择 [AB])　/.test(s)).map(s=>{
  const [tag,name]=s.slice(4).split('　'), short=tag.replace('选择 ','')
  return `<a href="#p-${short}" title="${name}">${short}</a>`
}).join('')

function render(chapter,idx) {
  const id=ids[idx], lines=chapter.trim().split('\n'), heading=lines.shift()
  const out = [`<section id="${id}"><h2><span>${number(idx)}</span>${heading}</h2>`]
  if(id==='puzzles')out.push(`<div class="pNav">${puzzleLinks}<button type="button" id="solutions">展开全部答案</button></div>`)
  while(lines.length){
    const line=lines.shift()
    if(!line.trim())continue
    if(line.startsWith('### ')){
      const sub=line.slice(4), tag=sub.split('　')[0].replace('选择 ','')
      out.push(`<h3${id==='puzzles'?' id="p-'+tag+'"':''}>${esc(sub)}</h3>`)
    }else if(line.startsWith('|')){
      const block=[line]
      while(lines[0]?.startsWith('|'))block.push(lines.shift())
      out.push(table(block,id))
    }else if(line.startsWith('>')){
      const block=[line]
      while(lines[0]?.startsWith('>'))block.push(lines.shift())
      out.push('<blockquote>'+block.filter(s=>s!=='>').map(s=>'<p>'+inline(s.slice(1).trim())+'</p>').join('')+'</blockquote>')
    }else if(/^(-|\d+\.) /.test(line)){
      const block=[line], tag=line[0]==='-'?'ul':'ol'
      while(/^(-|\d+\.) /.test(lines[0]))block.push(lines.shift())
      out.push('<'+tag+'>'+block.map(s=>'<li>'+inline(s.replace(/^(-|\d+\.) /,''))+'</li>').join('')+'</'+tag+'>')
    }else if(line.startsWith('**答案**')){
      out.push('<details class="solution"><summary>查看答案与推理</summary><p>'+inline(line.slice(6).trim())+'</p></details>')
    }else out.push('<p>'+inline(line)+'</p>')
  }
  return out.join('\n')+'\n</section>'
}

const html = `<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0d1726">
<title>${title}　场景与剧本设计档案</title>
<style>:root{${layers}}\n${read('tools/folio.css')}</style></head>
<body id="top"><header>
  <div class="sky"></div>
  <div class="cover"><div class="mast">${crest}场景与剧本设计档案</div>
    <h1>${title}</h1><p>${deck}</p>
    <a class="play" href="../dist/index.html">进入试玩序章　→</a>
  </div>
</header>
<div class="book">
  <aside><nav aria-label="设计档案目录"><a class="home" href="#top">◆　无尽号　/　目录</a>${nav}</nav></aside>
  <main>${chapters.map(render).join('\n')}</main>
</div>
<footer>${crest} 白汀　·　03 车　·　随车停靠 <a href="#top">回到卷首　↑</a></footer>
<script>
const links=document.querySelectorAll('aside a:not(.home)')
let current=-1
function locate(){
  let i=0
  links.forEach((link,k)=>{if(document.querySelector(link.hash).getBoundingClientRect().top<138)i=k})
  if(i===current)return
  current=i
  links.forEach((link,k)=>k===i?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
}
window.addEventListener('scroll',locate,{passive:true})
locate()
const views=document.querySelectorAll('.views button')
views.forEach(el=>el.addEventListener('click',()=>{
  views.forEach(other=>{
    other.setAttribute('aria-pressed',String(el===other))
    document.getElementById(other.getAttribute('aria-controls')).hidden=el!==other
  })
}))
const toggle=document.getElementById('solutions')
const answers=[...document.querySelectorAll('.solution')]
const allOpen=()=>answers.every(x=>x.open)
function relabel(){toggle.textContent=allOpen()?'收起全部答案':'展开全部答案'}
toggle.addEventListener('click',()=>{const open=!allOpen();answers.forEach(a=>a.open=open);relabel()})
answers.forEach(a=>a.addEventListener('toggle',relabel))
let closed=[]
window.addEventListener('beforeprint',()=>{closed=answers.filter(a=>!a.open);answers.forEach(a=>a.open=true)})
window.addEventListener('afterprint',()=>{closed.forEach(a=>a.open=false)})
</script>
</body></html>\n`
assert.equal(html.match(/class="solution"/g)?.length,8)
const target='docs/设计档案.html'
if(process.argv.includes('--check')){
  assert.equal(read(target)===html,true,'请执行 npm run docs 更新图文档案')
}else writeFileSync(target,html)
console.log('图文档案　'+names.length+' 节 · 6 个场景 · 8 个折叠解答 · 离线插图')
