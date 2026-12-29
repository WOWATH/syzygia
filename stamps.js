(() => {
  'use strict';
  const field = document.getElementById('field');
  const mount = document.getElementById('giftMount');
  if ((!field && !mount) || document.getElementById('stampStrip')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const marks = ['+20', '+50', '+70', '+100', '加满', '+1', '+10', '+50', '+70', '+100', '加满'];
  // Positions on two legs of the journey. The ink on the real card says 加满 twice.
  const stops = [0, 6, 14, 24, 37, 48, 50, 54, 62, 72, 85, 100];
  const rotations = [-4, 2, -3, -2, 2, -5, 3, 5, 0, 2, -4];
  const title = window.blueText('stamps.title');
  const strip = document.createElement('button');
  strip.id = 'stampStrip';
  strip.type = 'button';
  strip.setAttribute('aria-haspopup', 'dialog');
  strip.setAttribute('aria-controls', 'stampBook');
  strip.innerHTML = `<span class="stTitle">${window.blueText.html('stamps.title')}</span>
    <span class="stRow" aria-hidden="true"></span>
    <span class="stCount" aria-live="polite"></span>
    <svg viewBox="0 0 12 18" aria-hidden="true"><path d="m3 3 6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
    <span class="stTrack" aria-hidden="true">
      <span class="stFill"></span><i class="stFlag stHalf"></i><i class="stFlag stEnd"></i>
    </span>
    <span class="stFloat" aria-hidden="true"></span>`;
  if(field)field.after(strip);else mount.append(strip);
  const fill = strip.querySelector('.stFill'), tag = strip.querySelector('.stFloat');
  const half = strip.querySelector('.stHalf'), end = strip.querySelector('.stEnd');
  half.style.left=stops[5]+'%';

  const book = document.createElement('dialog');
  book.id = 'stampBook';
  book.setAttribute('aria-labelledby','stHeading');
  book.setAttribute('aria-describedby','stStory');
  book.innerHTML = `
    <div class="stBar">
      <div><p class="stKicker"></p><h2 id="stHeading">${window.blueText.html('stamps.title')}</h2></div>
      <button type="button" class="stClose" aria-label="收起攻略条" autofocus>×</button>
    </div>
    <div class="stViewport">
      <div class="stSurface">
        <div class="stCard" role="img">
          <span class="stExample" aria-hidden="true"></span>
          <div class="stImprints" aria-hidden="true"></div>
          <span class="stInk" aria-hidden="true"></span>
        </div>
        <img class="stOriginal" hidden alt="盖了十一枚小章的攻略条原件" draggable="false">
      </div>
    </div>
    <div class="stControls">
      <button type="button" class="stToggle" hidden></button>
      <button type="button" class="stZoom" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true">
          <circle cx="10" cy="10" r="7.1"/><path d="M15 15L21 21M7 10h6"/><path class="stPlus" d="M10 7v6"/>
        </svg><span>${window.blueText.html('stamps.zoom')}</span>
      </button>
    </div>
    <div class="stMessage" aria-live="polite"><p class="stWish"></p><p id="stStory"></p></div>`;
  document.body.append(book);
  const find = sel => book.querySelector(sel);
  find('.stInk').textContent = window.blueText('stamps.ink',{title});
  const surface = find('.stSurface'), viewport = find('.stViewport');
  const original = find('.stOriginal'), card = find('.stCard');
  const toggle = find('.stToggle'), zoom = find('.stZoom');
  const row = strip.querySelector('.stRow'), grid = find('.stImprints');
  const mini = [], seals = [];
  let count = 0, full = false, zoomed = false, viewOriginal = false;

  function seal(label) {
    const ink = document.createElement('span');
    ink.className = 'stSeal';
    ink.innerHTML = `<i>${window.blueText.html('stamps.seal')}</i><b></b>`;
    ink.querySelector('b').textContent = label;
    return ink;
  }
  find('.stExample').append(seal('+20'));
  marks.forEach((label,i) => {
    const cell = document.createElement('span'), slot = document.createElement('span');
    cell.style.setProperty('--st-turn',rotations[i] + 'deg');
    slot.style.setProperty('--st-turn',rotations[i] + 'deg');
    slot.append(seal(label));
    row.append(cell); grid.append(slot);
    mini.push(cell); seals.push(slot);
  });
  function magnify(on) {
    zoomed = on;
    zoom.setAttribute('aria-pressed',String(on));
    zoom.querySelector('span').textContent = on ? window.blueText('stamps.restore') : window.blueText('stamps.zoom');
    viewport.classList.toggle('stLarge',on);
    if (on) {
      viewport.setAttribute('tabindex','0');
      viewport.setAttribute('role','region');
      viewport.setAttribute('aria-label','放大的攻略条，可拖动或按方向键查看');
      viewport.focus({preventScroll:true});
    } else {
      for (const attr of ['tabindex','role','aria-label']) viewport.removeAttribute(attr);
    }
    viewport.scrollTop = viewport.scrollLeft = 0;
  }
  function showPage() {
    const photoReady = full && original.complete && original.naturalWidth > 0;
    const showOriginal = photoReady && viewOriginal;
    original.hidden = !showOriginal;
    card.hidden = showOriginal;
    toggle.hidden = !photoReady;
    toggle.textContent = showOriginal ? window.blueText('stamps.showReplica') : window.blueText('stamps.showOriginal');
    const edition = showOriginal ? window.blueText('stamps.original') : window.blueText('stamps.replica');
    find('.stKicker').textContent = window.blueText('stamps.progress',{edition,n:count,total:marks.length});
    find('.stWish').textContent = full ? window.blueText('stamps.finale') :
      count===5 ? window.blueText('stamps.fifth') : count===6 ? window.blueText('stamps.sixth') :
      count ? window.blueText('stamps.badge',{n:count,mark:marks[count-1]}) : window.blueText('stamps.empty');
    find('#stStory').innerHTML = full ? window.blueText.html('stamps.story') :
      count===5 ? window.blueText.html('stamps.halfway') : window.blueText.html('stamps.intro');
    const description = count ? '已盖的小章依次是 ' + marks.slice(0,count).join('、') : '还没有盖小章';
    card.setAttribute('aria-label', title + '复刻版。左边的大章是示例。' + description + '。');
    if (photoReady) original.alt = '攻略条原件。' + description + '。';
  }
  let growing, floating;
  function advance(before, after, instant) {
    const track=fill.parentElement;
    const at=stops[after];
    let start=stops[before];
    // If the next pearl is tapped mid-stroke, keep going from the visible ink edge.
    if(growing?.playState==='running' && track.clientWidth){
      start=100*fill.getBoundingClientRect().width/track.getBoundingClientRect().width;
    }
    growing?.cancel();floating?.cancel();
    fill.style.width=at+'%';
    half.classList.toggle('lit',after>=5);
    end.classList.toggle('lit',after===marks.length);
    strip.classList.toggle('stQuiet',instant);
    if(instant || reduced.matches || !fill.animate || after<=before)return;
    const duration=after===11?1290:after===5?1170:700+Math.min(340,(at-start)*25);
    const width=t=>Math.min(100,start+(at-start)*t)+'%';
    // A short hesitation, two pushes and a soft landing, timed to the ink stamp.
    growing=fill.animate([
      {width:width(0),offset:0,easing:'ease-in'},
      {width:width(.06),offset:.14,easing:'cubic-bezier(.14,.68,.36,1)'},
      {width:width(.60),offset:.41,easing:'ease-out'},
      {width:width(.63),offset:.56,easing:'cubic-bezier(.47,.04,.12,1)'},
      {width:width(.96),offset:.81,easing:'ease-out'},
      {width:width(1),offset:1}
    ],{duration});
    tag.textContent=after===5?window.blueText('stamps.floatHalf'):after===11?
      window.blueText('stamps.floatFull',{n:after}):window.blueText('stamps.float',{mark:marks[after-1]});
    tag.style.left='clamp(55px, '+at+'%, calc(100% - 55px))';
    floating=tag.animate([
      {opacity:0,transform:'translate(-50%,7px) scale(.55)'},
      {opacity:1,transform:'translate(-50%,-6px) scale(1.08)',offset:.17},
      {opacity:1,transform:'translate(-50%,-10px) scale(1)',offset:.65},
      {opacity:0,transform:'translate(-50%,-26px) scale(.94)'}
    ],{duration:duration+270,delay:100});
  }
  function render(value, reset = false, instant = reset) {
    const next = Math.min(marks.length,Math.max(0,Math.trunc(Number(value) || 0)));
    if (!reset && next <= count && strip.hasAttribute('aria-label')) return;
    advance(count,next,instant);
    count = next;
    full = count === marks.length;
    viewOriginal = full;
    for (let i = 0; i < marks.length; i++) {
      mini[i].classList.toggle('stFilled',i<count);
      mini[i].classList.toggle('stFresh',!instant && i===count-1);
      seals[i].classList.toggle('stFilled',i<count);
    }
    strip.classList.toggle('stComplete',full);
    strip.querySelector('.stCount').textContent = window.blueText('stamps.counter',{n:count,total:marks.length});
    strip.setAttribute('aria-label', title + '，已盖 ' + count + ' 枚，共 ' + marks.length + ' 枚，'+(count?'好感度 '+marks[count-1]+'，':'')+'打开查看');
    if (full && !original.hasAttribute('src')) original.src = 'assets/stamps.webp';
    showPage();
  }
  original.onload = () => {
    viewport.style.setProperty('--st-ratio',original.naturalWidth / original.naturalHeight);
    showPage();
  };
  original.onerror = () => {
    showPage();
    find('.stKicker').textContent = '原件暂时无法打开，正在展示复刻版';
  };
  function open() {
    if (book.open) return;
    window.pauseVoyage?.();
    viewOriginal = full;
    showPage();
    book.showModal();
    book.scrollTop = 0;
    magnify(false);
  }
  strip.addEventListener('click',open);
  find('.stClose').onclick = () => book.close();
  zoom.onclick = () => magnify(!zoomed);
  viewport.onclick = () => { if (!zoomed) magnify(true); };
  toggle.onclick = () => {
    viewOriginal = !viewOriginal;
    magnify(false);
    showPage();
  };
  // Touch panning uses native overflow. Mouse dragging moves the same viewport.
  let drag;
  viewport.onpointerdown = e => {
    if (!zoomed || e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = {x:e.clientX + viewport.scrollLeft, y:e.clientY + viewport.scrollTop};
    viewport.setPointerCapture(e.pointerId);
  };
  viewport.onpointermove = e => {
    if (!drag) return;
    viewport.scrollLeft = drag.x - e.clientX;
    viewport.scrollTop = drag.y - e.clientY;
  };
  viewport.onlostpointercapture = () => {drag = null;};
  const medalButton = document.getElementById('medalButton');
  const award = document.createElement('dialog');
  award.id = 'award';
  award.setAttribute('aria-labelledby','awardTitle');
  award.innerHTML = `
    <button type="button" class="awardClose" aria-label="收起纪念章">×</button>
    <div class="awardEmblem" aria-hidden="true">
     <div class="awardRays"></div>
     <img src="assets/medal.svg" alt="">
    </div>
    <div class="awardText">
      <p class="awardKicker">${window.blueText.html('award.kicker')}</p>
      <h2 id="awardTitle">${window.blueText.html('global.award')}</h2>
      <p class="awardTally"></p>
      <p class="awardWish">${window.blueText.html('award.wish')}</p>
      <button type="button" id="keepMedal" autofocus>${field?window.blueText.html('award.keep'):window.blueText.html('award.continue')}</button>
      ${field?`<button type="button" id="awardLetter">${window.blueText.html('award.letter')}</button>`:''}
    </div>`;
  award.querySelector('.awardTally').textContent = window.blueText('award.tally',{total:marks.length});
  document.body.append(award);
  const emblem=award.querySelector('.awardEmblem');
  for(let i=0;i<11;i++){
    const mote=document.createElement('i');
    mote.style.setProperty('--angle',(i/11)+'turn');
    mote.style.setProperty('--lag',(i*45)+'ms');
    emblem.append(mote);
  }
  let revealTimer;
  function stopReveal(){clearTimeout(revealTimer)}
  function celebrate(){
    stopReveal();
    if(!full||document.querySelector('dialog[open]'))return;
    award.showModal();
    award.scrollTop=0;
  }
  medalButton.onclick=celebrate;
  award.querySelector('.awardClose').onclick=()=>award.close();
  award.querySelector('#keepMedal').onclick=()=>{
    award.close();
    window.postcard.bubbles(medalButton);
    if(medalButton.animate&&!reduced.matches)medalButton.animate([{scale:.7},{scale:1.13},{scale:1}],{duration:520});
  };
  if(field){
    award.querySelector('#awardLetter').onclick=()=>{
      award.close();document.getElementById('reply').click();
    };
    // Let the dolphin take shape before showing the award. Don't interrupt a review.
    window.unlockMedal = () => {
      stopReveal();
      revealTimer=setTimeout(celebrate,reduced.matches?950:1730);
    };
    document.addEventListener('pointerdown',stopReveal,true);
    document.addEventListener('keydown',stopReveal,true);
    document.addEventListener('touchstart',stopReveal,{capture:true,passive:true});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReveal()});
  }
  // A pack can cover the strip for the entire animation. Replay only
  // the visible ink stroke on return, without awarding another stamp.
  window.revealStamp = () => {
    if(!count||reduced.matches)return;
    growing?.cancel();
    advance(count-1,count,false);
    const fresh=mini[count-1];
    for(const effect of fresh.getAnimations())effect.currentTime=0;
  };
  window.renderStamps = render;
  window.showStamps = open;
  render(0);
})();
