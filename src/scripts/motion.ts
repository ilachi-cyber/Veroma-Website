// Veroma motion engine. Everything here is progressive: without it, the site is complete and readable.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global { interface Window { __veromaMotion?: boolean } }
window.__veromaMotion = true;
gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine) and (min-width: 901px)').matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

/* Intro: the tagline, once per visit */
function intro(): Promise<void> {
  if (!root.classList.contains('introOn')) return Promise.resolve();
  return new Promise((done) => {
    const finish = () => { root.classList.remove('introOn'); done(); };
    const tl = gsap.timeline({ onComplete: finish });
    tl.to('.introWords span', { opacity: 1, y: 0, stagger: 0.24, duration: 0.55, ease: 'power3.out' })
      .to('.introBar i', { scaleX: 1, duration: 1.15, ease: 'power2.inOut' }, 0)
      .to('.intro', { clipPath: 'inset(0 0 100% 0)', duration: 0.85, ease: 'power4.inOut' }, '+=0.12');
    $('.introSkip')?.addEventListener('click', () => tl.progress(1));
    setTimeout(() => { if (root.classList.contains('introOn')) tl.progress(1); }, 4500);
  });
}

/* Cursor: a dot and a ring that grows over links and says View over work */
function cursor() {
  if (!fine || calm) return;
  const dot = $('.cursor'), ring = $('.cursorRing'), label = $('.cursorRing span');
  if (!dot || !ring || !label) return;
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    root.classList.add('cursorOn');
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as Element).closest('[data-cursor], a, button, label, summary');
    const text = t?.getAttribute('data-cursor');
    ring.classList.toggle('label', !!text);
    ring.classList.toggle('hover', !!t && !text);
    label.textContent = text ?? '';
  });
  document.addEventListener('pointerleave', () => root.classList.remove('cursorOn'));
}

/* Masthead: clear over the hero, solid once scrolled, out of the way when reading down */
function masthead() {
  const mast = $('[data-mast]');
  const btn = $('[data-menu-btn]'), menu = $('[data-menu]'), lbl = $('[data-menu-label]');
  if (!mast) return;
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    mast.classList.toggle('solid', y > 40);
    if (!root.classList.contains('menuOpen')) mast.classList.toggle('hide', y > 400 && y > last + 2);
    if (y < last - 2) mast.classList.remove('hide');
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    root.classList.toggle('menuOpen', open);
    btn.setAttribute('aria-expanded', String(open));
    if (lbl) lbl.textContent = open ? 'Close' : 'Menu';
    mast.classList.remove('hide');
    if (open) {
      $('a', menu)?.focus({ preventScroll: true });
      if (!calm) gsap.fromTo($$('.menuLink', menu), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.8, ease: 'expo.out', delay: 0.25 });
    }
  };
  btn.addEventListener('click', () => set(!root.classList.contains('menuOpen')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menuOpen')) { set(false); btn.focus(); } });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
}

/* Reveals: split lines rise, blocks fade up */
function reveals(heroReady: Promise<void>) {
  if (calm) return;
  const lines = (el: Element) => $$('.ln > span', el);
  $$('.split').forEach((el) => {
    const inHero = !!el.closest('.hero, .pageHero');
    const play = () => gsap.to(lines(el), { y: 0, duration: 1.25, stagger: 0.09, ease: 'expo.out' });
    if (inHero) heroReady.then(() => play());
    else ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
  });
  $$('[data-reveal]').forEach((el) => {
    const inHero = !!el.closest('.hero, .pageHero');
    const delay = Number(el.dataset.reveal || 0);
    const play = () => gsap.to(el, { opacity: 1, y: 0, duration: 1.2, delay, ease: 'expo.out' });
    if (inHero) heroReady.then(() => gsap.delayedCall(0.35, play));
    else ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: play });
  });
}

/* Marquee: always moving, speeds up and turns with the scroll */
function marquee() {
  $$('.marqueeTrack').forEach((track) => {
    if (calm) return;
    const loop = gsap.to(track, { xPercent: -50, repeat: -1, duration: 34, ease: 'none' });
    let dir = 1;
    ScrollTrigger.create({
      trigger: track, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        dir = self.direction;
        const v = Math.min(Math.abs(self.getVelocity()) / 300, 5);
        gsap.to(loop, { timeScale: dir * (1 + v), duration: 0.3, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3, overwrite: false });
      },
    });
  });
}

/* Manifesto: each word lights up as you read down */
function manifesto() {
  $$('.manifesto .words').forEach((el) => {
    if (calm) return;
    gsap.to($$('.w', el), {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
    });
  });
}

