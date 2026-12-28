(() => {
  'use strict';
  const letter = document.getElementById('letter');
  if(!letter || document.getElementById('saveKeepsake')) return;
  // Keep the export independent of the photo gallery. The file:// edition
  // embeds the four illustrations so the canvas remains readable offline.
  const data = ['__SEA_DATA_URL__','__FIRST_DATA_URL__','__PINK_DATA_URL__','__MEDAL_DATA_URL__'];
  const source = ['sea.webp','first.svg','pink.svg','medal.svg'].map((name,i) =>
    data[i].startsWith('data:image/') ? data[i] :
      location.protocol==='file:' ? null : 'assets/'+name
  );
  const serif = '"STKaiti","Kaiti SC",KaiTi,"Songti SC","STSong",serif';
  const save=document.createElement('button');
  save.type='button';save.id='saveKeepsake';save.textContent=window.blueText('keepsake.save');
  letter.querySelector('a').after(save);
  const dialog=document.createElement('dialog');
  dialog.id='keepsakeDialog';
  dialog.setAttribute('aria-label','保存海豚纪念卡');
  dialog.innerHTML='<button type="button" id="exitKeepsake" aria-label="返回回信">×</button>'+
    '<div id="keepsakeArt"></div><p id="keepsakeHint" role="status"></p>'+
    `<a id="downloadKeepsake" download="给蓝海的回信_十一次快门.png" hidden>${window.blueText.html('keepsake.download')}</a>`;
  document.body.append(dialog);
  const style=document.createElement('style');
  style.textContent=[
   '#letter #saveKeepsake{display:flex;min-height:40px;margin:6px auto -10px;color:#1c6966;font-size:16px;font-family:'+serif+';text-decoration:underline;text-decoration-color:#5a9b8d88;text-underline-offset:5px}',
   '#keepsakeDialog{padding:12px 12px 17px;width:min(94vw,520px,63dvh);max-width:96vw;max-height:96dvh;min-width:min(90vw,276px);margin:auto;border:1px solid #c4eaff4d;border-radius:14px;background:#071f3c;color:#efffff;text-align:center;overflow:auto;box-shadow:0 20px 100px #0007}',
   '#keepsakeDialog::backdrop{background:#01112af0}',
   '#keepsakeDialog #exitKeepsake{position:absolute;right:19px;top:19px;width:39px;height:39px;border:1px solid #d9ffff87;border-radius:50%;background:#031833a1;color:#fff;font:24px/1 sans-serif;z-index:1}',
   '#keepsakeArt img,#keepsakeArt canvas{display:block;width:100%;height:auto;aspect-ratio:3/4;border-radius:5px;-webkit-touch-callout:default;user-select:auto;touch-action:auto}',
   '#keepsakeHint{font:14px/1.6 system-ui,sans-serif;color:#d4efff;margin:12px 0}',
   '#downloadKeepsake{min-height:42px;min-width:148px;padding:0 18px;background:linear-gradient(120deg,#ffecca,#baffee);color:#082443;border-radius:26px;font-size:15px}',
   '#downloadKeepsake[hidden]{display:none}'
  ].join('');
  document.head.append(style);
  const hint=dialog.querySelector('p'),holder=dialog.querySelector('#keepsakeArt'),link=dialog.querySelector('a');
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog && (e.clientX<dialog.offsetLeft||e.clientX>dialog.offsetLeft+dialog.offsetWidth))dialog.close()});
  const load=url=>new Promise(resolve=>{
    if(!url){resolve(null);return}
    const img=new Image();
    let timer=setTimeout(()=>resolve(null),5000);
    img.onload=()=>{clearTimeout(timer);resolve(img)};
    img.onerror=()=>{clearTimeout(timer);resolve(null)};
    img.src=url;
  });
  const mapImage=()=>{
    const map=document.getElementById('map');
    const button=document.getElementById('clover');
    const x=parseFloat(button.style.left)*4,y=parseFloat(button.style.top)*4.6;
    const data='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1380" viewBox="0 0 400 460" style="--gold:#ffe19a">'+
      map.querySelector('defs').outerHTML+
      '<style>#backlight{filter:blur(5px)}</style>'+
      '<g stroke="#ffeabc" stroke-width="1.2" opacity=".8" stroke-linecap="round" stroke-dasharray="1 4">'+map.querySelector('#beadLinks').innerHTML+'</g>'+
      map.querySelector('#skinArt').outerHTML+
      '<g transform="translate('+x+' '+y+') scale(.58)" color="#80ebaf"><use href="#sprout"/></g></svg>';
    return load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(data));
  };
  function render([sea,first,pink,medal,dolphin]){
    const canvas=document.createElement('canvas');
    canvas.width=1080;canvas.height=1440;
    const c=canvas.getContext('2d',{alpha:false});
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    c.lineJoin='round'; c.lineCap='round';
    c.textAlign='center';c.textBaseline='middle';
    function gradient(stops){
      const g=c.createLinearGradient(0,0,0,1440);
      for(const [i,v] of stops)g.addColorStop(i,v);
      c.fillStyle=g;c.fillRect(0,0,1080,1440);
    }
    function circle(x,y,r,f){
      c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=f;c.fill();
    }
    function glint(x,y,r){
      c.save();c.translate(x,y);c.scale(r/12,r/12);c.fillStyle='#fff3bd';
      c.fill(new Path2D('M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12'));c.restore();
    }
    let n=212;
    const random=()=>((n=n*16807%2147483647)/2147483647);
    if(sea)c.drawImage(sea,0,0,1080,1440);
    else gradient([[0,'#1aaece'],[.2,'#084878'],[.48,'#002452'],[.95,'#005779'],[1,'#002552']]);
    gradient([[0,'#00143300'],[.15,'#00163d97'],[.4,'#00143411'],[.65,'#0117391c'],[.8,'#001733bc'],[.92,'#01173322'],[1,'#01173303']]);
    for(let i=0;i<270;i++){
      const x=random()*1000+40,y=random()*1160+100;
      if(x>120&&x<960&&(y<316||y>1100))continue;
      circle(x,y,random()*2.05+.3,random()>.68?'#ffe89cb8':'#ccffff94');
    }
    for(const [x,y,r] of [[112,381,12],[225,600,14],[791,331,9],[685,780,12],[462,411,8],[931,727,17],[455,1023,12],[273,476,7],[128,872,8],[968,986,10]])glint(x,y,r);
    function text(str,size,x,y,fill,width){
      c.save();c.fillStyle=fill;c.shadowBlur=18;c.shadowColor='#001936';c.shadowOffsetY=3;c.font=size+'px '+serif;
      c.fillText(str,x,y,width);c.restore();
    }
    text(Array.from(window.blueText('global.series')).join(' '),37,540,120,'#fff0b6',412);
    for(const x of [212,755]){
      c.fillStyle='#ffe7abcf';c.fillRect(x,120,113,2);
      glint(x<540?212:868,121,9);
    }
    text(window.blueText('global.finale'),84,540,217,'#fffdf3',900);
    const angle=.075,k=1.98,cx=522,cy=718;
    c.save();c.translate(cx,cy);c.rotate(angle);c.scale(k,k);c.translate(-191,-230);
    if(dolphin)c.drawImage(dolphin,0,0,400,460);
    else{
      const p=new Path2D(document.getElementById('shape').getAttribute('d'));
      c.fillStyle='#60ddff88'; c.strokeStyle='#fff4b5';c.lineWidth=2.4;c.fill(p);c.stroke(p);
      c.beginPath();c.stroke(new Path2D(document.getElementById('fin').getAttribute('d')));
      circle(272,130,10,'#072447');
    }
    c.restore();
    for(const p of document.querySelectorAll('#beads .pearl')){
      const px=parseFloat(p.style.left)*4-191,py=parseFloat(p.style.top)*4.6-230;
      const x=cx+k*(px*Math.cos(angle)-py*Math.sin(angle));
      const y=cy+k*(px*Math.sin(angle)+py*Math.cos(angle));
      const halo=c.createRadialGradient(x,y,16,x,y,55);
      halo.addColorStop(0,'#ffdf78d6');halo.addColorStop(1,'#ffda6b00');circle(x,y,55,halo);
      c.lineWidth=1.6;c.strokeStyle='#fff6bec9';c.beginPath();c.arc(x,y,32,0,Math.PI*2);c.stroke();
      const pearl=c.createRadialGradient(x-6,y-9,0,x,y,26);
      pearl.addColorStop(0,'#ffffff');pearl.addColorStop(.66,'#fff4cc');pearl.addColorStop(1,'#ffba57');
      circle(x,y,25.8,'#fff8cd');circle(x,y,24,pearl);
      c.fillStyle='#533416';c.font='bold 29px Georgia,serif';c.fillText(p.dataset.step,x,y,39);
    }
    function instant(img,x,y,tilt,isPink){
      c.save();c.translate(x,y);c.rotate(tilt);
      c.shadowColor='#0016357a';c.shadowOffsetY=6;c.shadowBlur=18;
      c.fillStyle='#fffaf1';c.fillRect(-73,-95,146,190);
      c.shadowColor='transparent';
      if(img)c.drawImage(img,-64,-86,128,160);
      else{
        c.fillStyle=isPink?'#ffc3d4':'#ffcca2';c.fillRect(-64,-86,128,160);
        c.fillStyle=isPink?'#e5537c':'#ac5833';
        c.fill(new Path2D('M-38 28 Q-40 16 -14 -5 Q0 -20 14 -6 Q44 19 38 32 Q33 45 11 38 Q0 34 -13 38 Q-33 44 -38 28'));
        for(const [dx,dy] of [[-42,-12],[-17,-35],[14,-39],[41,-19]]){
          c.beginPath();c.ellipse(dx,dy,10,15,dx/100,0,Math.PI*2);c.fill();
        }
      }
      c.restore();
    }
    instant(first,700,987,-.165,false);instant(pink,859,983,.115,true);
    text(window.blueText('keepsake.closing'),58,549,1157,'#ffebaf',770);
    // The shell in the painted seabed cradles the medal where its pearl sits.
    if(medal){
      const shine=c.createRadialGradient(540,1302,72,540,1302,171);
      shine.addColorStop(0,'#ffe1a894');shine.addColorStop(1,'#ffd39100');
      circle(540,1302,171,shine);
      c.save();
      c.shadowColor='#04163cbb';c.shadowBlur=15;c.shadowOffsetY=9;
      c.drawImage(medal,439,1202,202,202);
      c.restore();
      glint(443,1249,12);glint(628,1251,14);glint(644,1232,6);
    }
    return canvas;
  }
  let ready=false,pending=false;
  save.onclick=async()=>{
    if(pending)return;
    dialog.showModal();
    if(ready)return;
    pending=true;
    hint.textContent=window.blueText('keepsake.drawing');
    try{
      const assets=await Promise.all([...source.map(load),mapImage()]);
      const canvas=render(assets);
      try{
        const png=canvas.toDataURL('image/png');
        if(!png.startsWith('data:image/png;'))throw Error('Unsupported PNG');
        const image=new Image();image.alt=window.blueText('global.finale')+'。十一颗珍珠和两枚小爪印下，贝壳里藏着海豚勋章。'+window.blueText('keepsake.closing');image.id='keepsakePreview';
        image.src=png;await image.decode();
        holder.replaceChildren(image);
        link.href=png;link.hidden=false;
        hint.textContent=matchMedia('(pointer:coarse)').matches?window.blueText('keepsake.mobile'):window.blueText('keepsake.desktop');
        ready=true;
      }catch{
        holder.replaceChildren(canvas);link.hidden=true;
        hint.textContent='此浏览器无法下载，可以截屏保存上方纪念卡。';
      }
    }catch{
      hint.textContent='纪念卡暂时无法生成。请返回海豚星图，截屏保存。';
    }finally{pending=false}
  };
})();
