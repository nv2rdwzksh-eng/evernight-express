import { useEffect, useState } from 'react'
import { Scene } from './Scene'
import { Icon, TrainMark } from './Icons'
import type { SymbolName } from './Icons'
import { Overlay } from './Overlay'
import { add, carInfo, carNumber, cars, go, guidance, isRead, narration, newGame,
  objective, readSave, records, saveKey } from './model'
import type { Car, Game, Id, Reply } from './model'
import type { Options, Page } from './controls'
import { enableSound, quietWhenHidden, sound } from './sound'
import './App.css'
import './overlays.css'

const actions = [
  ['map', 'map', '车厢图', 'M'],
  ['journal', 'journal', '手记', 'J'],
  ['bag', 'bag', '行囊', 'B'],
  ['hint', 'hint', '提示', 'H'],
] as const
type Tool = (typeof actions)[number]

function ToolButton({ tool, use }: { tool: Tool, use: (page: Page) => void }) {
  const [page, icon, label, key] = tool
  return <button className="tool" aria-label={label} aria-keyshortcuts={key} title={label + ' [' + key + ']'}
    onClick={() => use(page)}>
    <Icon name={icon} size={31} width={1.28} /><span>{label}</span>
  </button>
}
function RoundButton({ name, label, act }: { name: SymbolName, label: string, act: () => void }) {
  return <button className="round-button" title={label} aria-label={label} onClick={act}>
    <Icon name={name} size={23} width={1.57}/>
  </button>
}
function Gate({ car, locked, next, travel }: { car: Car, locked: boolean, next?: boolean, travel: (car: Car) => void }) {
  const text = carInfo(car).name
  return <button className={'gate ' + (next ? 'east' : 'west')} aria-label={(locked ? '查看权限，' : '前往') + text}
    aria-keyshortcuts={next ? 'ArrowRight' : 'ArrowLeft'} onClick={() => travel(car)}>
    <span className="chevron">
      <svg viewBox="0 0 50 70" fill="none" aria-hidden="true">
        <path d="M41 5 11 35l30 30" stroke="currentColor" strokeWidth="1" opacity=".56" />
        <path d="m37 13-22 22 22 22-3-7-15-15 15-15z" fill="currentColor" />
        <path d="m35 27-6 8 6 8 2-8Z" fill="currentColor" />
      </svg>
    </span>
    <span>{locked && <Icon name="lock" size={13} />} {text}</span>
  </button>
}

