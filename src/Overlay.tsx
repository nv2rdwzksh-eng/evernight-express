import { useLayoutEffect, useRef, useState } from 'react'
import { Icon, Ornament } from './Icons'
import { Artifact } from './Artifact'
import { Locker, ReplyChoice, Validator } from './Puzzles'
import { carNumber, cars, guidance, hints, inBag, isRead, locationName,
  objective, records, seenSpots, spots, totalSpots } from './model'
import type { Evidence, Id } from './model'
import type { Controls, Options, Page } from './controls'

function MapPage({ game, travel, close }: Controls) {
  return <div className="atlas">
    <h2>无尽号车厢图</h2>
    <p>选择车厢直接前往。数字表示已调查的物件。</p>
    <div className="train-map">
      {cars.map(({ id, name, sky, climate }) => {
        const here = game.car === id
        const locked = id === 'signal' && !isRead(game,'pass')
        const count = spots[id].filter(p => isRead(game,p.id)).length
        return <button key={id} className={'car-link' + (here ? ' present' : '') + (locked ? ' locked' : '')}
          aria-label={locationName(id) + (here ? '，当前车厢' : locked ? '，尚未解锁' : '')}
          onClick={() => here ? close() : travel(id)}>
          <span className="car-no">{carNumber(id)}</span>
          <span className="car-window" style={{
            backgroundImage: 'url(./art/' + id + '.png),url(./art/' + sky + '.png)',
          }}>{locked && <Icon name="lock" size={25}/>}</span>
          <b>{name}</b><span className="car-meta">{climate}　{locked ? '未开放' : count + ' / ' + spots[id].length}</span>
          <i className="rail-node"/>
          <span className="car-status">{here ? '所在车厢' : locked ? '查看权限' : game.visited.includes(id) ? '重访' : '前往'}</span>
        </button>
      })}
    </div>
    <div className="map-foot"><span>调查进度　{seenSpots(game)} / {totalSpots}</span><span>已到访　{game.visited.length} / 6 车</span></div>
  </div>
}

function Collection({ game, page, show, follow, close }: Controls) {
  const isBag = page === 'bag'
  const list = [...game.found].reverse().filter(id => isBag ? inBag(id) : records[id].kind !== '乘客故事')
  const story = isRead(game, 'story')
  return <div className="collection">
    <h2><Icon name={isBag ? 'bag' : 'journal'} size={30} width={1.35} />{isBag ? '随身行囊' : '调查手记'}</h2>
    <p>{isBag ? '钥匙和通行证会在对应的地方自动使用。' : '查看记录可重读物件原文。'}</p>
    {!isBag && <button className="task-link" onClick={follow}>
      <Icon name="clue" size={16}/><span>{guidance(game)}</span><Icon name="arrow" size={18}/>
    </button>}
    {!isBag && isRead(game,'keepsake') && <button className="story-link" onClick={() => show('keepsake','journal')}>
      <Icon name="bird" size={24}/> 全部调查完成　·　小满的回信 <Icon name="next" size={18}/>
    </button>}
    {story && !isBag && <button className="story-link" onClick={() => show('story','journal')}>
      <Icon name="bird" size={24}/> 乘客故事　·　沈岚的归途 <Icon name="next" size={18}/>
    </button>}
    {!list.length ? <div className="empty">
      <Ornament/>
      <p>{isBag ? '行囊里还是空的。茶杯旁有张票，先从它开始吧。' : '还没有调查记录。点击车厢里发光的物件，线索会自动记下。'}</p>
      <button className="outline" onClick={isBag ? follow : close}>{isBag ? '寻找车票' : '回到车厢'}</button>
    </div> :
      <div className={'entries'+(isBag?' inventory':'')}>
        {list.map(id => {
          const e = records[id]
          return <button key={id} onClick={() => show(id, page)}>
            {isBag ? <div className="item-visual"><Artifact id={id}/></div> : <span className="note-nr">{carNumber(e.where)}</span>}
            <span className="record-copy"><b>{e.name}</b>{!isBag && <span>{e.note}</span>}</span>
            <Icon name="next" size={16}/>
          </button>
        })}
      </div>}
  </div>
}

