export const cars = [
  { id: 'luggage', name: '行李车厢', climate: '赤沙', sky: 'dunes', near: 'sand', opening: '沙子落了一地，三块行李牌还在轻轻碰响。' },
  { id: 'sleeper', name: '霜雪卧铺', climate: '霜原', sky: 'glacier', near: 'pines', opening: '铺位上只剩一个浅坑，霜花正沿着镜框爬。' },
  { id: 'observation', name: '观景车厢', climate: '月夜', sky: 'winter', near: 'pines', opening: '对座的乘客不见了。茶还冒着热气。' },
  { id: 'garden', name: '雨林温室', climate: '阵雨', sky: 'humid', near: '', opening: '雨点敲着玻璃穹顶。罩子里，一朵花开着。' },
  { id: 'post', name: '潮汐邮车', climate: '海雾', sky: 'ocean', near: '', opening: '海水拍在窗下。邮袋里有封信寄给了这趟车。' },
  { id: 'signal', name: '星穹信号室', climate: '极光', sky: 'aurora', near: '', opening: '左轨上明明空无一物，却亮着占线的红灯。' },
] as const

export type Car = (typeof cars)[number]['id']
export const carNumber = (car: Car) => '0' + (cars.findIndex(c => c.id === car) + 1)
export const carInfo = (id: Car) => cars.find(car => car.id === id)!
export const locationName = (id: Car) => carNumber(id) + '  ' + carInfo(id).name

export type Evidence = {
  name: string
  kind: '线索' | '物品' | '见闻' | '机关' | '乘客故事'
  where: Car
  detail: string
  note: string
  inBag?: boolean
  useAt?: Car
}

