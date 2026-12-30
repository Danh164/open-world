// Minh họa nhỏ dùng chung cho sân nhà và quầy nông sản.
function Corn() {
  return <g transform="rotate(34 46 40)">
    <path fill="#be5720" d="M30 48Q29 4 46 3Q63 5 62 48L55 66H37Z"/>
    <path fill="#ef9414" d="M31 45Q31 5 45 4Q59 4 60 44L51 63H37Z"/>
    {[0,1,2,3,4,5].map(i=><g key={i} transform={'translate(46 '+(10+7*i)+') scale('+Math.min(1,.62+.14*i)+' 1)'}>
      <rect x="-14" y="-3" width="5" height="6.2" rx="2" fill="#ffcd26"/>
      <rect x="-8" y="-3.5" width="7" height="6.4" rx="2.4" fill="#ffed73"/>
      <rect y="-3.5" width="7" height="6.4" rx="2.4" fill="#ffcd20"/>
      <rect x="8" y="-3" width="5" height="6.2" rx="2" fill="#ffb00e"/>
    </g>)}
    <path fill="#275e37" d="M40 68Q20 54 18 29Q40 37 46 50Q56 31 69 25Q68 56 52 67V77H40Z"/>
    <path fill="#749c25" d="M41 67Q27 59 18 29Q42 42 46 62Z"/>
    <path fill="#b7d83c" d="M18 29Q43 33 48 57L41 51Z"/>
    <path fill="#4c902a" d="M39 65Q43 43 69 25Q65 53 48 66L48 76H41Z"/>
    <path fill="#a6cf39" d="M39 65Q39 41 69 25Q49 43 39 65"/>
    <path fill="#256e40" d="M50 65Q62 47 79 44Q73 60 50 65"/>
  </g>
}

function Egg({x,y,angle}:{x:number;y:number;angle:number}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path fill="#bc672f" d="M-13 2Q-13-9-5-16Q0-20 6-16Q14-8 14 3Q13 16 0 16Q-13 16-13 2"/>
    <path fill="#ffc990" d="M-12 1Q-11-10-5-15Q1-20 7-13Q14-3 11 6Q8 14-2 14Q-13 13-12 1"/>
    <path fill="#fff3cd" d="M-12 1Q-10-15 0-17Q8-16 7-3Q6 7-6 9Q-12 9-12 1"/>
    <ellipse cx="-5" cy="-4" rx="2.5" ry="5" transform="rotate(24 -5 -4)" fill="white"/>
  </g>
}

function Basket({eggs=false}:{eggs?:boolean}) {
  return <>
    <ellipse cx="46" cy="40" rx="39" ry="16" fill="#9b4a22"/>
    <ellipse cx="46" cy="40" rx="35" ry="13" fill="#69361d"/>
    {eggs ? <>
      <Egg x={46} y={26} angle={2}/><Egg x={25} y={35} angle={-24}/><Egg x={67} y={35} angle={29}/>
      <Egg x={41} y={44} angle={-19}/><Egg x={57} y={48} angle={34}/>
    </> : <>
      <path fill="#357a3b" d="M38 44Q14 41 7 17Q27 18 34 33Q18 22 28 4Q48 18 38 44M62 39Q63 13 83 16Q79 39 62 39"/>
      <path fill="#8fbc2c" d="M38 43Q34 20 43 10Q55 19 38 43M9 18Q33 22 37 45Z"/>
      <g transform="translate(27 1) scale(.68)"><Corn/></g>
      <path fill="#ed8620" d="M21 45Q21 27 39 26Q51 25 52 41Q47 57 20 53Z"/>
      <path fill="#ffcd30" d="M21 46Q22 29 40 27Q49 27 47 40Q42 51 21 49Z"/>
      <path fill="#2d6336" d="M37 28Q22 32 22 18Q37 18 37 28M36 29L43 18L45 19L38 30Z"/>
      <Egg x={64} y={45} angle={34}/>
      <path fill="#cb3824" d="M32 49Q53 47 49 35Q54 27 59 38Q57 54 32 49"/>
      <path fill="#277941" d="M49 36L51 30L46 24L49 22L55 29L59 28L57 33L60 37L54 34Z"/>
    </>}
    <path fill="#843c1f" d="M7 40Q45 61 85 40L78 61Q66 74 46 73Q20 72 14 61Z"/>
    <path fill="#ca712d" d="M9 42Q40 58 78 45L72 61Q47 77 17 61Z"/>
    <path fill="#e99236" d="M13 45Q30 52 50 51L46 68Q22 67 17 60Z"/>
    <path fill="none" stroke="#9e4822" strokeWidth="2.5" d="M16 46L24 66M31 49L36 70M46 52V72M61 49L56 69M76 46L68 66"/>
    <path fill="none" stroke="#ffbf56" strokeWidth="2" d="M13 51Q46 67 79 51M17 59Q46 73 75 59"/>
    <path fill="none" stroke="#ffcf73" strokeWidth="5" strokeLinecap="round" d="M8 40Q46 60 84 40"/>
  </>
}

