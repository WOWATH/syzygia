(() => {
  'use strict';
  const box = document.createElement('dialog');
  box.id = 'xmas';
  box.setAttribute('aria-labelledby', 'xmasTitle');
  box.innerHTML = `
    <div class="snow" aria-hidden="true"></div>
    <div class="post">
      <div class="greeting">
        <div class="occasion" aria-hidden="true">${window.blueText.html('christmas.occasion')}</div>
        <h2 id="xmasTitle" aria-live="polite">${window.blueText.html('christmas.title')}<br><span>${window.blueText.html('christmas.snow')}</span></h2>
      </div>
      <button type="button" id="xmasPhoto" aria-label="从信封里抽出贺卡">
        <span class="sleeve">
          <svg class="lining" viewBox="0 0 360 306" aria-hidden="true">
            <defs>
              <linearGradient id="xmInner" x2=".15" y2="1">
                <stop stop-color="#65aabe"/><stop offset=".55" stop-color="#174572"/>
              </linearGradient>
            </defs>
            <path d="M2 297V115Q2 109 9 104L169 9Q180 2 191 9L351 104Q358 109 358 115V297Z"
              fill="url(#xmInner)" stroke="#c0f3f5" stroke-width="2"/>
            <path d="M6 117L171 19Q180 14 189 19L354 117" stroke="#ffecc0" fill="none"/>
          </svg>
          <img alt="蓝海用蓝色笔画的圣诞老人和手写的 Merry Christmas 贺卡" draggable="false">
          <svg class="folds" viewBox="0 0 360 306" aria-hidden="true">
            <defs>
              <linearGradient id="xmWing" x2=".2" y2="1">
                <stop stop-color="#f0fffe"/><stop offset="1" stop-color="#77b2cb"/>
              </linearGradient>
              <linearGradient id="xmPaper" x1=".48" y1="0" x2=".36" y2="1">
                <stop stop-color="#fffdf0"/><stop offset=".58" stop-color="#e2f8f9"/><stop offset="1" stop-color="#b7def0"/>
              </linearGradient>
              <radialGradient id="xmSeal" cx=".27" cy=".19" r=".85">
                <stop stop-color="#ffaf87"/><stop offset=".53" stop-color="#dc6062"/><stop offset="1" stop-color="#9f3655"/>
              </radialGradient>
              <path id="xmIce" d="M0 0V-17M-5-13L0-8L5-13"/>
              <g id="xmSprig">
                <path d="M0 0Q31 2 62 -18" stroke="#176577" stroke-width="2" fill="none"/>
                <path id="xmLeaf" fill="#349499" d="M0 0Q0 -11 16 -14Q15 -2 0 0"/>
                <use href="#xmLeaf" transform="translate(11 0) rotate(-16)"/>
                <use href="#xmLeaf" transform="translate(20 -1) rotate(63)" fill-opacity=".9"/>
                <use href="#xmLeaf" transform="translate(25 -3) rotate(-18)"/>
                <use href="#xmLeaf" transform="translate(33 -5) rotate(58)" fill-opacity=".8"/>
                <use href="#xmLeaf" transform="translate(40 -8) rotate(-26) scale(.86)"/>
                <use href="#xmLeaf" transform="translate(49 -12) rotate(13) scale(.88)"/>
                <g fill="#e87065" stroke="#ffe3b9" stroke-width=".9"><circle cx="27" cy="-3" r="4.2"/><circle cx="22" cy="-9" r="3.6"/></g>
              </g>
            </defs>
            <path d="M2 110L176 211H184L358 110V295Q358 302 350 302H10Q2 302 2 295Z"
              fill="url(#xmWing)" stroke="#fafff7" stroke-width="2" stroke-linejoin="round"/>
            <path d="M4 119L169 214M356 119L191 214" fill="none" stroke="#76aec4" stroke-dasharray="4 3"/>
            <path d="M2 292L156 189Q180 176 204 189L358 292Q358 302 350 302H10Q2 302 2 292Z"
              fill="url(#xmPaper)" stroke="#ecffff" stroke-width="1.6"/>
            <path d="M13 294L160 196Q180 184 200 196L347 294Z" stroke="#b89d61" stroke-width="1.2" fill="none"/>
            <g transform="translate(180 197)">
              <use href="#xmSprig" transform="translate(14 4) rotate(42)"/>
              <use href="#xmSprig" transform="scale(-1 1) translate(14 4) rotate(42)"/>
              <circle cy="3" r="29" fill="#002649" opacity=".18"/>
              <circle r="29" fill="url(#xmSeal)" stroke="#ffb998" stroke-width="1.6"/>
              <circle r="23" fill="none" stroke="#ffe6ac" stroke-width="1.25"/>
              <g fill="none" stroke="#fff4cf" stroke-width="1.8" stroke-linecap="round">
                <use href="#xmIce"/><use href="#xmIce" transform="rotate(60)"/><use href="#xmIce" transform="rotate(120)"/>
                <use href="#xmIce" transform="rotate(180)"/><use href="#xmIce" transform="rotate(240)"/><use href="#xmIce" transform="rotate(300)"/>
              </g>
              <circle r="3.8" fill="#fffde4"/>
            </g>
            <g fill="none" stroke="#4e95ac" stroke-linecap="round" stroke-width="1.5">
              <path d="M120 268q10 5 20 0t20 0t20 0t20 0t20 0t20 0M150 276q10 -5 20 0t20 0t20 0"/>
              <path d="M158 261q-1 -6 -6 -6q4 -2 8 1q0 -6 4 -7l-1 7Q176 238 184 241Q187 237 195 238L193 242Q202 243 204 249Q213 249 210 252Q198 258 190 254Q187 258 182 258L184 253Q169 252 158 261Z" fill="#89c7d8"/>
              <circle cx="199" cy="249" r=".8"/>
            </g>
          </svg>
        </span>
        <span class="magnify"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>${window.blueText.html('christmas.zoom')}</span>
      </button>
      <button type="button" class="action" id="xmasDraw" autofocus>${window.blueText.html('christmas.draw')} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      <button type="button" class="action" id="xmasKeep" hidden>${window.blueText.html('christmas.keep')}</button>
    </div>
    <button type="button" id="xmasClose" aria-label="收起圣诞贺卡">×</button>`;
  document.body.append(box);
  const draw = box.querySelector('#xmasDraw'), keep = box.querySelector('#xmasKeep');
  const photo = box.querySelector('#xmasPhoto'), close = box.querySelector('#xmasClose');
  const title = box.querySelector('h2 span'), img = photo.querySelector('img');
  const snow = box.querySelector('.snow');
  for (let i = 0; i < 42; ++i) {
    const flake = document.createElement('i');
    const duration = 10 + (i * 17) % 13;
    const y = (i * 31) % 100;
    flake.style.cssText = `left:${(i * 61.8 + 13) % 100}%;--y:${y}%;--size:${1 + i % 4}px;animation-duration:${duration}s;animation-delay:${-duration * y / 100}s`;
    if (i % 7 === 1) flake.textContent = '❄';
    snow.append(flake);
  }

  function zoom(on) {
    box.removeAttribute('data-opening');
    box.toggleAttribute('data-zoom', on);
    close.setAttribute('aria-label', on ? '退出放大' : '收起圣诞贺卡');
    photo.setAttribute('aria-label', on ? '缩小贺卡' : '放大看贺卡');
    photo.focus({preventScroll:true});
  }
  function reveal() {
    if (!box.open || !box.hasAttribute('data-drawing')) return;
    box.removeAttribute('data-drawing');
    box.setAttribute('data-opened', '');
    box.setAttribute('data-opening', '');
    title.textContent = window.blueText('christmas.reveal');
    draw.hidden = true;
    keep.hidden = false;
    photo.setAttribute('aria-label', '放大看贺卡');
    keep.focus({preventScroll:true});
    window.foundXmas?.();
  }
  function pull() {
    if (box.hasAttribute('data-drawing')) return;
    box.setAttribute('data-drawing', '');
    if (img.complete && img.naturalWidth) return reveal();
    if (img.complete) img.src = 'assets/christmas.webp';
    title.textContent = window.blueText('christmas.loading');
  }
  img.onload = reveal;
  img.onanimationend = () => box.removeAttribute('data-opening');
  img.onerror = () => {
    if (!box.hasAttribute('data-drawing')) return;
    box.removeAttribute('data-drawing');
    title.textContent = '没能读到贺卡，请再试一次。';
  };
  draw.onclick = pull;
  photo.onclick = () => box.hasAttribute('data-opened') ? zoom(!box.hasAttribute('data-zoom')) : pull();
  keep.onclick = () => box.close();
  close.onclick = () => box.hasAttribute('data-zoom') ? zoom(false) : box.close();
  box.oncancel = event => {
    if (box.hasAttribute('data-zoom')) {
      event.preventDefault();
      zoom(false);
    }
  };
  window.openXmas = () => {
    if (box.open) return;
    window.pauseVoyage?.();
    box.removeAttribute('data-drawing');
    box.removeAttribute('data-opened');
    box.removeAttribute('data-opening');
    box.removeAttribute('data-zoom');
    title.textContent = window.blueText('christmas.snow');
    draw.hidden = false;
    keep.hidden = true;
    close.setAttribute('aria-label', '收起圣诞贺卡');
    photo.setAttribute('aria-label', '从信封里抽出贺卡');
    if (!img.src) img.src = 'assets/christmas.webp';
    box.showModal();
  };
})();
