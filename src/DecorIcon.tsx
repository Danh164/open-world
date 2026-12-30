import type { ReactNode } from 'react'

type Palette = [top: string, front: string, side: string]
const timber: Palette = ['#da8c44', '#9e492c', '#652f28']
const trim: Palette = ['#ffcb75', '#c2763a', '#904027']
const ivory: Palette = ['#fff8d6', '#f6d8a3', '#ce9563']
const jade: Palette = ['#39b9a7', '#197575', '#154e60']

// Cùng góc nhìn cho các mặt gỗ, hoa văn trên mặt bàn và chi tiết ở mặt trước.
type Face = { x: number; y: number; w: number; d: number; h: number }
function Box({ x, y, w, d, h, paint = timber, top, children }: Face & {
  paint?: Palette; top?: ReactNode; children?: ReactNode
}) {
  return <g transform={`translate(${x} ${y})`}>
    <g transform={`translate(${w} ${w / 5}) matrix(.75 -.5 0 1 0 0)`}>
      <rect width={d} height={h} fill={paint[2]}/>
    </g>
    <g transform="matrix(1 .2 0 1 0 0)">
      <rect width={w} height={h} fill={paint[1]}/>
      {children}
    </g>
    <g transform={`matrix(1 .2 -.75 .5 ${.75 * d} ${-.5 * d})`}>
      <rect width={w} height={d} fill={paint[0]}/>
      {top}
    </g>
  </g>
}

function Legs({ x, y, w, d, h }: Face) {
  return <>{[d - 5, 1].map(z => [1, w - 5].map(a =>
    <Box key={a} x={x + a + .75 * z} y={y + a / 5 - z / 2} w={4} h={h} d={4}/>
  ))}</>
}

function Bed() {
  return <>
    <Legs x={6} y={40} w={43} d={34} h={6}/>
    <Box x={6} y={35} w={43} d={34} h={6}/>
    <Box x={30} y={6} w={43} d={3} h={16}>
      <rect x="3" y="3" width="37" height="11" fill="#c07439"/>
      <path d="M16 7l5-3 5 3-5 3Z" fill="#ffcf6a"/>
    </Box>
    <Box x={7} y={30} w={41} d={31} h={5} paint={ivory}/>
    <Box x={9} y={29} w={39} d={20} h={9} paint={jade} top={<>
      <path d="M0 1h39v4H0zM0 13h39v6H0z" fill="#22627d"/>
      {[4,14,24,34].map(x => <path key={x} transform={`translate(${x} 9)`} fill="#ffdf80"
        d="M-4 0l4-3.5L4 0 0 3.5ZM-2 7l2-2 2 2-2 2Z"/>)}
    </>}>
      <path d="M0 4h39M0 7h39" stroke="#f1ca67" strokeWidth="1.4"/>
    </Box>
    {[0,1].map(i => <Box key={i} x={25 + 19 * i} y={16 + 3.8 * i} w={16} d={8} h={3} paint={ivory}/>)}
  </>
}

function Cabinet({ shelves }: { shelves: boolean }) {
  const x = shelves ? 10 : 15
  const y = shelves ? 16 : 11
  const w = shelves ? 48 : 38
  return <>
    <Legs x={x} y={45} w={w} d={13} h={4}/>
    <Box x={x - 1} y={44} w={w + 2} d={14} h={3} paint={trim}/>
    <Box x={x} y={y} w={w} d={13} h={44 - y}>
      {shelves ? <>
        <path fill="#502727" d="M3 1h42v12H3zM3 16h42v11H3z"/>
        {['#3c9c8d','#f9be5a','#d75a39','#699baa','#fcdf8d'].map((c,i) =>
          <rect key={c} x={5 + 4 * i} y={2 + i % 3} width="3.5" height={11 - i % 3} fill={c}/>)}
        <path fill="#b7e4cd" d="M31 3h7l-1 3 4 3-2 4h-9l-2-4 4-3Z"/>
        <path fill="#eaad60" d="M3 13h42v1H3zM6 18h14v9H6zM26 24h16v3H26z"/>
        <path fill="#438e93" d="M25 21h15v3H25z"/>
        <path fill="#e36c44" d="M29 18h12v3H29z"/>
        <path stroke="#6a3427" strokeWidth="2" d="M10 21h6"/>
      </> : [2,20].map((a,i) => <g key={a} transform={`translate(${a} 1)`}>
        <rect width="16" height="31" fill="#c57137"/>
        <path d="M2 2h12v18H2zM2 22h12v7H2z" fill="#934128"/>
        <path d="M3 4h10v16H3zM3 24h10v5H3z" fill="#ad552e"/>
        <rect x={i ? 2 : 11} y="13" width="3" height="6" rx="1.5" fill="#ffdc70"/>
      </g>)}
    </Box>
    <Box x={x - 1} y={y - 2} w={w + 2} d={14} h={3} paint={trim}/>
  </>
}

