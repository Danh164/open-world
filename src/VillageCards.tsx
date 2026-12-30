import { useId } from 'react'

// Các mảng màu nền chung cho bốn ký ức ở chợ.
function Sky({dawn=false,wet=false}:{dawn?:boolean;wet?:boolean}) {
  const sky=useId()
  return <>
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor={wet?'#409797':dawn?'#df774c':'#49a6a2'}/>
        <stop offset="1" stopColor={dawn?'#ffda82':'#ffeba8'}/>
      </linearGradient>
    </defs>
    <path fill={`url(#${sky})`} d="M0 0H480V145H0Z"/>
    <circle cx={dawn?250:385} cy={dawn?70:56} r="32" fill="#fff3bb"/>
    <path fill="#fff9d6" opacity=".72" d="M-8 42Q15 19 51 30Q82-2 118 32Q160 25 170 40L212 45H-8ZM290 62L343 57Q365 44 392 51Q417 28 447 49Q474 38 488 50V62Z"/>
    <path fill="#ffecaa" d="M51 50H227L108 54ZM310 68H480L415 71ZM184 29H295L264 32Z"/>
  </>
}

function Palm({x,y,s=1}:{x:number;y:number;s?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path fill="#214f43" d="M-4 0Q2-32-1-64H2Q6-26 3 0Z"/>
    <g transform="translate(0 -60)">
      {[-122,-85,-46,-8,31,70,105].map((a,i)=>
        <path key={a} transform={`rotate(${a}) scale(${i%3===1?1:.78})`} fill={i%2?'#1d6351':'#27715c'}
          d="M0 1L-12-14L-7-13L-12-22L-3-18L-3-25L1-20L6-25L5-18L14-21L10-15L13-15Z"/>)}
      <path fill="#16443e" d="M-5 10Q-13 4-10-5Q0-2 0 2Q2-5 10-5Q12 5 6 10L2 6L0 13Z"/>
    </g>
  </g>
}

function Hills() {
  return <>
    <path fill="#76a793" d="M0 69L47 48L120 93L179 73L227 96L300 61L334 83L398 68L480 100V145H0Z"/>
    <path fill="#43887d" d="M0 91L64 72Q120 87 144 111L213 103L246 85L281 97L325 88L391 108L451 76L480 82V149H0Z"/>
    <path fill="#296a61" d="M0 130V98Q55 75 117 119L180 123L220 110L275 125Q352 86 403 106L480 88V145H0Z"/>
    <path fill="#ffecad" d="M188 59Q195 57 201 61Q205 53 214 52Q205 56 202 65Q194 60 188 59ZM210 68Q218 64 224 68Q227 60 236 60Q228 64 225 72Q219 67 210 68Z"/>
  </>
}

function Steam({x,y}:{x:number;y:number}) {
  return <path transform={`translate(${x} ${y})`} fill="#fff9d2" opacity=".8"
    d="M0 0C-29-28 28-46 0-69C39-48-15-23 0 0ZM20-7C9-30 50-35 31-59C57-34 17-27 20-7ZM-20-11C-45-34-6-41-24-53C2-41-36-34-20-11Z"/>
}

function Bazaar() {
  return <>
    <Sky dawn/>
    <Hills/>
    <path fill="#e59b58" d="M0 131H480V280H0Z"/>
    <path fill="#ffda88" d="M204 131H308L349 171L262 167L464 280H0V244L226 152L171 148Z"/>
    <Palm x={147} y={114} s={.79}/><Palm x={134} y={114} s={.61}/>
    <Palm x={365} y={128} s={.85}/>
    {[false,true].map(right=><g key={+right} transform={right?'translate(480 8) scale(-1 1)':''}>
      <path fill="#624334" d="M0 85H155V163H0Z"/>
      <path fill="#aa5036" d="M0 72H162L186 105H0Z"/>
      <path fill="#fbd78a" d="M10 72H29L54 105H35ZM51 72H70L95 105H76ZM92 72H111L136 105H117ZM133 72H152L177 105H158Z"/>
      <path fill="#663a2b" d="M0 111V103H186V111H176V163H170V111Z"/>
      <path fill="#e4af46" d="M11 128Q26 109 42 128Q66 109 89 128Q122 107 137 128Z"/>
      <path fill="#95432d" d="M0 128H163V169H0Z"/>
      <path fill="#c66c39" d="M0 132H163V140H0Z"/>
    </g>)}
    <path fill="#883e2d" d="M190 149L194 120H205L211 146L206 149L204 163H200L198 149L192 163H188L193 149Z"/>
    <path fill="#ffecac" d="M179 121L199 107L218 121Z"/>
    <path fill="#bd6a40" d="M169 163L206 165L238 162Z"/>
  </>
}

function Cake({x,y,a}:{x:number;y:number;a:number}) {
  return <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path fill="#9c351d" d="M-49-4L-41 30C-35 49 36 49 43 25L48-6Z"/>
    <path fill="#ec7420" d="M-49-7L-41 23C-32 41 28 44 39 24L46-10Z"/>
    <path fill="#ffa926" d="M-43 3L-38 24Q-20 36-3 33L-6 11Z"/>
    <path fill="#ffe591" d="M-33 8L-30 24L-26 26L-28 9ZM-22 10L-20 29L-15 29L-16 12Z"/>
    <path fill="#fa931c" d="M-49 1Q-53-28-20-30Q1-45 22-30Q52-29 48-1C48 29-47 25-49 1"/>
    <path fill="#ffcb38" d="M-49-4Q-48-31-18-30Q1-44 23-29Q47-29 45-6Q31 13 6 6Q-28 22-49-4Z"/>
    <path fill="#fff197" d="M-45-14Q-36-32-14-28Q0-41 20-28Q3-32-2-19Q-25-26-45-14Z"/>
    <path fill="#da5c16" d="M-30-18L-3-12L22-26L10-11L33-6L5-2L-8 10L-9-3Z"/>
    <path fill="#fff7c2" d="M-31-19L-1-14L23-27L7-12L27-8L3-6L-10 7L-7-6Z"/>
    <path stroke="#fffddd" strokeWidth="3" d="M-35-8L-27-3M-20-1L-14-6M-10-24L-3-20M8 1L16-2M25-18L30-15M35-6L39-8"/>
  </g>
}

function Baker() {
  const cloth=useId()
  return <>
    <defs>
      <pattern id={cloth} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
        <rect width="24" height="24" fill="#ffe9b5"/>
        <path fill="#db6146" d="M0 0H12V24H0ZM0 0H24V12H0Z"/>
        <rect width="12" height="12" fill="#a32a26"/>
        <path stroke="#fff0bc" strokeWidth="1.4" d="M0 15H24M15 0V24"/>
      </pattern>
    </defs>
    <Bazaar/>
    <path fill="#493629" d="M16 0H54V177H16ZM444 0H465V185H444ZM0 24H480V34H0Z"/>
    <path fill="#97613b" d="M46 20H54V184H46ZM444 12H450V181H444Z"/>
    <g transform="rotate(-3 240 15)">
      {Array.from({length:12},(_,i)=>
        <path key={i} transform={`translate(${i*46-33} 0)`} fill={i%2?'#fbe9af':'#237661'}
          d="M-19-22H28L47 25Q24 57 0 25Z"/>)}
      <path fill="#513424" opacity=".2" d="M-20 9H530V16H-20Z"/>
    </g>
    <path fill="#d58847" d="M0 167H480V280H0Z"/>
    <path fill="#f5bb68" d="M0 172H480L460 232L233 241L135 280H0Z"/>
    <path fill="#ae5834" d="M0 200L480 190L480 193ZM0 257L480 231V236ZM0 226L106 223L74 228ZM110 270L260 256L230 261Z"/>
    <ellipse cx="255" cy="236" rx="187" ry="27" fill="#6f392b"/>
    <path fill="#8d4221" d="M58 161Q59 251 229 254Q388 254 404 164Z"/>
    <ellipse cx="231" cy="161" rx="174" ry="52" fill="#ffc25e" />
    <ellipse cx="231" cy="163" rx="167" ry="47" fill="#703a24"/>
    <path fill="#14644a" d="M76 168L85 118L185 145L333 101L307 150L360 140L381 183L243 218L103 193Z"/>
    <path fill="#80a83b" d="M85 118L154 142L171 178ZM219 132L333 101L278 132Z"/>
    <Steam x={211} y={113}/>
    <Cake x={216} y={132} a={-6}/>
    <Cake x={130} y={164} a={-12}/>
    <Cake x={250} y={177} a={8}/>
    <path fill="#d07932" d="M59 164C98 220 348 232 404 162Q382 235 242 244Q93 240 59 164Z"/>
    {[0,1,2].map(i=>
      <path key={i} transform={`translate(${i*7} ${i*12}) scale(${1-i*.03} 1)`} fill="none" stroke="#8c4220" strokeWidth="5" strokeDasharray="13 4" d="M81 187C133 227 328 231 386 186"/>)}
    <path stroke="#f5bb62" strokeWidth="10" fill="none" d="M58 159C58 223 400 239 404 161"/>
    <path stroke="#aa5428" strokeWidth="10" strokeDasharray="2 14" fill="none" d="M58 159C58 223 400 239 404 161"/>
    <path fill={`url(#${cloth})`} d="M269 113C330 78 388 110 399 129Q420 139 424 194L465 250L405 270L361 250L310 257Q329 206 296 168Q282 150 244 143Z"/>
    <path fill="#641e26" opacity=".49" d="M269 113Q362 92 374 195L405 270L361 250C411 151 291 123 269 113ZM310 257Q330 209 301 175Q338 198 323 255Z"/>
    <path fill="#ffeeae" opacity=".8" d="M281 111Q333 92 368 113Q329 101 281 111ZM258 139Q320 136 338 167Q313 146 258 139Z"/>
  </>
}

function LeafFan({x,y,s}:{x:number;y:number;s:number}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-30,6,40,70,112,142,177].map((a,i)=>
      <g key={a} transform={`rotate(${a}) scale(${i%2?.81:1})`}>
        <path fill={i%2?'#17543e':'#367957'} d="M0 0Q5-28 74-10Q46 14 0 0Z"/>
        <path fill={i%2?'#397d4c':'#78a848'} d="M0 0Q5-28 74-10Q41-18 0 0Z"/>
        <path fill="#c7d167" d="M3-1Q22-13 54-11Q28-11 3-1Z"/>
      </g>)}
  </g>
}

