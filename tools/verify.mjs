// Offline design checks. P3–P8 are specifications, deliberately outside the game bundle.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import {
  add, cars, go, isRead, labels, matchesOwner, names, newGame, objective,
  records, seatCode, seenSpots, spots, totalSpots,
} from '../src/model.ts'
import { pacing } from '../docs/pacing.mjs'

const range = (length, start = 0) => Array.from({length}, (_, i) => i + start)
const permutations = a => !a.length ? [[]] : a.flatMap((x,i) =>
  permutations(a.filter((_,j) => j !== i)).map(row => [x, ...row]))
const product = (...lists) => lists.reduce((rows, list) =>
  rows.flatMap(row => list.map(x => [...row,x])), [[]])
const pad = n => String(n).padStart(2,'0')
const fmt = n => pad(Math.floor(n/60)%24) + ':' + pad(n%60)
const only = (id, all, filter, expected) => {
  const valid = all.filter(filter)
  assert.deepEqual(valid, [expected], id + ' 应当有且仅有一个指定答案')
  console.log(id, all.length, '组候选 → 1 解', JSON.stringify(valid[0]))
  return valid[0]
}

// P1. The validator knows the carriage but accepts only the two-digit seat.
assert(records.ticket.note.includes('07 座'))
only('P1', range(100).map(pad), n => n === seatCode, '07')

// P2. Each array is in seat order 04, 07, 11.
const assignments = product(permutations(names), permutations(labels))
const seatPuzzle = ([people,tags]) => {
  const clockmaker = people.indexOf('陆衡')
  return clockmaker > 1 && tags[clockmaker] !== '12' && tags[0] === '24'
    && Number(tags[people.indexOf('沈岚')]) < Number(tags[people.indexOf('苏葵')])
}
const [people, tags] = only('P2', assignments, seatPuzzle, [['苏葵','沈岚','陆衡'],['24','12','36']])
only('P2 界面', product(names, labels), ([who,tag]) => matchesOwner(who,tag), [people[1],tags[1]])

// P3. Use absolute minutes on the next day for 00:02. The pocket watch is fast.
const halt = 23*60+47
const pocket = 24*60+2
const correction = only('P3', range(119,-59), delta => pocket+delta===halt, -15)
const raw = [23*60+32,23*60+42,23*60+52,24*60+2]
const corrected = raw.map(n => n+correction)
assert.deepEqual(corrected.map(fmt), ['23:17','23:27','23:37','23:47'])

// P4. Each valve allows integer settings 1 ... 9.
const water = range(9,1)
only('P4', product(water,water,water), ([snow,rain,tide]) =>
  snow+rain+tide===15 && rain===snow+2 && snow*2+rain+3*tide===29, [4,6,5])

// P5. Sort by the corrected timestamps, count the tens of minutes from the right.
const fragments = [
  [raw[2], '你说把两条路接起来'],
  [raw[0], '我从一数到十三'],
  [raw[3], '白汀站还在吗'],
  [raw[1], '还没见你那扇车窗'],
]
const extract = row => {
  const [n,line] = row
  const count = Math.floor(((n+correction)%60)/10)
  return [...line].at(-count)
}
const order = only('P5', permutations([0,1,2,3]), row => row.every((a,i) =>
  fragments[a][0]+correction===corrected[i]), [1,3,0,2])
const message = order.map(i => extract(fragments[i])).join('')
assert.equal(message,'三车接站')
console.log('P5 唯一文字', message)

// P6. The socket row is read from the player's side. The dispatcher's left is our right.
const ids = permutations(['陆','祁','苏','沈'])
const candidates = product(ids,ids)
const clues = [
  ([time]) => time[3]==='沈',
  ([time]) => time.indexOf('苏') - time.indexOf('祁') === 1,
  ([,port]) => port.indexOf('沈') - port.indexOf('陆') === 1,
  ([time,port]) => port[0]===time[2],
  ([time,port]) => Math.abs(port.indexOf(time[0])-port.indexOf(time[1]))===2,
]
const [,port] = only('P6', candidates, pair => clues.every(test => test(pair)),
  [['陆','祁','苏','沈'],['苏','陆','沈','祁']])
const withoutOne = clues.map((_,i) => candidates.filter(pair =>
  clues.every((test,j) => i===j || test(pair))).length)