function App() {
  const [game, change] = useState<Game>(readSave)
  const [view, switchView] = useState<{ page?: Page, backTo?: Page }>({})
  const [saved, setSaved] = useState(true)
  const [message, setMessage] = useState('')
  const { car, reduced } = game
  const { page, backTo } = view
  const i = cars.findIndex(c => c.id === car)
  const previous = cars[i - 1]
  const next = cars[i + 1]
  const pending = objective(game)
  const accessible = isRead(game, 'pass')
  const close = () => switchView({})
  const back = () => switchView({ page: backTo })
  function show(target?: Page, backTo?: Page) {
    if (target && target !== page) sound('look')
    switchView({ page: target, backTo })
  }
  function travel(destination: Car) {
    if (destination === 'signal' && !accessible) {
      show('locked', page === 'map' ? page : undefined)
      return
    }
    if (destination !== car) {
      change(g => go(g, destination))
      sound('change')
    }
    close()
  }
  function inspect(id: Id) {
    const blocked = (id === 'validator' && !isRead(game, 'key')) ||
      (id === 'locker' && !accessible) || (id === 'lever' && !game.reply)
    if (!blocked) change(g => add(g, id))
    if (id === 'lever' && game.reply) show('ending')
    else show(id)
  }
  function follow() {
    if (!pending) { show('ending'); return }
    if (records[pending].where !== car) travel(records[pending].where)
    else inspect(pending)
  }
  function solve(id: 'key' | 'pass' | Reply) {
    sound(id === 'key' || id === 'pass' ? 'solve' : 'reply')
    if (id === 'key') {
      change(g => add(g, 'validator', 'key'))
      switchView({ page: 'awardKey' })
    } else if (id === 'pass') {
      change(g => add(g, 'locker', 'story', 'pass'))
      switchView({ page: 'awardStory' })
    } else {
      change(g => ({ ...add(g, 'lever'), reply: id }))
      switchView({ page: 'ending' })
    }
  }
  function toggle(option: Options) {
    if (option === 'audio') {
      if (!enableSound(!game.audio)) { setMessage('当前浏览器无法开启声音。'); return }
    }
    sound('tick')
    change(g => ({ ...g, [option]: !g[option] }))
  }
  function reset() {
    change({ ...newGame(), audio: game.audio, reduced: game.reduced })
    close()
  }

  useEffect(() => {
    const save = () => {
      try {
        localStorage.setItem(saveKey, JSON.stringify(game))
        setSaved(true)
      } catch { setSaved(false) }
    }
    save()
  }, [game])
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2800)
    return () => clearTimeout(timer)
  }, [message])
  useEffect(() => {
    if (!game.audio) return
    const start = () => { enableSound(true) }
    window.addEventListener('pointerdown', start, { once: true })
    window.addEventListener('keydown', start, { once: true })
    document.addEventListener('visibilitychange', quietWhenHidden)
    return () => {
      window.removeEventListener('pointerdown', start)
      window.removeEventListener('keydown', start)
      document.removeEventListener('visibilitychange', quietWhenHidden)
      enableSound(false)
    }
  }, [game.audio])

  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || page) return
      const key = e.key.toUpperCase()
      const action = actions.find(a => a[3] === key)
      if (action) show(action[0])
      else if (key === 'ARROWLEFT' && previous) travel(previous.id)
      else if (key === 'ARROWRIGHT' && next) travel(next.id)
      else if (key === 'ESCAPE') show('settings')
      else if (key === '?' || key === 'F1') show('guide')
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  })

  return <main className={'game' + (reduced ? ' still' : '')} aria-label="永夜列车「无尽号」">
    <Scene key={car} game={game} paused={!!page} inspect={inspect} openMap={() => show('map')}
      onPan={() => change(g => ({ ...g, panned: true }))} />
    <div className="shadow-frame" />
    <header className="topbar">
      <div className="wordmark">
        <TrainMark/>
        <div><h1>永夜列车</h1><span>无尽号</span></div>
      </div>
      <button className="station" onClick={() => show('map')} aria-label={'当前在' + carInfo(car).name + '，打开车厢图'}>
        <span className="station-name" aria-live="polite"><i/>{carNumber(car)}<b/>{carInfo(car).name}<i/></span>
        <span className="track" aria-hidden="true">
          {cars.map(c => <i key={c.id} className={c.id === car ? 'here' : game.visited.includes(c.id) ? 'visited' : ''}/>)}
        </span>
      </button>
      <div className="utility">
        <time dateTime="23:47"><Icon name="clock" size={21}/>23:47</time>
        <RoundButton name={game.audio ? 'sound' : 'mute'} label={game.audio ? '关闭声音' : '开启声音'} act={() => toggle('audio')} />
        <RoundButton name="settings" label="设置与玩法" act={() => show('settings')} />
      </div>
    </header>

    <nav className="neighbors" aria-label="相邻车厢">
      {previous && <Gate car={previous.id} locked={false} travel={travel} />}
      {next && <Gate car={next.id} locked={next.id === 'signal' && !accessible} next travel={travel} />}
    </nav>
    <footer className="bottombar">
      <div className="tools">
        <ToolButton tool={actions[0]} use={show}/><i/><ToolButton tool={actions[1]} use={show}/>
      </div>
      <div className="prompt" aria-live="polite">
        <p>{narration(game)}</p>
        {game.guided && <button onClick={follow} className="guidance">
          <i/><Icon name={pending ? 'clue' : 'check'} size={14} />{guidance(game)}<i/>
        </button>}
      </div>
      <div className="tools end">
        <ToolButton tool={actions[2]} use={show}/><i/><ToolButton tool={actions[3]} use={show}/>
      </div>
    </footer>
    {message && <div role="status" className="toast">{message}</div>}
    {page && <Overlay key={page} {...{ game, page, backTo, show, back, close, saved, inspect, follow, toggle, travel, solve, reset }} />}
  </main>
}
export default App
