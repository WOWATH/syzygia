(() => {
 'use strict';
 const ocean=document.getElementById('ocean'), title=document.getElementById('headline');
 const root=document.createElement('div'), places=window.places;
 root.id='journey';
 root.setAttribute('aria-hidden','true');
 ocean.prepend(root);
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 // Decode the requested image before replacing a painted layer. Failed
 // requests never become cache hits, and stale loads cannot change a new stop.
 const cached=new Map(),requested=new WeakMap();
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 function read(src,priority='auto'){
  return new Promise(resolve=>{
   const img=new Image();
   img.decoding='async';img.fetchPriority=priority;
   let done=false;
   const finish=ok=>{
    if(done)return;
    done=true;
    clearTimeout(timer);
    img.onload=img.onerror=null;
    if(!ok)img.removeAttribute('src');
    resolve(ok?img:null);
   };
   const timer=setTimeout(()=>finish(false),9000);
   img.onerror=()=>finish(false);
   img.onload=async()=>{
    try{await img.decode?.();finish(img.naturalWidth>0)}
    catch{finish(false)}
   };
   img.src=src;
  });
 }
 async function image(src,priority='auto'){
  const first=await read(src,priority);
  if(first)return first;
  await wait(320);
  return read(src+(location.protocol==='file:'?'':'?retry='+Date.now()),priority);
 }
 function photo(el,src){
  const token={};
  requested.set(el,token);
  el.onerror=()=>{
   el.onerror=null;
   image(src).then(img=>{
    if(requested.get(el)!==token)return;
    if(img)el.src=img.src;
    else el.dataset.retry=src;
   });
  };
  delete el.dataset.retry;
  el.src=src;
 }
 function warm(n,priority='low'){
  if(!places[n])return;
  if(!cached.has(n)){
   cached.set(n,image(places[n].image,priority).then(img=>{
    if(!img)cached.delete(n);
    return img;
   }));
  }
  return cached.get(n);
 }
 const targets=new Map();
 function dress(el,n,attempt=0){
  const p=places[n],ticket={n};
  targets.set(el,ticket);
  delete el.dataset.retryPlace;
  warm(n,'high').then(img=>{
   if(targets.get(el)!==ticket)return;
   if(!img){
    el.dataset.retryPlace=n;
    if(attempt<2)setTimeout(()=>{
     if(targets.get(el)===ticket&&el.isConnected&&el.getClientRects().length) dress(el,n,attempt+1);
    },attempt?12000:2600);
    return;
   }
   delete el.dataset.retryPlace;
   el.style.setProperty('--place-image','url("'+img.src+'")');
   el.style.setProperty('--place-x',p.x+'%');
   el.style.setProperty('--place-y',p.y+'%');
   el.style.setProperty('--place-light',p.color);
  });
 }
 function retry(){
  for(const [el,{n}] of targets)if(el.hasAttribute('data-retry-place'))dress(el,n);
  for(const el of document.querySelectorAll('img[data-retry]'))photo(el,el.dataset.retry);
 }
 window.addEventListener('online',retry);
 window.addEventListener('pageshow',retry);
 const layers=[0,1].map(()=>{
  const sheet=document.createElement('div');
  root.append(sheet);
  return sheet;
 });
 function layer(n,upper,amount,delta,lens){
  const layer=layers[n%2];
  if(n===0||amount<=0){layer.hidden=true;return}
  if(layer.dataset.place!==places[n].id){
   dress(layer,n);layer.dataset.place=places[n].id;
  }
  layer.hidden=false;
  const style=layer.style;
  style.zIndex=upper?'1':'0';
  style.opacity=amount.toFixed(4);
  // A painted sky is distant. Its angular displacement opposes the close
  // branches when the camera moves around the print. Use the projected
  // doorway rather than a time-based fade for the view of the next sky.
  if(!lens){
   style.transform=style.filter=style.maskImage='';
   return;
  }
  const {pan,tilt,zoom,focus,portal,roll}=lens;
  const angle=roll*Math.PI/180;
  const scale=1.128+.16*Math.max(0,delta)-zoom*.032;
  const x=pan*.63+(n%2===0?1:-1)*delta*3.8;
  const y=tilt*.62+delta*2.1;
  style.transform='translate3d('+x.toFixed(3)+'%,'+y.toFixed(3)+'%,0) rotate('+roll.toFixed(2)+'deg) scale('+scale.toFixed(4)+')';
  const blur=.52+1.57*smooth((8.4-focus)/4.2);
  style.filter='blur('+(Math.round(blur*4)*.25)+'px)';
  if(upper&&portal&&delta<-.32){
   const a=innerWidth/innerHeight;
   const dx=(portal.x-50-x)/scale,dy=(portal.y-50-y)/scale;
   const cx=50+dx*Math.cos(angle)+dy/a*Math.sin(angle);
   const cy=50+dy*Math.cos(angle)-dx*a*Math.sin(angle);
   const radius=portal.span*(.59+.25*smooth((delta+.6)/.27))*100/scale;
   style.maskImage='radial-gradient(ellipse '+radius.toFixed(2)+'% '+(radius*1.06).toFixed(2)+'% at '+
    cx.toFixed(2)+'% '+cy.toFixed(2)+'%,black 36%,#000d 55%,transparent 100%)';
  }else style.maskImage='';
 }
 let current=-1;
 function render(s,pull=0,lens=null){
  const n=Math.floor(s),u=s-n;
  const next=smooth((u-.094)/.265);
  const home=smooth((pull-.04)/.71);
  const here=home>.5?0:Math.round(s);
  if(current!==here){
   current=here;
   ocean.dataset.place=places[here].id;
   warm(here+1);warm(here+2);warm(here-1);
  }
  const name=ocean.classList.contains('done')?window.blueText('global.finale'):places[here].name;
  if(title.textContent!==name){
   title.textContent=name;
   if(!reduce.matches){
    title.getAnimations().forEach(a=>a.cancel());
    title.animate?.([{opacity:.33,translate:'0 .17em'},{opacity:1,translate:'0 0'}],{duration:300});
   }
  }
  root.hidden=s===0||home===1||(!n&&!next);
  if(root.hidden)return;
  root.style.opacity=String((n?1:next)*(1-home));
  layer(n,false,u>.68?0:1,u-.5*home,lens);
  layer(n+1,true,n?next:1,u-1,lens);
  root.style.setProperty('--crossing',(.17*Math.sin(Math.PI*u)**2).toFixed(3));
 }
 window.journey={render,dress,warm,image,photo};
 warm(1);warm(2);
})();
