import { useId } from 'react'

// Màu trời, chân trời và vị trí mặt trời của từng tranh trong sổ tay.
const skies: Record<string, [string, string, number, number]> = {
  cam: ['#72b2ac', '#ffdb96', 213, 67],
  dai: ['#8fcac4', '#f4eeb1', 397, 47],
  coto: ['#63becb', '#fff1bf', 317, 63],
  tuong: ['#ecac9f', '#ffe1ad', 213, 66],
  nuoc: ['#db7756', '#ffdf86', 253, 84],
  nguho: ['#6aabb1', '#ffe2a1', 275, 44],
  market: ['#64b3b6', '#ffe4a2', 245, 53],
  ket: ['#80b8ad', '#f8d68b', 346, 60],
}

function Sky({ id, sky }: { id: string; sky: string }) {
  const [top, horizon, x, y] = skies[id]
  const dusk = id === 'nuoc'
  return <>
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor={top} />
        <stop offset="1" stopColor={horizon} />
      </linearGradient>
    </defs>
    <path d="M0 0H600V200H0Z" fill={horizon} />
    <path d="M0 0H600V130H0Z" fill={`url(#${sky})`} />
    <g fill="#fff4c0">
      <circle cx={x} cy={y} r={54} opacity=".13" />
      <circle cx={x} cy={y} r={40} opacity=".21" />
      <circle cx={x} cy={y} r={dusk ? 32 : 26} />
      <path opacity=".54" d="M-5 26L48 24 72 18 93 21 132 20 151 25 213 28 128 30ZM385 37L441 33 462 26 490 28 515 22 565 31 605 30V40L466 38ZM298 17L335 13 360 16 403 17 316 19Z" />
      <path opacity=".65" d="M3 54L133 50 152 54 244 57 127 58ZM390 58L428 54 490 55 464 58ZM186 75L276 74 238 77Z" />
    </g>
    <g fill={dusk ? '#b5694c' : '#438085'}>
      <path opacity=".36" d="M0 81L61 36 94 46 133 69 152 65 209 97 243 83 270 90 320 72 341 73 358 59 419 88 476 64 521 71 561 41 600 49V127H0Z" />
      <path opacity=".6" d="M0 51L52 73 108 79 147 91 215 108 302 98 334 102 390 80 422 84 454 69 493 53 529 74 574 60 600 53V134H0Z" />
      <path opacity=".84" d="M0 78L77 62 105 88 138 89 194 109 248 112 320 119 388 102 455 97 503 78 544 79 600 51V135H0Z" />
    </g>
    <g fill="#184a47" transform={`translate(${x > 300 ? x-78 : x+76} ${Math.max(25,y-20)})`}>
      <path d="M-15 -4Q-7 -6 0 0Q6 -9 14 -8Q6 -6 1 4Q-4 -2 -15 -4ZM16 -14Q21 -15 25 -12Q30 -17 34 -16Q29 -14 25 -9Q22 -12 16 -14ZM-36 10Q-30 8 -26 12Q-22 5 -15 6Q-22 9 -26 15Q-31 11 -36 10Z" />
    </g>
  </>
}

function Water({ name, x }: { name: string; x: number }) {
  return <>
    <defs>
      <linearGradient id={name} x2="0" y2="1">
        <stop stopColor="#89cead" />
        <stop offset=".42" stopColor="#32aa99" />
        <stop offset="1" stopColor="#116771" />
      </linearGradient>
    </defs>
    <path fill={`url(#${name})`} d="M0 118H600V200H0Z" />
    <path fill="#125358" opacity=".4" d="M0 118H222L164 123 202 127 90 128 160 137 72 149 159 157 0 162ZM600 118H365L459 121 426 127 551 135 414 144 535 149 600 163Z" />
    <path fill="#fff6bd" opacity=".83" transform={`translate(${x} 120)`} d="M-38 0H35L16 2 28 4 -26 6 -15 3ZM-19 9L49 10 -41 13ZM-55 20L15 16 30 19ZM-6 27L55 25 38 28ZM-49 38L16 35 -16 39Z" />
    <path fill="#e5f6ce" opacity=".72" d="M28 144L165 142 99 145ZM159 130L227 129 178 131ZM380 134L455 131 426 134ZM181 164L267 163 217 166ZM322 175L422 172 398 175ZM292 189L396 187 351 191Z" />
  </>
}