function Orchard() {
  const pool=useId()
  return <>
    <defs>
      <linearGradient id={pool} x2="0" y2="1">
        <stop stopColor="#a6dbbe"/><stop offset=".53" stopColor="#34ae9e"/><stop offset="1" stopColor="#0b6774"/>
      </linearGradient>
    </defs>
    <Sky/>
    <Hills/>
    <Palm x={348} y={113} s={.85}/><Palm x={335} y={114} s={.57}/>
    <path fill="#27704d" d="M0 0H90L111 61Q160 48 169 103L194 146H0ZM480 27Q423 50 401 114Q374 96 345 135H480Z"/>
    <path fill="#103d40" d="M0 0H54Q44 51 14 130H0ZM480 0V144H452Q456 91 427 71L465 79L421 1Z"/>
    <LeafFan x={95} y={88} s={.62}/><LeafFan x={446} y={97} s={.95}/>
    <ellipse cx="239" cy="209" rx="324" ry="115" fill="#154754"/>
    <ellipse cx="239" cy="212" rx="321" ry="114" fill="#f6e0a0"/>
    <ellipse cx="239" cy="218" rx="311" ry="114" fill={`url(#${pool})`}/>
    <path fill="#165f68" d="M0 144Q61 114 179 106Q10 112-21 162ZM480 144Q436 122 329 109Q436 111 493 140Z"/>
    <path fill="#257e78" d="M0 138L86 143L61 152L133 158L70 166L105 176L43 178L62 199L0 194ZM480 140L401 147L423 154L365 163L453 164L417 178L480 193Z"/>
    <path fill="#ffe99a" d="M299 118L410 120L367 123ZM339 129L423 131L365 135ZM305 138L378 140L348 143ZM364 151L383 147L399 151ZM382 162L413 160L404 163ZM360 175H431L393 179Z"/>
    <g stroke="#fff6c0" strokeWidth="2" fill="none">
      <path d="M143 197C16 224 263 247 372 208M360 196Q429 213 334 224M119 207C114 218 210 224 253 221M194 236Q272 247 372 227M373 197Q451 205 401 221M49 179H109M108 157H149"/>
      <ellipse cx="76" cy="246" rx="34" ry="7"/>
      <ellipse cx="76" cy="246" rx="13" ry="3"/>
    </g>
    <path fill="#125861" d="M109 197Q187 224 352 198L334 207L377 211L301 218L294 224L188 222L201 217L137 216Z"/>
    <path fill="#81b250" opacity=".7" d="M166 214L335 206L298 216L309 218L205 220ZM199 228L308 226L263 231ZM217 248L294 241L270 251L280 256L218 259Z"/>
    <path fill="#8e471b" d="M113 157Q242 160 368 145Q344 210 229 212Q136 212 113 157Z"/>
    <path fill="#e88223" d="M113 157Q242 160 368 145Q337 207 229 207Q143 207 113 157Z"/>
    <path fill="#ffd035" d="M114 158Q233 175 367 146Q323 191 192 199Q143 196 114 158Z"/>
    <path fill="#ffe977" d="M110 153Q237 164 369 143Q330 183 223 184Q122 182 110 153Z"/>
    <path fill="#ed9128" d="M125 158Q252 162 352 149Q307 174 211 175Q152 173 125 158Z"/>
    <path fill="#fff8b0" d="M126 168Q157 187 264 181Q174 195 126 168Z"/>
    <path fill="#8d3b23" d="M211 39L216 37L229 170L223 171Z"/>
    <path fill="#d74c29" d="M213 42Q191 33 168 49L190 50L176 64Q194 55 216 57Z"/>
    <path fill="#125335" d="M218 54Q309 62 326 146Q280 137 226 157Z"/>
    <path fill="#4a8c36" d="M218 54Q297 63 324 143Q267 123 226 147Z"/>
    <path fill="#a0ba3e" d="M218 54Q291 69 323 141Q261 123 218 54Z"/>
    <path fill="#d1d967" d="M218 54Q285 111 326 146Q241 99 218 54Z"/>
    <path stroke="#ecf089" opacity=".8" strokeWidth="1.6" d="M230 70L260 67M244 87L281 80M263 101L298 97M281 114L309 113M300 131L319 128M235 81L224 107M248 97L230 126M265 111L245 138M281 122L267 139M299 134L292 139"/>
    <path fill="#133f38" d="M0 0H198Q126 26 113 36L73 24L31 95L0 112ZM480 0H359L425 23L441 61L480 86Z"/>
    <path stroke="#523d23" fill="none" strokeWidth="4" d="M99 0Q64 21 79 53M470 0Q420 19 434 72"/>
    <path fill="#cd6b21" d="M75 45C100 41 109 70 78 92Q69 106 55 101Q64 93 58 80Q46 53 75 45Z"/>
    <path fill="#eabd30" d="M75 45C94 41 98 67 77 82Q62 92 55 101Q64 93 58 80Q46 53 75 45Z"/>
    <path fill="#f9e976" d="M76 51Q56 66 63 78Q50 59 76 51Z"/>
    <LeafFan x={78} y={11} s={1.06}/><LeafFan x={457} y={18} s={1.14}/>
    <LeafFan x={6} y={270} s={1.32}/><LeafFan x={438} y={285} s={1.35}/>
    <g transform="translate(368 85) rotate(-25)">
      <path fill="#fff9c7" d="M0 1Q-36-24-27-28Q-17-34 0-3Q14-30 24-28Q36-21 0 1M0 2Q-36-8-34 3Q-29 12 0 5Q31 11 33 3Q35-6 0 2"/>
      <path fill="#d34f20" d="M-2-8H2L3 3L1 30H-1L-3 4Z"/>
      <circle cy="-6" r="4" fill="#6e3221"/>
    </g>
    <path fill="#ffdb4e" d="M382 237Q398 227 417 235Q400 250 382 237ZM147 254Q165 245 182 252Q164 265 147 254Z"/>
  </>
}

