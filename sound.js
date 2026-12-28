(()=>{
 'use strict';
 const Audio=window.AudioContext||window.webkitAudioContext;
 const key='blue-letters-sound-v1';
 const assets=window.blueClips;
 const files=assets?Object.keys(assets):['swim','drop','pearl','paper','snap','bubbles','chirp','squeak','glint','tear'];
 const cache=new Map(),playing=new Set();
 const b=document.createElement('button');
 const room=!!document.querySelector('.petTop');
 const preview=room||['#cinema','#journey','#growth'].includes(location.hash);
 const home=document.querySelector('.petTop')||document.querySelector('main nav');
 const sibling=home.querySelector('#auto,.petToggle');
 let ctx,enabled=true,armed=false,unavailable=!Audio;
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 b.id='soundToggle';b.type='button';
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="audible" d="M15.5 8.5a5 5 0 0 1 0 7M18.6 5.4a9.3 9.3 0 0 1 0 13.2"/><path class="silent" d="m16 9 6 6m0-6-6 6"/></svg>';
 home.insertBefore(b,sibling);
 function refresh(){
  const on=enabled&&!unavailable&&(!preview||armed);
  b.setAttribute('aria-pressed',String(on));
  b.setAttribute('aria-label','音效');
  b.title=unavailable?'当前浏览器不支持音效':(on?'关闭':'开启')+'音效（M）';
  b.setAttribute('aria-keyshortcuts','M');
  b.disabled=unavailable;
 }
 refresh();
 function buffer(name){
  if(!cache.has(name)){
   const load=async()=>{
    let bytes;
    if(assets?.[name])bytes=Uint8Array.from(atob(assets[name]),x=>x.charCodeAt(0)).buffer;
    else bytes=await (await fetch('assets/sfx/'+name+'.mp3')).arrayBuffer();
    return ctx.decodeAudioData(bytes);
   };
   cache.set(name,load().catch(()=>{cache.delete(name);return null}));
  }
  return cache.get(name);
 }
 function unlock(){
  if(unavailable||!enabled||document.hidden)return;
  try{
   if(!ctx){
    ctx=new Audio({latencyHint:'interactive'});
    files.forEach(buffer);
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{armed=false;refresh()});
   if(!armed){armed=true;refresh()}
  }catch{unavailable=true;refresh()}
 }
 function stop(group){
  for(const item of playing){
   if(group&&group!==item.group)continue;
   playing.delete(item);
   if(item.src){
    const t=ctx.currentTime;
    item.vol.gain.cancelScheduledValues(t);
    item.vol.gain.setTargetAtTime(0,t,.006);
    item.src.stop(t+.035);
   }
  }
 }
 function sound(name,{gain=.4,rate=1,delay=0,group='action'}={}){
  if(!enabled||!armed||document.hidden||!files.includes(name)||!ctx)return;
  const item={group};playing.add(item);
  document.dispatchEvent(new CustomEvent('blue-sfx',{detail:{name,gain,rate,delay}}));
  const when=ctx.currentTime+delay;
  buffer(name).then(data=>{
   if(!data||!playing.has(item)||document.hidden||!enabled){playing.delete(item);return}
   const src=item.src=ctx.createBufferSource(),vol=item.vol=ctx.createGain();
   src.buffer=data;src.playbackRate.value=rate;vol.gain.value=gain;
   src.connect(vol);vol.connect(ctx.destination);
   src.onended=()=>{playing.delete(item);src.disconnect();vol.disconnect()};
   src.start(Math.max(when,ctx.currentTime));
  });
 }
 sound.stop=stop;window.blueSound=sound;
 function set(on,remember=false){
  enabled=on;
  if(!on){armed=false;stop()}
  if(remember)try{localStorage.setItem(key,on?'on':'off')}catch{}
  refresh();
 }
 b.onclick=()=>{
  set(b.getAttribute('aria-pressed')!=='true',true);
  if(enabled){unlock();sound('drop',{gain:.42})}
 };
 for(const kind of ['pointerdown','touchend','keydown','click'])document.addEventListener(kind,e=>{
  if(!e.isTrusted||b.contains(e.target)||e.code==='KeyM')return;
  unlock();
 },{passive:true,capture:true});
 document.addEventListener('keydown',e=>{
  if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();b.click()}
 });
 function sleep(){stop();if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})}
 function wake(){
  try{set(localStorage.getItem(key)!=='off')}catch{}
  if(armed&&enabled)unlock();
 }
 document.addEventListener('visibilitychange',()=>document.hidden?sleep():wake());
 window.addEventListener('pagehide',sleep);
 window.addEventListener('pageshow',e=>{if(e.persisted)wake()});
 window.addEventListener('storage',e=>{if(e.key===key)set(e.newValue!=='off')});
 const pack=document.getElementById('packDialog');
 if(pack){
  new MutationObserver(list=>{
   if(list.some(e=>e.attributeName==='open')){
    stop('route');stop('pack');
    if(pack.open)pack.querySelector('#packClose').before(b);
    else home.insertBefore(b,sibling);
   }
   if(!pack.open)return;
   if(list.some(e=>e.attributeName==='data-phase')){
    if(pack.dataset.phase==='opening'){
     sound('glint',{gain:.20,rate:1.2,delay:.83,group:'pack'});
    }
    if(pack.dataset.phase==='shown')sound('snap',{gain:.32,group:'pack'});
   }
  }).observe(pack,{attributes:true,attributeFilter:['open','data-phase']});
  const print=pack.querySelector('#packPrint');
  new MutationObserver(list=>{
   if(!pack.open||pack.dataset.phase!=='shown')return;
   if(list.some(e=>e.oldValue?.split(' ').includes('turned')!==print.classList.contains('turned')))
    sound('paper',{gain:.29,rate:1.15,group:'pack'});
  }).observe(print,{attributes:true,attributeOldValue:true,attributeFilter:['class']});
 }
 // Modal cues run only on a real reveal, not on hovering over a control.
 const dialogs=new MutationObserver(records=>{
  for(const {target:t} of records){
   if(t.tagName!=='DIALOG'||!t.open)continue;
   if(t.id==='award')sound('glint',{gain:.39,rate:.91});
   else if(['stampBook','xmas','letter','exhibit','bluePrivateReader'].includes(t.id))
    sound('paper',{gain:.32,rate:t.id==='letter'?.88:1});
   else if(t.classList.contains('pictureCard'))sound('snap',{gain:.32,rate:1.07});
  }
 });
 dialogs.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 document.addEventListener('click',e=>{
  if(!e.target.closest)return;
  if(e.target.closest('#xmasDraw,#xmasPhoto')&&!document.getElementById('xmas')?.hasAttribute('data-opened')){
   sound('paper',{rate:.82,gain:.36});sound('glint',{gain:.23,delay:.52});
  }
  if(e.target.closest('#keepMedal,#tomorrow,.petChoices button,#mapMode'))sound('drop',{gain:.23,rate:1.2});
 },true);
})();
