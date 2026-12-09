// GlowMed Nepal — catalogue, cart, checkout (orders are sent to the team on WhatsApp)
const WA='9779860424383',CUR='Rs ',FEES={valley:100,outside:150},FREE_OVER=1000; // edit prices/fees here
// [name, label, description, filter, emoji, price in NPR]
const products=[
['Hyaluronic Acid','Hydration','A hydration-focused mask concept. Final benefits depend on the formula.','hydration','💧',140],
['Collagen','Nourishing','A conditioning mask concept for a pampering skincare moment.','nourishing','🧴',150],
['Niacinamide','Brightening','A niacinamide-led mask concept. See final product details for intended use.','brightening','✨',130],
['Rice Water','Brightening','A rice-water-inspired mask concept. Check the final ingredient list.','brightening','🌾',110],
['Vitamin C','Brightening','A vitamin C mask concept. Formulation and stability matter.','brightening','🍊',135],
['Aloe Vera','Care','An aloe-inspired mask concept for a soothing self-care ritual.','care','🌿',100],
['Green Tea','Care','A green-tea-inspired mask concept. Check suitability and directions.','care','🍵',105],
['Cica','Care','A cica-inspired mask concept. Refer to the final product information.','care','🍃',125],
['Ceramide','Hydration','A ceramide-led mask concept focused on skin-conditioning care.','hydration','🧬',145],
['Peptides','Nourishing','A peptide mask concept. Confirm ingredients and claims before launch.','nourishing','🔬',150],
['Tea Tree','Care','A tea-tree-inspired mask concept. Check directions and skin compatibility.','care','🌱',110],
['Snail Mucin','Hydration','A snail-mucin-inspired mask concept. Check the actual source and formula.','hydration','🐌',140],
['Charcoal','Care','A charcoal mask concept. Final format and directions to be confirmed.','care','🖤',115],
['Honey','Nourishing','A honey-inspired mask concept for a nourishing skincare ritual.','nourishing','🍯',120],
['Pearl Extract','Brightening','A pearl-inspired mask concept. Verify the final ingredient and claims.','brightening','🦪',130]
];
const tone={hydration:['#E6DCF8','#b9a2e8'],brightening:['#FDDDC9','#f6b48d'],nourishing:['#F9D6DD','#f2a7b8'],care:['#DDD4F4','#c6b6ee']};
const $=id=>document.getElementById(id),money=n=>CUR+n.toLocaleString('en-IN');
let active='all',cart={};
try{cart=JSON.parse(localStorage.getItem('gmCart'))||{}}catch(e){}
Object.keys(cart).forEach(k=>{if(!products[k]||!(cart[k]>0))delete cart[k]});
const save=()=>{try{localStorage.setItem('gmCart',JSON.stringify(cart))}catch(e){}};
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const sub=()=>Object.keys(cart).reduce((s,k)=>s+products[k][5]*cart[k],0);
const fee=()=>{const s=sub();return !s||s>=FREE_OVER?0:FEES[$('area').value]};
function waLink(name){return `https://wa.me/${WA}?text=${encodeURIComponent(`Hi GlowMed! I'd like to know more about the ${name} face mask. Could you share the availability and delivery details?`)}`}

let q='';
function card(p,i){const t=tone[p[3]];return `<div class="product-art" style="background:${t[0]}"><div class="sachet" style="--c:${t[1]}"><div class="s-top"></div><div class="s-brand">GLOW<span>MED</span></div><div class="s-emblem">${p[4]}</div><div class="s-name">${p[0]}</div><div class="s-type">SHEET MASK</div><div class="s-foot">1 MASK · NEPAL</div></div></div><div class="product-info"><div class="product-meta">${p[1]} edit · ${String(i+1).padStart(2,'0')}</div><h3>${p[0]} Mask</h3><p>${p[2]}</p><div class="product-bottom"><span class="price">${money(p[5])}</span><button class="mini add" data-i="${i}">Add to cart +</button></div><a class="ask" href="${waLink(p[0])}" target="_blank" rel="noopener">Ask about this mask</a></div>`}
function render(){
  const root=$('products'),list=products.map((p,i)=>[p,i]).filter(([p])=>(active==='all'||p[3]===active)&&p[0].toLowerCase().includes(q));
  root.innerHTML=list.length?'':'<p class="notice">No masks match that search yet. Try another ingredient.</p>';
  list.forEach(([p,i])=>{const a=document.createElement('article');a.className='product';a.innerHTML=card(p,i);root.appendChild(a)});
}
function update(){
  const keys=Object.keys(cart),s=sub(),f=fee();
  $('cartCount').textContent=count();
  $('cartItems').innerHTML=keys.length?keys.map(k=>{const p=products[k];return `<div class="ci"><div class="ci-art" style="background:${tone[p[3]][0]}">${p[4]}</div><div class="ci-info"><b>${p[0]} Mask</b>${money(p[5])}<div class="qty"><button data-a="dec" data-i="${k}" aria-label="Decrease quantity">−</button><span>${cart[k]}</span><button data-a="inc" data-i="${k}" aria-label="Increase quantity">+</button><button class="rm" data-a="rm" data-i="${k}">Remove</button></div></div><b>${money(p[5]*cart[k])}</b></div>`}).join(''):'<p class="empty">Your cart is empty.<br>Add a mask to get started.</p>';
  $('subA').textContent=money(s);$('toCheckout').disabled=!keys.length;
  $('sum').innerHTML=keys.map(k=>`<div class="row"><span>${cart[k]} × ${products[k][0]} Mask</span><span>${money(products[k][5]*cart[k])}</span></div>`).join('')+`<div class="row"><span>Subtotal</span><span>${money(s)}</span></div><div class="row"><span>Delivery</span><span>${f?money(f):'Free'}</span></div><div class="row total"><span>Total</span><span>${money(s+f)}</span></div>`;
  save();
}
function view(v){['cart','checkout','done'].forEach(x=>$('v-'+x).classList.toggle('hidden',x!==v));$('dTitle').textContent={cart:'Your cart',checkout:'Checkout',done:'Order placed'}[v]}
function drawer(open){document.body.classList.toggle('cart-open',open);if(open)view('cart')}

document.addEventListener('click',e=>{
  const b=e.target.closest('.add');if(!b)return;
  cart[b.dataset.i]=(cart[b.dataset.i]||0)+1;update();
  b.textContent='Added ✓';setTimeout(()=>{b.textContent='Add to cart +'},1000);
});
$('cartItems').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const i=b.dataset.i,a=b.dataset.a;
  if(a==='inc')cart[i]++;else if(a==='dec'){if(--cart[i]<1)delete cart[i]}else if(a==='rm')delete cart[i];
  update();
});
$('cartOpen').onclick=()=>drawer(true);$('cartClose').onclick=$('overlay').onclick=()=>drawer(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false)});
$('toCheckout').onclick=()=>view('checkout');$('backCart').onclick=()=>view('cart');
$('keepShop').onclick=()=>drawer(false);$('area').addEventListener('change',update);