function FlowerSpray({id}:{id:string}) {
  return <g id={id}>
    <path stroke="#234937" strokeWidth="4" fill="none" d="M-34 188Q-31 72 25 10L73-39M-2 53Q-39 10-56-37M-3 52Q62 34 81 112"/>
    {[[23,11,-44],[-3,43,-127],[-12,65,10],[-15,89,-104]].map(([lx,ly,la])=>
      <g transform={`translate(${lx} ${ly}) rotate(${la})`} key={lx}>
        <path stroke="#214b39" d="M0 0L96-5" strokeWidth="2"/>
        {[0,1,2,3,4,5,6].map(i=><path key={i} transform={`translate(${8+i*13} ${-i*.7}) scale(${1.1-i*.074})`}
          fill={i%2?'#378455':'#25684c'} d="M0 0Q-5-30 4-29Q18-24 0 0Q23 19 12 24Q4 25 0 0Z"/>)}
      </g>)}
    <path d="M0 35Q0-18 4-31M12 28L18-6M12 29L42 12M8 38L28 40M0 49L-10 7" fill="none" stroke="#699044" strokeWidth="2.5"/>
    {[[4,-27,-38,.69],[18,-7,8,.88],[-11,8,-58,1],[39,11,9,.95],[10,22,-28,.94],[30,35,20,.8],[-6,39,-40,.87]].map(([fx,fy,fa,fs])=>
      <g key={fx} transform={`translate(${fx} ${fy}) rotate(${fa}) scale(${fs})`}>
        <path fill="#cf641a" d="M0 0Q17-4 20 8Q26 24 13 42Q-5 39-7 24Z"/>
        <path fill="#ffbd16" d="M0 0C20-16 36 10 12 38Q15 20 0 17Q-7 7 0 0Z"/>
        <path fill="#ffe653" d="M0 0Q20-13 25 7Q11-4 5 9Z"/>
        <path fill="#ffdf2c" d="M0 0Q-19 28 12 38Q-1 24 13 18Q3 17 0 0Z"/>
        <path fill="#fff59f" d="M1 4Q-2 19 6 19Q-6 29 1 4Z"/>
        <path fill="#658b31" d="M-7-6L6-7L10 0L1 4L-6 1Z"/>
      </g>)}
    <path fill="#e5ffec" d="M23 64Q13 79 23 79Q32 79 23 64ZM-39 2Q-48 13-39 13Q-33 12-39 2Z"/>
  </g>
}