function Grove({ x, y, size=1, pink=false }: { x: number; y: number; size?: number; pink?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path fill={pink ? '#ac5260' : '#164944'} d="M-54 0L-59 -17 -44 -35 -29 -32 -22 -51 -2 -57 14 -47 22 -29 34 -34 55 -19 51 1 32 11 -9 14Z" />
    <path fill={pink ? '#ea8987' : '#347256'} d="M-59 -17L-44 -35 -29 -32 -11 -11 -30 -5ZM-29 -32L-22 -51 -2 -57 14 -47 22 -29 1 -18ZM16 -20L34 -34 55 -19 41 -9Z" />
    <path fill={pink ? '#ffc1a6' : '#7e9f54'} d="M-29 -32L-22 -51 -2 -57 9 -50 -10 -38ZM-57 -19L-44 -35 -29 -32ZM16 -20L34 -34 44 -27Z" />
  </g>
}

function Tower({ x, y, scale }: { x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y})scale(${scale})`}>
    <path d="M-4 -93L0 -120 4 -93Z" fill="#874127"/>
    <circle cy="-109" r="3" fill="#ffca55" />
    {[5,4,3,2,1,0].map(i => <g key={i} transform={`translate(0 ${-i*16})scale(${1-.086*i} 1)`}>
      <path fill="#ffe6a5" d="M-22 -17H22V0H-22Z" />
      <path fill="#b46038" d="M7 -17H22V0H7Z" />
      <path fill="#763328" d="M-14 0V-8Q-11 -13 -8 -8V0ZM-3 0V-8Q0 -13 3 -8V0ZM11 0V-7Q14 -12 17 -7V0Z" />
      <path fill="#a03725" d="M-32 -20Q-27 -12 0 -25Q27 -12 32 -20L27 -13H-27Z" />
      <path fill="#f8a936" d="M-33 -22Q-27 -13 0 -24Q-28 -10 -33 -22ZM-30 -16H30L27 -14H-27Z" />
    </g>)}
  </g>
}

function PagodaHill() {
  return <>
    <path fill="#285d50" d="M0 79L102 96 170 127 267 137 397 121 494 97 600 86V200H0Z" />
    <path fill="#95b571" d="M0 115L128 131 199 149 347 123 397 111 600 111V200H0Z" />
    <Grove x={472} y={120} size={1.05} />
    <Grove x={307} y={129} size={.61} />
    <Tower x={326} y={128} scale={.57} />
    <Tower x={430} y={117} scale={.51} />
    <Tower x={379} y={124} scale={.91} />
    <path fill="#bd6735" d="M301 124L414 119 459 124V132H301Z" />
    <path fill="#ffda80" d="M305 124L414 119 453 123 345 128Z" />
    <path fill="#3a7756" d="M118 200L339 130 453 127 502 99 600 75V200Z" />
    <path fill="#e6a55a" d="M378 126L321 143 340 154 248 200H145L308 153 297 144Z" />
    <path fill="#ffdb83" d="M378 126L305 144 322 153 196 200H145L308 153 297 144Z" />
    <Grove x={65} y={163} size={1.63} />
    <Grove x={139} y={185} size={.76} />
    <Grove x={485} y={168} size={.83} />
    <Grove x={568} y={165} size={1.44} />
    <path fill="#103e3e" d="M0 136L89 161 110 181 195 200H0ZM298 200L427 163 552 152 600 135V200Z" />
  </>
}

function Herb({ x, y, scale }: { x: number; y: number; scale: number }) {
  return <g transform={`translate(${x} ${y})scale(${scale})`}>
    <path fill="#437841" d="M0 0Q-36 -8 -57 -50Q-25 -49 0 -5Q12 -55 54 -50Q38 -21 0 0ZM0 -9L-7 -80 -2 -78Z" />
    <path fill="#83ab48" d="M-57 -50L-4 -7Q-28 -48 -57 -50ZM0 -5L54 -50Q17 -51 0 -5Z" />
    <path fill="#ffbd4f" d="M-7 -71L-22 -91 -8 -84 -7 -107 1 -86 15 -98 6 -77 -4 -68Z" />
    <path fill="#e66932" d="M-7 -71L-16 -86 -7 -79 -1 -93 1 -79 8 -83 -3 -66Z" />
  </g>
}

function LongRidge() {
  return <>
    <path fill="#246256" d="M0 91L78 74 110 76 177 46 202 49 226 41 282 58 333 63 352 74 415 92 493 96 558 127H0Z" />
    <path fill="#609560" d="M0 91L78 74 110 76 177 46 202 49 226 41 282 58 333 63 352 74 415 92 303 75 224 53 153 71 116 89Z" />
    <path fill="#487f52" d="M72 124L177 46 148 83ZM157 125L226 41 216 86ZM260 94L267 55 313 75ZM313 75L415 92 491 125Z" />
    <path fill="#a9b954" d="M0 150L180 117 310 103 453 125 600 102V200H0Z" />
    <path fill="#759348" d="M0 155L152 124 305 126 200 135 0 200ZM293 200L432 134 600 110V200Z" />
    <path fill="#f7cc73" d="M135 200L328 146 246 124 302 104 261 123 378 146 250 200Z" />
    <Grove x={17} y={145} size={1.6} />
    <Grove x={544} y={137} size={1.23} />
    <path fill="#123f3a" d="M0 101L88 138 126 179 214 200H0ZM341 200L430 165 532 157 600 92V200Z" />
    <Herb x={42} y={218} scale={1.24} /><Herb x={118} y={214} scale={.71} />
    <Herb x={481} y={212} scale={.85} /><Herb x={553} y={210} scale={1.16} />
  </>
}

function Cliff({ mirror=false }: { mirror?: boolean }) {
  return <g transform={mirror ? 'translate(600 0) scale(-.78 1)' : undefined}>
    <path fill="#596160" d="M0 38L65 48 95 65 130 58 155 77 199 80 203 102 239 119 192 128 101 127 0 159Z" />
    <path fill="#c18d62" d="M0 38L65 48 95 65 53 70 61 118 19 136ZM94 67L130 58 155 77 127 83 125 109 110 125ZM156 92L199 80 203 102 194 126 182 112Z" />
    <path fill="#f2c182" d="M0 38L65 48 95 65 37 64ZM94 67L130 58 155 77 129 71ZM143 79L199 80 165 96Z" />
    <path fill="#8b755d" d="M0 81L37 64 61 118 50 147 0 163ZM78 137L88 100 110 125ZM127 83L155 77 182 112 161 128 143 119Z" />
    <path fill="#3c5351" d="M0 145L64 111 92 116 120 137 182 128 58 149 0 175ZM180 112L214 105 239 119 199 119Z" />
    <path fill="#e6ad70" d="M24 133L64 111 92 116 55 121ZM180 112L214 105 223 110Z" />
    <Grove x={13} y={50} size={.97} /><Grove x={116} y={65} size={.36} />
    <Grove x={166} y={81} size={.29} />
  </g>
}

function QuarryLake() {
  return <>
    <Cliff /><Cliff mirror />
    <path fill="#1e746b" d="M0 167L115 140 222 134 137 141 165 147 65 152 130 164 0 183ZM600 150L456 126 516 130 447 147 532 145 488 158 600 175Z" />
    <path fill="#15605c" d="M0 106L62 147 111 175 208 200H0ZM600 100L538 171 402 200H600Z" />
    <Grove x={53} y={170} size={1.11} /><Grove x={557} y={180} size={1.13} />
    <path fill="#f5b034" d="M0 182L19 168 62 162 87 184 114 177 139 200H0ZM482 200L500 173 529 172 542 183 586 152 600 158V200Z" />
    <path fill="#a94d2d" d="M0 182L62 162 34 184 90 180 139 200H0ZM482 200L529 172 542 183 600 158V200Z" />
  </>
}

function Lotus({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y})scale(${size})`}>
    <path fill="#13544d" d="M-45 4Q-32 -11 32 -7L12 0 46 -3Q57 14 0 13Q-39 13 -45 4Z" />
    <path fill="#7aa95b" d="M-45 4Q-32 -11 32 -7L12 0 46 -3Q34 4 -45 4Z" />
    <path fill="#f6939d" d="M0 0Q-26 -5 -30 -23L-20 -18 -21 -34 -6 -25 0 -45 8 -24 22 -34 19 -17 31 -23Q28 -2 0 0Z" />
    <path fill="#ffe6cb" d="M0 -5Q-10 -14 -6 -25L0 -45 8 -24Q8 -16 0 -5ZM0 -1Q-12 -5 -21 -34Q-5 -23 0 -1ZM0 0Q3 -22 22 -34Q14 -10 0 0Z" />
    <path fill="#d84e6a" d="M0 0L-30 -23 -3 -10 0 -18 4 -10 31 -23 12 -3Z" />
  </g>
}