function Hen() {
  return <>
    <path fill="#155348" d="M55 39Q63 12 78 15Q84 16 75 27Q95 18 81 38Q94 36 75 50L56 56Z"/>
    <path fill="#449578" d="M59 39Q72 12 80 16L70 21ZM65 40Q77 23 86 26L75 32Z"/>
    <path stroke="#be5b17" strokeWidth="3.5" strokeLinecap="round" fill="none" d="M36 59V70L27 72M35 69L39 72M53 58V70L45 72M53 69L57 72"/>
    <path fill="#9d3e1c" d="M22 26Q15 42 21 54Q31 70 56 63Q73 59 76 39Q67 28 41 24Z"/>
    <path fill="#e67821" d="M24 26Q16 48 25 56Q44 71 64 53L71 37L40 23Z"/>
    <path fill="#bc3724" d="M18 20Q6 11 20 10Q19-2 30 7Q38-2 39 11Q51 9 42 24Z"/>
    <path fill="#e74527" d="M15 13Q15 10 22 12Q22 4 29 9Q37 1 37 12L31 17H18Z"/>
    <path fill="#ffce72" d="M15 30Q11 12 28 12Q41 11 43 25L51 40L42 37L40 45L34 40L29 49L26 44L19 48Z"/>
    <path fill="#fff1cb" d="M15 29Q11 14 28 13Q39 13 39 24L43 33L35 31L33 39L27 36L20 42Z"/>
    <path fill="#bc321f" d="M17 28Q28 42 17 43Q10 41 17 28"/>
    <path fill="#eb8015" d="M5 29L16 23L19 29L15 33Z"/>
    <path fill="#ffcb2d" d="M5 29L16 23L19 29Z"/>
    <circle fill="#352722" cx="27" cy="24" r="4"/><circle fill="white" cx="28" cy="22.8" r="1.5"/>
    <path fill="#a7431d" d="M35 46Q43 29 69 38Q65 58 48 58Q35 57 35 46"/>
    <path fill="#ffa72b" d="M35 45Q43 29 69 37L60 45L65 46L55 51L58 53Q34 59 35 45"/>
    <path fill="#ffdb65" d="M37 44Q45 32 62 37L49 40L52 42Z"/>
  </>
}

function Seed() {
  return <>
    <path fill="#955122" d="M26 8L43 12L59 7L54 23Q74 39 65 64Q46 77 15 66Q6 54 17 36L30 22Z"/>
    <path fill="#da9144" d="M27 8Q43 7 59 7L51 23Q69 55 51 67Q32 72 16 65Q4 48 33 22Z"/>
    <path fill="#ffd37e" d="M27 8L37 10L40 20L43 8H53L47 21L31 23ZM32 25Q8 44 20 63L23 46L38 25Z"/>
    <path stroke="#834125" strokeWidth="4.5" fill="none" d="M29 21L54 20M46 20Q66 8 59 23L48 20L64 32"/>
    <ellipse cx="39" cy="45" rx="15" ry="16" fill="#ffe3a0"/>
    <g transform="translate(22 30) scale(.39)"><Corn/></g>
    {[[62,59,15],[71,63,-23],[58,68,36],[81,67,4],[68,70,14]].map(([x,y,a])=>
      <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
        <path fill="#ca6713" d="M-6-1Q0-7 6-1L3 5H-3Z"/>
        <path fill="#ffd432" d="M-6-2Q0-9 6-2L2 3H-3Z"/>
      </g>)}
  </>
}

