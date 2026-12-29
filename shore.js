(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const shore=$('shore');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const word=window.blueText;
 const scenes={
  arrival:{title:word('cover.title'),hint:word('cover.hint')},
  first:{title:word('first.title'),hint:word('first.hint'),
   first:['first',word('first.tag'),'初见的棕色爪印'],
   text:[word('first.date'),word('first.body')]},
  gift:{title:word('gift.title'),hint:word('gift.hint'),
   first:['first',word('first.tag'),'棕色爪印'],second:['gift',word('gift.tag'),'小海豚'],
   text:[word('gift.lead'),word('gift.body')]},
  return:{title:word('end.title'),hint:word('end.hint'),
   first:['first',word('first.tag'),'初见的棕色爪印'],second:['pink',word('end.eight'),'粉色爱心里的小爪印'],
   text:[word('end.lead'),word('end.body')]}
 };
 let n=120,epoch=0;
 const rand=()=>((n=n*16807%2147483647)/2147483647);
 for(let i=0;i<31;i++){
  const dot=document.createElement('i');
  dot.style.cssText='left:'+rand()*100+'%;top:'+rand()*100+'%;--speed:'+(2+rand()*4)+'s;--age:-'+rand()*6+'s;--size:'+(3+rand()*10)+'px';
  $('sunbeam').append(dot);
 }
 function show(id,active){$(id).hidden=!active}
 function card(data,img,label){
  $(img).src='assets/'+data[0]+(data[0]==='gift'?'.svg':'.webp');$(img).alt=data[2];$(label).textContent=data[1];
 }
 function render(){
  epoch++;const state=shore.hasAttribute('data-epilogue')?'return':location.hash.slice(1);
  if(shore.hasAttribute('data-epilogue'))document.title=word('end.title');
  const key=Object.prototype.hasOwnProperty.call(scenes,state)?state:'arrival',scene=scenes[key];
  const closed=key==='arrival',next=key==='gift'||key==='return';
  shore.dataset.view=key;
  $('tomorrow').classList.remove('waved');$('title').textContent=scene.title;$('hint').textContent=scene.hint;
  const finale=key==='return'&&typeof window.openCheki!=='function';
  show('tomorrow',key==='return');show('again',!closed&&!finale);show('mail',closed);show('page',!closed);
  show('fast',!finale);
  show('giftMount',key==='gift');show('medalButton',key==='return');
  window.renderStamps(key==='return'?11:0,true);
  show('open',!next);show('take',next);
  $('open').disabled=false;$('mail').disabled=false;
  $('open').firstChild.textContent=word(closed?'cover.open':'first.next')+' ';
  $('again').lastChild.textContent=closed||key!=='gift'?word('cover.back'):word('gift.back');
  $('take').firstChild.textContent=word(key==='return'?'end.again':'gift.next')+' ';
  $('take').href=key==='return'?'route.html#return':'route.html#gift';
  $('fast').href=key==='return'?'route.html#return':'route.html';
  if(!closed){
   card(scene.first,'drawing','tag');show('other',!!scene.second);
   if(scene.second)card(scene.second,'partner','otherTag');
   $('line1').textContent=scene.text[0];$('line2').textContent=scene.text[1];
   const hasPrivate=typeof window.openCheki==='function';
   show('original',hasPrivate||key==='first');
   $('original').textContent=key==='gift'?word('gift.photo'):key==='return'?word('end.photo'):word('first.photo');
   $('original').onclick=()=>key==='first'?$('portrait').click():$('other').click();
   if(!reduced.matches){
    $('page').animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'});
   }
  }
 }
 function go(where){
  if(location.hash==='#'+where)return render();
  if(!where){location.hash='';render()}else location.hash=where;
 }
 function step(){
  if(shore.dataset.view==='first'){
   window.blueSound?.('bubbles',{gain:.35});window.blueSound?.('chirp',{gain:.29,delay:.38});
   return go('gift');
  }
  if(shore.dataset.view!=='arrival')return;
  if($('mail').disabled)return;
  window.blueSound?.('paper',{gain:.46,rate:.89});
  window.blueSound?.('snap',{gain:.3,delay:.46});
  $('mail').disabled=$('open').disabled=true;
  const turn=++epoch;
  if(reduced.matches)return go('first');
  window.postcard.bubbles(document.querySelector('.courier'));
  $('mail').animate([{transform:'rotate(-3deg)'},{transform:'translateY(-8px) rotate(0deg)',offset:.55},{transform:'translateY(17px) scale(.96)',opacity:0}],{duration:480,easing:'ease-in-out'});
  $('seal').animate([{opacity:1},{transform:'translateY(8px) rotate(-15deg) scale(1.22)',opacity:0}],{duration:360});
  setTimeout(()=>{if(turn===epoch)go('first')},465);
 }
 for(const [id,img] of [['portrait','drawing'],['other','partner']]){
  const figure=$(id);
  figure.tabIndex=0;figure.setAttribute('role','button');
  figure.onclick=()=>{
   const n=id==='portrait'?1:shore.dataset.view==='return'?8:0;
   if(typeof window.openCheki==='function')window.openCheki(n);
   else window.postcard.open($(img),$(img).alt,n?'第'+(n===1?'一':'八')+'张拍立得':'初见时的小礼物');
  };
  figure.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();figure.click()}};
 }
 $('open').onclick=$('mail').onclick=step;
 $('tomorrow').onclick=()=>{
  window.postcard.bubbles($('tomorrow'));
  $('hint').textContent=word('end.egg');
  $('tomorrow').classList.add('waved');
 };
 $('tomorrow').tabIndex=0;$('tomorrow').setAttribute('role','button');
 $('tomorrow').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('tomorrow').click()}};
 $('again').onclick=()=>go(shore.dataset.view==='gift'?'first':'');
 addEventListener('hashchange',render);
 addEventListener('pageshow',e=>{if(e.persisted)render()});
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
  if(e.key==='ArrowLeft'&&!$('again').hidden)$('again').click();
  if(e.key==='ArrowRight')$('take').hidden?step():$('take').click();
 });
 render();
})();