function InspectPage({ id, c }: { id: Id, c: Controls }) {
  const e: Evidence = records[id]
  const { game, backTo, travel, back, inspect } = c
  const stored = !!backTo
  const allDone = isRead(game, 'keepsake')
  const next = objective(game)
  const mirrorLit = id === 'mirror' && isRead(game,'lamp')
  const showNext = !stored && next && records[next].where !== game.car && ['diary','tags','manifest','ticket'].includes(id)
  const remote = e.useAt && e.useAt !== game.car ? e.useAt : undefined
  return <div className="inspection">
    <div className="display"><Artifact id={id}/></div>
    <article>
      <h2>{e.name}</h2>
      <div className="origin">{locationName(e.where)} <i/>{e.kind}</div>
      <p>{e.detail}</p>
      <p className="clue-note">{mirrorLit ? '信号灯斜照过镜面，一行字浮了上来。「以挂钟为准，减去银表多走的时间。」' : e.note}</p>
      {!stored && <div className="recorded"><Icon name="check" size={16}/>{e.inBag ? '已收入行囊，线索已记录' : '已记入手记'}</div>}
      {!stored && allDone && <button className="plain" onClick={() => c.show('keepsake','journal')}>全车调查完成　阅读小满的回信 <Icon name="arrow" size={16}/></button>}
      <div className="actions">
        <button className="primary" onClick={back}>{stored ? (backTo === 'bag' ? '返回行囊' : '返回手记') : '继续调查'}</button>
        {stored && remote && <button className="plain" onClick={() => travel(remote)}>前往 {carNumber(remote)} 车 <Icon name="arrow" size={16}/></button>}
        {showNext && <button className="plain" onClick={() => travel(records[next].where)}>前往 {carNumber(records[next].where)} 车 <Icon name="arrow" size={16}/></button>}
        {!stored && !showNext && next === 'validator' && id === 'ticket' && <button className="plain" onClick={() => inspect('validator')}>去检票 <Icon name="arrow" size={16}/></button>}
      </div>
    </article>
  </div>
}
function Help({ game, show, backTo, follow }: Controls) {
  const list = hints(game)
  const [i, set] = useState(0)
  return <div className="small-page">
    <h2>乘务提示</h2>
    <div className="steps" aria-hidden="true">{list.map((_,j)=><i className={j<=i ? 'on':''} key={j}/>)}</div>
    <p className="advice" aria-live="polite">{list[i]}</p>
    <div className="actions">
      <button className="primary" onClick={backTo ? () => show(backTo) : follow}>{backTo ? '返回机关' : game.reply ? '查看序章结语' : '去看看'}</button>
      {i < list.length-1 && <button className="plain" onClick={() => set(i+1)}>再提示一点 <Icon name="next" size={15}/></button>}
    </div>
  </div>
}
function Guide({ back }: Controls) {
  return <div className="small-page guide">
    <h2>夜班乘务指南</h2>
    <p>你是「无尽号」的夜班检票员。对座乘客突然消失了，先查查桌上的车票。</p>
    <ul>
      <li><Icon name="clue"/><span><b>调查实物</b>点击菱形闪光或对应物件。茶杯、围巾等没有闪光的细节也可能藏着故事。</span></li>
      <li><Icon name="map"/><span><b>自由换厢</b>点击左右箭头，或用车厢图跳转。窄屏可左右拖动画面。没有倒计时，放心折返。</span></li>
      <li><Icon name="journal"/><span><b>对照证据</b>查看过的内容会记在手记里。拿到的物品收入行囊，在对应地点自动使用。</span></li>
      <li><Icon name="hint"/><span><b>需要帮助时</b>点击底部的引导文字可直接查看目标或前往所在车厢。提示会逐步揭晓思路。</span></li>
    </ul>
    <p className="key-list">← → 换厢　 M 车厢图　 J 手记　 B 行囊　 H 提示　 Esc 返回</p>
    <button className="primary" onClick={back}>明白了</button>
  </div>
}
function Settings({game, show, saved, toggle}: Controls) {
  const rows: [Options,string][] = [['audio','列车环境音与音效'],['guided','新手引导与目标'],['glints','调查点闪光'],['reduced','减少动态效果']]
  return <div className="small-page settings">
    <h2>乘务设置</h2>
    <div className="options">{rows.map(([opt,name]) => <button key={opt} role="switch" aria-checked={game[opt]} onClick={() => toggle(opt)}>
      {name}<i/>
    </button>)}</div>
    <button className="option" onClick={() => show('guide','settings')}><Icon name="help" size={19}/> 玩法与快捷键 <Icon name="next" size={16}/></button>
    <button className="option" onClick={() => show('restart','settings')}><Icon name="restart" size={19}/> 重新开始序章 <Icon name="next" size={16}/></button>
    <p className="save-info">{saved ? '当前进度已保存在此浏览器。' : '浏览器存储不可用，关闭后进度将丢失。'}</p>
  </div>
}
function Outcomes(c: Controls) {
  const { game, page, travel, close, show, follow, reset, back } = c
  if (page === 'restart') return <div className="small-page">
    <h2>重新开始序章？</h2><p>会清除这次旅程的所有线索、物品和车厢权限。此操作无法撤回。</p>
    <div className="actions"><button className="primary" onClick={back}>保留进度</button><button className="outline" onClick={reset}>确认重置</button></div>
  </div>
  if (page === 'locked') return <div className="small-page">
    <h2>信号室尚未开放</h2><p>门上的燕形锁只认信号室通行证。查明 07 座的乘客是谁，打开 01 车的失物保管柜，就能找到它。</p>
    <div className="actions"><button className="primary" onClick={follow}>继续追查</button><button className="plain" onClick={() => show('map')}>车厢图</button></div>
  </div>
  if (page === 'ending') return <div className="small-page ending">
    <Icon name="bird" size={47} width={1.1}/>
    <h2>序章 · 请替我留座</h2>
    <p>{game.reply==='knock' ? '你敲了三下。车底回了三下，接着，收话筒里传来女人的笑声。' : '你让窗前的灯闪了三次。空荡的左轨上，三簇绿光依次亮起，照出一个女人的侧脸。'}</p>
    <blockquote>「我是沈岚。我们四个都在车上。下一次，记得先把表拨准。」</blockquote>
    <p>序章已完成。{isRead(game,'keepsake') ? '你找齐了全部物件，手记里多了一封小满的回信。' : '你可以继续调查，找齐所有物件还有一封回信。'}下一章的校时机关暂未开放。</p>
    <div className="map-foot">已调查 {seenSpots(game)} / {totalSpots}　·　已解锁全部 6 节车厢</div>
    <div className="actions"><button className="primary" onClick={close}>继续探索</button><button className="plain" onClick={() => show('journal')}>翻看手记</button></div>
  </div>
  const key = page === 'awardKey'
  return <div className="inspection reward">
    <div className="display"><Artifact id={key ? 'key':'pass'}/></div>
    <article>
      <h2>{key ? '获得万能钥匙' : '沈岚的归途'}</h2>
      <div className="origin">{key ? '检票成功　·　07 座' : '乘客故事　·　制图员沈岚'}</div>
      <p>{key ? '铜钥匙落入掌心。检票器显示「07 座 · 未下车」。她还在列车上，可她是谁？' : records.story.detail}</p>
      <p className="clue-note">{key ? '钥匙可打开 01 车的失物保管柜。还需要用日记、托运单和行李牌确认乘客身份。' : '已获得信号室通行证。06 车的大门亮起了绿灯。'}</p>
      <div className="actions"><button className="primary" onClick={key ? close : () => travel('signal')}>{key ? '继续调查' : '进入信号室'}</button>
        {!key && <button className="plain" onClick={close}>留在这里</button>}</div>
    </article>
  </div>
}

