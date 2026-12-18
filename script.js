
var WA='5542999990000';
var PRODUCTS=[
 {id:'orbit',name:'Brinquedo Orbit',cat:'brinquedos',catLabel:'Brinquedos',price:49.9,old:69.9,img:'orbit.jpg',badge:'Favorito do Pip',stars:5,reviews:412,desc:'Bolinha interativa que rola, gira e muda de direção sozinha — a caça perfeita dentro de casa, sem você precisar sair do sofá.',feats:['Recarregável via USB','2 modos de velocidade','Silenciosa para apartamentos']},
 {id:'varinha',name:'Varinha de Penas Voo Livre',cat:'brinquedos',catLabel:'Brinquedos',price:34.9,old:44.9,img:'varinha.jpg',badge:'',stars:5,reviews:268,desc:'Penas naturais em fio elástico que imitam o voo da borboleta. O treino oficial de saltos do Pip.',feats:['Penas naturais atóxicas','Refil trocável','Cabo de madeira leve']},
 {id:'tunel',name:'Túnel Esconde-Esconde',cat:'brinquedos',catLabel:'Brinquedos',price:89.9,old:119.9,img:'tunel.webp',badge:'Novo',stars:4,reviews:154,desc:'Túnel dobrável com janelinha e bolinha pendurada para emboscadas estratégicas e sonecas secretas.',feats:['Dobra e guarda fácil','Tecido resistente a unhas','Bolinha com guizo suave']},
 {id:'duo',name:'Comedouro Daily Duo',cat:'alimentacao',catLabel:'Alimentação',price:79.9,old:99.9,img:'duo.webp',badge:'Favorito do Pip',stars:5,reviews:521,desc:'Dois potes elevados na altura ideal: ração de um lado, água do outro, postura correta e menos bagunça.',feats:['Altura ergonômica','Potes removíveis e laváveis','Base antiderrapante']},
 {id:'petisco',name:'Petisco Natural de Frango',cat:'alimentacao',catLabel:'Alimentação',price:24.9,old:32.9,img:'petisco.jpg',badge:'',stars:5,reviews:689,desc:'Cubinhos macios de frango de verdade, sem corantes. O prêmio oficial depois da brincadeira.',feats:['100% natural','Sem corantes nem açúcar','Para gatos e cães']},
 {id:'cloud',name:'Cama Cloud Bed',cat:'camas',catLabel:'Camas',price:149.9,old:199.9,img:'cloud.webp',badge:'Favorito do Pip',stars:5,reviews:438,desc:'A nuvem onde o Pip se enrosca no fim da jornada: pelúcia macia, borda de apoio para o queixo e capa lavável.',feats:['Pelúcia antialérgica','Capa removível e lavável','Tamanhos P, M e G']},
 {id:'arranhador',name:'Arranhador Tronco da Floresta',cat:'cuidados',catLabel:'Cuidados',price:119.9,old:149.9,img:'arranhador.jpg',badge:'',stars:4,reviews:197,desc:'Sisal natural em formato de tronco para afiar as unhas longe do seu sofá — com plataforma de observação no topo.',feats:['Sisal natural durável','Base estável e pesada','Plataforma acolchoada']},
 {id:'shampoo',name:'Shampoo Suave Flor de Laranjeira',cat:'cuidados',catLabel:'Cuidados',price:39.9,old:49.9,img:'shampoo.jpg',badge:'Novo',stars:5,reviews:306,desc:'Banho sem lágrimas e sem estresse: fórmula hipoalergênica com cheirinho leve de flor de laranjeira.',feats:['Hipoalergênico','pH balanceado para pets','Rende até 20 banhos']}
];
var money=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
var cart={},couponOn=false,curFilter='todos',modalId=null,modalQty=1;
var grid=document.getElementById('productGrid');
function starStr(p){var s='';for(var i=0;i<5;i++)s+=i<p.stars?'★':'☆';return s+' <span>('+p.reviews+' avaliações)</span>'}
function renderProducts(){
  var q=document.getElementById('search').value.toLowerCase();
  var sort=document.getElementById('sort').value;
  var list=PRODUCTS.filter(function(p){return (curFilter==='todos'||p.cat===curFilter)&&(p.name+' '+p.desc).toLowerCase().indexOf(q)>-1});
  if(sort==='menor')list.sort(function(a,b){return a.price-b.price});
  if(sort==='maior')list.sort(function(a,b){return b.price-a.price});
  if(sort==='nome')list.sort(function(a,b){return a.name.localeCompare(b.name)});
  if(sort==='relevancia')list.sort(function(a,b){return b.reviews-a.reviews});
  grid.innerHTML=list.length?list.map(function(p){
    return '<article class="card"><div class="ph">'+(p.badge?'<span class="badge'+(p.badge==='Novo'?' g':'')+'">'+p.badge+'</span>':'')+
    '<img src="'+p.img+'" alt="'+p.name+'" loading="lazy"></div><div class="bd"><span class="cat">'+p.catLabel+'</span><h3>'+p.name+'</h3>'+
    '<div class="stars">'+starStr(p)+'</div><p>'+p.desc+'</p>'+
    '<div class="priceRow"><span class="price">'+money(p.price)+'</span><span class="old">'+money(p.old)+'</span></div>'+
    '<div class="acts"><button class="btn" data-add="'+p.id+'">Adicionar 🧺</button><button class="iconBtn" data-view="'+p.id+'" aria-label="Ver detalhes de '+p.name+'">👁️</button></div></div></article>';
  }).join(''):'<div class="empty">🐱 O Pip procurou e não achou… tente outra busca.</div>';
}
grid.addEventListener('click',function(e){
  var a=e.target.closest('[data-add]'),v=e.target.closest('[data-view]');
  if(a)addToCart(a.getAttribute('data-add'),1);
  if(v)openModal(v.getAttribute('data-view'));
});
document.querySelectorAll('.filter').forEach(function(b){b.addEventListener('click',function(){setFilter(b.getAttribute('data-filter'))})});
function setFilter(f){curFilter=f;document.querySelectorAll('.filter').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-filter')===f)});renderProducts()}
document.querySelectorAll('[data-goto-filter]').forEach(function(b){b.addEventListener('click',function(){setFilter(b.getAttribute('data-goto-filter'));document.getElementById('loja').scrollIntoView({behavior:'smooth'})})});
document.getElementById('search').addEventListener('input',renderProducts);
document.getElementById('sort').addEventListener('change',renderProducts);
function openModal(id){
  var p=PRODUCTS.filter(function(x){return x.id===id})[0];modalId=id;modalQty=1;
  document.getElementById('mImg').src=p.img;document.getElementById('mImg').alt=p.name;
  document.getElementById('mCat').textContent=p.catLabel;
  document.getElementById('mName').textContent=p.name;
  document.getElementById('mStars').innerHTML=starStr(p);
  document.getElementById('mDesc').textContent=p.desc;
  document.getElementById('mFeats').innerHTML=p.feats.map(function(f){return '<li>'+f+'</li>'}).join('');
  document.getElementById('mPrice').textContent=money(p.price);
  document.getElementById('mOld').textContent=money(p.old);
  document.getElementById('mQty').textContent='1';
  document.getElementById('modal').classList.add('open');
}
function closeModal(){document.getElementById('modal').classList.remove('open')}
document.getElementById('closeModal').addEventListener('click',closeModal);
document.getElementById('modal').addEventListener('click',function(e){if(e.target===this)closeModal()});
document.getElementById('mMinus').addEventListener('click',function(){modalQty=Math.max(1,modalQty-1);document.getElementById('mQty').textContent=modalQty});
document.getElementById('mPlus').addEventListener('click',function(){modalQty++;document.getElementById('mQty').textContent=modalQty});
document.getElementById('mAdd').addEventListener('click',function(){addToCart(modalId,modalQty);closeModal()});
var drawer=document.getElementById('drawer'),overlay=document.getElementById('overlay');
function openCart(){drawer.classList.add('open');overlay.classList.add('open')}
function closeCart(){drawer.classList.remove('open');overlay.classList.remove('open')}
document.getElementById('openCart').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);
overlay.addEventListener('click',closeCart);
function addToCart(id,qty){cart[id]=(cart[id]||0)+qty;renderCart();
  var p=PRODUCTS.filter(function(x){return x.id===id})[0];toast('🧺 '+p.name+' entrou na cestinha!')}