function BlossomPond() {
  return <>
    <path fill="#1b544c" d="M0 113L78 104 141 120 46 127 132 151 0 166ZM600 105L465 117 416 130 574 136 481 148 600 177Z" />
    <path fill="#493832" d="M498 130L527 74 473 45 364 59 408 45 313 34 450 32 497 31 532 49 558 0H600L554 64 573 135Z" />
    <path fill="#764236" d="M509 123L533 70 462 37 379 52 452 31 494 31 538 51 566 0H584L547 67Z" />
    <Grove x={462} y={23} pink size={1.18} /><Grove x={363} y={39} pink size={1.08} />
    <Grove x={302} y={46} pink size={.58} /><Grove x={441} y={65} pink size={.65} />
    <Grove x={581} y={66} pink size={1.48} /><Grove x={505} y={22} pink size={1.07} />
    <Grove x={15} y={67} pink size={1.61} /><Grove x={88} y={43} pink size={.92} />
    <path fill="#ffb3a4" d="M292 65Q307 67 298 74ZM374 98L381 87 384 92ZM341 149L356 147 348 152ZM108 105L115 90 119 100ZM225 163L243 161 231 166ZM311 113L326 112 320 117Z" />
    <path fill="#18584a" d="M0 138L54 173 116 200H0ZM425 200L510 161 600 147V200Z" />
    <Lotus x={302} y={136} size={.41} /><Lotus x={426} y={160} size={.79} />
    <Lotus x={146} y={177} size={1.09} /><Lotus x={74} y={190} size={.7} />
    <Lotus x={511} y={192} size={1.25} />
  </>
}

