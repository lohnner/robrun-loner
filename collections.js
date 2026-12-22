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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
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
    ],
    "tier": "green",
    "qty": [
      10
    ]
  },
  {
    "id": 15,
    "title": "Adornos automotivos",
    "tier": "purple",
    "items": [
      "Deity Statue",
      "Car Perfume",
      "Racer Keychain"
    ],
    "price": 9060
  },
  {
    "id": 16,
    "title": "Balística",
    "tier": "purple",
    "items": [
      "Professional Gun Cleaning Kit",
      "Professional Gun Grease",
      "Ballistic Chronograph"
    ],
    "price": 10104
  },
  {
    "id": 17,
    "title": "Quadrinhos e perfume",
    "tier": "purple",
    "items": [
      "DIGITAL SOUL Comic Book",
      "LACROCAS Perfume",
      "Zipit Condoms"
    ],
    "price": 11282
  },
  {
    "id": 18,
    "title": "Diagnóstico",
    "tier": "purple",
    "items": [
      "Deity Statue",
      "Vial With Liquid",
      "Glucometer"
    ],
    "price": 11406
  },
  {
    "id": 19,
    "title": "Equipamento tático",
    "tier": "purple",
    "items": [
      "Cyber Collectible Knife",
      "Standard Gunpowder Kit",
      "Reinforced Carabiner"
    ],
    "price": 13228
  },
  {
    "id": 20,
    "title": "Colecionáveis raros",
    "tier": "purple",
    "items": [
      "CollectiToy #3 Figure",
      "Old Huba Cigars",
      "Mystic Card Chronicles Deck"
    ],
    "price": 13326
  },
  {
    "id": 21,
    "title": "Simulação de corrida",
    "tier": "purple",
    "items": [
      "Steering Wheel",
      "Dashcam",
      "HUBRID Laptop"
    ],
    "price": 15316
  },
  {
    "id": 22,
    "title": "Bebidas e relógios",
    "tier": "purple",
    "items": [
      "Eclipse Bottle",
      "PENARAI Watch",
      "REFIER Necklace"
    ],
    "price": 15528
  },
  {
    "id": 23,
    "title": "Jogos e joias",
    "tier": "purple",
    "items": [
      "ZTX Console",
      "DS MAX Headphones",
      "MAFFI Ring"
    ],
    "price": 17974
  },
  {
    "id": 24,
    "title": "Kit de viagem",
    "tier": "purple",
    "items": [
      "Old Pocket Bottle",
      "Premium Multitool",
      "RedOlive Lighter"
    ],
    "price": 27632,
    "qty": [
      4,
      1,
      2
    ]
  },
  {
    "id": 25,
    "title": "Lâmina e perfume",
    "tier": "gold",
    "items": [
      "Nightfall Collectible Knife",
      "SkyDragon Lighter",
      "DUCHEE Perfume"
    ],
    "price": 68830
  },
  {
    "id": 26,
    "title": "Kit de precisão",
    "tier": "gold",
    "items": [
      "High-precision Stove",
      "Joker's Choice Deck",
      "Refined Gunpowder Kit"
    ],
    "price": 75460
  },
  {
    "id": 27,
    "title": "Quadrinhos e luxo",
    "tier": "gold",
    "items": [
      "MASK Comic Book",
      "PENARAI Necklace",
      "Royal Motors Emblem"
    ],
    "price": 77390
  },
  {
    "id": 28,
    "title": "Tecnologia de campo",
    "tier": "gold",
    "items": [
      "Premium Car Compressor",
      "Tuver Phone",
      "Modern Tactical Binoculars"
    ],
    "price": 77660
  },
  {
    "id": 29,
    "title": "Miniaturas e cartões",
    "tier": "gold",
    "items": [
      "CollectiToy x TA",
      "Premium Dashcam",
      "Eason McKinley Card"
    ],
    "price": 77732
  },
  {
    "id": 30,
    "title": "Luxo e celebração",
    "tier": "gold",
    "items": [
      "Krystal Authority Bottle",
      "POLEX Watch",
      "Playgirl Condoms"
    ],
    "price": 79762
  },
  {
    "id": 31,
    "title": "Controle de drone",
    "tier": "gold",
    "items": [
      "Beat Head Headphones",
      "Tactical Carabiner",
      "Drone Controller"
    ],
    "price": 82806
  },
  {
    "id": 32,
    "title": "Tecnologia e estilo",
    "tier": "gold",
    "items": [
      "PD STATION Laptop",
      "Pit Bull Bobblehead",
      "PRIDE Ring"
    ],
    "price": 84592
  },
  {
    "id": 33,
    "title": "Ferramentas de precisão",
    "tier": "gold",
    "items": [
      "Dental Loupes",
      "Synthetic Gun Grease",
      "Collectible Multitool"
    ],
    "price": 87464
  },
  {
    "id": 34,
    "title": "Moda e beleza",
    "tier": "gold",
    "items": [
      "OPALINE Magazine",
      "AMINA Earrings",
      "Cosmetic Ampule"
    ],
    "price": 91282
  }
]
const grid=document.querySelector('#grid'), search=document.querySelector('input'), pending=document.querySelector('.pending input'), order=document.querySelector('select')
const money=n=>'$'+n.toLocaleString('pt-BR')
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const tiers={
 all:['Todas',0],green:['Verdes',50000],purple:['Roxas',150000],gold:['Douradas',500000]
}
const rarity=document.querySelector('#rarity')
let tier='all'
const balloon='<svg viewBox="0 0 24 28" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 1C0 1 2 17 11 20l-2 3h6l-2-3C22 17 24 1 12 1Z"/><path d="M12 23q-3 2 0 4" stroke-width="1.5"/><path d="M8 9q0-3 3-4" stroke="#fff" opacity=".8"/></svg>'
rarity.innerHTML=Object.entries(tiers).map(([key,[label]])=>
 `<button class="${key}" data-tier="${key}" aria-pressed="${tier===key}">${key==='all'?'':balloon}${label}</button>`).join('')
