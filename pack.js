(() => {
 'use strict';
 const dialog=document.createElement('dialog');
 dialog.id='packDialog';
 dialog.setAttribute('aria-labelledby','packTitle');
 dialog.innerHTML=`
  <div class="pkHall">
   <div class="pkRays" aria-hidden="true"></div><div class="pkWater" aria-hidden="true"></div>
   <div class="pkBar">
    <button type="button" id="packGallery"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="8" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/></svg>${window.blueText.html('global.gallery')}</button>
    <button type="button" id="packClose" aria-label="返回回游">×</button>
   </div>
   <div class="pkHeader" aria-live="polite">
    <div class="pkKicker"><i></i><span></span><i></i></div>
    <h2 id="packTitle"></h2>
   </div>
   <div class="pkStage">
    <div class="pkSun" aria-hidden="true"></div>
    <div class="pkShelf" aria-hidden="true"><i></i><i></i><span class="pkPearls"></span></div>
    <div class="pkBurst" aria-hidden="true"></div>
    <div class="pkDeck">
     <button type="button" id="packPrint" tabindex="-1">
      <span class="pkTilt"><span class="pkRotator">
       <span class="pkFront"><img alt="" draggable="false"><i></i></span>
       <span class="pkBack"><img alt="" draggable="false"><span class="pkEdition"></span></span>
      </span></span>
     </button>
    </div>
    <button type="button" id="packFoil" aria-label="撕开卡包" autofocus>
     <span class="pkSleeve"><span class="pkSerial"></span></span>
     <span class="pkSeal"></span><span class="pkGlint"></span>
     <span class="pkCut"></span><span class="pkSpark">✦</span>
    </button>
   </div>
   <div class="pkBottom">
    <div class="pkSealed"><div class="pkHint" role="status">${window.blueText.html('pack.hint')}</div>
     <button type="button" id="packTear" class="pkPrimary">${window.blueText.html('pack.tear')} <span>✧</span></button>
    </div>
    <div class="pkOpen" hidden>
     <p id="packCopy" style="white-space:pre-line"></p>
     <div class="pkTools">
      <button type="button" id="packReplay">${window.blueText.html('pack.replay')}</button>
      <button type="button" id="packFlip">${window.blueText.html('pack.flipBack')}</button>
      <button type="button" id="packZoom">${window.blueText.html('pack.zoom')}</button>
     </div>
     <div class="pkActions">
      <button type="button" id="packKeep"></button>
      <button type="button" class="pkPrimary" id="packNext">${window.blueText.html('pack.next')}</button>
     </div>
    </div>
   </div>
  </div>`;
 document.body.append(dialog);
 const q=s=>dialog.querySelector(s);
 const foil=q('#packFoil'),stage=q('.pkStage'),card=q('#packPrint'),deck=q('.pkDeck');
 const trim=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const fmt=i=>String(i).padStart(2,'0');
 const colors=['','255 211 149','255 221 96','110 240 255','170 172 255','134 201 255','198 235 255',
  '129 255 193','255 157 201','205 166 255','255 202 134','255 148 164'];
 const state=()=>dialog.dataset.phase;
 let opt,index,phaseTime,frame=0,committed=false,drag=null,tiltDrag=null,turned=false,ignoreClick=false;
 let tear=0,sign=1,startAt=0,from=0;
 let ticket=0,ready=false,waiting=false,failed=false;
 const hint=q('.pkHint'),button=q('#packTear');
 const tearLabel=button.innerHTML;
 // Prepare both faces in detached images. Nothing from a cancelled or
 // superseded pack is allowed to finish the current tear.
 function prepare(sealed){
  const id=++ticket;
  ready=waiting=failed=false;
  const [key,title]=opt.stories[index];
  const art=key==='cake'?'medal':key;
  hint.textContent=window.blueText('pack.hint');
  button.innerHTML=tearLabel;
  dialog.setAttribute('aria-busy','true');
  window.journey.image('assets/wrapper.svg','high').then(img=>{
   if(id!==ticket||!img)return;
   for(const el of [q('.pkSeal'),q('.pkSleeve')])el.style.backgroundImage='url("'+img.src+'")';
  });
  Promise.all(['assets/'+key+'.webp','assets/'+art+'.svg'].map(src=>window.journey.image(src,'high'))).then(([front,back])=>{
   if(id!==ticket||!dialog.open||state()!=='sealed')return;
   dialog.removeAttribute('aria-busy');
   if(!front||!back){
    waiting=false;failed=true;drag=null;peel(0,1);
    hint.textContent=window.blueText('pack.failed')||'照片还没加载好，卡包已保留';
    button.textContent=window.blueText('pack.retry')||'重新加载';
    button.disabled=false;
    return;
   }
   for(const [img,selector,alt] of [[front,'.pkFront img',title],[back,'.pkBack img',title+' · 纪念插画']]){
    img.alt=alt;img.draggable=false;
    q(selector).replaceWith(img);
   }
   ready=true;
   if(!sealed){showCard();return}
   if(waiting){waiting=false;open()}
  });
  if(!sealed)pending();
 }
 function pending(){
  waiting=true;drag=null;
  button.disabled=true;
  hint.textContent=window.blueText('pack.loading')||'正在取回这张拍立得…';
 }
 const set=(el,key,v)=>el.style.setProperty('--'+key,v);
 const pc=v=>(v*100).toFixed(2)+'%';
 const ease=x=>1-(1-x)**3;
 const range=(t,a,b)=>trim((t-a)/(b-a));
 const smooth=x=>x*x*(3-2*x);
 const phase=name=>{dialog.dataset.phase=name};
 const focus=el=>el.focus({preventScroll:true});
 for(let i=0;i<38;i++){
  const el=document.createElement('i'),angle=i*2.4,d=.66+.38*Math.sin(i*17.43)**2;
  el.textContent=i%4===0?'✧':i%3===0?'•':'✦';
  set(el,'ax',pc(.5+d*.61*Math.cos(angle)));set(el,'ay',pc(.5+d*.55*Math.sin(angle)));
  set(el,'dur',(1.08+(i%8)*.135)+'s');set(el,'size',(8+(i*7%15))+'px');
  set(el,'delay',(-.19+(i%7)*.048)+'s');
  q('.pkBurst').append(el);
 }

 // The two sides share a single drawing. The lifted edge follows the drag.
 function peel(t,dir){
  tear=trim(t);sign=dir;
  set(foil,'cut',pc(dir>0?tear:1-tear));set(foil,'path',pc(tear));
  set(foil,'slant',(dir*tear*6.3).toFixed(2)+'deg');
  set(foil,'lift',pc(-tear*.055));q('.pkCut').style.left=dir>0?'0':'auto';q('.pkCut').style.right=dir<0?'0':'auto';
  set(foil,'hinge',dir>0?'100% 12%':'0% 12%');
  foil.classList.toggle('partial',tear>0);
 }
 function release(e,cancel=false){
  if(!drag||drag.id!==e.pointerId)return;
  const moved=drag.moved;
  drag=null;
  if(!moved)return;
  ignoreClick=true;
  if(!cancel&&tear>.35)open();
  else{
   const initial=tear,t0=performance.now();
   const unwind=t=>{
    if(state()!=='sealed'||drag)return;
    const u=reduced.matches?1:range(t-t0,0,240);
    peel(initial*(1-ease(u)),sign);
    if(u<1)frame=requestAnimationFrame(unwind);
   };
   frame=requestAnimationFrame(unwind);
  }
 }
 foil.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||waiting||failed||state()!=='sealed')return;
  cancelAnimationFrame(frame);ignoreClick=false;
  drag={x:e.clientX,id:e.pointerId,width:foil.offsetWidth,moved:false};
  foil.setPointerCapture(e.pointerId);
 });
 foil.addEventListener('pointermove',e=>{
  if(e.pointerId!==drag?.id)return;
  const dx=e.clientX-drag.x;
  if(!drag.moved&&Math.abs(dx)<6)return;
  drag.moved=true;
  peel(Math.abs(dx)/drag.width,Math.sign(dx)||1);
  if(tear>=.96){ignoreClick=true;drag=null;open()}
 });
 foil.addEventListener('pointerup',e=>release(e));
 foil.addEventListener('pointercancel',e=>release(e,true));
 foil.onclick=e=>{if(e.detail&&ignoreClick){ignoreClick=false;return}open()};
 q('#packTear').onclick=open;

 function open(){
  if(!dialog.open||waiting||state()!=='sealed')return;
  cancelAnimationFrame(frame);
  if(failed){prepare(true);pending();return}
  if(!ready){pending();return}
  phase('opening');drag=null;ignoreClick=false;
  window.blueSound?.('tear',{gain:.48,group:'pack'});
  from=tear;phaseTime=performance.now();startAt=420*(1-from);
  foil.getAnimations().forEach(a=>a.cancel());
  foil.style.transform='none';foil.tabIndex=-1;
  q('#packTear').disabled=true;
  if(reduced.matches)showCard();
  else frame=requestAnimationFrame(draw);
 }
 function draw(now){
  const t=now-phaseTime;
  if(!dialog.open||state()!=='opening')return;
  if(t<startAt)peel(from+(1-from)*ease(trim(t/startAt)),sign);
  else{
   const elapsed=t-startAt;
   if(!dialog.classList.contains('ripped')){
    peel(1,sign);dialog.classList.add('ripped');
   }
   const fly=ease(range(elapsed,0,560)),drop=range(elapsed,65,870);
   const rise=ease(range(elapsed,10,790)),settle=smooth(range(elapsed,665,1390));
   const turn=ease(range(elapsed,490,1440));
   const cap=q('.pkSeal'),body=q('.pkSleeve');
   cap.style.transform='translate('+pc(fly*sign*.32)+','+pc(-fly*.58)+') rotate('+(sign*fly*33)+'deg)';
   cap.style.opacity=1-smooth(range(fly,.58,1));
   body.style.transform='translate('+pc(drop*drop*-.16)+','+pc(1.23*drop*drop)+') rotate('+(drop*-13)+'deg)';
   body.style.opacity=1-smooth(range(drop,.45,.95));
   const rotated=dialog.classList.contains('wide')?90:0;
   const angle=rotated*(1-turn)-7*Math.sin(rise*Math.PI)+8*Math.sin(Math.PI*turn);
   const base=rotated?Math.min(.76,foil.offsetHeight/deck.offsetWidth*.83):.84;
   const scale=base+(1.07-base)*rise-.07*settle;
   deck.style.opacity=range(elapsed,0,150);
   deck.style.transform='translateY('+pc((.01-.238*rise+.228*settle)*(rotated?1.43:1))+') rotateZ('+angle+'deg) rotateY('+(180*(1-turn))+'deg) scale('+scale+')';
   set(dialog,'flare',Math.sin(Math.PI*range(elapsed,120,1420)).toFixed(3));
   if(elapsed>795)dialog.classList.add('sparkling');
   if(elapsed>1440){showCard();return}
  }
  frame=requestAnimationFrame(draw);
 }
 function showCard(){
  if(!ready||!dialog.open||!['opening','sealed'].includes(state()))return;
  cancelAnimationFrame(frame);phase('shown');
  deck.removeAttribute('aria-hidden');
  const [,title,desc]=opt.stories[index];
  q('.pkKicker span').textContent=window.blueText('pack.opened',{place:window.places[index].name,n:fmt(index),total:11});
  q('#packTitle').textContent=title;
  q('#packCopy').textContent=desc;
  q('.pkSealed').hidden=true;q('.pkOpen').hidden=false;
  card.tabIndex=0;foil.hidden=true;
  deck.style.opacity='1';deck.style.transform='';
  set(dialog,'flare','0');
  const fresh=!committed;
  if(fresh){committed=true;opt.collect(index)}
  const total=opt.count();
  q('.pkPearls').replaceChildren(...opt.stories.slice(1).map((_,i)=>{
   const bead=document.createElement('span');
   if(i<total)bead.className='lit';
   if(fresh&&i===index-1)bead.classList.add('new');
   return bead;
  }));
  q('#packNext').hidden=opt.count()>=11;
  q('#packKeep').textContent=opt.list?window.blueText('pack.return'):opt.count()===11?
    window.blueText('pack.finish'):window.blueText('pack.keep');
  q('#packKeep').classList.toggle('pkPrimary',opt.count()===11);
  if(!reduced.matches){
   dialog.classList.add('sparkling');
   q('.pkOpen').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'});
  }
  focus(card);
 }
 function tilt(rx=0,ry=0){
  set(card,'rx',rx+'deg');set(card,'ry',ry+'deg');
  set(card,'lx',pc(.5+ry/28));set(card,'ly',pc(.5-rx/28));
 }
 function flip(){
  if(state()!=='shown')return;
  turned=!turned;tilt();
  card.classList.toggle('turned',turned);
  card.setAttribute('aria-label',turned?'翻回画切正面':'翻到画切背面');
  q('#packFlip').textContent=turned?window.blueText('pack.flipFront'):window.blueText('pack.flipBack');
  q('#packZoom').textContent=turned?window.blueText('pack.zoomArt'):window.blueText('pack.zoom');
 }
 card.addEventListener('pointerdown',e=>{
  if(state()!=='shown'||e.button!==0||!e.isPrimary)return;
  tiltDrag={id:e.pointerId,x:e.clientX,y:e.clientY};ignoreClick=false;
  card.setPointerCapture(e.pointerId);
 });
 card.addEventListener('pointermove',e=>{
  if(state()!=='shown'||reduced.matches)return;
  if(tiltDrag&&Math.hypot(e.clientX-tiltDrag.x,e.clientY-tiltDrag.y)>7)ignoreClick=true;
  const r=card.getBoundingClientRect();
  tilt(trim(.5-(e.clientY-r.top)/r.height,-.6,.6)*18,trim((e.clientX-r.left)/r.width-.5,-.6,.6)*23);
 });
 const steady=()=>{tiltDrag=null;tilt()};
 card.onpointerup=card.onpointercancel=card.onpointerleave=steady;
 card.onclick=e=>{if(!e.detail||!ignoreClick)flip();ignoreClick=false};
 q('#packFlip').onclick=flip;
 q('#packZoom').onclick=()=>{
  const img=q(turned?'.pkBack img':'.pkFront img');
  window.postcard.open(img,opt.stories[index][1],opt.stories[index][2]);
 };
 q('#packReplay').onclick=()=>present(true);
 function leave(action){
  if(!dialog.open)return;
  ++ticket;
  cancelAnimationFrame(frame);drag=null;tiltDrag=null;
  dialog.close();opt.exit({action,index,committed});
 }
 q('#packGallery').onclick=()=>leave('gallery');
 q('#packClose').onclick=()=>leave('close');
 q('#packKeep').onclick=()=>{
  if(state()!=='shown')return;
  if(opt.list)return leave('gallery');
  if(opt.count()===11)return leave('keep');
  if(reduced.matches)return leave('gallery');
  phase('stored');
  const a=deck.getBoundingClientRect(),b=q('#packGallery').getBoundingClientRect();
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
  const file=deck.animate([
   {transform:'none',opacity:1},
   {transform:'translate(0,-6%) scale(1.035) rotate(3deg)',offset:.2},
   {transform:'translate('+dx+'px,'+dy+'px) scale(.06) rotate(-15deg)',opacity:0}
  ],{duration:580,easing:'cubic-bezier(.35,.04,.2,1)',fill:'both'});
  file.onfinish=()=>{if(dialog.open&&state()==='stored')leave('gallery')};
 };
 q('#packNext').onclick=()=>{if(state()==='shown'&&committed)leave('next')};
 dialog.oncancel=e=>{e.preventDefault();leave('close')};
 dialog.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   if(!e.repeat&&state()==='shown')flip();
   e.preventDefault();
  }
 };
 function present(sealed){
  const [key]=opt.stories[index];
  cancelAnimationFrame(frame);
  phase('sealed');drag=tiltDrag=null;ignoreClick=turned=false;
  dialog.classList.remove('ripped','sparkling');card.classList.remove('turned');
  dialog.classList.toggle('wide',[7,9,10].includes(index));
  dialog.dataset.print=key;
  set(dialog,'ink',colors[index]);set(dialog,'flare','0');
  set(dialog,'tone',[0,0,18,-11,35,5,-22,-38,58,42,-18,74][index]+'deg');
  window.journey.dress(dialog,index);
  q('#packTitle').textContent=window.places[index].name;
  const name=window.blueText('global.name');
  q('.pkKicker span').textContent=window.blueText('pack.kicker',{name});
  q('.pkSerial').textContent=window.blueText('pack.serial',{n:fmt(index),total:11});
  q('.pkEdition').textContent=window.blueText('pack.edition',{name,n:fmt(index),total:11});
  deck.setAttribute('aria-hidden','true');
  q('#packCopy').textContent='';
  for(const img of dialog.querySelectorAll('.pkDeck img')){img.removeAttribute('src');img.alt=''}
  card.tabIndex=-1;card.setAttribute('aria-label','翻到画切背面');
  q('#packFlip').textContent=window.blueText('pack.flipBack');q('#packZoom').textContent=window.blueText('pack.zoom');
  q('.pkOpen').hidden=true;q('.pkSealed').hidden=false;
  foil.tabIndex=0;foil.hidden=false;
  q('#packTear').disabled=false;
  for(const el of [foil,deck,q('.pkSeal'),q('.pkSleeve')]){
   el.getAnimations().forEach(a=>a.cancel());el.removeAttribute('style');
  }
  peel(0,1);tilt();
  if(!dialog.open)dialog.showModal();
  prepare(sealed);
  if(!sealed)return;
  focus(foil);
  if(!reduced.matches){
   const r=foil.getBoundingClientRect(),origin=opt.origin;
   const dx=origin?origin.left+origin.width/2-r.left-r.width/2:0;
   const dy=origin?origin.top+origin.height/2-r.top-r.height/2:stage.clientHeight*.25;
   const scale=origin?trim(origin.width/r.width,.11,.88):.5;
   foil.animate([
    {transform:'translate('+dx+'px,'+dy+'px) scale('+scale+') rotate(-8deg)',opacity:.3},
    {transform:'scale(1.045) rotate(2deg)',opacity:1,offset:.76},
    {transform:'none',opacity:1}
   ],{duration:640,easing:'cubic-bezier(.21,.7,.28,1)'});
   opt.origin=null;
  }
 }
 window.openPack=options=>{
  opt=options;index=options.index;committed=index<=opt.count();
  present(!options.list);
 };
})();
