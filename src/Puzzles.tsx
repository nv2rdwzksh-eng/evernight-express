import { useEffect, useRef, useState } from 'react'
import { Artifact } from './Artifact'
import { Icon } from './Icons'
import { sound } from './sound'
import { fullLabel, isRead, labels, matchesOwner, names, needForCase, records, seatCode } from './model'
import type { Controls } from './controls'

export function Validator({ controls: { game, solve, inspect } }: { controls: Controls }) {
  const [numbers, digits] = useState([0, 0])
  const [wrong, tried] = useState(0)
  const [focus, setFocus] = useState(0)
  const typed = useRef(false)
  const hasTicket = isRead(game, 'ticket')
  const edit = (i: number, val: number) => {
    typed.current = false
    sound('tick')
    digits(old => old.map((v, k) => k === i ? (val + 10) % 10 : v))
    setFocus(i)
    tried(0)
  }
  const submit = () => {
    if (numbers.join('') === seatCode) solve('key')
    else { tried(n => n + 1); sound('error'); setFocus(0) }
  }
  useEffect(() => {
    if (!hasTicket) return
    const listen = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return
      if (/^[0-9]$/.test(e.key)) {
        edit(focus, Number(e.key))
        setFocus((focus+1)%2)
        typed.current = true
      } else if (e.key === 'Backspace') {
        edit(1-focus, 0)
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setFocus(1-focus)
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') edit(focus, numbers[focus] + (e.key === 'ArrowUp' ? 1 : -1))
      else if (e.key === 'Enter' && (typed.current || !(e.target instanceof HTMLButtonElement))) {
        typed.current = false
        submit()
      } else if (e.key === 'Tab') { typed.current = false; return }
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  })
  if (!hasTicket) return <div className="inspection">
    <div className="display"><Artifact id="validator"/></div>
    <article>
      <h2>检票器</h2><p>座号窗下有一个细长的插口。插口是空的，转轮还没通电。</p>
      <p className="clue-note">先看看茶杯旁的纸票，再回来检票。</p>
      <button className="primary" onClick={() => inspect('ticket')}>查看车票 <Icon name="arrow" size={19}/></button>
    </article>
  </div>
  return <div className="inspection check-ticket">
    <div className="display"><Artifact id="ticket"/></div>
    <article>
      <h2>检票器</h2><p>只输入两位<b>座号</b>。不足两位，在前面补 0。</p>
      <div className="wheels" aria-label="两位座号">
        {numbers.map((n,i) => {
          const place = i===0 ? '十位' : '个位'
          return <div className={'drum' + (focus===i ? ' selected' : '')} key={i}>
            <button aria-label={place+'加一'} onClick={() => edit(i,n+1)}><Icon name="up" size={23}/></button>
            <button aria-label={place+'，当前为'+n+'，点击加一'} onClick={() => edit(i,n+1)}>{n}</button>
            <button aria-label={place+'减一'} onClick={() => edit(i,n-1)}><Icon name="down" size={23}/></button>
          </div>
        })}
      </div>
      <div className="feedback" role="status">{wrong ?
        (numbers.join('') === '03' ? '03 是车号，找找「座」字前面的数字。' : '这不是票上的座号。再看一眼车票。') :
        '点击上下箭头，或直接按数字键。'}</div>
      <button className="primary" onClick={submit}><Icon name="ticket" size={20}/> 检票</button>
    </article>
  </div>
}

export function Locker({ controls: { game, solve, follow, show } }: { controls: Controls }) {
  const [owner, setOwner] = useState('')
  const [label, setLabel] = useState('')
  const [error, setError] = useState('')
  const [hint, setHint] = useState(false)
  const missing = needForCase.filter(id => !isRead(game, id))
  if (missing.length) return <div className="inspection">
    <div className="display"><Artifact id="locker"/></div>
    <article>
      <h2>失物保管柜</h2>
      <p>{isRead(game,'key') ? '钥匙转动了半圈。还需核对 07 座的姓名和行李牌。' : '黄铜锁孔上有个乘务标志。检票员的钥匙应该能打开它。'}</p>
      <div className="required">{needForCase.map(id =>
        <div key={id}><Icon name={isRead(game,id) ? 'check' : 'clue'} size={14}/>{records[id].name}<small>{isRead(game,id) ? '已找到' : id==='key'||id==='diary' ? '03 车' : '01 车'}</small></div>
      )}</div>
      <button className="primary" onClick={follow}>追查线索 <Icon name="arrow" size={18}/></button>
    </article>
  </div>
  const open = () => {
    if (matchesOwner(owner,label)) solve('pass')
    else {
      sound('error')
      setError('姓名和行李牌没有同时对上 07 座。请重新核对。')
    }
  }
  return <div className="puzzle">
    <h2>谁坐在 07 座？</h2>
    <p>万能钥匙已插入。找出乘客姓名与行李牌，打开失物保管柜。</p>
    <div className="deduction">
      <div className="evidence-list">
        {(['manifest', 'diary', 'tags'] as const).map(id => <section key={id}>
          <h3><Icon name="note" size={16}/>{records[id].name}</h3>
          <p>{records[id].note}</p>
        </section>)}
      </div>
      <div>
        <h3>选择乘客</h3>
        <div className="choices">{names.map(name => <button key={name} aria-pressed={owner === name}
          onClick={() => { setOwner(name); sound('tick'); setError('') }}>{name}</button>)}</div>
        <h3>选择行李牌</h3>
        <div className="choices">{labels.map((tag,i) => <button key={tag} aria-pressed={tag===label}
          onClick={() => { setLabel(tag); sound('tick'); setError('') }}>
          <Icon name={(['bird','leaf','moon'] as const)[i]} size={25}/>{tag} {fullLabel[i]}
        </button>)}</div>
        <div role="status" className="feedback">{error || (hint ? '从最大的座号 11 开始，再排除陆衡拿不到的两块牌。' : '')}</div>
        <div className="actions">
          <button className="primary" disabled={!label || !owner} onClick={open}><Icon name="unlock" size={18}/> 开柜</button>
          {hint ? <button className="plain" onClick={() => show('hint','locker')}>更多提示</button> :
            <button className="plain" onClick={() => { setHint(true); setError('') }}>给点提示</button>}
        </div>
      </div>
    </div>
  </div>
}

export function ReplyChoice({ controls: { game, inspect, solve } }: { controls: Controls }) {
  const ready = isRead(game,'receipt')
  return <div className="inspection">
    <div className="display"><Artifact id="lever"/></div>
    <article>
      <h2>回声扳柄</h2>
      {ready ? <>
        <p>短，短，长。脚下传来三声轻叩。扳柄上有两道刻痕，分别连着车底的撞针和窗前的灯。</p>
        <p className="clue-note">沈岚正等着你的回答。两种方式都能让她知道你在这里。</p>
        <div className="actions">
          <button className="primary" onClick={() => solve('knock')}>回敲三下</button>
          <button className="outline" onClick={() => solve('light')}>闪灯三次</button>
        </div>
      </> : <>
        <p>红柄下压着一行小字。「请先核对本次占线的人数。」</p>
        <button className="primary" onClick={() => inspect('receipt')}>读取占线回执</button>
      </>}
    </article>
  </div>
}