function Palm({ x, y, s }: { x: number; y: number; s: number }) {
  return <g fill="#283b31" transform={`translate(${x} ${y})scale(${s})`}>
    <path d="M-6 0Q1 -51 -2 -99H3Q7 -41 4 0Z" />
    {[0,38,74,116,150,213,250,291,325].map((a,i) =>
      <path key={a} transform={`translate(0 -97) rotate(${a}) scale(${i%3===0 ? 1 : .8})`}
        d="M0 0L-4 -12 -12 -18 -16 -30 -8 -24 -10 -34 -4 -30 -1 -41 4 -29 11 -36 9 -26 17 -28 9 -16 3 -11Z" />)}
    <path d="M-18 -104L0 -119 20 -101 12 -89 1 -80 -12 -90Z" />
  </g>
}

function PaddySunset() {
  return <>
    <path fill="#66522d" d="M0 88L166 117 250 123 371 109 438 112 600 74V143H0Z" />
    <path fill="#ffcc57" d="M0 123H600V200H0Z" />
    <path fill="#df8832" d="M0 139L132 133 55 122H0ZM226 124L116 159H0V148ZM263 125L292 159 427 159ZM391 127L566 153 600 129ZM130 200L279 151 355 179 270 200Z" />
    <path fill="#9a692b" d="M0 172L107 169 249 130 125 169 383 160 279 126 401 159 600 156 600 161 414 164 549 200H510L392 165 70 181 0 200Z" />
    <path fill="#fff199" d="M0 130L142 126H0ZM103 148L264 137 187 146ZM328 143L505 135 580 140ZM277 178L381 170 437 185 305 190Z" />
    <path fill="#47372a" d="M377 122V101L412 80 442 103V131H438V119H424V131H421V119H382V127H378Z" />
    <path fill="#9d4e25" d="M367 105L395 79 437 81 454 102H420L399 87 386 105Z" />
    <path fill="#ffd070" d="M401 108H407V116H401ZM388 106H395V112H388Z" />
    <Palm x={359} y={129} s={.41} /><Palm x={471} y={140} s={.79} />
    <Palm x={555} y={155} s={1.29} />
    <Palm x={196} y={137} s={.41} /><Palm x={141} y={147} s={.78} />
    <Palm x={65} y={163} s={1.29} />
    <path fill="#664922" d="M0 124L36 164 31 148 82 175 112 150 105 172 160 161 122 184 52 200H0ZM411 200L473 180 469 167 493 174 555 151 538 166 600 115V200Z" />
  </>
}