assert.deepEqual(withoutOne,[2,4,4,3,4])
console.log('P6 每次删一条线索的解数',withoutOne)

// P7. Search minutes after the 23:47 halt. The last permitted slot is 01:17.
const series = [[2,5],[4,7],[5,9]]
const offset = only('P7',range(90,1),n =>
  series.every(([start,period]) => n>=start && (n-start)%period===0),32)
assert.equal(fmt(halt+offset),'00:19')

// P8. Each cam has exactly three positions. The answer is the vector of four settings.
const signals = {苏:0,陆:1,沈:0,祁:2}
const initial = port.map(who => signals[who])
assert.deepEqual(initial,[0,1,0,2])
const cam = range(3)
only('P8',product(cam,cam,cam,cam),d =>
  initial.every((v,i) => (v+(d[i-1]??0)+d[i]+(d[i+1]??0))%3===2), [0,2,2,1])

// Prologue. No passage through the cab before the solve, including a direct map jump.
assert.equal(totalSpots,24)
const physical = Object.values(spots).flat()
assert.equal(new Set(physical.map(p => p.id)).size,totalSpots)
for (const car of cars) {
  assert.equal(go(newGame(),car.id).car, car.id==='signal'?'observation':car.id)
  for(const asset of [car.id,car.sky,car.near].filter(Boolean)){
    const png=readFileSync('public/art/'+asset+'.png')
    assert.equal(png.readUInt32BE(16),768)
    if(asset!==car.near)assert.equal(png.readUInt32BE(20),448)
  }
  for(const p of spots[car.id]){
    assert.equal(records[p.id].where,car.id)
    assert(p.x>=0 && p.x<768 && p.y>=0 && p.y<448 && p.w>0 && p.h>0)
  }
}
const pickups=['ticket','diary','tags','manifest']
for(const order of permutations(pickups)) {
  let g = newGame()
  for(const id of order) g = add(go(g,records[id].where),id,id)
  assert.equal(g.found.length,4)
  assert.equal(objective(g),'validator')
  g=add(g,'validator','key')
  assert.equal(objective(g),'locker')
  g=add(g,'locker','story','pass')
  assert.equal(go(g,'signal').car,'signal')
  assert.equal(objective(g),'receipt')
  g=add(g,'receipt')
  assert.equal(objective(g),'lever')
  for(const reply of ['knock','light']){
    const after = {...add(g,'lever'),reply}
    assert.equal(objective(after),undefined)
    assert(!isRead(after,'keepsake'))
    const all=add(after,...physical.map(p=>p.id))
    assert(isRead(all,'keepsake'))
    assert.equal(seenSpots(all),totalSpots)
  }
}
console.log('序章　6 节车厢 · 24 个现场物件 · 24 种取证顺序 · 两种回复均可汇合')
for(const [id,,lo,typical,hi,read,think,act] of pacing){
  assert(lo<=typical && typical<=hi,id)
  assert.equal(typical, read+think+act,id)
}
const sums = rows => [2,3,4,5,6,7].map(k=>rows.reduce((s,row)=>s+row[k],0))
assert.deepEqual(sums(pacing),[35,44,58,14,22,8])
assert.deepEqual(sums(pacing.slice(0,3)).slice(0,3),[7,9,13])
console.log('时长（分钟）　完整主线 35 / 44 / 58，序章 7 / 9 / 13')
if(existsSync('dist/index.html')){
  const html=readFileSync('dist/index.html','utf8')
  assert(!html.includes('local-entry') && !html.includes('location.replace'), '离线入口不能重定向到自身')
  assert(readFileSync('index.html','utf8').includes('location.replace("./dist/index.html")'))
  for (const [,file] of html.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) {
    assert(existsSync('dist/'+file),file)
    if(file.endsWith('.css')) {
      const sheet=readFileSync('dist/'+file,'utf8')
      assert(sheet.includes(readFileSync('src/assets/TrainSerifSC.woff2').toString('base64')), '内嵌字体')
    }
  }
  for (const c of cars) {
    for (const layer of [c.id,c.sky,c.near].filter(Boolean)) {
      const path='art/'+layer+'.png'
      assert(readFileSync('public/'+path).equals(readFileSync('dist/'+path)),path)
    }
  }
  assert(existsSync('dist/fonts/OFL.txt'))
  assert.match(html,/<script defer src="\.\/assets\//)
}