import { Icon, TrainMark } from './Icons'
import { carInfo, carNumber, fullLabel, labels, records, spots } from './model'
import type { Id } from './model'

function Ticket() {
  return <div className="ticket-paper" role="img" aria-label="无尽号单程票，03 车，07 座，票号 01847">
    <div className="ticket-main">
      <div className="ticket-head"><TrainMark/><b>永夜列车</b><em>单程</em></div>
      <div className="dest">暮港<span/> <i aria-label="两个打孔"/></div>
      <div className="seat-data"><span>03<small>车</small></span><em/><span>07<small>座</small></span></div>
      <div className="serial"><span>无尽号</span> № 01847</div>
    </div>
    <div className="ticket-stub"><b>副券</b><span>03</span><span>07</span><i/></div>
  </div>
}

function Watch({ pocket }: { pocket: boolean }) {
  const mins = pocket ? 2 : 47
  const hours = pocket ? 0 : 11
  return <svg className="watch-face" viewBox="0 0 240 250" role="img" aria-label={pocket ? '00:02' : '23:47'}>
    <defs><linearGradient id="copper" x2=".92" y2=".7">
      {(pocket ? ['#777d85','#f0ebe0','#777b80','#d3d3c6','#727783'] : ['#b6733f','#ffe598','#a85c26','#fabe58','#815137']).map((v,i)=>
        <stop key={i} offset={i/4} stopColor={v}/>)}
    </linearGradient></defs>
    {pocket && <><circle cx="120" cy="22" r="17" fill="none" stroke="url(#copper)" strokeWidth="5"/>
      <rect x="108" y="27" width="24" height="17" rx="3" fill="url(#copper)"/></>}
    <circle cx="120" cy="135" r="103" fill="url(#copper)" />
    <circle cx="120" cy="135" r="94" stroke="#352118" strokeWidth="4" fill="#f1d299" />
    <circle cx="120" cy="135" r="81" stroke="#875833" fill="none"/>
    <circle cx="120" cy="135" r="47" stroke="#ba8750" strokeDasharray="1 4" fill="none"/>
    {Array.from({length:60}, (_,i) => <line key={i} x1="120" y1="47" x2="120" y2={i % 5 ? 51 : 56}
      stroke="#472918" strokeWidth={i % 5 ? 1 : 2} transform={'rotate(' + i*6 + ' 120 135)'} />)}
    {Array.from({length:12}, (_,i) => <text x={120+65*Math.sin(i*Math.PI/6)} y={141-65*Math.cos(i*Math.PI/6)}
      key={i} fontSize="19" textAnchor="middle" fill="#3c231c">{i || 12}</text>)}
    <path d="M117 147l-1-36 4-24 4 24-1 36Z" fill="#34221e" transform={'rotate('+(30*hours+.5*mins)+' 120 135)'}/>
    <path d="M118 148l-1-58 3-23 3 23-1 58Z" fill="#34221e" transform={'rotate('+6*mins+' 120 135)'}/>
    <circle cx="120" cy="135" r="5" fill="#9f4928"/>
  </svg>
}
function MasterKey() {
  return <svg className="master-key" viewBox="0 0 324 173" role="img" aria-label="一把齿纹能随锁孔改变的黄铜钥匙" fill="none" strokeLinejoin="round">
    <defs><linearGradient id="key" x2=".14" y2="1">
      {['#925329','#ffd482','#d69b4c','#ffea9d','#c7853c','#6a361a'].map((v,i)=><stop key={v} offset={i/5} stopColor={v}/>)}
    </linearGradient></defs>
    <g transform="rotate(-15 162 86)" stroke="url(#key)" strokeWidth="9">
      <path d="M119 86H292M280 86v27h-15V99h-10v7h-14V86" strokeWidth="13"/>
      <path d="M121 78V94M139 74v24M222 78v16M291 81v10"/>
      <path d="M117 86C107 76 119 57 96 57 90 28 56 31 51 57 14 44 12 128 51 115 55 141 92 143 96 115 119 115 107 97 117 86Z" />
      <path d="M47 86 73 61l27 25-27 25Z" strokeWidth="5"/>
      <path d="M73 53v66M39 86h73" strokeWidth="3"/>
      <circle cx="73" cy="86" r="12" strokeWidth="5" fill="#386058"/>
      <path d="M145 84h72" stroke="#fff0bc" strokeWidth="2"/>
    </g>
  </svg>
}

export function Artifact({ id }: { id: Id }) {
  const { name, where } = records[id]
  if (id === 'ticket') return <Ticket/>
  if (id === 'key') return <MasterKey/>
  if (id === 'clock' || id === 'watch') return <Watch pocket={id === 'watch'} />
  if (id === 'tags') return <div className="claim-tags">{labels.map((tag, i) =>
    <div key={tag}><i/><Icon name={(['bird','leaf','moon'] as const)[i]} size={32}/><b>{tag}</b>
      <span>{fullLabel[i]}</span><small>{i === 1 ? '04 座' : '无尽号'}</small></div>)}</div>
  if (id === 'chart' || id === 'manifest') {
    const chart = id === 'chart'
    const rows = chart
      ? [['甲','23:32','—'],['乙','23:42','—'],['丙','23:52','—'],['丁','00:02','次日']]
      : [['乘客','沈岚','苏葵','陆衡'],['座号','04','07','11'],['行李牌','12','24','36']]
    return <div className="ledger-paper">
      <div>{chart ? '银表抄录' : '行李托运处'}</div>
      <h3>{chart ? '夜班时刻表' : '托运交接单'}</h3>
      <table><tbody>
        {rows.map(row => <tr key={row[0]}>{row.map((s,i) => <td key={i}>{s}</td>)}</tr>)}
      </tbody></table>
      <p>{chart ? '校时前暂依银表记。' : '各行单独登记，请勿按列配对。'}</p>
      <small>{chart ? '陆衡　记' : '沈岚的牌号比苏葵的小。'}</small>
    </div>
  }
  if (id === 'pass' || id === 'story') return <div className="entry-pass">
    <Icon name="bird" size={48} width={1.15}/><b>星穹信号室</b><span>通 行 证</span><i>06</i>
  </div>
  if (id === 'keepsake') return <div className="keepsake">
    <Icon name="bird" size={64} width={1.1}/><span>致夜班检票员</span>
    <small>白汀 · 小满</small>
  </div>
  if (id === 'receipt') return <div className="slip">
    <b>占 线 回 执</b>
    <p>23:17　＋ 1 人<br/>23:27　＋ 1 人<br/>23:37　＋ 1 人<br/>23:47　＋ 1 人</p>
    <p>到达　4 人<br/>离车　0 人</p>
  </div>
  const target = spots[where].find(p => p.id === id)!
  const width = Math.max(131, target.w * 1.64, target.h * 1.7)
  const height = width * .8
  const x = Math.min(768-width, Math.max(0, target.x-width/2))
  const y = Math.min(448-height, Math.max(0, target.y-height/2))
  return <div className="detail-cut">
    <div role="img" aria-label={name + '的近景'} style={{
      backgroundImage: 'url(./art/' + where + '.png), url(./art/' + carInfo(where).sky + '.png)',
      backgroundSize: (768/width*100) + '% auto',
      backgroundPosition: (x/(768-width)*100) + '% ' + (y/(448-height)*100) + '%',
    }} />
    <span>无尽号　/　{carNumber(where)} 车</span>
  </div>
}