function Plant({grown=false}:{grown?:boolean}) {
  return <>
    <path fill="#86421f" d="M6 65L20 56L34 54L44 50L61 55L70 55L85 65L76 71L35 73L12 69Z"/>
    <path fill="#c37a37" d="M7 65L20 56L33 54L44 50L63 56L70 55L77 62L57 61L45 65L30 62Z"/>
    <path fill="#efb354" d="M17 61L29 55L34 58ZM47 70L61 66L66 68Z"/>
    {grown ? <>
      <path fill="#418239" d="M43 59V20L49 18L50 59Z"/>
      <path fill="#4e9825" d="M47 52Q30 21 7 46Q23 42 30 49L45 58ZM45 42Q27 32 22 10Q46 12 45 42M46 28Q49 5 62 3Q51 15 46 28"/>
      <path fill="#23673f" d="M46 55Q57 22 86 32L79 41Q62 36 46 55M46 35Q59 12 77 16Q59 34 46 35M46 43Q21 16 8 32Q32 34 46 43"/>
      <path fill="#87b933" d="M46 54Q55 23 86 32Q66 31 46 54M46 34Q56 13 77 16Q58 20 46 34M23 11Q45 11 45 41Q39 22 23 11"/>
      <path fill="#aacc37" d="M45 57Q26 46 25 37Q39 38 45 57M48 58Q61 41 74 48Q56 51 48 58"/>
    </> : <>
      <path d="M44 59Q43 36 57 25" fill="none" stroke="#437935" strokeWidth="5"/>
      <path fill="#287840" d="M46 45Q23 47 14 20Q39 17 46 45M49 37Q53 10 80 10Q77 37 49 37"/>
      <path fill="#8abb2d" d="M14 20Q41 17 46 45Q34 27 14 20M49 37Q53 10 80 10Q63 16 49 37"/>
      <path fill="#bbd944" d="M49 37Q55 11 80 10Q59 16 49 37"/>
    </>}
  </>
}

function PalmTree() {
  return <>
    <path fill="#81502c" d="M3 60Q9 33-2 0H2Q14 34 11 60Z"/>
    <path fill="#35683b" d="M0 0Q-14-15-20 8L-6 2Q-18 12-12 19L1 2Q0 13 12 14L8 4L21 9Q21-3 0 0"/>
    <path fill="#719428" d="M-2 1Q-16 0-19-11Q-6-13-2-5Q-7-12-2-19L4-5Q12-14 19-9L8 0Z"/>
    <path fill="#abc537" d="M-17-11Q-3-12 0 0M3-2Q6-16 19-9"/>
  </>
}

