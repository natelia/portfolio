/* Reveal once, the canvas state and the recording's pause control. No libraries. The script adds the .js class itself, so nothing stays hidden if it fails to load. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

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

  /* 3. A loop that can pause: still until seen, still under reduced motion and off-screen, still on hover and focus, and a visible control. */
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
})();