export const records = {
  ticket: {
    name: '遗落的车票', kind: '线索', where: 'observation', inBag: true,
    detail: '票面朝下，背后用铅笔写着「请替我留座」。到站一栏被打了两个孔，只有座位号还清楚。',
    note: '03 车 · 07 座。把座位号输入门旁的红色检票器。',
  },
  clock: {
    name: '黄铜挂钟', kind: '线索', where: 'observation',
    detail: '钟芯咔嗒咔嗒地响着，分针每次走到刻度边上，就会退回来。铜框下刻着「全列以此钟为准」。',
    note: '全列标准时停在 23:47。窗外的树仍在向后退。',
  },
  diary: {
    name: '乘客日记', kind: '线索', where: 'observation',
    detail: '「陆衡的座号比 07 大。他一直惦记着 12 号牌上的燕子，偏偏没领到那块。我给他画了一只，他夹进了表盖。」',
    note: '陆衡的座号大于 07，行李牌不是 12 号。',
  },
  validator: {
    name: '检票器', kind: '机关', where: 'observation',
    detail: '黄铜小窗里滚过一行字。「已验票。07 座乘客没有下车记录。遗留物品请送往 01 车行李柜。」',
    note: '07 座的交接匣里有一把万能钥匙。',
  },
  cup: {
    name: '温热的红茶', kind: '见闻', where: 'observation',
    detail: '杯沿留着半圈浅浅的茶渍。你把杯子推回原位，桌板底下响起三声轻叩。短，短，长。你敲了一下，那边也回了一下。',
    note: '隔着桌板，有人回应了你。',
  },
  scarf: {
    name: '孔雀蓝围巾', kind: '见闻', where: 'observation',
    detail: '围巾的流苏还在晃。针脚歪斜的小燕子旁有两个字，「小满」。小小的手似乎拆了又缝，才把两只翅膀缝得一样长。',
    note: '一个叫小满的孩子在围巾上绣了燕子。',
  },
  transfer: {
    name: '箱上的寄存联', kind: '见闻', where: 'observation',
    detail: '「地图请勿折叠。箱内有一只纸燕子，翅膀松了，搬运时请小心。」下面另有一行铅字，旅客的正式行李牌统一挂在 01 车。',
    note: '这是寄存联。查验号码要看 01 车的三块铜牌。',
  },
  rules: {
    name: '旧乘务规章', kind: '见闻', where: 'observation',
    detail: '「站台和车厢并行时，将灯举过肩头。只要看得见接站的人，就别急着把名字从册子上划掉。」末尾有人画了一高一矮两个人。',
    note: '书页磨得发亮。这句话被许多双手指过。',
  },
  tags: {
    name: '三枚行李牌', kind: '线索', where: 'luggage',
    detail: '三块牌子都有两道齿痕。你把它们翻过来，在叶纹牌背面发现了浅浅的「04 座」压印。',
    note: '12 燕纹、24 叶纹、36 月纹。04 座领了 24 号。',
  },
  manifest: {
    name: '托运交接单', kind: '线索', where: 'luggage',
    detail: '名单、座号和牌号各列了一遍，水渍冲掉了连接它们的细线。值班员在页边补了一句，「沈岚的牌号比苏葵的小」。',
    note: '沈岚、苏葵、陆衡各坐 04、07、11 之一，牌号各异。沈岚的牌号小于苏葵。',
  },
  locker: {
    name: '失物保管柜', kind: '机关', where: 'luggage',
    detail: '柜门留着铜钥匙的划痕。干燥的地图纸在里面沙沙地响，失物签写的是「03 车 07 座」。',
    note: '失物签、姓名和行李牌必须属于同一人。',
  },
  scale: {
    name: '弹簧秤', kind: '见闻', where: 'luggage',
    detail: '空秤压着一张旧字条。「别把信放上来称。写着想家的信，重得很。」末尾画着邮差的小帽子。',
    note: '邮差喜欢留字条逗同行的人笑。',
  },
  watch: {
    name: '银壳怀表', kind: '线索', where: 'sleeper', inBag: true,
    detail: '表盖内刻着「陆衡修表铺」。一根银丝把表冠固定在调校位置，分针走在十二点之后的第二格。',
    note: '怀表显示次日 00:02，表链上系着「以观景厢为准」。',
  },
  mirror: {
    name: '结霜的镜子', kind: '见闻', where: 'sleeper',
    detail: '霜下有指尖划过的痕迹。用手擦，白雾又涌上来。镜框的小铭牌提示「侧光显字」。',
    note: '斜照的灯或许能读出镜上的字。',
  },
  manual: {
    name: '校时手册', kind: '线索', where: 'sleeper',
    detail: '「越过午夜时，往后一天数。快表留下的记录，要减去它多走的分钟。」末页夹着一颗松针，已经冻得透明。',
    note: '快表记录的时间减去快出的分钟数，才是标准时。',
  },
  chart: {
    name: '旧时刻表', kind: '物品', where: 'garden', inBag: true, useAt: 'sleeper',
    detail: '雨把纸边打湿了。表头盖着陆衡的戳，「当夜暂用银表抄录」。四行到站栏都被挖去了一个小方块。',
    note: '银表记录依次是 23:32、23:42、23:52、次日 00:02。',
  },
  flower: {
    name: '一刻花', kind: '见闻', where: 'garden',
    detail: '一片花瓣贴着玻璃，像一只小小的手。育种员苏葵在盆底写道，「等这朵花开满十五分钟，给我女儿看一次日出。」',
    note: '只有配水正确，花瓣才会依次打开。',
  },
  valves: {
    name: '三联配水阀', kind: '见闻', where: 'garden',
    detail: '三只阀门分别刻着雪花、叶片和水滴。红铜管一路伸向玻璃罩，压力表的指针都停住了。',
    note: '泵房正在等校时信号。总水量写在管道旁。',
  },
  lamp: {
    name: '三色信号灯', kind: '物品', where: 'post', inBag: true, useAt: 'sleeper',
    detail: '你拨动外圈的铜环，灯罩的三面依次亮起。圆形绿光用来放行，三角琥珀光用来查验，十字红光用来占线。',
    note: '灯柄上刻着「低角度照射，可辨认冰面划痕」。',
  },
  letter: {
    name: '未寄出的信', kind: '线索', where: 'post',
    detail: '「妈妈，这次算我先到。你一看见窗边挂的那盏绿灯，就把围巾举起来。我个子长高了，你可能认不出我了。」',
    note: '署名小满。信封只剩一个「汀」字，邮戳却盖在车内。',
  },
  radio: {
    name: '收报机', kind: '见闻', where: 'post',
    detail: '电键在自己起落，短短长，短短长。你抽出纸带，看见一排排「待接收」的字样。',
    note: '有一台收报机正同步重复这里的信号。',
  },
  receipt: {
    name: '占线回执', kind: '线索', where: 'signal',
    detail: '「23:17 一人。23:27 一人。23:37 一人。23:47 一人。到达四人，离车零人。」打字机还在不停敲着最后两个字。',
    note: '四人仍在列车上，第一条回执来自一条看不见的平行轨道。',
  },
  compass: {
    name: '双轨定向盘', kind: '见闻', where: 'signal',
    detail: '两枚指针完全叠在一起。定向盘的边缘，画着两列并排行驶的列车，其中一列只刻了轮廓。',
    note: '盘面留下两个刻度槽，分别标着「行车」和「候车」。',
  },
  lever: {
    name: '回声扳柄', kind: '机关', where: 'signal',
    detail: '一根细线从扳柄下方伸到车底。旁边的小字写着「报平安用，不改变行车方向」。',
    note: '传回的敲击声来自另一侧。',
  },
  keepsake: {
    name: '小满的回信', kind: '乘客故事', where: 'post',
    detail: '「检票员，您说我绣的燕子两边一样长，其实右边少了一针。妈妈回来时一眼就能看出来。麻烦您别告诉她，我好久没听她笑了。」',
    note: '随信附了一枚歪翅膀的纸燕子。等她们见面，你再把它取出来。',
  },
  key: {
    name: '万能钥匙', kind: '物品', where: 'observation', inBag: true, useAt: 'luggage',
    detail: '确认 07 座后，检票器吐出一把铜钥匙。钥柄上压着夜班检票员的印记，齿纹能随锁孔改变。',
    note: '到 01 车打开失物保管柜。抵达后会自动使用。',
  },
  story: {
    name: '沈岚的归途', kind: '乘客故事', where: 'luggage',
    detail: '「小满问我，站台拆了，地图上还留不留白汀？我说留。只要还有人去接你，那里就算一站。」地图背面粘着一张信号室通行证。',
    note: '07 座的沈岚是制图员。她给女儿画了一张回家的地图。',
  },
  pass: {
    name: '信号室通行证', kind: '物品', where: 'luggage', inBag: true, useAt: 'signal',
    detail: '铜片上刻着一只回头的燕子。背面是沈岚的笔迹，「如果听见敲击声，请替我回一声。」',
    note: '可进入 06 车星穹信号室。',
  },
} as const satisfies Record<string, Evidence>