function House({level}:{level:number}) {
  const wood=level===1, attic=level===3
  return <>
    <ellipse cx="90" cy="98" rx="85" ry="10" fill="#b5944d" opacity=".22"/>
    <path fill="#9fae37" d="M3 96L19 81L167 83L178 96L152 102L25 102Z"/>
    <g transform="translate(25 41) rotate(6)"><PalmTree/></g>
    <g transform="translate(160 52) scale(-.8 .8)"><PalmTree/></g>
    <path fill="#35683b" d="M4 92L1 77L9 81L15 71L22 77L35 68L44 91ZM133 90L146 66L161 78L179 72L173 94Z"/>
    <path fill="#602e21" d="M30 47H150V98H30Z"/>
    <path fill={wood?'#c67739':'#ffcd74'} d="M33 53H147V89H33Z"/>
    {wood && [38,46,54,62,70,78,86,94,102,110,118,126,134,142].map(x=>
      <path key={x} d={`M${x} 56V89`} stroke="#9a4a26" strokeWidth="1.6"/>)}
    <path fill="#63281c" opacity=".35" d="M30 50H150V59L30 67Z"/>
    <path fill="#804023" d="M73 57H107V90H73Z"/>
    <path fill="#392925" d="M78 60H102V89H78Z"/>
    <path fill={wood?'#ed9b43':'#267161'} d="M78 60L84 63V86L78 88ZM102 60L96 63V86L102 88Z"/>
    <path fill="#8a4b27" d="M27 89H153V94H27ZM64 94H116V100H64ZM59 100H121V106H59Z"/>
    <path fill="#fac57b" d="M26 88H154V91H26ZM65 94H115V97H65ZM59 100H121V103H59Z"/>
    {[52,128].map(x=><g key={x} transform={`translate(${x} 70)`}>
      <rect x="-12" y="-8" width="24" height="19" fill="#6c311e"/>
      <rect x="-9" y="-6" width="18" height="14" fill={attic?'#ffb52b':'#284543'}/>
      <path stroke={attic?'#fff193':'#dea755'} strokeWidth="2" d="M-4-6V9M4-6V9M-10 1H10"/>
      <path fill="#267161" d="M-16-9L-10-7V8L-16 10ZM16-9L10-7V8L16 10Z"/>
      <path fill="#91451e" d="M-13 9H13V13H-13Z"/>
    </g>)}
    {attic && <>
      <path fill="#713024" d="M48 15H132V46H48Z"/>
      <path fill="#ffb965" d="M52 18H128V46H52Z"/>
      <path fill="#932825" d="M38 17L59 3H121L142 17V20H38Z"/>
      <path fill="#df5032" d="M38 17L59 3H121L142 17Z"/>
      <path fill="#ff9752" d="M47 11L59 3H121L128 8Z"/>
      {Array.from({length:13},(_,i)=>
        <path key={i} d={`M${60+5*i} 3L${42+8*i} 17`} stroke="#b2301b" strokeWidth="1.5"/>)}
      <path stroke="#ffd184" strokeWidth="1.5" d="M39 17H141"/>
      <path stroke="#992921" strokeWidth="3.5" strokeLinecap="round" d="M58 3H122"/>
      <path fill="#63311e" d="M54 20H126V37H54Z"/>
      {[60,76,93,109].map(x=><rect key={x} x={x} y="22" width="11" height="11" fill="#ffda61"/>)}
      <path stroke="#843c1f" strokeWidth="1.7" d="M53 27H127"/>
    </>}
    <g transform={attic?'translate(0 22) scale(1 .6)':undefined}>
      <path fill={wood?'#a95e1c':'#9e3023'} d="M16 54L43 22H137L164 54L154 57H26Z"/>
      <path fill={wood?'#e4a63d':'#dc4b27'} d="M17 52L43 22H137L162 52Z"/>
      <path fill={wood?'#ffca52':'#f97136'} d="M26 42L43 22H137L143 29Z"/>
      {Array.from({length:17},(_,i)=>
        <path key={i} d={`M${44+5.75*i} 23L${20+8.75*i} 52`} stroke={wood?'#b87a22':'#b13420'} strokeWidth="1.6"/>)}
      <path fill="none" stroke={wood?'#ffdd76':'#ff9957'} strokeWidth="2.5" d="M38 27H142M29 39H151M18 52H162"/>
      <path fill="none" stroke={wood?'#9c5c27':'#992921'} strokeWidth="4" strokeLinecap="round" d="M42 22H138"/>
    </g>
    {[32,148].map(x=><g key={x} transform={`translate(${x} 55)`}>
      <path fill="#7f3b24" d="M-3 0H3V36H-3Z"/>
      <path fill="#eda154" d="M-2 2H0V34H-2Z"/>
      {attic && <g transform="translate(0 9)">
        <path stroke="#bd671a" strokeWidth="2" d="M0-9V15"/>
        <ellipse rx="7" ry="9" fill="#d83220"/><ellipse rx="4" ry="8" fill="#ff9026"/>
        <path stroke="#ffcb51" strokeWidth="2" d="M-4-8H4M-4 8H4"/>
      </g>}
    </g>)}
    {[24,156].map(x=><g key={x} transform={`translate(${x} 90)`}>
      <path fill="#b15229" d="M-10-3H10L6 8H-6Z"/>
      <path fill="#568833" d="M-9-2L-17-14L-5-9L0-20L4-10L16-14L9-2Z"/>
      <circle cx="-7" cy="-13" r="4" fill="#f45831"/>
      <circle cx="1" cy="-16" r="3.7" fill="#ffe450"/>
      <circle cx="8" cy="-11" r="3.5" fill="#ffba1e"/>
    </g>)}
  </>
}

const crops={corn:Corn,egg:()=> <Basket eggs/>,hen:Hen,seed:Seed,sprout:Plant,green:()=> <Plant grown/>,basket:Basket}
const levels={house1:1,house2:2,house3:3}
export function FarmArt({kind}:{kind:keyof typeof crops | keyof typeof levels}) {
  if (kind==='house1' || kind==='house2' || kind==='house3') {
    return <svg width="100%" height="100%" viewBox="0 0 180 116" aria-hidden="true">
      <House level={levels[kind]}/>
    </svg>
  }
  const Shape=crops[kind]
  return <svg width="100%" height="100%" viewBox="0 0 92 80" aria-hidden="true">
    <ellipse cx="46" cy="70" rx="32" ry="5" fill="#76401a" opacity=".16"/>
    <Shape/>
  </svg>
}
