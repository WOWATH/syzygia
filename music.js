(() => {
  'use strict';

  const effects = document.getElementById('soundToggle');
  if (!effects || document.getElementById('musicToggle')) return;
  const setting = 'blue-letters-music-v1';
  const bookmark = 'blue-letters-music-time-v1';
  const level = .18;
  const audio = document.createElement('audio');
  audio.id = 'blueMusic';
  audio.hidden = true;
  audio.loop = true;
  audio.preload = 'none';
  audio.setAttribute('playsinline','');
  audio.volume = level;
  audio.src = 'assets/sea-breeze.mp3';
  document.body.append(audio);

  const button = document.createElement('button');
  button.id = 'musicToggle';
  button.type = 'button';
  button.setAttribute('aria-label','背景音乐');
  button.setAttribute('aria-keyshortcuts','B');
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M8.5 17.2V6l11-2.6v11.1M8.5 9.4l11-2.6"/>' +
    '<g fill="currentColor"><ellipse cx="5.7" cy="17.8" rx="2.9" ry="2.2" transform="rotate(-18 5.7 17.8)"/>' +
    '<ellipse cx="16.7" cy="15.1" rx="2.9" ry="2.2" transform="rotate(-18 16.7 15.1)"/></g>' +
    '<path class="musicOff" d="M3 3l18 18"/></svg>';
  effects.after(button);
  // The effects control moves into the modal bar while opening a pack.
  const pack = document.getElementById('packDialog');
  if (pack) new MutationObserver(() => {
    if (effects.nextElementSibling !== button) effects.after(button);
  }).observe(pack,{attributes:true,attributeFilter:['open']});

  let enabled = true, active = false, pending = false, sleeping = false;
  let seek = 0, previousSave = 0, revision = 0;
  function readPreference() {
    try { enabled = localStorage.getItem(setting) !== 'off'; } catch {}
  }
  function save(continuing) {
    const time = seek || audio.currentTime;
    if (!Number.isFinite(time)) return;
    try {
      sessionStorage.setItem(bookmark,JSON.stringify({time,continuing,at:Date.now()}));
    } catch {}
    previousSave = Date.now();
  }
  function restore() {
    try {
      const state = JSON.parse(sessionStorage.getItem(bookmark));
      if (state && Number.isFinite(state.time) && state.time >= 0) {
        seek = state.time;
        return state.continuing && Date.now() - state.at < 120000;
      }
    } catch {}
    return false;
  }
  function applySeek() {
    if (seek && Number.isFinite(audio.duration) && audio.duration > 0) {
      try { audio.currentTime = seek % audio.duration; seek = 0; } catch {}
    }
  }
  function paint() {
    const playing = enabled && (pending || (!audio.paused && !audio.ended));
    button.setAttribute('aria-pressed',String(playing));
    button.title = (playing ? '暂停' : '播放') + '背景音乐《海风与你》（B）';
  }
  function stop(continuing) {
    revision++;
    pending = false;
    save(continuing);
    audio.pause();
    paint();
  }
  function start() {
    if (!enabled || document.hidden || pending || !audio.paused) return;
    const id = ++revision;
    pending = true;
    if (audio.error) audio.load();
    applySeek();
    paint();
    // Call play inside the trusted input handler. On a fresh page the browser
    // can decline an automatic continuation, so keep the next gesture usable.
    function settled() {
      if (revision !== id) return;
      pending = false;
      paint();
    }
    try { Promise.resolve(audio.play()).then(settled,settled); }
    catch { settled(); }
  }
  function toggle() {
    enabled = button.getAttribute('aria-pressed') !== 'true';
    try { localStorage.setItem(setting,enabled ? 'on' : 'off'); } catch {}
    active = true;
    if (enabled) start();
    else stop(false);
  }
  button.addEventListener('click',event => {
    if (event.isTrusted) toggle();
  });
  function gesture(event) {
    if (!event.isTrusted || document.hidden) return;
    if (event.type === 'keydown') {
      if (event.repeat || event.metaKey || event.altKey || event.ctrlKey ||
          ['Shift','Control','Alt','Meta','Escape'].includes(event.key) ||
          event.target.closest?.('input,textarea,select,[contenteditable]')) return;
      if (event.code === 'KeyM') return;
      if (event.code === 'KeyB') { toggle(); return; }
    } else if (event.button > 0) return;
    if (event.target.closest?.('#musicToggle,#soundToggle') &&
        (event.type !== 'keydown' || event.key === 'Enter' || event.key === ' ')) return;
    active = true;
    start();
  }
  for (const kind of ['pointerdown','touchend','click','keydown'])
    document.addEventListener(kind,gesture,{capture:true,passive:true});

  audio.addEventListener('loadedmetadata',applySeek);
  audio.addEventListener('playing',paint);
  audio.addEventListener('pause',paint);
  audio.addEventListener('timeupdate',() => {
    if (!audio.paused && Date.now() - previousSave >= 2000) save(true);
  });
  function sleep() {
    if (sleeping) return;
    sleeping = true;
    if (pending || !audio.paused) stop(true);
  }
  function wake(fromCache = false) {
    if (document.hidden) return;
    sleeping = false;
    readPreference();
    if (fromCache) {
      active = restore() || active;
      applySeek();
    }
    if (active && enabled) start();
    paint();
  }
  document.addEventListener('visibilitychange',() => document.hidden ? sleep() : wake());
  window.addEventListener('pagehide',sleep);
  window.addEventListener('pageshow',e => { if (e.persisted) wake(true); });
  window.addEventListener('storage',e => {
    if (e.key !== setting) return;
    readPreference();
    if (!enabled) stop(false);
    else if (active) start();
  });
  readPreference();
  active = restore();
  paint();
  if (active) start();
})();
