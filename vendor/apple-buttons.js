/*! apple-buttons 1.0.0 | MIT | https://github.com/millkivey/apple-buttons */
// Buttons that answer the finger. Put class="apple-button" on a button or a link, that is all.
// One listener serves the whole page, so buttons that are added later work too.
(() => {
  if (typeof document === 'undefined' || window.AppleButtons) return;

  /* ---- how they look. :where() weighs nothing, so any rule of yours wins ---- */
  const css = `
:where(.apple-button){--tint:#2f74e6;position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;min-height:50px;padding:0 26px;border:0;border-radius:999px;background:var(--tint);box-shadow:inset 0 .5px 0 rgb(215 240 255/.85),inset 0 -.5px 0 rgb(190 225 255/.45),inset 0 1.5px 1.5px -1px rgb(170 215 255/.4),0 1px 8px rgb(0 40 120/.1);color:#fff;font:600 17px/1.2 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;cursor:pointer;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
:where(.apple-button.small){min-height:34px;padding:0 15px;font-size:15px}
:where(.apple-button.round){width:50px;padding:0}
:where(.apple-button.round.small){width:34px}
:where(.apple-button.tinted){box-shadow:none;background:color-mix(in srgb,var(--tint) 15%,transparent);color:var(--tint)}
:where(.apple-button.gray){box-shadow:none;background:rgb(120 120 128/.16);color:var(--tint)}
:where(.apple-button.glass){background:rgb(255 255 255/.28);color:#111;-webkit-backdrop-filter:blur(8px) saturate(1.8);backdrop-filter:blur(8px) saturate(1.8);box-shadow:inset .5px 1px .5px rgb(255 255 255/.8),inset -.5px -1px .5px rgb(255 255 255/.5),0 6px 22px rgb(0 0 0/.14)}
:where(.apple-button:disabled){opacity:.4;cursor:default}
:where(.apple-button:focus-visible){outline:3px solid color-mix(in srgb,var(--tint) 50%,transparent);outline-offset:3px}
.apple-button::after{content:"";position:absolute;inset:0;z-index:1;border-radius:inherit;pointer-events:none;opacity:var(--press,0);background:radial-gradient(circle 150px at var(--finger-x,50%) var(--finger-y,50%),rgb(255 255 255/.24),rgb(255 255 255/.14) 40%,rgb(255 255 255/.04) 75%,transparent)}
.apple-button:is(.tinted,.gray)::after{background:radial-gradient(circle 110px at var(--finger-x,50%) var(--finger-y,50%),rgb(255 255 255/.75),rgb(255 255 255/.2) 70%,transparent)}`;
  const sheet = document.createElement('style'); sheet.textContent = css; document.head.prepend(sheet);

  /* ---- a spring: it can be interrupted at any moment and carries on from where it is ---- */
  class Spring {
    at = 0; to = 0; speed = 0;
    /** The exact answer after `dt` seconds, so 60 Hz and 240 Hz screens show the same. `bounce`: 1 stops dead, less swings. */
    step(dt, tempo, bounce) {
      const k = bounce * tempo, w = tempo * Math.sqrt(1 - bounce * bounce), a = this.at - this.to, b = (this.speed + k * a) / w;
      const fade = Math.exp(-k * dt), c = Math.cos(w * dt), s = Math.sin(w * dt);
      this.at = this.to + fade * (a * c + b * s);
      this.speed = fade * ((b * w - a * k) * c - (a * w + b * k) * s);
    }
    get still() { return Math.abs(this.at - this.to) < 0.002 && Math.abs(this.speed) < 0.04; }
  }

  const settings = { grow: 10, lean: 8, speed: 1 };      // px on each side, px at most, 1 is as fast as it should be
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const all = new WeakMap(), held = new Map(), moving = new Set();
  let last = 0;

  const of = (el) => all.get(el) || (all.set(el, { el, press: new Spring(), x: new Spring(), y: new Spring() }), all.get(el));
  const wake = (b) => { if (!moving.size) { last = performance.now(); requestAnimationFrame(frame); } moving.add(b); };

  function down(el, id, e) {
    const b = of(el), box = el.getBoundingClientRect();
    b.box = box; b.from = e && [e.clientX, e.clientY]; b.press.to = 1; held.set(id, b);
    if (e) move(id, e); else { el.style.removeProperty('--finger-x'); el.style.removeProperty('--finger-y'); }
    wake(b);
  }
  function move(id, e) {
    const b = held.get(id); if (!b) return;
    const { x, y, width, height } = b.box, pull = (d) => settings.lean * Math.tanh(d / 90);      // the further, the less willingly
    b.el.style.setProperty('--finger-x', `${(((e.clientX - x) / width) * 100).toFixed(2)}%`); b.el.style.setProperty('--finger-y', `${(((e.clientY - y) / height) * 100).toFixed(2)}%`);
    b.x.to = pull(e.clientX - b.from[0]); b.y.to = pull(e.clientY - b.from[1]); wake(b);
  }
  function up(id) { const b = held.get(id); if (!b) return; held.delete(id); b.press.to = b.x.to = b.y.to = 0; wake(b); }

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)) * settings.speed; last = now;
    for (const b of moving) {
      const { el, press, x, y } = b, on = press.to === 1;
      for (const s of [press, x, y]) s.step(dt, on ? 20 : 15, on ? 0.7 : 0.36);      // a firm push, a loose way back
      const rest = press.still && x.still && y.still;
      if (rest) moving.delete(b);
      if (rest && !on) { for (const p of ['translate', 'scale', '--press']) el.style.removeProperty(p); continue; }
      el.style.setProperty('--press', Math.max(0, Math.min(1, press.at)).toFixed(3));
      if (calm.matches) continue;
      // it grows by the same few pixels on each side, long or short; pulled aside it gets longer and by as much lower
      const w = el.offsetWidth, grow = 1 + Math.min(0.25, (settings.grow * 2) / w) * press.at, long = 1 + (1.2 * (Math.abs(x.at) - Math.abs(y.at))) / w;
      el.style.translate = `${x.at.toFixed(2)}px ${y.at.toFixed(2)}px`; el.style.scale = `${(grow * long).toFixed(4)} ${(grow / long).toFixed(4)}`;
    }
    if (moving.size) requestAnimationFrame(frame);
  }

  const button = (e) => { const el = e.target.closest?.('.apple-button'); return el && !el.disabled && el.getAttribute('aria-disabled') !== 'true' ? el : null; };
  addEventListener('pointerdown', (e) => { const el = !e.button && button(e); if (el) down(el, e.pointerId, e); }, { passive: true });
  addEventListener('pointermove', (e) => move(e.pointerId, e), { passive: true });
  addEventListener('pointerup', (e) => up(e.pointerId)); addEventListener('pointercancel', (e) => up(e.pointerId));
  addEventListener('keydown', (e) => { if (!e.repeat && (e.key === ' ' || e.key === 'Enter')) { const el = button(e); if (el && !held.has('key')) down(el, 'key'); } });
  addEventListener('keyup', () => up('key')); addEventListener('blur', () => [...held.keys()].forEach(up));

  window.AppleButtons = settings;
})();
