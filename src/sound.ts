// The mix is synthesized locally and starts only after the player enables audio.
export type Effect = 'look' | 'change' | 'solve' | 'error' | 'tick' | 'reply'

let ctx: AudioContext | undefined
let bus: GainNode | undefined
let wheels: number | undefined

function chime(frequency: number, delay: number, seconds: number, volume: number, type: OscillatorType = 'sine') {
  if (!ctx || !bus) return
  const start = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = frequency
  gain.gain.setValueAtTime(.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + .012)
  gain.gain.exponentialRampToValueAtTime(.0001, start + seconds)
  osc.connect(gain).connect(bus)
  osc.start(start)
  osc.stop(start + seconds + .05)
}
const notes: Record<Effect, number[]> = {
  look: [659, 988], change: [330, 494, 440], solve: [494, 659, 988, 1318],
  error: [220, 185], tick: [740], reply: [392, 392, 587],
}
export function sound(kind: Effect) {
  if (!ctx || !bus) return
  notes[kind].forEach((f, i) => {
    chime(f, i * (kind === 'reply' ? .24 : .09), kind === 'tick' ? .075 : .68, kind === 'tick' ? .06 : .08)
    if (kind !== 'tick') chime(f * 2.01, i * .09, .24, .015)
  })
}
export function enableSound(enabled: boolean): boolean {
  if (!enabled) {
    if (wheels != null) window.clearInterval(wheels)
    wheels = undefined
    const old = ctx
    const gain = bus
    if (old && gain) {
      gain.gain.setTargetAtTime(0, old.currentTime, .025)
      window.setTimeout(() => { void old.close() }, 170)
    }
    ctx = undefined
    bus = undefined
    return true
  }
  if (ctx) {
    if (ctx.state === 'suspended') void ctx.resume()
    return true
  }
  try {
    const audio = new AudioContext()
    ctx = audio
    bus = audio.createGain()
    bus.gain.value = .43
    bus.connect(audio.destination)
    // Low-pass air and two off-beat wheel joints.
    const buffer = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate)
    const data = buffer.getChannelData(0)
    for (let n = 0; n < data.length; n++) data[n] = Math.random() * 2 - 1
    const source = audio.createBufferSource()
    const low = audio.createBiquadFilter()
    low.type = 'lowpass'
    low.frequency.value = 275
    source.buffer = buffer
    source.loop = true
    source.connect(low).connect(bus)
    source.start()
    let i = 0
    wheels = window.setInterval(() => {
      if (document.hidden) return
      chime(73, 0, .21, .064, 'triangle')
      chime(91, .153, .16, .048, 'triangle')
      chime(164, .157, .053, .026, 'triangle')
      if (++i % 11 === 0) chime([220, 246.94, 164.81, 185][i % 4], .45, 4, .019)
    }, 740)
    if (audio.state === 'suspended') void audio.resume()
    return true
  } catch {
    enableSound(false)
    return false
  }
}
export function quietWhenHidden() {
  if (document.hidden) void ctx?.suspend()
  else if (ctx?.state === 'suspended') void ctx.resume()
}
