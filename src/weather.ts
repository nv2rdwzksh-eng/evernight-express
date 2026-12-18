import type { Car } from './model'

type Brush = CanvasRenderingContext2D
const { sin, cos, floor, PI } = Math
const fract = (n: number) => n - floor(n)
const rand = (n: number) => fract(sin(n * 179.31 + 28.7) * 178.7)
const dot = (c: Brush, x: number, y: number, color: string, opacity: number, w = 1, h = w) => {
  c.fillStyle = color
  c.globalAlpha = Math.min(1, Math.max(0, opacity))
  c.fillRect(Math.round(x), Math.round(y), w, h)
}
const light = (c: Brush, x: number, y: number, r: number, color: string, alpha: number) => {
  const gr = c.createRadialGradient(x, y, 0, x, y, r)
  gr.addColorStop(0, color)
  gr.addColorStop(1, 'transparent')
  c.fillStyle = gr
  c.globalAlpha = alpha
  c.fillRect(x - r, y - r, 2 * r, 2 * r)
}
const lit: Record<Car, number[][]> = {
  observation: [[102, 203, 75], [348, 139, 32], [584, 128, 20]],
  luggage: [[192, 108, 42], [580, 108, 42]],
  sleeper: [[83, 133, 48], [213, 337, 24]],
  garden: [[164, 221, 50], [290, 131, 33], [472, 131, 33]],
  post: [[349, 135, 38]],
  signal: [[27, 191, 34], [740, 191, 34]],
}
function steam(c: Brush, sec: number) {
  for (let line = 0; line < 3; line++) {
    for (let i = 0; i < 52; i++) {
      const t = fract(i / 52 + sec * .4 + line * .39)
      const x = 184 + line * 5 + (2 + t * 4) * sin(t * 8 - 3 * sec + line) + 2 * sin(t * 14 + sec * 2) - t * 4
      const y = 289 - t * 46
      dot(c, x, y, '#ffecbc', (1 - t) * .34, 1 + Math.round(t * 2), 1)
      dot(c, x + 1, y, '#ffeece', (1 - t) * .09, 3, 2)
    }
  }
}

export function paintMotion(c: Brush, id: Car, t: number, cabin: HTMLImageElement,
  flags: { green: boolean, open: boolean, reply: boolean }) {
  // Everything until the interior layer is drawn passes behind the glass.
  if (id === 'observation' || id === 'sleeper') {
    const count = id === 'sleeper' ? 520 : 320
    for (let i = 0; i < count; i++) {
      const size = rand(i + 100)
      const x = (rand(i + 1) * 798 + t * (28 + 80 * size)) % 798 - 5
      const y = (rand(i + 46) * 306 + t * (6 + size * 23) + sin(t * 2 + i) * 2) % 306
      dot(c, x, y, '#e0f6ff', .35 + .55 * size, size > .84 ? 2 : 1, 1)
      if (size > .89) dot(c, x - 2, y - 1, '#ccecff', .39, 2, 1)
    }
  } else if (id === 'garden') {
    for (let i = 0; i < 400; i++) {
      const x = (rand(i) * 840 + 29 * t) % 840 - 12
      const y = (rand(i + 61) * 309 + t * (80 + rand(i + 9) * 112)) % 309
      for (let j = 0; j < 3; j++) dot(c, x - j, y - j * 4, '#a3efee', .34 - j * .07, 1, 4)
    }
  } else if (id === 'post') {
    for (let i = 0; i < 230; i++) {
      const x = (rand(71 + i) * 776 + t * (15 + i % 14)) % 776
      dot(c, x, 226 + rand(i) * 52, '#ffb991', .18 + .18 * sin(i + t * 2.6), 1 + i % 9, 1)
    }
    light(c, 206, 149, 46, '#ffd989', .32 + .32 * cos(t * 1.65))
  } else if (id === 'signal') {
    for (let i = 0; i < 60; i++) {
      const x = i * 13 + sin(t * .63 + i * .17) * 9
      light(c, x, 109 + 20 * sin(t * .5 + i * .16), 39, '#27ecbd', .11 + .09 * cos(t + i * .13))
    }
  } else {
    for (let i = 0; i < 70; i++) {
      dot(c, (rand(i) * 790 + t * (80 + rand(i) * 170)) % 790, 192 + rand(i + 17) * 72, '#ffce93', .38, i % 8, 1)
    }
  }
  c.globalAlpha = 1
  c.drawImage(cabin, 0, 0)
  c.globalCompositeOperation = 'screen'
  for (const [x, y, r] of lit[id]) light(c, x, y, r, '#ff9c28', .15 + .06 * sin(t * 2.4 + x) + .03 * sin(7 * t + x))
  // Sparse dust moving with the compartment, independent of the exterior.
  for (let i = 0; i < 86; i++) {
    const x = rand(i) * 755 + sin(t * .5 + i) * 9
    const y = 397 - ((rand(i + 56) * 376 + t * (3 + rand(i + 10) * 4)) % 376)
    dot(c, x, y, '#ffeeb0', .26 + .26 * sin(i * 23 + t * 1.6))
  }
  if (id === 'observation') {
    steam(c, t)
    if (flags.green) {
      c.globalAlpha = 1
      c.globalCompositeOperation = 'source-over'
      c.beginPath(); c.arc(567, 179, 8.5, 0, PI * 2); c.fillStyle = '#33d29c'; c.fill()
      c.globalCompositeOperation = 'screen'
      light(c, 567, 179, 26, '#4cff9b', .74)
      dot(c, 563, 175, '#f9ffdc', 1, 4, 3)
    }
  }
  if (id === 'luggage' && flags.open) light(c, 385, 274, 32, '#93ffab', .56)
  if (id === 'signal') light(c, 384, 300, 48, flags.reply ? '#ffe787' : '#47eabc', .31 + .19 * sin(t * 1.87))
  if (id === 'post') light(c, 475, 281, 56, '#4cffcb', .19 + .1 * cos(t * 1.8))
  if (id === 'garden') for (let i = 0; i < 26; i++) {
    const x = 20 + rand(i) * 730 + sin(t * .74 + i) * 14
    const y = 140 + rand(i + 64) * 203 + cos(t * .56 + i) * 12
    const v = .41 + .39 * cos(i + t * 2.24)
    light(c, x, y, 7, '#deff81', v)
    dot(c, x, y, '#ebff8a', v, 2, 2)
  }
  c.globalCompositeOperation = 'source-over'
  c.globalAlpha = 1
}
