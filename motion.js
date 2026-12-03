/* Reveal once, the canvas state and the recording's pause control. No libraries. The script adds the .js class itself, so nothing stays hidden if it fails to load. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  /* 0. Lines that rise: each marked element, and each cell of the facts, gets its text wrapped in a mask, so it can rise into place on the same reveal. */
  const mask = (el) => { el.innerHTML = '<span class="rise"><span class="rise__in">' + el.innerHTML + '</span></span>'; };
  for (const el of document.querySelectorAll('[data-rise]')) { mask(el); el.classList.add('rise-only'); }
  for (const cell of document.querySelectorAll('.facts dl dt, .facts dl dd')) mask(cell);

  /* 1. One reveal: each marked block arrives once, when a tenth of the viewport is past its top. */
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  for (const el of document.querySelectorAll('[data-reveal]')) reveal.observe(el);

  /* 2. The canvas: paper by default, the indigo tint while the work chapter fills the middle of the screen, its five facts included, so they keep the chapter's canvas until the ink band takes over. A threshold, never a scrub. */
  const track = document.querySelector('[data-scene-track]');
  if (track) {
    const chapter = track.closest('.case') || track;
    const scene = new IntersectionObserver((entries) => {
      const on = entries.some((entry) => entry.isIntersecting);
      if (on) document.body.dataset.scene = 'case';
      else delete document.body.dataset.scene;
    }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });
    scene.observe(chapter);
  }

  /* 3. Figures that count: from zero to the number already in the markup, once, when the figure is mostly on screen, and blank until then. The markup keeps the final value, so the page is right without the script and under reduced motion. */
  if (!reduce) {
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const count = new IntersectionObserver((entries, io) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const el = entry.target;
        const target = Number(el.dataset.count);
        if (!Number.isFinite(target) || target <= 0) continue;
        el.classList.add('is-counting');
        const start = performance.now();
        const step = (now) => {
          const k = Math.min(1, (now - start) / 1400);
          el.textContent = k < 1 ? String(Math.round(target * easeOut(k))) : String(target);
          if (k < 1) requestAnimationFrame(step);
        };
        el.textContent = '0';
        requestAnimationFrame(step);
      }
    }, { threshold: 0.6 });
    for (const el of document.querySelectorAll('[data-count]')) count.observe(el);
  }

  /* 4. A loop that can pause: still until seen, still under reduced motion and off-screen, still on hover and focus, and a visible control. */
  for (const el of document.querySelectorAll('[data-loop]')) {
    const btn = el.querySelector('[data-loop-toggle]');
    if (!btn) continue;
    const state = { seen: false, hover: false, focus: false, held: reduce };
    const sync = () => {
      const run = state.seen && !state.hover && !state.focus && !state.held;
      el.classList.toggle('is-running', run);
      for (const video of el.querySelectorAll('video')) {
        if (run && video.paused) video.play().catch(() => {});
        if (!run && !video.paused) video.pause();
      }
      btn.textContent = state.held ? 'Play' : 'Pause';
      btn.setAttribute('aria-pressed', String(state.held));
    };
    btn.addEventListener('click', () => { state.held = !state.held; sync(); });
    for (const [type, key, value] of [['pointerenter', 'hover', true], ['pointerleave', 'hover', false], ['focusin', 'focus', true], ['focusout', 'focus', false]]) {
      el.addEventListener(type, () => { state[key] = value; sync(); });
    }
    new IntersectionObserver((entries) => { state.seen = entries[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(el);
    sync();
  }

  /* 5. The phone's slider: two buttons move it a screen at a time, and its line fills with the scroll. Native scrolling and snapping do the rest, so the screens still change without the script. */
  for (const el of document.querySelectorAll('[data-slides]')) {
    const stage = el.closest('.case__stage');
    const line = stage && stage.querySelector('.case__progress span');
    const prev = stage && stage.querySelector('[data-slide-prev]');
    const next = stage && stage.querySelector('[data-slide-next]');
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
      if (line) line.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (prev) prev.setAttribute('aria-disabled', String(el.scrollLeft <= 1));
      if (next) next.setAttribute('aria-disabled', String(el.scrollLeft >= max - 1));
    };
    const move = (dir) => el.scrollBy({ left: dir * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    if (prev) prev.addEventListener('click', () => move(-1));
    if (next) next.addEventListener('click', () => move(1));
    el.addEventListener('scroll', sync, { passive: true });
    sync();
  }
})();
