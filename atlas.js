(() => {
  'use strict';

  const compass = `<svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <circle cx="22" cy="22" r="20.5" fill="#0c3855" stroke="#f7dc9b"/>
    <circle cx="22" cy="22" r="17.2" stroke="#8de2df" stroke-width=".8"/>
    <path d="M22 5v4m0 26v4M5 22h4m26 0h4" stroke="#ffe7a8" stroke-width="1.6"/>
    <circle cx="22" cy="22" r="15" stroke="#bfe9db" stroke-dasharray=".6 5.29" stroke-width="1.6"/>
    <path d="M11 14l11 5 11 11-11-5z" fill="#58b7bf"/>
    <path d="M33 30l-14-8-8-8 14 8z" fill="#c5f8ed"/>
    <path d="M31 9l-5 16-13 10 5-16z" fill="#fff6d1"/>
    <path d="M31 9l-9 13-4-3z" fill="#ffc067"/>
    <path d="M31 9l-5 16-4-3z" fill="#ffde8d"/>
    <path d="M13 35l5-16 4 3z" fill="#83d2d9"/>
    <circle cx="22" cy="22" r="2.5" fill="#123a57" stroke="#ffedbd" stroke-width="1.25"/>
  </svg>`;
  const icons = {
    locked: '<rect x="4" y="8.5" width="12" height="9" rx="2"/><path d="M6.6 8.5V6a3.4 3.4 0 1 1 6.8 0v2.5M10 12v2"/>',
    current: '<path d="M16.5 8.2c0 4.5-6.5 10-6.5 10s-6.5-5.5-6.5-10a6.5 6.5 0 1 1 13 0Z"/><circle cx="10" cy="8.2" r="2.2"/>',
    next: '<path d="M2.5 10h14M11 4l6 6-6 6"/>',
    visited: '<path d="M3 10.5l4.4 4.3L17 5"/>'
  };
  const labels = {
    locked:window.blueText('atlas.locked'), current:window.blueText('atlas.current'),
    next:window.blueText('atlas.next'), visited:window.blueText('atlas.visited')
  };

  window.createAtlas = ({ names, images, go, pause }) => {
    const title = document.getElementById('headline');
    const nav = document.querySelector('#ocean nav');
    const heading = document.createElement('div');
    heading.className = 'atlasHeading';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.id = 'atlasBtn';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'atlas');
    trigger.setAttribute('aria-label', '打开场景图鉴');
    trigger.title = window.blueText('atlas.title');
    trigger.innerHTML = compass;
    title.before(heading);
    heading.append(title, trigger);

    const dialog = document.createElement('dialog');
    dialog.id = 'atlas';
    dialog.setAttribute('aria-labelledby', 'atlasTitle');
    dialog.setAttribute('aria-describedby', 'atlasHint');
    dialog.innerHTML = `
      <div class="atHead">
        <h2 id="atlasTitle">${compass}${window.blueText.html('atlas.title')}</h2>
        <p id="atlasHint"></p>
        <button class="atClose" type="button" aria-label="关闭场景图鉴" autofocus>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16"/></svg>
        </button>
      </div>
      <div class="atView" tabindex="0" role="region" aria-label="全部场景">
        <ol></ol>
      </div>`;
    document.body.append(dialog);
    const list = dialog.querySelector('ol');
    const hint = dialog.querySelector('#atlasHint');
    const view = dialog.querySelector('.atView');
    const last = names.length - 1;
    const cards = [];
    let here = 0, unlocked = 0;

    // Keep the original type scale unless a long stop name would reach the navigation.
    let frame;
    function fit() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        heading.classList.remove('atNarrow');
        if (trigger.hidden) return;
        const t = title.getBoundingClientRect();
        const b = trigger.getBoundingClientRect();
        if (!t.width || !b.width) return;
        const middle = (t.left + b.right) / 2;
        let half = Math.min(middle, innerWidth - middle) - 9;
        for (const child of nav?.children || []) {
          const r = child.getBoundingClientRect();
          if (!r.width || r.top >= Math.max(t.bottom,b.bottom) || r.bottom <= Math.min(t.top,b.top)) continue;
          half = Math.min(half, Math.max(middle - r.right, r.left - middle) - 8);
        }
        const room = 2 * half - (b.right - t.right);
        if (room >= t.width) return;
        const size = parseFloat(getComputedStyle(title).fontSize);
        heading.style.setProperty('--at-fit', Math.max(15, Math.floor(size * room / t.width)) + 'px');
        heading.classList.add('atNarrow');
      });
    }
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    new MutationObserver(fit).observe(title,{childList:true});

    function populate() {
      const fragment = document.createDocumentFragment();
      names.forEach((name, i) => {
        const li = document.createElement('li');
        const card = document.createElement('button');
        card.type = 'button';
        card.dataset.stop = i;
        card.innerHTML = `
          <span class="atWindow"><img alt="" draggable="false" decoding="async">
            <span class="atMark" aria-hidden="true"></span>
          </span>
          <span class="atCaption"><span class="atNumber"></span><span class="atName"></span></span>`;
        const thumbnail = card.querySelector('img');
        thumbnail.loading = 'lazy';
        window.journey.photo(thumbnail, images[i]);
        card.querySelector('.atNumber').textContent = i ? String(i).padStart(2,'0') : window.blueText('atlas.start');
        card.querySelector('.atName').textContent = name;
        li.append(card);
        fragment.append(li);
        cards.push(card);
      });
      list.append(fragment);
    }

    function render() {
      if (!cards.length) populate();
      hint.textContent = location.hash==='#journey' && unlocked===last ?
        window.blueText('atlas.preview') : window.blueText('atlas.progress',{n:unlocked,total:last}) +
        (unlocked < last - 1 ? '　·　'+window.blueText('atlas.unlock') : '');
      cards.forEach((card, i) => {
        const status = i === here ? 'current' : i <= unlocked ? 'visited' : i === unlocked + 1 ? 'next' : 'locked';
        if (card.dataset.state === status) return;
        card.dataset.state = status;
        card.disabled = status === 'locked';
        if (status === 'current') card.setAttribute('aria-current', 'location');
        else card.removeAttribute('aria-current');
        const label = (i ? window.blueText('atlas.stop',{n:i}) : window.blueText('atlas.start')) + '，' + names[i] + '，' + labels[status];
        card.setAttribute('aria-label', label);
        card.title = label;
        const mark = card.querySelector('.atMark');
        mark.innerHTML = `<svg viewBox="0 0 20 20">${icons[status]}</svg>`;
        if (status === 'current' || status === 'next') mark.append(labels[status]);
      });
    }

    trigger.onclick = () => {
      pause();
      render();
      dialog.showModal();
      view.scrollTop = 0;
      cards[here].focus({preventScroll:true});
      cards[here].scrollIntoView({block:'nearest',inline:'nearest'});
    };
    dialog.querySelector('.atClose').onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
    list.addEventListener('click', event => {
      const card = event.target.closest('button[data-stop]');
      if (!card || card.disabled || !dialog.open) return;
      const n = Number(card.dataset.stop);
      dialog.close();
      go(n);
    });
    list.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const current = Number(event.target.dataset.stop);
      const columns = getComputedStyle(list).gridTemplateColumns.split(' ').length;
      const step = {ArrowUp:-columns,ArrowDown:columns,ArrowLeft:-1,ArrowRight:1};
      const end = Math.min(unlocked + 1, last);
      let n;
      if (event.key === 'Home') n = 0;
      else if (event.key === 'End') n = end;
      else if (step[event.key]) n = current + step[event.key];
      else return;
      event.preventDefault();
      cards[Math.max(0,Math.min(n,end))].focus();
    });

    return (seen, count, finished) => {
      here = seen;
      unlocked = count;
      trigger.hidden = Boolean(finished);
      if (finished && dialog.open) dialog.close();
      if (dialog.open) render();
      fit();
    };
  };
})();
