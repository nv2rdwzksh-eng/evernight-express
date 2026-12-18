import type { ReactNode } from 'react'

const drawings = {
  sound: <><path d="M4 10h4l5-4v12l-5-4H4zM16.5 8.5q3 3.5 0 7M19 6q5 6 0 12" /></>,
  mute: <path d="M3 10h4l5-4v12l-5-4H3zM16 10l5 5m0-5-5 5" />,
  gear: <><path d="M10.1 2.8h3.8l.6 2.4 2 .9 2.3-1.3 2.5 3-1.6 2 .3 2.2 2 1.6-1.3 3.7-2.6-.2-1.6 1.5-.2 2.6-4 1-1.1-2.3-2.2-.6-2.2 1.3-2.7-2.9 1.4-2.2-.8-2.1L2 12.6l.4-3.9 2.5-.5 1.4-1.7-.6-2.2 3.2-1.8L10 4" transform="translate(.2 .35) scale(.98)" /><circle cx="12" cy="12" r="3.7"/></>,
  settings: <><path d="m9.4 4.6.6-2.3h4l.6 2.3 1.6.7 2.1-1.2 2.8 2.8-1.2 2.2.6 1.5 2 .6V15l-2.4.6-.8 1.5.9 2.1-3 2.4-2-1.4-1.6.5-.7 1.7H9.4L9 20l-1.5-.7-2 .9-2.4-2.9 1.2-2-.8-1.7-1.9-.5V9.3l2.3-.5.9-1.6-.9-2 3-2.3 1.7 1.6z" /><circle cx="12" cy="12" r="3.6"/></>,
  clock: <><circle cx="12" cy="12" r="9.5"/><path d="M12 5v7l4.5 2.6M12 20v-1M20 12h-1M5 12H4"/></>,
  journal: <><path d="M4 4.2 16 3c1.1 0 2 .9 2 2v15.5L6 22a2 2 0 0 1-2-2zM6 19.2l12-1.3M7 4v14M16 3v6"/><path d="M12.5 7.6 15 10l-2.5 3.2L10 11zM20 6v11.2M8 20l7-.7"/></>,
  map: <><path d="m2 6 6-3.1 8 3.2 6-3v15l-6 3-8-3.2-6 3zM8 3v15M16 6v15"/><path d="M4.5 14c2.5-5 5.1-1.7 6.5-.4 3 3 4-2 5.1-3.3" strokeDasharray="1.3 1.8"/><path d="m18 7 2 2m-2 0 2-2"/></>,
  bag: <><path d="M4 7h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V9c0-1.1.9-2 2-2zM9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M2 13h8m4 0h8M6 7v14M18 7v14M10 12h4v3h-4z"/></>,
  bulb: <><path d="M8 16c0-2-3-3.5-3-7a7 7 0 1 1 14 0c0 3.5-3 5-3 7zM9 19h6m-5 2.5h4M12 16v-5l-2-2m2 2 2-2M2.5 5 1 4m20.5 1L23 4M2.5 13 1 14m20.5-1 1.5 1"/></>,
  hint: <><path d="M8 4V3a4 3 0 0 1 8 0v1M6 5h12l-1 3H7ZM7 8l-2 9h14l-2-9M7 17l-2 4h14l-2-4M10 17l2-6 2 6M3 10l-2-.5m20 0 2-.5M4 6 2 4m18 2 2-2"/></>,
  help: <><circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3v.3"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  close: <path d="m5 5 14 14M5 19 19 5"/>,
  arrow: <path d="M3 12h18m-6-6 6 6-6 6"/>,
  next: <path d="m8 4 8 8-8 8"/>,
  back: <path d="m16 4-8 8 8 8"/>,
  up: <path d="m5 15 7-7 7 7"/>,
  down: <path d="m5 9 7 7 7-7"/>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/></>,
  unlock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0m-4 7v3"/></>,
  key: <><circle cx="16.2" cy="7.8" r="5.4"/><circle cx="17" cy="7" r="1.5"/><path d="M12 11 2 21m3-3 3 3m0-6 1.8 1.8"/></>,
  ticket: <><path d="M2 5h20v4.5c-3 0-3 5 0 5V19H2v-4.5c3 0 3-5 0-5zM15 6v2m0 3v2m0 3v2M7 10h5m-5 4h3"/></>,
  snow: <path d="M12 2v20M3.34 7l17.32 10m0-10L3.34 17M9 4l3 3 3-3M9 20l3-3 3 3M4 10l3.7-.4-.7-4M20 10l-3.7-.4.7-4M4 14l3.7.4-.7 4M20 14l-3.7.4.7 4"/>,
  bird: <path d="M2 6c4 1 8 0 10 4 2-4 6-3 10-4l-5 5-4 1 3 6-4-3-4 3 3-6-4-1z"/>,
  leaf: <><path d="M5 16C0 9 11 3 21 3c0 12-6 19-15 15M3 21 16 8M10 14v-4m0 4h4"/></>,
  moon: <path d="M19 16.5A9 9 0 0 1 9 3a9.3 9.3 0 1 0 10 13.5Z"/>,
  clue: <><path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3z" fill="currentColor" strokeWidth=".7"/></>,
  note: <><path d="M5 2h10l4 4v16H5zM14 3v5h5M8 12h8m-8 4h6"/></>,
  mouse: <><rect x="5.5" y="2" width="13" height="20" rx="6.5"/><path d="M12 6v4"/></>,
  hand: <path d="M9 11V4a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v4-2.5a1.5 1.5 0 0 1 3 0V13v-1.5a1.5 1.5 0 0 1 3 0V17l-3 5H9l-6-8c-1-2 1-3 3-2l3 3z"/>,
  restart: <path d="M4 10a8.3 8.3 0 1 1 2.2 8M4 4v6h6"/>,
  eye: <><path d="M2 12Q12-2 22 12 12 26 2 12Z"/><circle cx="12" cy="12" r="3.5"/></>,
} satisfies Record<string, ReactNode>

