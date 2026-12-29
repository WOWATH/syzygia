// A tiny, reusable 2D counterpart of the WebGL shell for the map, the
// reduced-motion view and the exported keepsake. No external textures.
(() => {
 const cache=new Map();
 window.pearlFace=kind=>{
  if(cache.has(kind))return cache.get(kind);
  const night=kind==='night',jade=kind==='jade';
  const face=document.createElement('canvas');face.width=face.height=160;
  const g=face.getContext('2d');
  const stops=(grad,colors)=>{
   colors.forEach(([x,c])=>grad.addColorStop(x,c));return grad;
  };
  function oval(x,y,w,h,c,a=0){
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,Math.PI*2);g.fill();
  }
  function arc(r,from,to,paint,w){
   g.beginPath();g.arc(80,80,r,from,to);
   g.strokeStyle=paint;g.lineWidth=w;g.lineCap='round';g.stroke();
  }
  const bezel=stops(g.createLinearGradient(19,22,136,144),
   night?[[0,'#d2fffc'],[.32,'#528cd1'],[.68,'#3765a3'],[1,'#b9ffff']]:
   [[0,'#fffff0'],[.19,'#f2b45b'],[.32,'#fffdd1'],[.65,'#cd8840'],[.9,'#fff9bf'],[1,'#ffc965']]);
  oval(80,80,79,79,bezel);
  const colours=night?[[0,'#124875'],[.48,'#083056'],[.71,'#1c557e'],[.87,'#69b4cb'],[.96,'#204d7e'],[1,'#8adfed']]:
   jade?[[0,'#f8fffc'],[.45,'#c8ffe9'],[.73,'#72dacd'],[.87,'#8db4ea'],[1,'#d9ffff']]:
   [[0,'#fffef5'],[.45,'#fff6e4'],[.67,'#ffddda'],[.82,'#a7cbee'],[.94,'#dfc1e0'],[1,'#fff4e0']];
  oval(80,80,74,74,stops(g.createRadialGradient(79,68,2,80,80,74),colours));
  const flare=(x,y,r,color)=>oval(x,y,r,r,stops(g.createRadialGradient(x,y,0,x,y,r),[[0,color],[1,color.slice(0,7)+'00']]));
  g.save();g.beginPath();g.arc(80,80,73,0,7);g.clip();
  flare(17,72,59,night?'#61c6fe9a':'#ffe5a6');
  flare(129,103,51,night?'#966cf580':'#93fffc');
  flare(68,27,52,night?'#3ea9deae':'#d5faff');
  flare(95,145,49,night?'#65d5ee74':'#fff8bd');
  arc(66,.23,1.72,night?'#b4ffff88':'#fffefbd9',4.1);
  arc(61,.67,1.86,night?'#8fffff54':'#fffce8c2',2.7);
  arc(71,2.03,3.15,'#ffffe592',2);
  arc(73,3.61,5.85,'#fff7d9b8',3);
  oval(49,32,23,10,night?'#e5ffff':'#ffffff',-.57);
  oval(81,20,7,5,'#ffffffea',-.07);
  oval(29,58,4,5,'#ffffffee');
  oval(120,127,8,4,'#fffde5',-.61);
  g.restore();cache.set(kind,face);
  return face;
 };
 const beads=document.getElementById('beads');
 if(!beads||location.hash==='#play')return;
 for(const kind of ['night','jade','opal']){
  const host=kind==='opal'?document.getElementById('ocean'):beads;
  host.style.setProperty('--'+kind,'url("'+window.pearlFace(kind).toDataURL()+'")');
 }
})();