export type Id = keyof typeof records
export type Hotspot = {
  id: Id
  x: number
  y: number
  w: number
  h: number
  hidden?: boolean
}
const at = (id: Id, x: number, y: number, w: number, h: number, hidden = false): Hotspot =>
  ({ id, x, y, w, h, hidden })
export const spots: Record<Car, Hotspot[]> = {
  observation: [
    at('ticket', 266, 337, 105, 56),
    at('diary', 685, 354, 96, 59),
    at('validator', 567, 203, 62, 92),
    at('clock', 493, 82, 54, 54),
    at('cup', 190, 299, 54, 45, true),
    at('scarf', 347, 255, 48, 100, true),
    at('transfer', 696, 270, 66, 61, true),
    at('rules', 73, 374, 90, 48, true),
  ],
  luggage: [
    at('tags', 163, 209, 93, 63),
    at('manifest', 684, 235, 98, 126),
    at('locker', 385, 275, 161, 117),
    at('scale', 137, 314, 120, 80, true),
  ],
  sleeper: [
    at('watch', 211, 336, 84, 78),
    at('mirror', 696, 194, 98, 162),
    at('manual', 66, 341, 105, 82),
  ],
  garden: [
    at('chart', 598, 319, 116, 79),
    at('flower', 164, 227, 93, 119),
    at('valves', 381, 218, 161, 141),
  ],
  post: [
    at('lamp', 475, 275, 83, 142),
    at('letter', 650, 341, 98, 70),
    at('radio', 157, 298, 157, 79),
  ],
  signal: [
    at('receipt', 166, 349, 145, 60),
    at('compass', 384, 299, 182, 181),
    at('lever', 577, 302, 67, 115),
  ],
}

export type Reply = 'knock' | 'light'
export type Game = {
  car: Car
  found: Id[]
  visited: Car[]
  reply?: Reply
  audio: boolean
  reduced: boolean
  glints: boolean
  guided: boolean
  panned: boolean
}
export const newGame = (): Game => ({
  car: 'observation', found: [], visited: ['observation'], audio: false,
  reduced: typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  glints: true, guided: true, panned: false,
})

export const saveKey = 'evernight.express:prologue:1'
export function readSave(): Game {
  const blank = newGame()
  try {
    const item = localStorage.getItem(saveKey)
    if (!item) return blank
    const s: Game = JSON.parse(item)
    if (!s || !Array.isArray(s.found) || !Array.isArray(s.visited)) return blank
    const found = [...new Set(s.found.filter(id => Object.hasOwn(records, id)))]
    const valid = (c: Car) => cars.some(car => car.id === c) && (c !== 'signal' || found.includes('pass'))
    const car = valid(s.car) ? s.car : 'observation'
    return {
      car, found, visited: [...new Set([...s.visited.filter(valid), car])],
      reply: found.includes('pass') && (s.reply === 'knock' || s.reply === 'light') ? s.reply : undefined,
      audio: s.audio === true, glints: s.glints !== false, guided: s.guided !== false, panned: s.panned === true,
      reduced: typeof s.reduced === 'boolean' ? s.reduced : blank.reduced,
    }
  } catch { return blank }
}

