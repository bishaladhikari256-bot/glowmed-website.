// GlowMed Nepal — product catalogue, filters and WhatsApp enquiry interactions
const products=[
['Hyaluronic Acid','Hydration','A hydration-focused mask concept. Final benefits depend on the formula.','hydration','#DDEBF5','HYDRA'],
['Collagen','Nourishing','A conditioning mask concept for a pampering skincare moment.','nourishing','#F5D7D7','COLLAGEN'],
['Niacinamide','Brightening','A niacinamide-led mask concept. See final product details for intended use.','brightening','#F7E5A8','NIACINAMIDE'],
['Rice Water','Brightening','A rice-water-inspired mask concept. Check the final ingredient list.','brightening','#E9E3CF','RICE'],
['Vitamin C','Brightening','A vitamin C mask concept. Formulation and stability matter.','brightening','#F9D7A6','VITAMIN C'],
['Aloe Vera','Care','An aloe-inspired mask concept for a soothing self-care ritual.','care','#D8E9D4','ALOE'],
['Green Tea','Care','A green-tea-inspired mask concept. Check suitability and directions.','care','#D5E4D0','GREEN TEA'],
['Cica','Care','A cica-inspired mask concept. Refer to the final product information.','care','#D9E4DD','CICA'],
['Ceramide','Hydration','A ceramide-led mask concept focused on skin-conditioning care.','hydration','#E9D9C9','CERAMIDE'],
['Peptides','Nourishing','A peptide mask concept. Confirm ingredients and claims before launch.','nourishing','#E9DDF2','PEPTIDES'],
['Tea Tree','Care','A tea-tree-inspired mask concept. Check directions and skin compatibility.','care','#D6E5C9','TEA TREE'],
['Snail Mucin','Hydration','A snail-mucin-inspired mask concept. Check the actual source and formula.','hydration','#E8DDEB','SNAIL'],
['Charcoal','Care','A charcoal mask concept. Final format and directions to be confirmed.','care','#D7D6D3','CHARCOAL'],
['Honey','Nourishing','A honey-inspired mask concept for a nourishing skincare ritual.','nourishing','#F5D99A','HONEY'],
['Pearl Extract','Brightening','A pearl-inspired mask concept. Verify the final ingredient and claims.','brightening','#E8DDE4','PEARL']
];
const palette={'hydration':'#DDEBF5','brightening':'#F7E5A8','nourishing':'#F5D7D7','care':'#D8E9D4'};
let active='all';const waNumber='9779860424383';
function waLink(name){const msg=encodeURIComponent(`Hi GlowMed! I'd like to know more about the ${name} face mask. Could you share the price, availability and delivery details?`);return waNumber?`https://wa.me/${waNumber}?text=${msg}`:`https://wa.me/?text=${msg}`}
function render(){const root=document.getElementById('products');root.innerHTML='';products.filter(p=>active==='all'||p[3]===active).forEach((p,i)=>{const card=document.createElement('article');card.className='product';card.innerHTML=`<div class="product-art" style="background:${p[4]}"><div class="ingredient">${p[5]}</div><small>FACE MASK • GLOWMED</small></div><div class="product-info"><div class="product-meta">${p[1]} edit · ${String(products.indexOf(p)+1).padStart(2,'0')}</div><h3>${p[0]} Mask</h3><p>${p[2]}</p><div class="product-bottom"><span class="tag">Ingredient-led</span><a class="mini" href="${waLink(p[0])}" target="_blank" rel="noopener">Enquire ↗</a></div></div>`;root.appendChild(card)})}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.filter;render()}));function updateMainWa(){const type=document.getElementById('inquiryType').value;const extra=document.getElementById('inquiryMessage').value.trim();const message=`Namaste GlowMed! My enquiry is about: ${type}. ${extra}`;document.getElementById('mainWa').href=`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;}document.getElementById('inquiryType').addEventListener('change',updateMainWa);document.getElementById('inquiryMessage').addEventListener('input',updateMainWa);document.getElementById('mainWa').href=waLink('GlowMed');document.getElementById('year').textContent=new Date().getFullYear();render();