function Pool({ x, y, size }: { x: number; y: number; size: number }) {
  return <g transform={`translate(${x} ${y})scale(${size})`}>
    <path fill="#5e5740" d="M-49 -2L-38 -15 13 -19 34 -14 52 -2 45 13 -8 20 -44 12Z" />
    <path fill="#e5bf78" d="M-49 -2L-38 -15 13 -19 34 -14 52 -2 38 9 -9 14 -43 7Z" />
    <path fill="#145e66" d="M-39 -1L-28 -10 9 -13 32 -8 40 0 24 7 -6 10 -30 5Z" />
    <path fill="#48b498" d="M-36 2L-18 -5 18 -7 37 1 24 7 -6 10 -30 5Z" />
    <path fill="#fcf3b9" d="M-18 0L21 -3 11 0ZM-3 3L20 2 7 5ZM-15 -8L-13 -13 -11 -8 -6 -7 -11 -6 -13 -1 -15 -6 -20 -7Z" />
  </g>
}

function FivePools() {
  return <>
    <path fill="#436655" d="M0 89L94 69 147 93 299 114 420 84 531 87 600 73V190H0Z" />
    <path fill="#a98858" d="M0 114L78 87 190 114 269 105 305 94 383 104 479 98 551 114 600 89V200H0Z" />
    <path fill="#d6ac71" d="M64 129L190 114 269 105 305 94 383 104 489 117 423 131 344 126 296 139 154 146ZM133 187L237 149 350 140 427 145 560 175 451 171 378 189 206 191Z" />
    <path fill="#886447" d="M0 156L176 138 111 108 108 129 53 117ZM279 138L328 143 373 132 340 151 216 185 284 154ZM320 200L468 162 502 184 513 200Z" />
    <Pool x={161} y={121} size={.89} /><Pool x={295} y={112} size={.84} />
    <Pool x={425} y={123} size={1} /><Pool x={215} y={166} size={1.34} />
    <Pool x={374} y={163} size={1.41} />
    <Grove x={33} y={130} size={1.28} /><Grove x={562} y={128} size={1.37} />
    <path fill="#254a37" d="M0 111L64 146 133 176 160 200H0ZM421 200L511 160 527 128 600 112V200Z" />
    <Herb x={78} y={215} scale={.64} /><Herb x={530} y={214} scale={.78} />
  </>
}

function Trams({ mirror=false }: { mirror?: boolean }) {
  return <g transform={mirror ? 'translate(600 0)scale(-1 1)' : undefined}>
    <path fill="#326b53" d="M0 109L49 102 107 126 195 122 252 118 216 127 133 139 180 155 46 166 111 183 136 200H0Z" />
    <path fill="#90af4e" d="M19 128L89 135 205 123 253 118 196 131 135 137 95 151 162 158 21 166 112 179 144 200H19Z" />
    {[231,185,124,35].map((x, i) => <g key={x} transform={`translate(${x} ${121+i*17}) scale(${(.45+i*.36)*(mirror?1.08:1)})`}>
      <path fill="#74694b" d="M-12 0L-4 -14 -6 -57 -34 -88 -24 -86 -4 -67 -2 -99 5 -85 4 -56 26 -83 31 -80 5 -47 3 -12 14 3 0 -3Z" />
      <path fill="#dbca8e" d="M-4 -14L-6 -57 -34 -88 -3 -60 1 -10 -9 0ZM4 -56L26 -83 7 -56Z" />
      <Grove x={0} y={-80} size={1.03} />
      <Grove x={34} y={-70} size={.6} />
    </g>)}
    <path fill="#144a40" d="M0 105L20 163 45 144 36 173 88 143 60 180 99 173 134 200H0Z" />
  </g>
}

function ForestCanal() {
  return <>
    <path fill="#547a5f" d="M103 116L193 57 228 47 234 40 268 39 302 58 305 68 281 61 267 68 263 88 304 118Z" />
    <path fill="#8b9d63" d="M188 64L234 40 268 39 302 58 273 50 239 65 231 82 201 88Z" />
    <Trams /><Trams mirror />
    <path fill="#105458" opacity=".6" d="M195 159L374 156 427 171 380 167 404 177 273 174Z" />
    <path fill="#703c25" d="M206 141Q266 158 383 144L356 163 244 162Z" />
    <path fill="#db8b3e" d="M206 141Q266 158 383 144L375 151 254 154 219 149Z" />
    <path fill="#244c48" d="M303 148L294 133 298 117 303 110 312 111 314 121 327 138 325 147Z" />
    <path fill="#642e1c" d="M300 117L300 108 312 104 312 118Z" />
    <path fill="#ffdc87" d="M282 111L305 94 326 111Z" />
    <path fill="#e77237" d="M299 120L314 117 322 145 296 143Z" />
    <path d="M336 116L379 175M307 123L328 137 343 127" fill="none" stroke="#552e22" strokeWidth="3" />
    <path fill="#ffdf9c" d="M349 174L405 178 379 179ZM215 172L260 176 178 175Z" />
  </>
}