function Greens() {
  const branch=useId()
  return <>
    <defs><FlowerSpray id={branch}/></defs>
    <Sky wet/>
    {['#e27750','#f9b65f','#ffdb74','#b9d882','#81c5b0','#7398aa'].map((color,i)=>
      <path key={color} d={`M${119+6*i} 174a${138-6*i} ${138-6*i} 0 0 1 ${276-12*i} 0`} fill="none" stroke={color} strokeWidth="6.5" opacity=".86"/>)}
    <path fill="#fff6c2" d="M-4 88Q40 56 75 74Q115 46 151 83Q175 77 192 92H0ZM325 96Q343 75 372 84Q424 45 480 74V101Z"/>
    <Hills/>
    <path fill="#7ea64d" d="M0 133Q125 127 240 134L480 129V280H0Z"/>
    <path fill="#ccd054" d="M0 136H310L480 145V157L213 149L127 169L0 154ZM0 169L210 155L380 169L252 187L0 180Z"/>
    <path fill="#46743d" d="M81 149L228 144L311 148L241 147L125 157ZM144 193L265 160L480 183V196L265 164Z"/>
    <path fill="#f2d368" d="M184 180L253 165L341 189L245 200ZM300 167L480 184V205ZM172 150L220 144L318 150Z"/>
    <Palm x={404} y={140} s={1.02}/><Palm x={385} y={140} s={.8}/>
    <Palm x={241} y={137} s={.63}/><Palm x={230} y={137} s={.44}/>
    <path fill="#733d2a" d="M268 122H328V140H268Z"/>
    <path fill="#fed477" d="M268 122L282 113L295 122V139H268Z"/>
    <path fill="#4c3726" d="M277 127H285V139H277ZM302 128H313V135H302Z"/>
    <path fill="#b94729" d="M259 125L280 107H316L337 126H292L281 113Z"/>
    <path fill="#e8883c" d="M259 125L280 107H316L327 117H288L281 113Z"/>
    <path fill="#277f73" d="M340 145C485 156 186 164 299 186L480 212V280H0L271 230C378 213 191 189 253 175Q288 164 363 154Z"/>
    <path fill="#81cdb6" d="M343 146C461 155 141 170 322 192L480 221V280H42L344 230C427 213 210 189 265 175Q290 167 364 154Z"/>
    <path fill="#fff2bc" d="M302 168H352L325 170ZM260 181L286 178L328 182ZM277 188H339L363 193ZM342 212L415 208L444 215ZM337 223H424L385 227ZM202 258L336 251L321 258ZM245 244L356 234L328 241Z"/>
    <path fill="#12503e" d="M0 143L105 176Q118 159 141 187L201 211Q245 220 275 243L164 280H0ZM480 167Q458 157 410 202Q436 208 448 222L366 280H480Z"/>
    <LeafFan x={44} y={260} s={2}/><LeafFan x={215} y={277} s={1.18}/><LeafFan x={415} y={265} s={1.12}/>
    {[[452,171,-29,.7],[94,80,-14,1.24],[160,163,18,.91],[33,212,-19,1.17],[414,239,12,.86]].map(([x,y,a,s])=>
      <use key={x} href={'#'+branch} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}/>)}
  </>
}

