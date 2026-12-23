const products=[
 {id:1,name:'스페셜 컬렉션 Vol.01',category:'SPECIAL COLLECTION',desc:'새로운 컬렉션 · 상품 안내 확인',price:59000,status:'available',symbol:'✦'},
 {id:2,name:'프리미엄 카드 컬렉션',category:'PREMIUM',desc:'프리미엄 트레이딩 카드 컬렉션',price:79000,status:'available',symbol:'◇'},
 {id:3,name:'홀로그램 셀렉션',category:'HOLOGRAPHIC',desc:'빛나는 특별한 카드 셀렉션',price:49000,status:'available',symbol:'✧'},
 {id:4,name:'럭키몬 스페셜 에디션',category:'LIMITED EDITION',desc:'한정 구성 · 현재 판매 종료',price:99000,status:'soldout',symbol:'♢'},
 {id:5,name:'컬렉터즈 셀렉션',category:'COLLECTOR',desc:'컬렉터를 위한 특별 구성',price:69000,status:'available',symbol:'☆'},
 {id:6,name:'시크릿 컬렉션',category:'SECRET',desc:'현재 준비 중인 컬렉션',price:59000,status:'soldout',symbol:'✺'}
];
let cart=[];let activeFilter='all';
const won=n=>new Intl.NumberFormat('ko-KR').format(n)+'원';
function renderProducts(){const list=products.filter(p=>activeFilter==='all'||p.status===activeFilter);document.querySelector('#products').innerHTML=list.map(p=>`<article class="product"><div class="product-art"><small>${p.category}</small><span>${p.symbol}</span>${p.status==='soldout'?'<div class="sold-label">SOLD OUT</div>':''}</div><div class="product-info"><div class="product-category">${p.category}</div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><b class="price">${won(p.price)}</b><button class="add-btn" data-id="${p.id}" ${p.status==='soldout'?'disabled':''}>${p.status==='soldout'?'품절':'상품 보기 +'}</button></div></div></article>`).join('');document.querySelectorAll('.add-btn:not(:disabled)').forEach(b=>b.addEventListener('click',()=>{const p=products.find(x=>x.id===Number(b.dataset.id));showToast(`${p.name} 상세·구매 기능은 서버 연결 후 활성화됩니다.`)}));}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');b.classList.add('active');activeFilter=b.dataset.filter;renderProducts()}));
const preview=document.querySelector('#numberPreview');for(let i=1;i<=50;i++){const s=document.createElement('span');s.textContent=String(i).padStart(3,'0');preview.appendChild(s)}
const backdrop=document.querySelector('#modalBackdrop');document.querySelector('#loginOpen').onclick=()=>backdrop.classList.add('show');document.querySelector('#modalClose').onclick=()=>backdrop.classList.remove('show');backdrop.addEventListener('click',e=>{if(e.target===backdrop)backdrop.classList.remove('show')});
document.querySelector('#cartOpen').onclick=()=>showToast('장바구니는 주문·결제 서버 연결 후 사용할 수 있습니다.');document.querySelector('#menuToggle').onclick=()=>document.querySelector('#mobileNav').classList.toggle('show');document.querySelectorAll('#mobileNav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('#mobileNav').classList.remove('show')));
let toastTimer;function showToast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800)}
renderProducts();