$('coForm').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target),name=f.get('name').trim(),ph=f.get('phone').replace(/[\s-]/g,'').replace(/^\+?977/,''),addr=f.get('address').trim(),note=f.get('note').trim();
  let err='';
  if(!count())err='Your cart is empty.';
  else if(name.length<2)err='Enter your full name.';
  else if(!/^9[78]\d{8}$/.test(ph))err='Enter a valid Nepal mobile number: 10 digits starting with 97 or 98.';
  else if(addr.length<5)err='Enter your delivery address.';
  $('err').textContent=err;if(err)return;
  const id='GM-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*9000);
  const s=sub(),d=fee(),lines=Object.keys(cart).map(k=>`• ${cart[k]} × ${products[k][0]} Mask — ${money(products[k][5]*cart[k])}`);
  const msg=[`Namaste GlowMed! New order ${id}`,'',...lines,'',`Subtotal: ${money(s)}`,`Delivery: ${d?money(d):'Free'}`,`Total: ${money(s+d)}`,`Payment: ${f.get('pay')}`,'',`Name: ${name}`,`Phone: ${ph}`,`Area: ${$('area').selectedOptions[0].text}`,`Address: ${addr}`].concat(note?[`Note: ${note}`]:[]).join('\n');
  $('orderId').textContent=id;$('sendWa').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  cart={};update();view('done');
});

document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.filter;render()}));
function updateMainWa(){const type=$('inquiryType').value,extra=$('inquiryMessage').value.trim();$('mainWa').href=`https://wa.me/${WA}?text=${encodeURIComponent(`Namaste GlowMed! My enquiry is about: ${type}. ${extra}`)}`}
$('inquiryType').addEventListener('change',updateMainWa);$('inquiryMessage').addEventListener('input',updateMainWa);
updateMainWa();$('year').textContent=new Date().getFullYear();render();update();

// Garnier-style browsing: concern tiles, featured rail, ingredient mosaic + search
const cats=[['all','All masks','🛍️','#FDDDC9'],['hydration','Hydration','💧','#E6DCF8'],['brightening','Brightening','🍊','#FBD9C4'],['nourishing','Nourishing','🍯','#F9D6DD'],['care','Skin care','🌿','#DDD4F4']];
$('cats').innerHTML=cats.map(c=>`<button class="cat" data-f="${c[0]}" style="background:${c[3]}"><span>${c[2]}</span><b>${c[1]}</b></button>`).join('');
$('featured').innerHTML=[0,2,4,5].map(i=>`<article class="product">${card(products[i],i)}</article>`).join('');
function setFilter(f,term){active=f;q=term||'';$('q').value=q;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));render();$('shop').scrollIntoView({behavior:'smooth'})}
function mosaic(){const s=$('ingQ').value.trim().toLowerCase();$('mosaic').innerHTML=products.filter(p=>p[0].toLowerCase().includes(s)).map(p=>`<button class="mtile" data-n="${p[0]}" style="background:${tone[p[3]][0]}"><span>${p[4]}</span>${p[0]}</button>`).join('')||'<p class="notice">No ingredient found.</p>'}
document.addEventListener('click',e=>{const c=e.target.closest('.cat'),m=e.target.closest('.mtile');if(c)setFilter(c.dataset.f);if(m)setFilter('all',m.dataset.n.toLowerCase())});
$('q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});$('ingQ').addEventListener('input',mosaic);mosaic();
