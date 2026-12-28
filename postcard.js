(() => {
 'use strict';
 const panel=document.createElement('dialog');
 panel.className='pictureCard';
 panel.setAttribute('aria-labelledby','pictureName');
 panel.innerHTML='<button type="button" aria-label="收起插画">×</button><div class="artScroller"><img alt=""></div><p id="pictureName"></p><p class="sceneNote" style="white-space:pre-line"></p>';
 document.body.append(panel);
 const img=panel.querySelector('img');
 const frame=panel.querySelector('.artScroller');
 const zoom=document.createElement('button');
 zoom.type='button';zoom.className='enlarge';
 panel.append(zoom);
 function zoomTo(on){
  panel.classList.toggle('zoomed',on);
  zoom.textContent=on?window.blueText('pack.restore'):window.blueText('pack.zoom');
  zoom.setAttribute('aria-pressed',String(on));
  if(on)requestAnimationFrame(()=>{frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2;frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2});
  else frame.scrollLeft=frame.scrollTop=0;
 }
 zoom.onclick=img.onclick=()=>zoomTo(!panel.classList.contains('zoomed'));
 panel.querySelector('button').onclick=()=>panel.close();
 document.addEventListener('click',e=>{
  if(e.target.tagName!=='DIALOG'||!e.target.open)return;
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();
 });
 function bubbles(node){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!node.animate)return;
  const box=node.getBoundingClientRect();
  const x=box.left+box.width*.74,y=box.top+box.height*.46;
  for(let i=0;i<7;i++){
   const b=document.createElement('i');
   b.className='loveBub';
   b.setAttribute('aria-hidden','true');
   if(i===2||i===5)b.textContent='♥';
   else if(i===4)b.textContent='✦';
   const dx=(i-3)*14;
   b.style.left=x+'px';b.style.top=y+'px';
   document.body.append(b);
   const a=b.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},
    {transform:'translate('+dx*.65+'px,-24px) scale(1)',opacity:1,offset:.38},
    {transform:'translate('+dx+'px,'+(-63-i*6)+'px) scale(.85)',opacity:0}],
    {duration:680+i*41,delay:i*22,fill:'both',easing:'ease-out'});
   a.oncancel=a.onfinish=()=>b.remove();
  }
 }
 function fitPrint(source){
  const ratio=source.naturalWidth/source.naturalHeight||27/43;
  panel.style.setProperty('--art-ratio',ratio);
  panel.classList.toggle('widePrint',ratio>1);
 }
 img.onload=()=>fitPrint(img);
 window.postcard={bubbles, open(source,title,txt){
  zoomTo(false);
  fitPrint(source);
  img.src=source.src;img.alt=source.alt;
  panel.querySelector('#pictureName').textContent=title;
  panel.querySelector('.sceneNote').textContent=txt;
  panel.showModal();
 }};
})();