function Bench() {
  return <>
    <Legs x={7} y={39} w={52} d={17} h={6}/>
    <Box x={7} y={34} w={52} d={17} h={6}/>
    <Box x={17.5} y={11} w={52} d={3} h={17}>
      <path d="M3 2h46v12H3z" fill="#e3a24c"/>
      {[6,13,20,27,34,41].map(x => <path key={x} d={`M${x} 3v10`} stroke="#9f482b" strokeWidth="4"/>)}
    </Box>
    <Box x={11} y={30} w={44} d={14} h={5} paint={['#99b665','#578355','#376151']}/>
    {[7,55].map(x => <Box key={x} x={x} y={23 + (x - 7) / 5} w={4} d={15} h={12} paint={trim}/>)}
    <path fill="#bf452a" d="M44 34l6-12 12 1-4 15Z"/>
    <path fill="#fa8146" d="M44 34l6-12 11 2-6 13Z"/>
    <path fill="#ffdc76" d="M49 29l5-3 2 4-5 3Z"/>
  </>
}

function Table({ desk }: { desk: boolean }) {
  const y = desk ? 24 : 33
  return <>
    <Legs x={7} y={y + 3} w={50} d={21} h={44 - y}/>
    {desk && <Box x={37} y={33} w={19} d={19} h={14}>
      {[1,8].map(a => <g key={a}>
        <rect x="1" y={a} width="17" height="5" fill="#c76c38"/>
        <rect x="7" y={a + 1} width="5" height="2" fill="#ffd874"/>
      </g>)}
    </Box>}
    <Box x={7} y={y} w={50} d={21} h={5} paint={trim} top={desk && <>
      <path fill="#863629" d="M5 5h22v13H5z"/>
      <path fill="#fff8dd" d="M5 4l11 1 11-1v12l-11 1-11-1Z"/>
      <path stroke="#cb9f5d" d="M16 5v12M7 8h6M7 11h6M19 8h6M19 11h5"/>
      <path stroke="#374c50" strokeWidth="2" d="M21 17l10-7"/>
    </>}>
      <path d="M0 2h50" stroke="#833927" strokeWidth="2"/>
    </Box>
    {desk ? <>
      <Box x={44} y={24} w={13} d={10} h={3} paint={jade}/>
      <Box x={46} y={21} w={13} d={10} h={3} paint={ivory}/>
      <Box x={45} y={18} w={13} d={10} h={3} paint={['#db5534','#ac3830','#7c3428']}/>
    </> : <>
      <ellipse cx="36" cy="31" rx="12" ry="4" fill="#ab562b"/>
      <path d="M31 23q-12-7-9 2l8 4" stroke="#408278" strokeWidth="3" fill="none"/>
      <path fill="#44968d" d="M29 20h13l3 3 7-3-5 8-4 4H30l-4-6Z"/>
      <path fill="#a3ebd5" d="M29 20h12l2 6-4 5h-8l-5-5ZM43 24l9-4-6 6Z"/>
      <path fill="#287072" d="M27 20l8-4 9 4-8 2Z"/>
      <circle cx="35" cy="16" r="2.5" fill="#f3bd55"/>
      {[[23,31],[44,36],[55,31]].map(([x,a]) => <g key={x} transform={`translate(${x} ${a})`}>
        <path fill="#c3f2dc" d="M-5 0H5L3 6h-6Z"/>
        <ellipse rx="4.5" ry="1.8" stroke="#4d988e" fill="#ad592b"/>
      </g>)}
    </>}
  </>
}