rarity.onclick=e=>{
 const button=e.target.closest('button')
 if(!button)return
 tier=button.dataset.tier
 for(const option of rarity.children)option.setAttribute('aria-pressed',option===button)
 render()
}
const pngIcons=new Set(['jokers-choice-deck','vial-with-liquid','modern-tactical-binoculars'])
function icon(name){
 const slug=name.toLowerCase().replace(/['#]/g,'').replaceAll(' ','-')
 return 'assets/'+slug+(pngIcons.has(slug)?'.png':'.webp')
}
const profit=s=>tiers[s.tier][1]-s.price
const done=new Set()
const categories=[
 ['Todas',null,'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['Colecionáveis',[15,17,18,20,26,27,29,32,34],'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],
 ['Automotivas',[2,9,15,21,27,28,29,32],'M3 17v-5l2-3 2-5h10l2 5 2 3v5H3z M5 9h14 M6 13h2m8 0h2 M5 17v3h2v-3m10 0v3h2v-3 M2 8l3 1m14 0 3-1'],
 ['Bebidas',[1,8,22,24,30],'M7 3h10l1 7a6 6 0 0 1-12 0z M6.5 8h11 M12 16v5m-4 0h8'],
 ['Aventura',[3,10,19,24,25,26,28,31,33],'M2 20 14 3 M22 20 10 3 M12 6 2 20h20z M8 20l4-7 4 7'],
 ['Armas',[4,13,16,19,25,26,33],'M3 3h18v6H11l-3 11H2l3-11H3z M10 13h4q2 0 2-4 M17 3v2 M6 6h2'],
 ['Joias',[5,14,22,23,27,30,32,34],'M2 9l5-6h10l5 6-10 12z M2 9h20 M12 3 8 9l4 12 4-12z'],
 ['Saúde',[6,11,17,18,30,33,34],'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z'],
 ['Eletrônicos',[7,12,21,23,28,29,31,32],'M4 16V4h16v12 M4 16h16l2 4H2z M10 8l-2 2 2 2m4-4 2 2-2 2']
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
 const pool=sets.filter(s=>tier==='all'||s.tier===tier)
 const completed=pool.filter(s=>done.has(s.id)).length
 document.querySelector('#count').textContent=completed+' / '+pool.length
 document.querySelector('progress').max=pool.length
 document.querySelector('progress').value=completed
 document.querySelector('.hero').className='hero '+tier
 document.querySelector('h1 em').textContent=tier==='all'?'ROB RUN':tiers[tier][0].toUpperCase()
 document.querySelector('.hero strong').textContent=tier==='all'?'até $500.000':money(tiers[tier][1])
 const ids=categories[active][1]
 const shown=pool.filter(s=>(!ids||ids.includes(s.id))&&(!pending.checked||!done.has(s.id))&&normalize([s.title,...s.items].join(' ')).includes(normalize(search.value.trim())))
 shown.sort([(a,b)=>a.id-b.id,(a,b)=>profit(b)-profit(a),(a,b)=>profit(a)-profit(b),(a,b)=>a.title.localeCompare(b.title,'pt')][order.selectedIndex])
 grid.innerHTML=shown.map(({id,title,items,price,tier,qty=[]})=>`
 <article class="${tier} ${done.has(id)?'done':''}">
 <div class="row"><span class="num">#${String(id).padStart(2,'0')}</span><h2>${title}</h2>
 <button data-id="${id}" aria-label="Marcar ${title} como concluída" aria-pressed="${done.has(id)}" title="${done.has(id)?'Desmarcar':'Marcar como concluída'}"><svg viewBox="0 0 24 24"><path d="M5 12L10 17L19 7"/></svg></button></div>
 <div class="items">${items.map((name,i)=>`<div><div class="slot ${tier==='green'&&i===0?'common':''}"><img src="${icon(name)}" alt="">${qty[i]>1?'<b>'+qty[i]+'×</b>':''}</div>${name}</div>`).join('')}</div>
 <div class="stats"><div>Venda dos itens<strong>${money(price)}</strong></div><div>Caixa da coleção<strong>${money(tiers[tier][1])}</strong></div><div>Lucro<strong>+${money(tiers[tier][1]-price)}</strong></div></div>
 </article>`).join('')||'<p class="empty">'+(pending.checked&&completed===pool.length?'Todas as coleções foram concluídas!':'Nenhuma coleção encontrada.')+'</p>'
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