const wide: Page[] = ['map','locker']
const narrow: Page[] = ['guide','settings','hint','restart','locked','ending']
function Content(c: Controls) {
  const { page, game } = c
  switch (page) {
    case 'map': return <MapPage {...c}/>
    case 'journal': case 'bag': return <Collection {...c}/>
    case 'settings': return <Settings {...c}/>
    case 'guide': return <Guide {...c}/>
    case 'hint': return <Help {...c}/>
    case 'locked': case 'awardStory': case 'awardKey': case 'ending': case 'restart': return <Outcomes {...c}/>
    case 'validator': if (!isRead(game,'key')) return <Validator controls={c}/>; break
    case 'locker': if (!isRead(game,'pass')) return <Locker controls={c}/>; break
    case 'lever': if (!game.reply) return <ReplyChoice controls={c}/>; break
  }
  return <InspectPage id={page} c={c}/>
}

export function Overlay(c: Controls) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { page, backTo, back } = c
  useLayoutEffect(() => {
    const el = dialog.current!
    const previous = document.activeElement
    el.showModal()
    const heading = el.querySelector('h2')
    heading?.setAttribute('id', 'overlay-title')
    heading?.setAttribute('tabindex','-1')
    el.querySelector('h2')?.focus({ preventScroll:true })
    return () => {
      el.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll:true })
    }
  }, [])
  const size = page === 'map' ? 'map-panel' : wide.includes(page) ? 'wide' : narrow.includes(page) ? 'narrow' :
    page === 'journal' || page === 'bag' ? 'medium' : ''
  return <dialog ref={dialog} aria-labelledby="overlay-title" aria-label="车上调查" className={'overlay ' + size}
    onCancel={e => { e.preventDefault(); back() }}
    onClick={e => { if (e.target === dialog.current) back() }}>
    <div className="panel">
      <i className="corner left"/><i className="corner right"/>
      <button type="button" className="exit" aria-label={backTo ? '返回' : '关闭'} onClick={back}>
        <Icon name={backTo ? 'back' : 'close'} size={23} />
      </button>
      <div className="scroll"><Content {...c}/></div>
    </div>
  </dialog>
}