/* Pillars: three full screen panels that slide sideways on desktop */
function pillars() {
  const wrap = $('.pillarsWrap'), track = $('.pillarsTrack'), bar = $('.pillarsProgress i');
  if (!wrap || !track) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
    wrap.classList.add('hz');
    const dist = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: wrap, pin: true, scrub: 0.8, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true,
        onUpdate: (self) => { if (bar) gsap.set(bar, { scaleX: self.progress }); },
      },
    });
    $$('.panelWord', wrap).forEach((w) => {
      gsap.fromTo(w, { xPercent: 18 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: w.closest('.panel'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
    return () => { wrap.classList.remove('hz'); gsap.set(track, { clearProps: 'transform' }); };
  });
  mm.add('(max-width: 999px) and (prefers-reduced-motion: no-preference)', () => {
    $$('.panelWord', wrap).forEach((w) => {
      gsap.fromTo(w, { xPercent: 12 }, { xPercent: -4, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
}

/* Work cards: tilt towards the pointer, glow follows it */
function tilt() {
  if (!fine || calm) return;
  $$('.card').forEach((card) => {
    const face = $('.frame, .cover', card);
    if (!face) return;
    gsap.set(face, { transformPerspective: 1200 });
    card.addEventListener('pointermove', (e) => {
      const b = face.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      gsap.to(face, { rotateY: (x - 0.5) * 9, rotateX: (0.5 - y) * 7, duration: 0.6, ease: 'power3.out' });
      face.style.setProperty('--gx', `${x * 100}%`);
      face.style.setProperty('--gy', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => gsap.to(face, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'elastic.out(1, 0.6)' }));
  });
  // Parallax on staggered cards
  $$('[data-drift]').forEach((el) => {
    gsap.fromTo(el, { y: Number(el.dataset.drift) }, { y: -Number(el.dataset.drift), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* Orbit: the Operating System. Click a step, or let it turn */
function orbit() {
  $$('[data-orbit]').forEach((wrap) => {
    const nodes = $$<HTMLButtonElement>('.node', wrap);
    const cards = $$('.stepCard', wrap);
    const dots = $$('.stepDots i', wrap);
    let i = 0, auto = !calm, timer = 0;
    const set = (n: number, focus = false) => {
      i = (n + nodes.length) % nodes.length;
      nodes.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      cards.forEach((c, k) => c.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k <= i));
      const card = cards[i];
      if (card && !calm) gsap.fromTo($$('.reveal', card), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.8, ease: 'expo.out' });
      if (focus) nodes[i].focus();
    };
    const stopAuto = () => { auto = false; window.clearInterval(timer); };
    nodes.forEach((b, k) => {
      b.addEventListener('click', () => { stopAuto(); set(k); });
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stopAuto(); set(i + 1, true); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stopAuto(); set(i - 1, true); }
      });
    });
    wrap.classList.add('live');
    set(0);
    if (!auto) return;
    new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting && auto) timer = window.setInterval(() => set(i + 1), 3600);
    }, { threshold: 0.4 }).observe(wrap);
  });
}

/* Floating preview for list rows on desktop */
function peek() {
  const box = $('.peek');
  if (!box || !fine || calm) return;
  const px = gsap.quickTo(box, 'x', { duration: 0.5, ease: 'power3' }), py = gsap.quickTo(box, 'y', { duration: 0.5, ease: 'power3' });
  const slot = $('[data-peek-slot]', box);
  $$('[data-peek]').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      const tpl = document.getElementById(row.dataset.peek!) as HTMLTemplateElement | null;
      if (tpl && slot) { slot.replaceChildren(tpl.content.cloneNode(true)); box.classList.add('on'); }
    });
    row.addEventListener('pointerleave', () => box.classList.remove('on'));
  });
  window.addEventListener('pointermove', (e) => { px(e.clientX + 200); py(e.clientY); }, { passive: true });
}

/* Sticky question list highlights the section being read */
function qNav() {
  const links = $$<HTMLAnchorElement>('.qNav a');
  if (!links.length) return;
  links.forEach((a) => {
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    ScrollTrigger.create({ trigger: target, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => { if (s.isActive) links.forEach((l) => l.classList.toggle('on', l === a)); } });
  });
}

/* Count lines: hero scroll cue fades as you leave */
function heroExit() {
  const hero = $('.hero');
  if (!hero || calm) return;
  const inner = $('.heroIn', hero);
  if (inner) gsap.to(inner, { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
}

const heroReady = intro();
cursor();
masthead();
reveals(heroReady);
marquee();
manifesto();
pillars();
tilt();
orbit();
peek();
qNav();
heroExit();
window.addEventListener('load', () => ScrollTrigger.refresh());