export function add(game: Game, ...ids: Id[]): Game {
  const next = { ...game, found: [...new Set([...game.found, ...ids])] }
  if (!isRead(next, 'keepsake') && seenSpots(next) === totalSpots) next.found.push('keepsake')
  return next
}
export const go = (game: Game, car: Car): Game => {
  if (car === 'signal' && !game.found.includes('pass')) return game
  return { ...game, car, visited: [...new Set([...game.visited, car])] }
}
export const inBag = (id: Id) => (records[id] as Evidence).inBag === true
export const needForCase: Id[] = ['key', 'diary', 'tags', 'manifest']
export const names = ['陆衡', '沈岚', '苏葵'] as const
export const labels = ['12', '24', '36'] as const
export const fullLabel = ['燕纹', '叶纹', '月纹'] as const
export const seatCode = '07'
export const matchesOwner = (name: string, label: string) => name === '沈岚' && label === '12'
export const isRead = (s: Game, id: Id) => s.found.includes(id)
export const totalSpots = Object.values(spots).flat().length
export const seenSpots = (s: Game) => Object.values(spots).flat().filter(p => isRead(s, p.id)).length

export function objective(s: Game): Id | undefined {
  if (s.reply) return
  if (!isRead(s, 'ticket')) return 'ticket'
  if (!isRead(s, 'key')) return 'validator'
  if (!isRead(s, 'pass')) {
    const missing = needForCase.filter(id => !s.found.includes(id))
    return missing.find(id => records[id].where === s.car) ?? missing[0] ?? 'locker'
  }
  return isRead(s, 'receipt') ? 'lever' : 'receipt'
}

const steps: Partial<Record<Id, string>> = {
  ticket: '点击发光的车票，查看线索',
  validator: '点击门旁的检票器，输入座位号',
  diary: '翻开右桌的乘客日记',
  tags: '查看左侧挂着的三枚行李牌',
  manifest: '阅读右侧的托运交接单',
  locker: '用万能钥匙打开失物保管柜',
  receipt: '读一读左边的占线回执',
  lever: '试着用红色扳柄回应对面',
}
export function guidance(s: Game) {
  const id = objective(s)
  if (!id) return '序章已完成，仍可自由调查'
  const entry = records[id]
  if (entry.where !== s.car) return '前往 ' + locationName(entry.where) + '，调查' + entry.name
  return steps[id]!
}
export function narration(s: Game) {
  if (s.reply && s.car === 'signal') return '平行的轨道上，有人替你点亮了一盏灯。'
  const o = objective(s)
  if (o && records[o].where === s.car) {
    if (o === 'validator') return '票上有两组数字。检票器要的是哪一组？'
    if (o === 'diary') return '一把钥匙掉了出来。谁把日记落在了这里？'
    if (o === 'locker') return '现在，可以把名字还给 07 座了。'
    if (o === 'lever') return '回执背面还在震动。有人在等你的回答。'
  }
  if (s.car === 'observation' && isRead(s, 'pass')) return '沈岚说过，只要有人去接，那里就算一站。'
  return carInfo(s.car).opening
}

export function hints(s: Game): string[] {
  const id = objective(s)
  if (!id) {
    const left = Object.values(spots).flat().find(p => !isRead(s, p.id))
    if (!left) return ['全车的线索都找齐了。打开手记，读一读小满的回信吧。']
    const e = records[left.id]
    return ['车厢图上标出了各处的调查进度。找到全部物件，会收到一封特别的回信。', '还有一处可以看看，' + locationName(e.where) + '里的' + e.name + '。']
  }
  if (id === 'ticket') return ['先在 03 车查看茶杯旁的纸票。发光的菱形会标出重要物件。', '查看后，票面会保存在行囊里。点击底部的引导文字也能找到它。']
  if (id === 'validator') return ['车厢号与座位号用途不同。门旁的机器只认座位号。', '座位号只有一位时，前面加一个 0。', '将两只转轮调到 0 和 7，按下「检票」。']
  if (id === 'locker') return ['先确定座号最大的乘客。04 座已领 24 号，再看看谁没拿到 12 号。', '陆衡只能坐 11 座。他拿不到 12 和 24，因此领了 36。07 座只剩 12 号。', '沈岚的牌号比苏葵小。所以 07 座是沈岚，领的是 12 号燕纹牌。']
  if (id === 'lever') return ['在星穹信号室里找红色圆柄。两种回应都能把消息传出去。']
  return ['打开车厢图，前往 ' + locationName(records[id].where) + '。', steps[id] + '。查看过的线索可以在手记里重读。']
}
