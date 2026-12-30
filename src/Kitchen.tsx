import { useState } from 'react'
import { Backpack, Check, ChefHat, CookingPot, Fish, MapPin, Sprout, X } from 'lucide-react'
import { useGame, location } from './game'
import { allSites, ingredientNames, ingredients, limit, recipes, siteAt, sites } from './harvest'
import { capacity, itemCount } from './pantry'
import { vendors } from './vendors'
import { FoodArt } from './FoodArt'
import { IngredientArt } from './IngredientArt'
import './kitchen.css'

export function GardenPrompt() {
  const {nearby,interact,harvest,notice}=useGame()
  const site=allSites.find(s=>s.id===nearby)
  if (!site) return null
  const {key,alias}=site
  const field=key!=='fish' && key!=='stove'
  const waiting=field && harvest.wait[key]
  const full=field && harvest.stock[key]>=limit
  const Icon=key==='fish'?Fish:key==='stove'?CookingPot:Sprout
  const text=waiting || full ? 'Vườn và bếp' : alias
  return <button className="interaction garden-action" onClick={interact}>
    <kbd>F</kbd><Icon size={19}/>{text}
    {(waiting || full) && <span role="status">{notice || (full?'Giỏ đầy':waiting+' giây')}</span>}
  </button>
}

export function Kitchen() {
  const {harvest,pantry,cook,navigate,open,mode}=useGame()
  const {stock,wait,cooked}=harvest
  const [message,setMessage]=useState('')
  const [last,finished]=useState('')
  const here=mode==='foot' && siteAt(location)?.key==='stove'
  const n=itemCount(pantry)
  const full=n>=capacity
  const hint=full?'Túi đồ đầy. Ăn một phần để chừa chỗ cho món mới.'
    : here?'Chọn món đủ nguyên liệu. Gia vị có sẵn bên bếp.'
    :'Chọn một nguyên liệu để đến nơi thu thập.'
  return <>
    <div className="kitchen-top">
      <CookingPot/><h2 id="title">Vườn và bếp</h2>
      <button className="kitchen-bag" onClick={()=>open('bag')}><Backpack size={17}/>Túi đồ · {n}/{capacity}</button>
      <button className="close" aria-label="Đóng" onClick={()=>open(null)}><X size={22}/></button>
    </div>
    <div className="cookbook">
      <div className="kitchen-label">
        <h3>Giỏ nguyên liệu</h3><small>Tối đa {limit} mỗi loại</small>
      </div>
      <section className="ingredient-trips" aria-label="Đi thu thập">
        {ingredients.map(key=>{
          const left=key==='fish'?0:wait[key]
          return <button key={key} data-trip={key} onClick={()=>navigate(sites[key],true)}
            aria-label={'Đến '+sites[key].name}>
            <span className="ingredient-number">{stock[key]}</span>
            <IngredientArt kind={key}/>
            <b>{ingredientNames[key]}</b>
            <small>{left ? left+' giây' : <><MapPin size={12}/>{key==='fish'?'Câu cá':'Đến lấy'}</>}</small>
          </button>
        })}
      </section>
      <div className="kitchen-label">
        <h3>Món quê</h3><small><ChefHat size={16}/>Đã nấu {cooked.length}/{vendors.length} món</small>
      </div>
      <section className="recipe-list" aria-label="Công thức">
        {vendors.map(({role,dish})=>{
          const recipe=recipes[role]
          const ready=recipe.every(k=>stock[k]>0)
          return <article className={'recipe'+(last===role?' served':'')} key={role}>
            <div className="recipe-art"><FoodArt role={role}/></div>
            <div>
              <h4>{dish}{cooked.includes(role) && <Check size={15} aria-label="Đã nấu"/>}</h4>
              <div className="needs">{recipe.map(k=>
                <span key={k} className={stock[k]?'have':''}>1 {ingredientNames[k].toLocaleLowerCase('vi')}</span>
              )}</div>
            </div>
            {here && <button className="cook" data-meal={role} disabled={!ready || full} aria-label={'Nấu '+dish}
              onClick={()=>{
                if (!cook(role)) return
                finished(role)
                setMessage('Đã cho 1 phần '+dish.toLocaleLowerCase('vi')+' vào túi đồ.')
              }}>Nấu</button>}
          </article>
        })}
      </section>
      <div className="kitchen-actions">
        <p role="status">{message || hint}</p>
        {here
          ? <button onClick={()=>open('bag')}><Backpack size={17}/>Mở túi đồ</button>
          : <button className="stove-trip" onClick={()=>navigate(sites.stove,true)}><CookingPot size={18}/>Đến bếp</button>}
      </div>
    </div>
  </>
}
