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
function card(p,i){const t=tone[p[3]];return `<a class="product-art" href="#product-${p[0].toLowerCase().replace(/\s+/g,'-')}" style="background:${t[0]}"><img src="images/${p[0].toLowerCase().replace(/\s+/g,'-')}.jpg" alt="${p[0]} face mask pack" loading="lazy"></a><div class="product-info"><div class="product-meta">${p[1]} edit · ${String(i+1).padStart(2,'0')}</div><h3><a href="#product-${p[0].toLowerCase().replace(/\s+/g,'-')}">${p[0]} Mask</a></h3><p>${p[2]}</p><div class="product-bottom"><span class="price">${money(p[5])}</span><button class="mini add" data-i="${i}">Add to cart +</button></div><a class="ask" href="${waLink(p[0])}" target="_blank" rel="noopener">Ask about this mask</a></div>`}
function render(){
  const root=$('products'),list=products.map((p,i)=>[p,i]).filter(([p])=>(active==='all'||p[3]===active)&&p[0].toLowerCase().includes(q));
  root.innerHTML=list.length?'':'<p class="notice">No masks match that search yet. Try another ingredient.</p>';
  list.forEach(([p,i])=>{const a=document.createElement('article');a.className='product';a.innerHTML=card(p,i);root.appendChild(a)});
}
function update(){
  const keys=Object.keys(cart),s=sub(),f=fee();
  [$('cartCount'),$('pdpCount')].forEach(e=>{if(e)e.textContent=count()});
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
const cats=[['hydration','I want a hydration-focused mask','hyaluronic-acid','Hydration'],['brightening','I want a brightening-focused mask','vitamin-c','Brightening'],['nourishing','I want a nourishing treat','honey','Nourishing'],['care','I want a fresh skin-care mask','aloe-vera','Skin care'],['all','Not sure yet? Show me everything','pearl-extract','All masks']];
$('cats').innerHTML=cats.map(c=>`<button class="cat" data-f="${c[0]}"><em class="ci2">${c[1]}</em><img src="images/${c[2]}.jpg" alt="${c[3]} mask pack"><b>${c[3]} ›</b></button>`).join('');
$('featured').innerHTML=[0,2,4,5].map(i=>`<article class="product">${card(products[i],i)}</article>`).join('');
function setFilter(f,term){active=f;q=term||'';$('q').value=q;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));render();$('shop').scrollIntoView({behavior:'smooth'})}
function mosaic(){const s=$('ingQ').value.trim().toLowerCase();$('mosaic').innerHTML=products.filter(p=>p[0].toLowerCase().includes(s)).map(p=>`<button class="mtile" data-n="${p[0]}" style="background:${tone[p[3]][0]}"><span>${p[4]}</span>${p[0]}<em class="pl">View page ›</em></button>`).join('')||'<p class="notice">No ingredient found.</p>'}
document.addEventListener('click',e=>{const c=e.target.closest('.cat'),m=e.target.closest('.mtile');if(c)setFilter(c.dataset.f);if(m)location.hash='product-'+slug(m.dataset.n)});
$('q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});$('ingQ').addEventListener('input',mosaic);mosaic();

// Ingredient videos: plays videos/<ingredient-name>.mp4 (5s clip). If the file is missing, a 5-second animated loop plays instead.
const ingText={'Hyaluronic Acid':'Commonly used as a humectant to help skin retain moisture.','Collagen':'Often included in moisturising and conditioning skincare products.','Niacinamide':'A form of vitamin B3 used in skincare formulations.','Rice Water':'A traditional beauty ingredient used in a range of skincare products.','Vitamin C':'A well-known skincare ingredient, often found in brightening-focused products.','Aloe Vera':'A plant ingredient commonly used in hydrating, soothing-feel skincare.','Green Tea':'A plant extract commonly used in skincare products.','Cica':'Short for Centella asiatica, a plant extract used in skincare.','Ceramide':'Lipids found naturally in skin, used in conditioning skincare.','Peptides':'Short chains of amino acids used in skincare formulations.','Tea Tree':'An essential oil used in some skincare products.','Snail Mucin':'A filtrate used in some skincare products.','Charcoal':'Used in some cleansing and mask formulas.','Honey':'A traditional ingredient used in nourishing skincare.','Pearl Extract':'A traditional beauty ingredient used in some skincare products.'};
const slug=n=>n.toLowerCase().replace(/\s+/g,'-');let curIng='';
function openIng(n){
  const p=products.find(x=>x[0]===n);if(!p)return;const t=tone[p[3]];curIng=n;
  const media=$('ingMedia');media.style.background=t[0];media.innerHTML='';
  const fb=()=>{media.innerHTML=`<div class="anim" style="--c:${t[1]}"><div class="ring"></div><div class="big">${p[4]}</div>${Array.from({length:8},(_,k)=>`<i style="--x:${8+k*11}%;--d:${(k*.6).toFixed(1)}s">${p[4]}</i>`).join('')}</div>`};
  const v=document.createElement('video');v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('aria-label',n+' video');
  v.addEventListener('error',fb);v.src='videos/'+slug(n)+'.mp4';media.appendChild(v);v.play().catch(()=>{});
  $('ingTitle').textContent=n;$('ingText').textContent=ingText[n]||'';
  $('ingModal').classList.remove('hidden');$('ingClose').focus();
}
function closeIng(){$('ingModal').classList.add('hidden');$('ingMedia').innerHTML=''}
$('ingClose').onclick=closeIng;$('ingModal').addEventListener('click',e=>{if(e.target.id==='ingModal')closeIng()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeIng()});
$('ingShop').onclick=()=>{closeIng();location.hash='product-'+slug(curIng)};

// Product detail pages (shareable links like #product-honey)
const info={'Hyaluronic Acid':['Moisture-binding hydration','It is a molecule found naturally in skin and connective tissue.','It is a humectant, which means it attracts and holds water.','Skincare versions often come from fermentation and in different molecule sizes.'],
'Collagen':['A skin-conditioning classic','Collagen is the most abundant protein in the human body.','Collagen molecules are large, so in skincare they mainly sit on the skin surface.','Sources vary between brands, so check the pack.'],
'Niacinamide':['Vitamin B3, a skincare staple','Niacinamide is a form of vitamin B3, a water-soluble vitamin.','It appears in many serums, moisturisers and masks.','It is usually listed as "niacinamide" on ingredient lists.'],
'Rice Water':['A beauty tradition across Asia','Rice water is the starchy water left after soaking or rinsing rice.','It has a long history in beauty routines in Japan, China and Korea.','Modern skincare often uses rice extracts or ferment filtrates.'],
'Vitamin C':['A well-known antioxidant ingredient','Vitamin C (ascorbic acid) is an antioxidant.','It is sensitive to light and air, so formula and packaging matter.','Skincare uses several forms, including ascorbic acid and its derivatives.'],
'Aloe Vera':['A fresh, plant-based classic','Aloe vera is a succulent, and the gel comes from inside its leaves.','The gel is mostly water, which is why it feels light and fresh.','It has been used in traditional skin care for centuries.'],
'Green Tea':['A plant extract from the tea leaf','Green tea comes from Camellia sinensis, the same plant as black tea.','The leaves contain polyphenols, including catechins.','Green tea leaves are heated soon after picking, which keeps them green.'],
'Cica':['Centella asiatica, a plant with a long story','Cica is short for Centella asiatica, also called gotu kola or tiger grass.','It grows in wet areas across Asia.','It became popular worldwide through Korean skincare.'],
'Ceramide':['Lipids your skin makes itself','Ceramides occur naturally in the skin\'s outer layer.','They are a large share of the lipids between skin cells.','Skincare ceramides are typically made in a lab.'],
'Peptides':['Short chains of amino acids','Peptides are the small building blocks that proteins are made from.','Many different peptides exist, each with its own structure.','On ingredient lists, many names contain the word "peptide".'],
'Tea Tree':['An essential oil native to Australia','Tea tree oil comes from the leaves of Melaleuca alternifolia.','The plant is native to Australia, where the leaves have a long history of traditional use.','It has a strong fresh scent, so a patch test is a good idea.'],
'Snail Mucin':['A K-beauty favourite','Snail mucin is a filtrate of the secretion of the common garden snail.','It became widely known through Korean skincare.','Sourcing varies by brand, so ask about it before you buy.'],
'Charcoal':['A deep-cleansing look and feel','Activated charcoal is carbon treated to become very porous.','That porous texture is why it appears in cleansing-style products.','It is often made from bamboo, coconut shell or wood.'],
'Honey':['A sweet, traditional ingredient','Honey is a natural humectant, meaning it attracts moisture.','It has been part of beauty and wellbeing traditions for thousands of years.','Nepal has a long tradition of beekeeping and honey harvesting.'],
'Pearl Extract':['A traditional luxury ingredient','Pearl powder has been used in beauty traditions in China and India for centuries.','Pearl is mainly made of calcium carbonate.','Skincare uses finely ground pearl powder or pearl protein extracts.']};
function playClip(el,p){const t=tone[p[3]];el.style.background=t[0];el.innerHTML='';const fb=()=>{el.innerHTML=`<div class="anim" style="--c:${t[1]}"><div class="ring"></div><div class="big">${p[4]}</div>${Array.from({length:8},(_,k)=>`<i style="--x:${8+k*11}%;--d:${(k*.6).toFixed(1)}s">${p[4]}</i>`).join('')}</div>`};const v=document.createElement('video');v.muted=v.loop=v.autoplay=v.playsInline=true;v.addEventListener('error',fb);v.src='videos/'+slug(p[0])+'.mp4';el.appendChild(v);v.play().catch(()=>{})}
function showProduct(n){
  const i=products.findIndex(x=>x[0]===n),p=products[i],t=tone[p[3]],[sp,...facts]=info[n];
  const rel=products.map((x,k)=>[x,k]).filter(([x,k])=>x[3]===p[3]&&k!==i).slice(0,3);
  $('pdpBody').innerHTML=`<div class="pdp-top"><div class="pdp-img" id="pdpImg" style="background:${t[0]}"><div class="sachet big" style="--c:${t[1]}"><div class="s-top"></div><div class="s-brand">GLOW<span>MED</span></div><div class="s-emblem">${p[4]}</div><div class="s-name">${n}</div><div class="s-type">SHEET MASK</div><div class="s-foot">1 MASK · NEPAL</div></div></div><div class="pdp-main"><div class="eyebrow">${p[1]} edit · Face mask</div><h1>${n} Mask</h1><p class="spec">${sp}</p><div class="pdp-price">${money(p[5])}</div><div class="pdp-buy"><button class="btn add" data-i="${i}">Add to cart +</button><a class="btn secondary" href="${waLink(n)}" target="_blank" rel="noopener">Ask on WhatsApp</a></div><p class="notice">Final formulation, full ingredient list and approved claims will be confirmed on the pack.</p></div></div>
<div class="pdp-grid"><div class="pdp-card"><h3>The ingredient</h3><p>${ingText[n]}</p></div><div class="pdp-card"><h3>Good to know</h3><ul>${facts.map(f=>`<li>${f}</li>`).join('')}</ul></div><div class="pdp-card"><h3>How to use</h3><ol><li>Cleanse your face and pat dry.</li><li>Open the pack and place the mask on your face.</li><li>Leave it on for the time shown on the pack.</li><li>Remove the mask and pat in any extra product.</li></ol><p class="notice">Follow the directions on the pack. Stop use if irritation occurs.</p></div></div>
<h3 class="pdp-h">See it in 5 seconds</h3><div class="pdp-video" id="pdpVid"></div><h3 class="pdp-h">You may also like</h3><div class="products">${rel.map(([x,k])=>`<article class="product">${card(x,k)}</article>`).join('')}</div>`;
  const im=new Image();im.alt=n+' face mask';im.onload=()=>{$('pdpImg').innerHTML='';$('pdpImg').appendChild(im)};im.src='images/'+slug(n)+'.jpg'; // optional real photo
  playClip($('pdpVid'),p);$('pdp').classList.remove('hidden');$('pdp').scrollTop=0;document.body.classList.add('pdp-open');
}
function route(){const m=location.hash.match(/^#product-(.+)$/),p=m&&products.find(x=>slug(x[0])===m[1]);
  if(p)showProduct(p[0]);else{$('pdp').classList.add('hidden');$('pdpBody').innerHTML='';document.body.classList.remove('pdp-open')}}
window.addEventListener('hashchange',route);$('pdpBack').onclick=()=>{location.hash='shop'};$('pdpCart').onclick=()=>drawer(true);route();