function MarketDay() {
  return <>
    <path fill="#d99a62" d="M0 129L600 125V200H0Z"/>
    <path fill="#f9c478" d="M274 129H322L396 200H163Z"/>
    <Palm x={185} y={144} s={.93}/><Palm x={201} y={141} s={.61}/><Palm x={426} y={143} s={.85}/>
    <path fill="#945437" d="M213 91H387V141H213Z"/>
    <path fill="#682f2b" d="M187 99L222 75H378L413 99Z"/>
    <path fill="#d8613b" d="M192 93L222 73H378L408 93Z"/>
    <path fill="#e09040" d="M244 96L300 55L356 96Z"/>
    <path fill="#994030" d="M249 96L300 62L351 96Z"/>
    <path fill="#1d5350" d="M218 105H382V141H218ZM265 83H335V98H265Z"/>
    <path fill="#eca34f" d="M238 102H244V141H238ZM275 102H281V141H275ZM319 102H325V141H319ZM356 102H362V141H356Z"/>
    <path stroke="#fff1b4" strokeWidth="3" d="M276 90H290M297 90H305M313 90H325"/>
    <path stroke="#603c30" strokeWidth="2" fill="none" d="M129 4Q300 86 471 4"/>
    {Array.from({length:13},(_,i)=><path key={i} transform={`translate(${144+26*i} ${45-.93*(i-6)**2}) rotate(${(i-6)*-4})`}
      fill={['#b7392a','#ec9d2c','#176f68'][i%3]} d="M-10 0L0 17L10 0Z"/>)}
    {[false,true].map(reverse=><g key={String(reverse)} transform={reverse?'translate(600 0)scale(-1 1)':''}>
      <path fill="#754136" d="M0 95H177V198H0ZM198 85H206V194H198Z"/>
      <path fill="#431f2b" d="M23 98H167V155H23Z"/>
      <path fill="#e89058" d="M0 147L189 143V200H0Z"/>
      <path fill="#a74c2c" d="M0 161L181 153V200H0Z"/>
      {Array.from({length:8},(_,i)=><path key={i} transform={`translate(${i*28} 0)`}
        fill={i%2?'#ffecbb':reverse?'#17857a':'#d8482e'}
        d="M-33 58H-5L28 100Q14 118 0 100Z"/>)}
      <path fill="#4a2427" d="M94 124L131 121L136 160H84Z"/>
      <circle cx="112" cy="125" r="12" fill="#f3aa65"/>
      <path fill="#ffdd8b" d="M82 120L112 103L143 120Z"/>
      {[25,84,155].map((x,i)=><g key={x} transform={`translate(${x} ${153-i*2})`}>
        {[0,1,2,3,4].map(j=><circle key={j} cx={(j-2)*9} cy={-9-j%2*7} r="8"
          fill={['#ec6932','#aabc46','#faae33','#67933c'][(j+i+(reverse?1:0))%4]}/>)}
        <path fill="#ffce75" d="M-32 -7H32L21 8H-21Z"/>
        <path fill="#98552a" d="M-28 -3H28L26 0H-26Z"/>
      </g>)}
    </g>)}
    <path fill="#743831" d="M346 145L360 146L365 190H341Z"/>
    <path fill="#19837b" d="M334 179L341 143L364 146L373 179Z"/>
    <circle fill="#492732" cx="352" cy="143" r="10"/>
    <path fill="#ffe1a0" d="M325 142L353 123L379 142Z"/>
  </>
}

const landscapes = {
  cam: PagodaHill, dai: LongRidge, coto: QuarryLake, tuong: BlossomPond,
  nuoc: PaddySunset, nguho: FivePools, ket: ForestCanal, market: MarketDay,
}

export function Panorama({ id }: { id: string }) {
  const key = Object.hasOwn(landscapes, id) ? id as keyof typeof landscapes : 'cam'
  const uid = useId()
  const Scene = landscapes[key]
  return <svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
    <Sky id={key} sky={uid+'sky'} />
    {['coto','tuong','ket'].includes(key) && <Water name={uid+'water'} x={skies[key][2]} />}
    <Scene />
  </svg>
}
