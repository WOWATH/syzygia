(() => {
  'use strict';

  const panel = document.createElement('dialog');
  panel.id = 'exhibit';
  panel.setAttribute('aria-labelledby', 'exhibitTitle');
  panel.setAttribute('aria-describedby', 'exhibitTally');
  panel.innerHTML = `
    <div class="exHead">
      <h2 id="exhibitTitle">${window.blueText.html('global.gallery')}</h2>
      <p id="exhibitTally">${window.blueText.html('pack.collected')} <b></b><span> / </span><em></em></p>
      <button class="exClose" type="button" autofocus aria-label="关闭画切展柜">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>
      </button>
    </div>
    <div class="exScroll" role="region" aria-label="画切收藏" tabindex="0">
      <ol class="exShelves"></ol>
    </div>`;
  const find = selector => panel.querySelector(selector);
  const scroller = find('.exScroll');
  const shelves = find('.exShelves');
  const close = find('.exClose');
  let previous = 0;
  let pick = null;

  close.onclick = () => panel.close();
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) panel.close();
  });

  function entry(story, index, collected) {
    const slot = document.createElement('li');
    const card = document.createElement(collected ? 'button' : 'div');
    const number = String(index).padStart(2, '0');
    const wide = collected && [7, 9, 10].includes(index);
    card.className = 'exItem' + (collected ? '' : ' exLocked');
    card.innerHTML = `
      <span class="exStage" aria-hidden="true">
        <span class="exPrint"><img alt="" draggable="false"></span>
      </span>
      <span class="exLabel"><span class="exNumber"></span><span class="exName"></span></span>`;
    const image = card.querySelector('img');
    card.querySelector('.exNumber').textContent = number;
    card.querySelector('.exName').textContent = collected ? story[1] : window.blueText('pack.locked');
    if (collected) {
      card.type = 'button';
      card.dataset.index = index;
      card.setAttribute('aria-label', '查看第' + index + '张，' + story[1]);
      card.classList.toggle('exWide', wide);
      window.journey.photo(image, 'assets/' + story[0] + '.webp');
    } else {
      image.src = 'assets/dolphin.svg';
    }
    slot.append(card);
    return slot;
  }

  shelves.addEventListener('click', event => {
    const card = event.target.closest('button[data-index]');
    if (!card || !panel.open) return;
    previous = Number(card.dataset.index);
    panel.close();
    pick(previous);
  });

  // The last shelf is centred and can have fewer pieces than the row above.
  shelves.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const buttons = [...shelves.querySelectorAll('button')];
    const here = buttons.indexOf(event.target);
    if (here < 0) return;
    let next;
    switch (event.key) {
      case 'Home': next = buttons[0]; break;
      case 'End': next = buttons[buttons.length - 1]; break;
      case 'ArrowLeft': next = buttons[here - 1]; break;
      case 'ArrowRight': next = buttons[here + 1]; break;
      case 'ArrowUp':
      case 'ArrowDown': {
        const dir = event.key === 'ArrowUp' ? -1 : 1;
        const current = buttons[here].getBoundingClientRect();
        let best = Infinity;
        for (const button of buttons) {
          const r = button.getBoundingClientRect();
          const y = (r.top - current.top) * dir;
          if (y < 1) continue;
          const distance = y + Math.abs(current.left - r.left);
          if (distance < best) {
            best = distance;
            next = button;
          }
        }
        break;
      }
      default: return;
    }
    event.preventDefault();
    next?.focus();
  });

  window.openExhibit = ({ stories, count, select }) => {
    if (!panel.isConnected) document.body.append(panel);
    const total = stories.length - 1;
    const found = Math.min(total, Math.max(0, Math.trunc(count) || 0));
    pick = select;
    find('#exhibitTally b').textContent = found;
    find('#exhibitTally em').textContent = total;
    const items = document.createDocumentFragment();
    for (let i = 1; i <= total; ++i) items.append(entry(stories[i], i, i <= found));
    shelves.replaceChildren(items);
    if (!panel.open) panel.showModal();
    const last = shelves.querySelector('[data-index="' + previous + '"]');
    if (last) {
      last.focus({ preventScroll: true });
      last.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else {
      previous = 0;
      scroller.scrollTop = 0;
      close.focus({ preventScroll: true });
    }
  };
})();
