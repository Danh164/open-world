import type { Ingredient } from './harvest'

// Hình nhỏ trên khay nguyên liệu. Các mảng màu đơn giản vẫn rõ khi thu nhỏ trên điện thoại.
function Mango() {
  return <>
    <path fill="#bd591e" d="M36 14Q64 10 64 31Q60 52 28 50L14 45Q23 43 25 29Z"/>
    <path fill="#ffba35" d="M33 15Q49 10 58 23Q69 40 40 46Q22 48 15 44Q19 28 33 15"/>
    <path fill="#ffdc55" d="M17 44Q27 20 43 17Q39 32 29 40Z"/>
    <path fill="#658e29" d="M45 16Q61 -1 76 20Q52 22 45 16"/>
    <path fill="#2d633b" d="M44 16L63 11L76 20L55 19ZM44 16Q26 24 19 6Q40 2 44 16"/>
    <path stroke="#7c5123" strokeWidth="2.7" fill="none" d="M42 21Q44 13 50 5"/>
    <path fill="#fff2a6" d="M50 22Q60 26 55 34L51 30Z"/>
  </>
}
function Palm() {
  return <>
    {[23,52].map((x,i)=><g key={x} transform={`translate(${x} ${27+i*6})`}>
      <path fill="#51303e" d="M-19 -6L-11 -15L12 -14L19 -4L17 11L5 18L-11 15L-19 5Z"/>
      <path fill="#804032" d="M-19 -6L5 -13L14 -4L8 10L-10 13L-19 4Z"/>
      <path fill="#ea9036" d="M-18 -6L-7 -15L10 -14L7 -4L-9 2Z"/>
      <path fill="#738232" d="M-21 -7L-14 -16L4 -20L19 -12L11 -3L5 -9L-1 -3L-8 -10Z"/>
      <path fill="#b1b947" d="M-20 -7L-14 -16L4 -20L-2 -12Z"/>
    </g>)}
    <path fill="#fff4cb" d="M12 37L28 32L42 37L43 48L27 55L14 51Z"/>
    <path fill="#e9bd7c" d="M12 37L25 45L42 37L41 46L27 54L14 50Z"/>
  </>
}
function Flowers() {
  return <>
    <path stroke="#527328" strokeWidth="2.7" d="M16 51L53 8M27 46L67 24M30 34L12 20"/>
    <path fill="#1e7d47" d="M22 44Q3 41 6 19Q20 26 22 44M31 41Q44 32 63 45Q49 54 31 41M38 24Q23 16 33 4L40 14Z"/>
    {[[21,28],[39,33],[52,26],[51,12],[65,22],[31,17]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${i*52})`}>
      <path fill="#efa020" d="M-7 -4L2 -8L11 -2L5 7L-5 7Z"/>
      <path fill="#ffdb28" d="M-2 1L-11 -5L-5 -11L3 -7L4 -1L11 -4L13 2L2 5Z"/>
      <path fill="#fff084" d="M-7 -5L-5 -11L2 -6Z"/>
    </g>)}
  </>
}
function Rice() {
  return <>
    <path fill="#9b5028" d="M8 26H72L66 44L51 52H28L15 46Z"/>
    <path fill="#cf8341" d="M11 31L37 38L64 35L59 45L32 49L16 43Z"/>
    <ellipse cx="40" cy="26" rx="32" ry="12" fill="#f8b455"/>
    <ellipse cx="40" cy="25" rx="28" ry="9" fill="#703d23"/>
    <path fill="#fff5d5" d="M13 25L24 15L31 14L41 7L59 15L67 25L54 31L33 33L21 30Z"/>
    {Array.from({length:19},(_,i)=><ellipse key={i} transform={`translate(${40+Math.sin(5*i)*Math.min(21,i*1.8)} ${12+i*.85}) rotate(${i*130})`}
      rx="3" ry="1.35" fill={i%2?'#e7c797':'white'}/>)}
    <path stroke="#ffbf61" fill="none" d="M14 39Q42 51 66 39M18 46Q44 55 61 45"/>
  </>
}
function Fish() {
  return <>
    <path fill="#ce6438" d="M20 26L5 15L7 29L3 41L23 33ZM28 20L35 8L53 9L56 19ZM34 41L30 52L50 43Z"/>
    <path fill="#297375" d="M16 27Q54 -3 75 29Q55 56 17 33Z"/>
    <path fill="#72c5ad" d="M17 29Q51 10 74 29L59 41L36 42Z"/>
    <path fill="#fff2c2" d="M20 32L50 35L73 29Q53 54 20 32"/>
    <path fill="#e38c42" d="M47 29L29 28L34 37Z"/>
    <path fill="none" stroke="#32746c" strokeWidth="2" d="M56 18Q49 30 57 38"/>
    <circle fill="#fff5cf" cx="63" cy="25" r="4.7"/><circle fill="#1e3538" cx="64" cy="25" r="2.8"/>
  </>
}
const art={mango:Mango,palm:Palm,flower:Flowers,rice:Rice,fish:Fish}
export function IngredientArt({kind}:{kind:Ingredient}) {
  const Shape=art[kind]
  return <svg width="80" height="58" viewBox="0 0 80 58" aria-hidden="true">
    <ellipse fill="#896f31" opacity=".18" cx="40" cy="50" rx="27" ry="4"/>
    <Shape/>
  </svg>
}