(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 if(location.hash==='#play'){window.openPetRoom();return}
 const word=window.blueText;
 const stories='gift first gold solo knight blue snow luck pink violet ginger cake'.split(' ')
  .map(id=>[id,word('print.'+id),word('story.'+id)]);
 const last=stories.length-1;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 // Shortcuts for recording and the copy studio are isolated from the live voyage.
 const local=location.protocol==='file:'||!!window.diveImages;
 const demo=local?location.hash:'';
 const cinema=demo==='#cinema',growth=demo==='#growth';
 const sample=demo==='#pack'||demo==='#exhibit';
 let tour=demo==='#journey';
 const preview=tour||growth||cinema||sample||demo==='#medal';
 let seeking=false,holdMedal=false;
 let dive,atlas;
 const shape=$('shape'),arcs=[0,1,2,3].map(i=>$('arc'+i));
 shape.setAttribute('d',arcs.map((arc,i)=>i?arc.getAttribute('d').replace(/^M\d+ \d+/,''):arc.getAttribute('d')).join(' ')+'Z');
 const lengths=arcs.map(a=>a.getTotalLength());
 const length=shape.getTotalLength();
 const trails=[$('trailTop'),$('trailSub')];
 trails.forEach(line=>{line.setAttribute('stroke-dasharray',length+' '+(length+3))});
 // Each entry has a point on the swimming path and a resting position outside the silhouette.
 const stations=[
  [0,.12,39,304],[0,.39,28,201],[0,.75,44,92],
  [1,.08,139,65],[1,.38,226,26],[1,.71,333,52],
  [2,.22,347,193],[2,.53,298,276],[2,.91,202,293],
  [3,.47,205,389],[3,.76,47,419]
 ];
 const stops=stations.map(([a,t])=>lengths.slice(0,a).reduce((v,b)=>v+b,0)+lengths[a]*t);
 const clover=[145,183];
 $('clover').style.left=clover[0]/4+'%';$('clover').style.top=clover[1]/4.6+'%';
 let seed=97;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<72;i++){
  const s=document.createElement('i');
  s.style.cssText='left:'+100*rand()+'%;top:'+100*rand()+'%;--s:'+(1+2*rand())+'px;--t:'+(3+rand()*6)+'s;--delay:'+(-rand()*10)+'s;color:'+(rand()<.3?'#ffdfa1':'#b4faff');
  $('plankton').append(s);
 }
 for(let i=0;i<150;i++){
  const x=41+rand()*314,y=72+rand()*340;
  if((x>216&&y<195)||y>302)continue;
  const s=document.createElementNS('http://www.w3.org/2000/svg','circle');
  for(const [k,v] of Object.entries({cx:x,cy:y,r:.24+rand(),fill:rand()<.7?'#dbffff':'#ffe2a7',opacity:.47+rand()*.49}))s.setAttribute(k,v);
  $('innerStars').append(s);
 }
 const pearls=stops.map((d,i)=>{
  const p=shape.getPointAtLength(d);
  const b=document.createElement('button');b.type='button';b.className='pearl';b.dataset.step=i+1;
  b.style.setProperty('--spark-delay',(.38+i*.108).toFixed(3)+'s');
  const [, ,x,y]=stations[i];
  b.dataset.traceX=p.x;b.dataset.traceY=p.y;
  const link=document.createElementNS('http://www.w3.org/2000/svg','line');
  link.setAttribute('x1',p.x);link.setAttribute('y1',p.y);
  link.setAttribute('x2',x);link.setAttribute('y2',y);
  $('beadLinks').append(link);
  const n=document.createElement('span');n.textContent=i+1;b.append(n);
  b.onclick=()=>visit(i+1);$('beads').append(b);
  return b;
 });
 // A faint dotted guide for larger screens. Each section gives way to the drawn trail.
 const guides=pearls.slice(1).map((p,i)=>{
  const line=document.createElementNS('http://www.w3.org/2000/svg','line');
  line.setAttribute('x1',pearls[i].dataset.traceX);line.setAttribute('y1',pearls[i].dataset.traceY);
  line.setAttribute('x2',p.dataset.traceX);line.setAttribute('y2',p.dataset.traceY);
  $('guideDots').append(line);
  return line;
 });
 let count=0,seen=0,auto=false,finished=false,timer=0,anim=0,dist=0,warning=0;
 const storeKey='lanhai-pearls-v1:'+location.pathname;
 let saved=0,resuming=false;
 try{const n=Number(localStorage.getItem(storeKey));if(Number.isInteger(n)&&n>0&&n<=last)saved=n}catch{}
 function remember(){
  if(preview||window.blueStudio||count<=saved)return;
  saved=count;
  try{localStorage.setItem(storeKey,String(saved))}catch{}
 }
 const offsets=[[25,22],[69,23],[80,-6],[47,-54],[0,68],[15,80],[-78,47],[-88,14],[53,53],[-10,-73],[87,1],[25,22]];
 let [dx,dy]=offsets[0];
 function config(){
  $('openPhoto').hidden=!seen&&typeof window.openCheki!=='function';
  $('openPhoto').textContent=window.openCheki?(seen?word('route.private'):word('route.viewGift')):word('route.photo');
 }
 function position(value,x,y,tilt=0,face=1){
  dist=value;dx=x;dy=y;
  trails.forEach(p=>p.setAttribute('stroke-dashoffset',length-value));
  const spot=shape.getPointAtLength(value),s=$('swim').style;
  s.left=Math.max(40,Math.min(360,spot.x+x))/4+'%';
  s.top=Math.max(25,Math.min(435,spot.y+y))/4.6+'%';
  s.transform='translate(-50%,-50%) rotate('+tilt+'deg) scaleX('+face+')';
 }
 function fly(end,ms=780){
  cancelAnimationFrame(anim);
  const start=dist,t0=performance.now(),x0=dx,y0=dy,[x1,y1]=offsets[count];
  function move(now){
   const t=reduce.matches?1:Math.min(1,Math.max(0,(now-t0)/ms));
   const f=.5-.5*Math.cos(t*Math.PI);
   const at=start+(end-start)*f;
   const left=shape.getPointAtLength(Math.max(0,at-6)),right=shape.getPointAtLength(Math.min(length,at+6));
   const a=(1-f)**3,b=f**3;
   const sign=right.x-left.x<-4?-1:1;
   const tilt=sign*Math.max(-44,Math.min(45,(right.y-left.y)*3.2+16))*Math.sin(t*Math.PI);
   position(at,x0*a+x1*b,y0*a+y1*b,tilt,t===1?1:sign);
   if(t<1){anim=requestAnimationFrame(move);return}
   if(!tour&&count===last&&!dive?.active()&&!holdMedal)finish();
  }
  move(t0);
 }
 function memo(n){
  seen=n; const [id,name,text]=stories[n];
  window.journey.photo($('stamp'),'assets/'+id+(n?'.webp':'.svg'));
  $('snap').classList.toggle('landscape',[7,9,10].includes(n));$('stamp').alt=name;
  $('snap').setAttribute('aria-label','放大查看'+name);
  $('chapter').textContent=n?String(n).padStart(2,'0'):word('route.gift');
  $('heading').textContent=name;
  $('copy').textContent=(!n&&location.hash==='#gift'&&!count)?word('gift.arrival'):text;
  if(count&&!reduce.matches && $('snap').animate)$('snap').animate([{opacity:.7,transform:'translateY(7px) rotate(-10deg)'},{opacity:1,transform:'translateY(0) rotate(-6deg)'}],{duration:360});
  config();update();
 }
 function update(){
  clearTimeout(warning);$('help').classList.remove('warning');
  $('total').textContent=String(count).padStart(2,'0');
  $('older').disabled=seen===0;
  $('newer').disabled=seen===last;
  const forward=seen===count&&count>=saved&&!tour&&!growth&&!cinema?word('route.find'):'下一张';
  $('newer').title=forward+'（→）';
  $('newer').setAttribute('aria-label',forward);
  guides.forEach((g,i)=>{g.style.opacity=count>i+1?0:1});
  pearls.forEach((p,i)=>{
   const [, ,x,y]=stations[i];
   p.style.left=(finished?x:p.dataset.traceX)/4+'%';p.style.top=(finished?y:p.dataset.traceY)/4.6+'%';
   const current=i+1===seen, lit=i<count, active=i===count;
   p.classList.toggle('lit',lit);p.classList.toggle('active',active);p.classList.toggle('current',current);
   p.setAttribute('aria-label',(lit?'回看':'点亮')+'第'+(i+1)+'颗珍珠'+(lit?'，'+stories[i+1][1]:''));
   p.setAttribute('aria-pressed',String(current));
  });
  window.journey.warm(seen);
  $('help').textContent=finished?word('hint.done'):count===last?word('hint.end'):auto?word('hint.trace'):!count?word('hint.map'):word('hint.next',{n:count+1});
  $('auto').querySelector('span').textContent=auto?word('route.pause'):count===last||saved===last?word('route.replay'):count?word('route.auto'):word('route.begin');
  $('toggleIcon').setAttribute('d',auto?'M8 5v14M16 5v14':'M7 4l12 8-12 8z');
  $('auto').setAttribute('aria-pressed',String(auto));
  $('revisitGift').hidden=!seen||seen===10||(finished&&seen===last);
  $('surprise').hidden=!(seen===10||(finished&&seen===last));
  window.renderStamps(count);
  $('jump').hidden=count===last;
  $('openExhibit').hidden=!count&&saved!==last;
  $('visitPal').hidden=!!seen||auto||preview;
  const resume=saved>0&&(!count||count===saved&&seen===count&&count<last&&resuming);
  $('jump').classList.toggle('resume',resume);
  const replaying=count<saved||growth||cinema||tour;
  $('jump').title=replaying?'':word('route.find');
  $('jump').textContent=resume?(saved===last?word('route.all'):word('route.continue',{n:saved+1})):
   word(replaying?'route.back':'route.jump',{n:count+1});
  $('swim').disabled=count===last;
  $('reply').hidden=$('clover').hidden=!finished;
  $('medalButton').hidden=!finished;
  // In the voyage the only shore page is the epilogue. Keep the private album's cover.
  const album=typeof window.openCheki==='function';
  $('return').hidden=!finished&&!album;
  if(album)$('return').href=finished?'shore.html#return':'index.html';
  else $('return').lastChild.textContent='尾声';
  $('ocean').classList.toggle('done',finished);
  dive?.view(seen,count,finished);
  if(!dive?.active())window.journey.render(finished?0:seen);
  atlas?.(seen,tour?last:count,finished);
  if(tour&&count===last){
   $('jump').hidden=false;$('jump').textContent=word('route.sea');
   $('help').textContent=word('hint.free');
  }
 }
 function pause(){clearTimeout(timer);auto=false;if(!seeking)update()}
 window.pauseVoyage=pause;
 $('surprise').onclick=()=>window.openXmas();
 window.foundXmas=()=>{
  $('surpriseText').textContent=word('route.holidayAgain');
  try{localStorage.setItem('lanhai-holiday-v1:'+location.pathname,'yes')}catch{}
 };
 try{if(localStorage.getItem('lanhai-holiday-v1:'+location.pathname)==='yes')window.foundXmas()}catch{}
 function finish(){
  if(finished||holdMedal)return;
  finished=true;pause();window.postcard.bubbles($('clover'));window.unlockMedal();
 }
 function light(){
  if(count>=last)return;
  count++;memo(count);
  if(!dive?.active()&&!$('packDialog')?.open)window.blueSound?.('pearl',{gain:.33,rate:.9+(count%4)*.07});
  if(!dive?.active())window.postcard.bubbles(pearls[count-1]);
  fly(count===last?length:stops[count-1],count===last?1350:790);
  if(auto&&count<last)timer=setTimeout(advance,dive?.active()?(count===10?5700:cinema?3650:4350):preview?(count===5?2200:1750):(count===10?5000:3200));
 }
 // Replays can cross collected stops. A new stop always waits for a tear,
 // including when reached with the wheel, the atlas or automatic playback.
 function advance(){
  if(seeking||count>=last||$('packDialog')?.open)return;
  if(count<saved||cinema||growth)light();
  else findPack();
 }
 function visit(n){
  if(seeking||$('packDialog')?.open||n<0||n>last)return;
  if(tour){
   pause();
   restore(n);
   return;
  }
  if(count===last&&!finished)return;
  pause();
  if(!count&&saved===last&&n===1){restore(last);return}
  if(n>count+1){
   $('help').textContent=word('hint.warn',{n:count+1});
   $('help').classList.add('warning');
   if(!reduce.matches)pearls[count].animate([{scale:1},{scale:1.33},{scale:1}],{duration:470});
   warning=setTimeout(update,2200);return;
  }
  if(n===count+1)advance();else memo(n);
 }
 function restore(n){
  cancelAnimationFrame(anim);count=n;finished=n===last&&!tour;auto=false;
  window.renderStamps(n,true);
  position(finished?length:n?stops[n-1]:0,...offsets[n]);
  memo(n);
 }
 $('auto').onclick=()=>{
  if(seeking||$('packDialog')?.open)return;
  tour=false;
  if(auto){pause();return}
  clearTimeout(timer);
  if(count===last||(!count&&saved===last)){cancelAnimationFrame(anim);count=0;finished=false;window.renderStamps(0,true);position(0,...offsets[0])}
  auto=true;advance();
 };
 // A sealed pack is a preview. Advance the shared route only once the
 // front of the newly opened print is on display, never on a cancelled tear.
 function showcase(){
  pause();
  const total=Math.max(count,saved);
  window.openExhibit({stories,count:total,select:i=>presentPack(i,true)});
 }
 function stopSeeking(){
  seeking=false;dive?.release();
  $('ocean').classList.remove('seeking');$('ocean').inert=false;
 }
 function packError(error){
  console.warn('Could not open pack',error);
  if($('packDialog')?.open)$('packDialog').close();
  stopSeeking();update();
  $('help').textContent=word('pack.unavailable')||'卡包加载失败，请刷新页面后再试';
  $('help').classList.add('warning');
  $('loadIssue').hidden=false;
 }
 function presentPack(index,list=false,origin){
  try{
   window.openPack({
    stories,index,list,origin,count:()=>Math.max(count,saved),
    collect(n){
     if(list||!seeking||n!==count+1)return;
     stopSeeking();holdMedal=n===last;resuming=false;
     light();remember();
    },
    exit({action,committed}){
     if(!list&&committed&&action!=='next'&&action!=='gallery')window.revealStamp?.();
     if(seeking){stopSeeking();update()}
     if(holdMedal){
      holdMedal=false;
      if(!dive?.active()&&!finished){cancelAnimationFrame(anim);position(length,...offsets[last]);finish()}
     }
     if(action==='gallery')showcase();
     else if(action==='next')advance();
    }
   });
  }catch(error){packError(error)}
 }
 function findPack(instant=false){
  if(seeking||count>=last||$('packDialog')?.open)return;
  pause();
  const n=count+1;
  seeking=true;$('ocean').classList.add('seeking');$('ocean').inert=true;
  window.journey.warm(n);
  try{
   if(!dive?.collectAt(n,r=>presentPack(n,false,instant?null:r),instant))presentPack(n);
  }catch(error){packError(error)}
 }
 $('openExhibit').onclick=showcase;
 const museum=document.createElement('button');
 museum.id='miniOpen';museum.type='button';
 museum.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 10 5v10l-10 5-10-5V7Z M2 7l10 5 10-5 M12 12v10"/></svg>';
 museum.append(word('museum.link')||'微景馆');
 museum.onclick=()=>window.inspectMiniature(seen);
 if(window.inspectMiniature)$('words').append(museum);
 $('revisitGift').onclick=()=>visit(0);
 function turnBy(delta){
  const target=seen+delta;
  if(target>=0&&target<=last)visit(target);
 }
 $('older').onclick=()=>turnBy(-1);
 $('newer').onclick=()=>turnBy(1);
 // Leave vertical panning, pinch zoom and ordinary taps to the browser.
 const memoArea=$('memo');
 let swipe=null;
 memoArea.addEventListener('touchstart',e=>{
  const t=e.touches[0];
  swipe=e.touches.length===1&&!e.target.closest('.turn')?{x:t.clientX,y:t.clientY}:null;
 },{passive:true});
 // Prevent horizontal momentum from swallowing the very next tap on the print.
 memoArea.addEventListener('touchmove',e=>{
  if(!swipe||!e.cancelable||e.touches.length!==1)return;
  const t=e.touches[0],dx=Math.abs(t.clientX-swipe.x),dy=Math.abs(t.clientY-swipe.y);
  if(dx>12&&dx>dy*1.6)e.preventDefault();
 },{passive:false});
 memoArea.addEventListener('touchcancel',()=>{swipe=null});
 memoArea.addEventListener('touchend',e=>{
  if(!swipe)return;
  const dx=e.changedTouches[0].clientX-swipe.x,dy=e.changedTouches[0].clientY-swipe.y;
  swipe=null;
  if(Math.abs(dx)<44||Math.abs(dx)<Math.abs(dy)*1.6)return;
  if(e.cancelable)e.preventDefault();
  turnBy(dx>0?-1:1);
 },{passive:false});
 $('jump').onclick=()=>{
  if(tour&&count===last){
   tour=false;
   if(!dive?.active())finish();else update();
   return;
  }
  if(!count&&saved){
   restore(saved);
   if(count===last)return;
  }
  visit(dive?.active()&&seen<count?count:Math.min(last,count+1));
 };
 $('swim').onclick=()=>{
  if(count===last)return;
  window.postcard.bubbles($('swim'));visit(dive?.active()?seen+1:count+1);
 };
 $('openPhoto').onclick=()=>$('snap').click();
 $('snap').onclick=()=>{
  pause();
  if(typeof window.openCheki==='function')return window.openCheki(seen);
  window.postcard.open($('stamp'),stories[seen][1],$('copy').textContent);
 };
 $('clover').onclick=$('reply').onclick=()=>{$('letter').showModal()};
 $('closeLetter').onclick=()=>$('letter').close();
 window.addEventListener('load',config);document.addEventListener('DOMContentLoaded',config);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto)pause()});
 document.addEventListener('keydown',e=>{
  if(seeking||e.repeat||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||document.querySelector('dialog[open]'))return;
  if(e.key==='ArrowLeft'&&seen){visit(seen-1);e.preventDefault()}
  if(e.key==='ArrowRight'){if(seen<last)visit(seen+1);else if(finished)$('reply').click();e.preventDefault()}
 });
 atlas=window.createAtlas({
  names:window.places.map(p=>p.name),images:window.places.map(p=>p.image),go:visit,pause
 });
 dive=window.createDive?.({stories,turn:turnBy,pause,inspecting:()=>tour,refresh:()=>{
  if(!tour&&count===last&&!finished&&!holdMedal)finish();else update();
 },complete:finish});
 // Resume at the actual pearl, so a swipe or a tap cannot reset a half-full strip.
 if(preview||window.blueStudio)saved=0;
 const stop=window.blueStudio?.stop;
 if(Number.isInteger(stop)&&stop>=0&&stop<=last){
  tour=stop===last;
  restore(stop);
  return;
 }
 // Opening the voyage never grants a pearl or starts an unrequested pack.
 if(saved&&(saved<last||location.hash==='#return'||location.hash==='#gift')){
  resuming=true;restore(saved);
 }else {position(0,...offsets[0]);memo(0)}
 if(location.hash==='#miniatures'&&window.inspectMiniature){
  window.inspectMiniature(0);
 }else if(tour){
  $('atlasBtn').click();
 }else if(sample){
  if(demo==='#exhibit'){restore(last);showcase()}
  else findPack(true)
 }else if(demo==='#medal'){
  restore(last);$('medalButton').click();
 }else if(cinema||growth){
  if(!reduce.matches)timer=setTimeout(()=>$('auto').click(),cinema?1800:850);
 }else if(!count&&saved===last)window.renderStamps(saved,true);
})();