function Broth() {
  return <>
    <Bazaar/>
    <path fill="#843e2c" d="M0 0H480V45L267 28L0 67Z"/>
    <path fill="#462e26" d="M0 4L245 0L0 42ZM261 0H480V24ZM0 50L250 4L480 33V43L248 19L0 65Z"/>
    <path fill="#553228" d="M54 24H79V182H54ZM406 20H425V186H406Z"/>
    <path fill="#9b5738" d="M71 36H79V169H71ZM406 37H413V187H406Z"/>
    <path fill="#196c5c" d="M0 61L249 15L480 42V65Q464 81 448 63Q431 78 414 59Q397 75 380 55Q363 70 347 52Q330 66 312 49Q296 64 281 45Q265 60 249 42Q232 56 214 46Q198 64 181 52Q164 73 146 59Q129 80 112 66Q93 85 78 71Q61 92 44 77Q27 97 9 84L0 90Z"/>
    <path fill="#eed17d" d="M0 71L248 23L480 51V55L248 27L0 75Z"/>
    <path fill="#a55537" d="M0 207L141 188L248 280H0ZM310 280L374 164L480 155V280Z"/>
    <path fill="#c07a43" d="M72 223L324 199L376 212L111 246Z"/>
    <path fill="#783b29" d="M193 252L248 218L330 231L253 254ZM173 231L195 226L264 241L243 244Z"/>
    <g transform="translate(243 177)">
      <path fill="#812c23" d="M-48 1L-51 58L-41 61L-34 20L8 27L12 74L24 74L20 24L38 16L45 58L55 57L51-5Z"/>
      <path fill="#c53d23" d="M-48 0L-54 61L-44 62L-37 12ZM10 11L13 76H24L21 10ZM41 5L47 59L56 57L51-5Z"/>
      <path fill="#aa3524" d="M-51 36L18 49L49 31L51 39L19 58L-50 43Z"/>
      <path fill="#a3311f" d="M-53-4L-52 9L16 26L54 3L53-10Z"/>
      <path fill="#ee592e" d="M-53-4L-10-22L53-10L16 14Z"/>
      <path fill="#ff9f55" d="M-53-4L16 11L53-10L16 15Z"/>
      <path fill="#b63421" d="M-31-12L35 1L34 2L-33-11Z"/>
    </g>
    <path fill="#54332c" d="M0 155H186L165 237Q129 260 6 245L0 242Z"/>
    <path fill="#ae6335" d="M0 177Q110 203 183 173L166 226Q113 250 0 232Z"/>
    {[0,1,2,3].map(i=><path key={i} transform={`translate(0 ${i*12})`} fill="none" stroke="#ffb650" strokeWidth="6" strokeDasharray="15 3" d="M0 186Q114 207 173 182"/>)}
    <path stroke="#493224" strokeWidth="4" fill="none" d="M0 172L67 48L80 40L182 169M79 39L139 187"/>
    <path fill="#254849" d="M8 110H174L164 171Q105 200 18 174Z"/>
    <path fill="#5c8880" d="M9 119L130 127L126 182Q82 189 20 173Z"/>
    <path fill="#b8d3ac" d="M22 127L59 128L67 184L31 177ZM83 132L103 131L103 185H87Z"/>
    <ellipse cx="92" cy="114" rx="85" ry="20" fill="#ffdf91"/>
    <ellipse cx="92" cy="114" rx="78" ry="15" fill="#793422"/>
    <ellipse cx="92" cy="118" rx="69" ry="10" fill="#ff9e2a"/>
    <path fill="#fff5bc" d="M41 116L71 113L65 117ZM83 123L130 121L119 125ZM120 114L147 115L137 117Z"/>
    <path fill="#312c29" d="M107 119L157 73Q166 68 165 76L113 121Z"/>
    <Steam x={83} y={111}/>
    <g transform="translate(46 216)">
      <path fill="#803924" d="M-57 49L38 56L120 37L-9 33Z"/>
      {[12,0,-12].map(y=><g key={y} transform={`translate(0 ${y})`}>
        <path fill="#ffedbd" d="M-48 0H48Q46 21 21 30V35H-21V30Q-45 23-48 0Z"/>
        <path fill="none" stroke="#286377" strokeWidth="3" d="M-44 8Q0 27 44 8"/>
        <ellipse fill="#256474" rx="48" ry="11"/>
        <ellipse fill="#e2d7a2" rx="44" ry="8"/>
      </g>)}
      <path fill="#d13c1d" d="M56 39Q86 11 115 27Q86 19 56 39M83 46Q88 22 123 40Q99 31 83 46"/>
      <path fill="#327149" d="M110 27Q116 18 127 23L116 21L103 22ZM120 38Q126 30 135 39L128 35L121 34Z"/>
    </g>
    <path fill="#5e382b" d="M480 174L269 272V280H480Z"/>
    <path fill="#ba6538" d="M480 171L256 271L283 280H480Z"/>
    <path fill="#f0a155" d="M480 171L256 271L420 238L480 195Z"/>
    <path fill="#783729" d="M296 268L480 203V207ZM415 273L480 251V253Z"/>
    <g transform="translate(382 239) rotate(-14) skewX(21)">
      <path fill="#512e27" d="M-61-20H64V35H-61Z"/>
      <path fill="#10364b" d="M-58-29H58V29H-52Q-58 29-58 23Z"/>
      <path fill="#fff0b0" d="M-52-30H58V24H-52Z"/>
      <path fill="#16465d" d="M-54-36H60V17H-54Q-58 17-58 23V-31Q-58-36-54-36Z"/>
      <path fill="#277693" d="M-48-36H60V14H-48Z"/>
      <path fill="none" stroke="#f5bc6b" strokeWidth="1.7" d="M-39-30H51V8H-39Z"/>
      <path fill="#e74d29" d="M15 20L20 41L27 37L32 40L27 20Z"/>
      <path fill="#ffcd70" d="M5-24L11-16L5-8L-1-16ZM0-5Q-14-7-14-20Q-5-18 0-5ZM10-5Q24-7 24-20Q15-18 10-5Z"/>
    </g>
    <g transform="translate(432 179)">
      <path stroke="#713526" strokeWidth="5" d="M-12 0L-22-77M-6 0L-5-78M0 0L3-75M7 0L28-76M10 0L36-63"/>
      <path fill="#f9e8b1" d="M-25-48H26L19 0Q0 8-18 0Z"/>
      <path fill="#1b7974" d="M-25-43H25L24-37H-24ZM-19-10H20L19-4H-18ZM0-13Q-20-28 0-32Q20-28 0-13Z"/>
    </g>
  </>
}

export function VillageCard({role}:{role:string}) {
  const Scene=role==='baker'?Baker:role==='orchard'?Orchard:role==='greens'?Greens:role==='broth'?Broth:null
  if (!Scene) return null
  return <svg viewBox="0 0 480 280" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true"
    strokeLinecap="round" strokeLinejoin="round">
    <Scene/>
  </svg>
}