export type SymbolName = keyof typeof drawings

export function Icon({ name, size = 24, width = 1.55 }: { name: SymbolName, size?: number, width?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>
}

export function TrainMark() {
  return <svg className="train-mark" viewBox="0 0 80 62" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 28h11a22 22 0 0 1 44 0h11M13 23h3M64 23h3M40 0l1.5 4L45 6l-3.5 1.6L40 12l-1.5-4.4L35 6l3.5-2Z" />
    <path d="M24 40V22q16-13 32 0v18l-4 6H28zM23 21h34M28 25h8v8h-8zm16 0h8v8h-8zM40 23v10M25 37h6m18 0h6M28 46 20 57h40l-8-11M26 50h28M31 51l-3 6m8-6-1 6m14-6 3 6m-8-6 1 6M40 50v7" />
    <circle cx="40" cy="40" r="5.8"/><circle cx="40" cy="40" r="2.5" fill="currentColor" strokeWidth="0"/>
    <path d="M24 28H1l4 4h15l4 4H9l4 4h10l3 4h-8l4 4h4M56 28h23l-4 4H60l-4 4h15l-4 4H57l-3 4h8l-4 4h-4M9 53h9m44 0h9M29 15h22M35 15v-4h10v4" />
  </svg>
}

export function Ornament({ small = false }: { small?: boolean }) {
  return <svg className={small ? 'filigree short' : 'filigree'} viewBox="0 0 112 20" aria-hidden="true" fill="none" stroke="currentColor">
    <path d="m1 10 3-2 41 2L4 12Zm110 0-3-2-41 2 41 2ZM40 10l5-4 5 4-5 4Zm32 0-5-4-5 4 5 4Z" />
    <path d="m56 1 2 7 5 2-5 2-2 7-2-7-5-2 5-2Z" fill="currentColor" />
  </svg>
}