function Stool() {
  return <>
    <path d="M26 23l-5 23m32-23 6 22M39 29v23" stroke="#733327" strokeWidth="7"/>
    <path d="M21 39l18 6 20-7" stroke="#ac552d" fill="none" strokeWidth="4"/>
    <path fill="#8a3e22" d="M16 18h48v7q-5 10-24 10T16 25Z"/>
    <ellipse cx="40" cy="18" rx="24" ry="11" fill="#e99743"/>
    <ellipse cx="40" cy="18" rx="19" ry="8" fill="#c66833" stroke="#ffcf73" strokeWidth="2"/>
    <path d="M29 19l12-6 11 5-12 5Z" fill="#eb9343"/>
  </>
}

function Pot({ flowers }: { flowers: boolean }) {
  return flowers ? <>
    <path d="M40 37L22 17M40 37L35 9M40 37L51 10M40 37L59 23" stroke="#387451" strokeWidth="2.5"/>
    <path fill="#4b9650" d="M37 33l-15-1-9-11 14 1ZM44 34l11-12 12 4-9 7ZM41 22L31 9l11-5Z"/>
    {[[23,16],[50,12],[58,23],[35,10],[39,22]].map(([x,y],i) => <g key={x} transform={`translate(${x} ${y})`}>
      <path d="M-8 0l2-5 6 1 4-3 4 4-2 6-5 4-6-1Z" fill={i % 2 ? '#ff9f27' : '#df4b4c'}/>
      <path d="M-6-1l4-5 4 1 2 4-5 3Z" fill={i % 2 ? '#ffdc4d' : '#ff9490'}/>
      <circle r="2" fill="#ffeb8e"/>
    </g>)}
    <path fill="#214c74" d="M31 30h18l-1 5 6 8-3 8-6 4H34l-7-6-1-7 7-7Z"/>
    <path fill="#418dac" d="M31 30h13l-1 5 4 8-2 7-6 4-8-4-5-8 7-7Z"/>
    <path d="M32 32h16M28 42q11 5 24 0M30 48q11 4 20 0" stroke="#ffefbd" strokeWidth="2" fill="none"/>
  </> : <>
    <path d="M40 45V14M40 35L20 17M40 34L56 17" stroke="#386340" strokeWidth="3"/>
    {[[-70,27],[-38,29],[2,32],[38,29],[71,28]].map(([angle,l],i) =>
      <g key={angle} transform={`translate(40 ${i % 2 ? 30 : 34}) rotate(${angle}) scale(1 ${l/30})`}>
        <path d="M0 0l-7-12 1-10 6-8 7 11-1 11Z" fill={i % 2 ? '#337851' : '#549542'}/>
        <path d="M0 0l-7-12 1-10 6-8-2 14Z" fill={i % 2 ? '#70af4c' : '#a0cb45'}/>
      </g>)}
    <path fill="#bd9566" d="M22 33h36l-4 17-9 5H33l-8-5Z"/>
    <path fill="#fff2c0" d="M22 33h28l-2 17-6 5h-8l-9-5Z"/>
    <path stroke="#21567c" strokeWidth="3" fill="none" d="M21 34q18 5 38 0M26 49q14 6 28 0"/>
    <path fill="#266691" d="M33 44l6-5 5 5-5 5Zm-8-3 5 1 2 4-6-1Zm28 0-5 1-2 4 6-1Z"/>
  </>
}

