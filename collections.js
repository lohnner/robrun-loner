const sets = [
  {
    "id": 1,
    "title": "Destilados",
    "price": 1440,
    "items": [
      "Alcohol",
      "Black Pirate Bottle",
      "Severka Bottle",
      "Happy Forester Bottle"
    ]
  },
  {
    "id": 2,
    "title": "Peças automotivas",
    "price": 1356,
    "items": [
      "Car Parts",
      "Spark Plugs",
      "Car Headlight",
      "DW-04"
    ]
  },
  {
    "id": 3,
    "title": "Exploração",
    "price": 2116,
    "items": [
      "Carabiner Set",
      "Field Ration",
      "Laser Rangefinder",
      "Binoculars"
    ]
  },
  {
    "id": 4,
    "title": "Manutenção de armas",
    "price": 1570,
    "items": [
      "Weapon Parts",
      "Gun Cleaning Kit",
      "Gun Grease",
      "Basic Gunpowder Kit"
    ]
  },
  {
    "id": 5,
    "title": "Joias",
    "price": 2548,
    "items": [
      "Costume Jewelry",
      "SUGI Earrings",
      "PEGIUET Watch",
      "CHIPARDI Necklace"
    ]
  },
  {
    "id": 6,
    "title": "Suprimentos médicos",
    "price": 1126,
    "items": [
      "Medications",
      "Vial With Supplements",
      "Vial With Vaccine",
      "Ophthalmoscope"
    ]
  },
  {
    "id": 7,
    "title": "Eletrônicos",
    "price": 1266,
    "items": [
      "Electronics",
      "AIR-P Laptop",
      "G-FLOW Smartphone",
      "AIRHEADS Headphones"
    ]
  },
  {
    "id": 8,
    "title": "Bebidas finas",
    "price": 1458,
    "items": [
      "Alcohol",
      "Fine Wine Bottle",
      "Diamond Breeze Bottle",
      "Omega Bottle"
    ]
  },
  {
    "id": 9,
    "title": "Acessórios automotivos",
    "price": 1380,
    "items": [
      "Car Parts",
      "Cheap Car Stereo",
      "Affordable Dashcam",
      "Hanging Dice"
    ]
  },
  {
    "id": 10,
    "title": "Acampamento",
    "price": 1494,
    "items": [
      "Carabiner Set",
      "Camping Stove",
      "Snap-Snap Lighter",
      "Steel Carabiner"
    ]
  },
  {
    "id": 11,
    "title": "Itens de farmácia",
    "price": 1230,
    "items": [
      "Medications",
      "Thermometer",
      "Vial With Illegal Drug",
      "Burex Condoms"
    ]
  },
  {
    "id": 12,
    "title": "Console e acessórios",
    "price": 1506,
    "items": [
      "Electronics",
      "Key-Ten-Do Console",
      "MS MIC Headphones",
      "D-MAX Smartphone"
    ]
  },
  {
    "id": 13,
    "title": "Instrumentos e faca",
    "price": 1840,
    "items": [
      "Weapon Parts",
      "Gyroscope",
      "Modern Compass",
      "Imperial Collectible Knife"
    ]
  },
  {
    "id": 14,
    "title": "Joias de luxo",
    "price": 2578,
    "items": [
      "Costume Jewelry",
      "MAFFI Earrings",
      "ALON GIA Ring",
      "ALON GIA Necklace"
    ]
  }
]
const grid=document.querySelector('#grid'), search=document.querySelector('input'), pending=document.querySelector('.pending input'), order=document.querySelector('select')
const money=n=>'$'+n.toLocaleString('pt-BR')
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
document.querySelector('progress').max=sets.length
const done=new Set()
const categories=[
 ['Todas',null,'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['Automotivas',[2,9],'M3 17v-5l2-3 2-5h10l2 5 2 3v5H3z M5 9h14 M6 13h2m8 0h2 M5 17v3h2v-3m10 0v3h2v-3 M2 8l3 1m14 0 3-1'],
 ['Bebidas',[1,8],'M7 3h10l1 7a6 6 0 0 1-12 0z M6.5 8h11 M12 16v5m-4 0h8'],
 ['Aventura',[3,10],'M2 20 14 3 M22 20 10 3 M12 6 2 20h20z M8 20l4-7 4 7'],
 ['Armas',[4,13],'M3 3h18v6H11l-3 11H2l3-11H3z M10 13h4q2 0 2-4 M17 3v2 M6 6h2'],
 ['Joias',[5,14],'M2 9l5-6h10l5 6-10 12z M2 9h20 M12 3 8 9l4 12 4-12z'],
 ['Saúde',[6,11],'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z'],
 ['Eletrônicos',[7,12],'M4 16V4h16v12 M4 16h16l2 4H2z M10 8l-2 2 2 2m4-4 2 2-2 2']
]
const filters=document.querySelector('#categories')
let active=0
filters.innerHTML=categories.map(([name,,path],i)=>`
 <button data-category="${i}" aria-pressed="${i===active}">
 <svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>${name}</button>`).join('')
filters.onclick=e=>{
 const button=e.target.closest('button')
 if(!button)return
 active=Number(button.dataset.category)
 for(const option of filters.children)option.setAttribute('aria-pressed',option===button)
 render()
}
try { JSON.parse(localStorage.robRunGreen || '[]').forEach(id=>done.add(id)) } catch {}
function render(){
 document.querySelector('#count').textContent=done.size+' / '+sets.length
 document.querySelector('progress').value=done.size
 const ids=categories[active][1]
 const shown=sets.filter(s=>(!ids||ids.includes(s.id))&&(!pending.checked||!done.has(s.id))&&normalize([s.title,...s.items].join(' ')).includes(normalize(search.value.trim())))
 shown.sort([(a,b)=>a.id-b.id,(a,b)=>a.price-b.price,(a,b)=>b.price-a.price,(a,b)=>a.title.localeCompare(b.title,'pt')][order.selectedIndex])
 grid.innerHTML=shown.map(({id,title,items,price})=>`
 <article class="${done.has(id)?'done':''}">
 <div class="row"><span class="num">#${String(id).padStart(2,'0')}</span><h2>${title}</h2>
 <button data-id="${id}" aria-label="Marcar ${title} como concluída" aria-pressed="${done.has(id)}" title="${done.has(id)?'Desmarcar':'Marcar como concluída'}"><svg viewBox="0 0 24 24"><path d="M5 12L10 17L19 7"/></svg></button></div>
 <div class="items">${items.map((name,i)=>`<div><div class="slot ${i===0?'common':''}"><img src="assets/${name.toLowerCase().replaceAll(' ','-')}.webp" alt="">${i===0?'<b>10×</b>':''}</div>${name}</div>`).join('')}</div>
 <div class="stats"><div>Venda dos itens<strong>${money(price)}</strong></div><div>Caixa da coleção<strong>$50.000</strong></div><div>Lucro<strong>+${money(50000-price)}</strong></div></div>
 </article>`).join('')||'<p class="empty">'+(pending.checked&&done.size===sets.length?'Todas as coleções foram concluídas!':'Nenhuma coleção encontrada.')+'</p>'
}
grid.onclick=e=>{
 const button=e.target.closest('button')
 if(!button)return
 const id=Number(button.dataset.id)
 if(done.has(id))done.delete(id)
 else done.add(id)
 try{localStorage.robRunGreen=JSON.stringify([...done])}catch{}
 render()
 grid.querySelector('[data-id="'+id+'"]')?.focus({preventScroll:true})
}
search.oninput=pending.onchange=order.onchange=render
render()
