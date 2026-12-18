import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { carInfo, isRead, objective, records, spots } from './model'
import type { Car, Game, Id } from './model'
import { Icon } from './Icons'
import { paintMotion } from './weather'

const W = 768, H = 448
const art = (id: string) => './art/' + id + '.png'
const cache = new Map<string, Promise<HTMLImageElement>>()
function load(id: string) {
  const hit = cache.get(id)
  if (hit) return hit
  const entry = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => { cache.delete(id); reject(new Error(id)) }
    img.src = art(id)
  })
  cache.set(id, entry)
  return entry
}
const images = (id: Car) => {
  const { sky, near } = carInfo(id)
  return Promise.all([load(sky), load(id), near ? load(near) : undefined])
}
function Layers({ game, paused }: { game: Game, paused: boolean }) {
  const { car, reduced, found, reply } = game
  const ref = useRef<HTMLCanvasElement>(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const green = found.includes('key')
  const open = found.includes('pass')
  useEffect(() => {
    const ctx = ref.current?.getContext('2d', { alpha: false })
    if (!ctx) return
    let cancelled = false
    let frame = 0
    let previous = -100
    void images(car).then(([sky, cabin, passing]) => {
      if (cancelled) return
      ctx.imageSmoothingEnabled = false
      const draw = (ms: number) => {
        if (cancelled) return
        if (!reduced && !paused) frame = requestAnimationFrame(draw)
        if (ms - previous < 33) return
        previous = ms
        const time = reduced ? 0 : ms / 1000
        ctx.drawImage(sky, 0, 0)
        if (passing) {
          const x = Math.floor(time * (car === 'luggage' ? 83 : 37)) % W
          ctx.drawImage(passing, x, 0)
          ctx.drawImage(passing, x - W, 0)
        }
        paintMotion(ctx, car, time, cabin, { green, open, reply: !!reply })
      }
      draw(performance.now())
    }).catch(() => { if (!cancelled) setError(true) })
    return () => { cancelled = true; cancelAnimationFrame(frame) }
  }, [car, reduced, green, open, reply, paused, attempt])

  return <>
    <canvas className="landscape" ref={ref} width={W} height={H}
      role="img" aria-label={carInfo(car).name + '，窗外是' + carInfo(car).climate} />
    {error && <button className="reload" onClick={() => { setError(false); setAttempt(v => v + 1) }}>场景加载失败，点击重试</button>}
  </>
}

function viewport() { return [Math.min(window.innerWidth, window.innerHeight * 2.02), window.innerHeight] }
const home: Record<Car, number> = { observation: 229, sleeper: 228, luggage: 392, post: 475, signal: 384, garden: 384 }
export function Scene({ game, paused, inspect, openMap, onPan }: { game: Game, paused: boolean, inspect: (id: Id) => void, openMap: () => void, onPan: () => void }) {
  const { car, glints, reduced, guided } = game
  const items = spots[car]
  const current = objective(game)
  const primary = guided ? items.find(p => p.id === current) : undefined
  const [[w, h], setSize] = useState(viewport)
  const [manual, moveCamera] = useState<{ x: number, subject?: Id }>()
  const setCamera = (x?: number) => moveCamera(x == null ? undefined : { x, subject: primary?.id })
  const camera = manual?.subject === primary?.id ? manual?.x : undefined
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number, offset: number, id: number } | undefined>(undefined)
  const sceneWidth = Math.max(w, h * (w < h ? 1.62 : 1.43))
  const sceneHeight = Math.min(sceneWidth / 1.61, Math.max(h, Math.min(w * H / W, h * 1.09)))
  const raise = w < h ? Math.max(10, Math.min(28, (815 - h) / 10)) : 0
  const half = w / sceneWidth * W / 2
  const pan = sceneWidth > w + 1
  const anchor = primary?.id === 'ticket' ? home.observation : primary?.x ?? home[car]
  const desired = camera ?? (half < 300 ? anchor : W / 2)
  const limit = (v: number) => Math.max(half, Math.min(W - half, v))
  const center = limit(desired)
  const offset = Math.round(w / 2 - center / W * sceneWidth)
  const dragClick = useRef(false)

  useEffect(() => {
    const resize = () => { setSize(viewport()); moveCamera(undefined) }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])


  const end = () => {
    drag.current = undefined
    setDragging(false)
  }
  const outside = (x: number) => x < center - half + 11 || x > center + half - 11
  return <div className={'view' + (pan ? ' can-pan' : '') + (dragging ? ' dragging' : '')}
    onPointerDown={e => {
      dragClick.current = false
      if (!pan || e.button !== 0) return
      drag.current = { x: e.clientX, offset: center, id: e.pointerId }
    }}
    onPointerMove={e => {
      const state = drag.current
      if (!state || e.pointerId !== state.id) return
      const dist = e.clientX - state.x
      if (Math.abs(dist) > 6 && !dragging) {
        e.currentTarget.setPointerCapture(e.pointerId)
        setDragging(true)
        dragClick.current = true
        if (!game.panned) onPan()
      }
      if (dragging || dragClick.current) setCamera(limit(state.offset - dist * W / sceneWidth))
    }}
    onKeyDown={() => { dragClick.current = false }}
    onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
    <div className={'plane' + (sceneHeight < h - 4 ? ' inset' : '')} style={{ width: sceneWidth, height: sceneHeight, top: (h - sceneHeight) / 2 - raise,
      transform: 'translate3d(' + offset + 'px,0,0)', transition: dragging || reduced ? 'none' : undefined }}>
      <Layers game={game} paused={paused} />
      <div className="edge-shade" />
      {car === 'observation' && <button className="passage" aria-label="查看车门上的车厢图" onClick={() => { if (!dragClick.current) openMap() }}>
        <span>车厢图</span>
      </button>}
      {items.map(p => {
        const entry = records[p.id]
        const seen = isRead(game, p.id)
        const active = p.id === primary?.id
        const classes = ['hotspot', active ? 'target' : '', seen ? 'seen' : '',
          (p.hidden || !glints) && !active ? 'secret' : '', p.y < 108 ? 'lower' : ''].join(' ')
        const markerY = p.y < 108 ? p.h * .5 : -Math.min(p.h * .39, 28)
        return <button key={p.id} type="button" className={classes} aria-label={'调查' + entry.name + (seen ? '，已查看' : '')}
          style={{ top: 100 * p.y / H + '%', left: 100 * p.x / W + '%',
            width: 100 * p.w / W + '%', height: 100 * p.h / H + '%',
            '--mark': sceneHeight * markerY / H + 'px' } as CSSProperties}
          onFocus={e => { if (pan && outside(p.x) && e.currentTarget.matches(':focus-visible')) setCamera(p.x) }}
          onClick={() => { if (!dragClick.current) inspect(p.id) }}>
          <span className="pin" aria-hidden="true">
            <i className="flare" />
            <i className="locator"><Icon name="clue" size={active ? 19 : 13}/></i>
            <span className="hotspot-name">{entry.name}{seen && <Icon name="check" size={13} width={2.1}/>}</span>
          </span>
        </button>
      })}
    </div>
    {pan && <div className={'pan-track' + (guided && !game.panned ? ' teach' : '')} aria-label="左右拖动画面探索">
      <div className="slit"><i style={{ width: w / sceneWidth * 100 + '%', left: (center - half) / W * 100 + '%' }}/>
        {items.filter(p => !p.hidden).map(p => <button type="button" key={p.id} aria-label={'移至' + records[p.id].name}
          style={{ left: p.x / W * 100 + '%' }} className={isRead(game, p.id) ? 'dim' : ''}
          onClick={() => setCamera(p.x)} />)}
      </div>
      {guided && !game.panned && <span>左右拖动探索</span>}
    </div>}
  </div>
}