function Lamp() {
  return <>
    <ellipse cx="40" cy="51" rx="13" ry="4" fill="#632d25"/>
    <path stroke="#703425" strokeWidth="5" d="M40 51V8"/>
    <path d="M27 14l10-7h6l10 7 4 12-8 11H31l-8-11Z" fill="#d74025"/>
    <path d="M27 14l10-5h5l8 5 4 11-7 10H32l-7-10Z" fill="#ff9223"/>
    <path d="M32 15l7-7 8 7 1 10-5 11h-7l-6-11Z" fill="#ffdd59"/>
    <path d="M38 14l3-3 3 9-3 10h-3l-3-9Z" fill="#ffffba"/>
    <path d="M32 9l4-5h8l4 5ZM30 35h20l-4 4H34Z" fill="#803125"/>
    <path d="M45 39h3l2 9h-7Z" fill="#e3421f"/>
    <circle cx="46.5" cy="40" r="2" fill="#ffb638"/>
  </>
}

function Rug() {
  return <g transform="matrix(1 .25 -.75 .85 31 10)">
    <rect x="2" y="2" width="44" height="34" fill="#794019" opacity=".18"/>
    <path stroke="#b95b38" strokeWidth="3" strokeDasharray="1.6 1.6" d="M0 0v34M44 0v34"/>
    <rect x="1" width="42" height="34" fill="#23475d"/>
    <rect x="4" y="2" width="36" height="30" fill="#fcca6c"/>
    <rect x="6" y="5" width="32" height="24" fill="#c7492b"/>
    <path d="M9 17L22 6l13 11-13 11Z" fill="#ffda82"/>
    <path d="M14 17l8-7 8 7-8 7Z" fill="#285975"/>
    <path d="M18 17l4-3 4 3-4 3ZM8 7h5v5H8zm23 0h5v5h-5zM8 22h5v5H8zm23 0h5v5h-5z" fill="#fff1c0"/>
  </g>
}

function Radio() {
  return <>
    <Legs x={10} y={42} w={47} d={15} h={5}/>
    <Box x={10} y={35} w={47} d={15} h={8} paint={trim}>
      <path d="M2 1h43v6H2z" fill="#953c2b"/>
      <path d="M20 4h7" stroke="#ffcf70" strokeWidth="2"/>
    </Box>
    <path d="M55 18L66 4" stroke="#544342" strokeWidth="2"/>
    <Box x={19} y={12} w={36} d={10} h={21}>
      <rect x="2" y="2" width="32" height="17" rx="2" fill="#ffc778"/>
      <circle cx="11" cy="10.5" r="7.5" fill="#572825"/>
      {[6,9,12,15].map(y => <path key={y} stroke="#cd793f" strokeWidth="1.5" d={`M6 ${y}h10`}/>)}
      <rect x="20" y="4" width="12" height="6" rx="1" fill="#25535a"/>
      <path d="M27 5v4" stroke="#fff4a1" strokeWidth="2"/>
      <circle cx="23" cy="14" r="2.5" fill="#5d2b20"/>
      <circle cx="30" cy="14" r="2.5" fill="#5d2b20"/>
    </Box>
  </>
}

const pictures: Record<string, ReactNode> = {
  bed: <Bed/>, wardrobe: <Cabinet shelves={false}/>, shelf: <Cabinet shelves/>,
  bench: <Bench/>, tea: <Table desk={false}/>, stool: <Stool/>,
  plant: <Pot flowers={false}/>, flower: <Pot flowers/>, lamp: <Lamp/>,
  desk: <Table desk/>, rug: <Rug/>, radio: <Radio/>,
}

export function DecorIcon({ kind }: { kind: string }) {
  const narrow = kind === 'lamp' || kind === 'plant' || kind === 'flower'
  return <svg viewBox="0 0 80 60" width="64" height="48" aria-hidden="true">
    {kind !== 'rug' && <ellipse cx="41" cy={narrow ? 53 : 48} rx={narrow ? 17 : 32} ry={narrow ? 3 : 8}
      fill="#794019" opacity=".14" transform={narrow || kind === 'stool' ? undefined : 'rotate(8 41 48)'}/>}
    {pictures[kind]}
  </svg>
}