function cartTotals(){
  var ids=Object.keys(cart),count=0,sub=0;
  ids.forEach(function(id){var p=PRODUCTS.filter(function(x){return x.id===id})[0];count+=cart[id];sub+=p.price*cart[id]});
  return {ids:ids,count:count,sub:sub};
}
function renderCart(){
  var t=cartTotals(),box=document.getElementById('cartItems');
  if(!t.ids.length){box.innerHTML='<p style="text-align:center;color:var(--muted);font-weight:800;padding:2rem 0">🐾 A cestinha está vazia…<br>o Pip sugere começar pelo Orbit.</p>'}
  else box.innerHTML=t.ids.map(function(id){
    var p=PRODUCTS.filter(function(x){return x.id===id})[0];
    return '<div class="cartItem"><img src="'+p.img+'" alt="'+p.name+'"><div style="flex:1"><b>'+p.name+'</b><br><span style="color:var(--muted);font-weight:700">'+money(p.price)+'</span><br>'+
    '<span class="qty"><button data-dec="'+id+'" aria-label="Diminuir">−</button><b>'+cart[id]+'</b><button data-inc="'+id+'" aria-label="Aumentar">+</button></span></div>'+
    '<div style="text-align:right"><b>'+money(p.price*cart[id])+'</b><br><button data-del="'+id+'" style="border:0;background:none;cursor:pointer;font-size:1.05rem;min-width:36px;min-height:36px" aria-label="Remover">🗑️</button></div></div>';
  }).join('');
  document.getElementById('cartCount').textContent=t.count;
  var disc=couponOn?t.sub*0.10:0;
  var delivery=document.getElementById('delivery').value;
  var ship=!t.ids.length?0:(delivery==='retirada'||t.sub-disc>=149?0:12);
  document.getElementById('subTotal').textContent=money(t.sub);
  document.getElementById('discRow').style.display=disc?'flex':'none';
  document.getElementById('discVal').textContent='− '+money(disc);
  document.getElementById('shipVal').textContent=!t.ids.length?'—':(ship===0?'Grátis 🎉':money(ship));
  document.getElementById('grandTotal').textContent=money(t.sub-disc+ship);
  var falta=Math.max(0,149-(t.sub-disc));
  document.getElementById('shipMsg').textContent=falta>0?('Faltam '+money(falta)+' para o frete grátis 🚚'):'Você ganhou frete grátis! 🎉';
  document.getElementById('shipFill').style.width=Math.min(100,(t.sub-disc)/149*100)+'%';
}
document.getElementById('cartItems').addEventListener('click',function(e){
  var inc=e.target.closest('[data-inc]'),dec=e.target.closest('[data-dec]'),del=e.target.closest('[data-del]');
  if(inc)cart[inc.getAttribute('data-inc')]++;
  if(dec){var id=dec.getAttribute('data-dec');cart[id]--;if(cart[id]<=0)delete cart[id]}
  if(del)delete cart[del.getAttribute('data-del')];
  renderCart();
});
document.getElementById('delivery').addEventListener('change',renderCart);
document.getElementById('applyCoupon').addEventListener('click',function(){
  var c=document.getElementById('coupon').value.trim().toUpperCase();
  if(c==='PIP10'){couponOn=true;toast('🎉 Cupom PIP10 aplicado: 10% de desconto!')}
  else{couponOn=false;toast('Cupom não encontrado. Dica: tente PIP10 😉')}
  renderCart();
});
document.getElementById('checkout').addEventListener('click',function(){
  var t=cartTotals();
  if(!t.ids.length){toast('🐾 A cestinha está vazia — adicione algo primeiro!');return}
  var name=document.getElementById('buyerName').value.trim();
  var lines=t.ids.map(function(id){var p=PRODUCTS.filter(function(x){return x.id===id})[0];
    return '• '+cart[id]+'x '+p.name+' — '+money(p.price*cart[id])});
  var disc=couponOn?t.sub*0.10:0;
  var delivery=document.getElementById('delivery').value;
  var ship=(delivery==='retirada'||t.sub-disc>=149)?0:12;
  var msg='Olá, Pip & Paw! 🐾'+(name?' Sou '+name+'.':'')+' Quero fazer um pedido:\n\n'+lines.join('\n')+
    '\n\nSubtotal: '+money(t.sub)+(disc?'\nDesconto PIP10: − '+money(disc):'')+
    '\n'+(delivery==='retirada'?'Retirada na loja':'Entrega em Ponta Grossa — frete: '+(ship===0?'grátis':money(ship)))+
    '\nTotal: '+money(t.sub-disc+ship);
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
});
var kitState={pet:'gato',missao:'brincar',tamanho:'3'};
var KITS={
 'gato-brincar':['orbit','varinha','tunel','petisco'],
 'gato-descansar':['cloud','petisco','duo','varinha'],
 'gato-cuidar':['shampoo','arranhador','petisco','cloud'],
 'cachorro-brincar':['orbit','tunel','petisco','varinha'],
 'cachorro-descansar':['cloud','duo','petisco','shampoo'],
 'cachorro-cuidar':['shampoo','petisco','cloud','duo'],
 'filhote-brincar':['varinha','orbit','petisco','tunel'],
 'filhote-descansar':['cloud','petisco','duo','varinha'],
 'filhote-cuidar':['shampoo','petisco','cloud','arranhador']
};
var PETN={gato:'do gato explorador',cachorro:'do cachorro aventureiro',filhote:'do filhote curioso'};
function kitItems(){return KITS[kitState.pet+'-'+kitState.missao].slice(0,parseInt(kitState.tamanho,10))}
function renderKit(){
  var items=kitItems(),sub=0;
  document.getElementById('kitTitle').textContent='Kit '+PETN[kitState.pet]+' 🧡';
  document.getElementById('kitList').innerHTML=items.map(function(id){
    var p=PRODUCTS.filter(function(x){return x.id===id})[0];sub+=p.price;
    return '<li><span>'+p.name+'</span><span>'+money(p.price)+'</span></li>'}).join('');
  document.getElementById('kitSub').textContent=money(sub);
  document.getElementById('kitDisc').textContent='− '+money(sub*0.10);
  document.getElementById('kitTotal').textContent=money(sub*0.90);
}
document.querySelectorAll('.pills').forEach(function(group){
  group.addEventListener('click',function(e){
    var b=e.target.closest('.pill');if(!b)return;
    group.querySelectorAll('.pill').forEach(function(x){x.classList.remove('on')});
    b.classList.add('on');kitState[group.getAttribute('data-group')]=b.getAttribute('data-v');renderKit();
  });
});
document.getElementById('addKit').addEventListener('click',function(){
  kitItems().forEach(function(id){cart[id]=(cart[id]||0)+1});
  couponOn=true;document.getElementById('coupon').value='PIP10';
  renderCart();toast('🎁 Kit adicionado com 10% de desconto (PIP10)!');openCart();
});
document.querySelectorAll('[data-service]').forEach(function(b){b.addEventListener('click',function(){
  document.getElementById('fService').value=b.getAttribute('data-service');
  document.getElementById('contato').scrollIntoView({behavior:'smooth'});
  toast('🛁 '+b.getAttribute('data-service')+' selecionado — complete o agendamento!');
})});
document.getElementById('bookForm').addEventListener('submit',function(e){
  e.preventDefault();
  var d=document.getElementById('fDate').value;
  var dateStr=d?d.split('-').reverse().join('/'):'';
  var msg='Olá, Pip & Paw! 🐾 Quero agendar um cuidado:\n\n'+
    'Tutor: '+document.getElementById('fName').value+'\nPet: '+document.getElementById('fPet').value+
    ' ('+document.getElementById('fSize').value+')\nServiço: '+document.getElementById('fService').value+
    '\nData: '+dateStr+' às '+document.getElementById('fTime').value+
    (document.getElementById('fObs').value?'\nObservações: '+document.getElementById('fObs').value:'');
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
});
var words=['🧶 Brincar','🍽️ Comer','☁️ Descansar','🫧 Cuidar','🦋 Siga a borboleta','🧡 Muito para amar','🚚 Entrega no mesmo dia','🐾 Teste da patinha'];
document.getElementById('marqueeTrack').innerHTML=(words.concat(words)).map(function(w){return '<span>'+w+'</span>'}).join('');
document.getElementById('burger').addEventListener('click',function(){document.getElementById('navLinks').classList.toggle('open')});
document.querySelectorAll('#navLinks a').forEach(function(a){a.addEventListener('click',function(){document.getElementById('navLinks').classList.remove('open')})});
var toastTimer;
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('show')},3200)}
var io=new IntersectionObserver(function(es){es.forEach(function(en){
  if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}
})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var cio=new IntersectionObserver(function(es){es.forEach(function(en){
  if(!en.isIntersecting)return;cio.unobserve(en.target);
  var target=+en.target.getAttribute('data-count'),start=null;
  function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1400);
    en.target.textContent=Math.round(target*p).toLocaleString('pt-BR')+(p===1&&target>=1000?'+':'');
    if(p<1)requestAnimationFrame(step)}
  requestAnimationFrame(step);
})},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el)});
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var butterfly=document.getElementById('butterfly');
var paws=document.querySelectorAll('#pawTrail span');
var ticking=false;
function onScroll(){
  var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
  var prog=h>0?y/h:0;
  if(!reduced){
    document.querySelectorAll('[data-parallax]').forEach(function(img){
      var r=img.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight)return;
      var off=(r.top+r.height/2-innerHeight/2)*parseFloat(img.getAttribute('data-parallax'));
      img.style.transform='translateY('+(-off)+'px)';
    });
    var bx=innerWidth*(0.08+0.84*Math.abs(Math.sin(prog*Math.PI*3)));
    var by=90+(innerHeight-220)*((prog*7)%1)*0.9+Math.sin(y/140)*26;
    var tilt=Math.cos(prog*Math.PI*3)*22;
    butterfly.style.transform='translate('+(bx-27)+'px,'+by+'px) rotate('+tilt+'deg)';
  }else{
    butterfly.style.transform='translate('+(innerWidth-90)+'px,110px)';
  }
  var lit=Math.round(prog*(paws.length-1));
  paws.forEach(function(p,i){p.classList.toggle('on',i<=lit)});
  ticking=false;
}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
window.addEventListener('resize',onScroll);
renderProducts();renderCart();renderKit();onScroll();
