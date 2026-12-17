import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { LETTERS, ALL_PETALS } from './data.js';
import { Bouquet, Rosette } from './Bouquet.jsx';
import { PetalField } from './petals.js';
import { UNITS, INTRO_END, SEG, letterAt } from './scroll.js';

gsap.registerPlugin(ScrollTrigger);

const REDUCED = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const INTRO_INK = '#1E1B18';
const FINALE_INK = '#1B1714';

const Arrow = () => (
  <svg width="72" height="10" viewBox="0 0 72 10" className="transition-transform duration-500 group-hover:translate-x-2" aria-hidden="true">
    <path d="M0 5H70M64 1l6 4-6 4" stroke="currentColor" fill="none" strokeWidth="1" />
  </svg>
);

function Stamp({ n, ink }) {
  return (
    <svg viewBox="0 0 120 120" className="w-24 h-24 md:w-28 md:h-28 -rotate-12" style={{ color: ink }} aria-hidden="true">
      <defs><path id="stamp-ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeOpacity=".45" strokeDasharray="2 3" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeOpacity=".45" />
      <text fontFamily="DM Mono, monospace" fontSize="8.2" letterSpacing="3" fill="currentColor" fillOpacity=".6">
        <textPath href="#stamp-ring">PETAL &amp; POST · SENT WITH FEELING · PAR AVION ·</textPath>
      </text>
      <text x="60" y="58" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="18" fill="currentColor" fillOpacity=".75">Nº {n}</text>
      <text x="60" y="74" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="6" letterSpacing="2" fill="currentColor" fillOpacity=".55">POSTAGE PAID</text>
    </svg>
  );
}

function Letter({ L, i, refCb, onShake }) {
  const [cardOpen, setCardOpen] = useState(false);
  return (
    <div ref={refCb} className="absolute inset-0 invisible" style={{ color: L.ink }}>
      <div aria-hidden="true" className="q-wm absolute inset-x-0 top-[34%] md:top-1/2 md:-translate-y-1/2 text-center font-display italic whitespace-nowrap leading-none pointer-events-none select-none"
        style={{ fontSize: 'clamp(7rem, 24vw, 26rem)' }}>
        <span className="opacity-[0.07]">{L.watermark}</span>
      </div>

      <div className="relative h-full flex flex-col justify-start gap-3 px-6 pt-24 pb-24 md:grid md:grid-cols-[minmax(0,1.15fr)_auto_minmax(0,0.75fr)] md:items-center md:gap-6 md:px-[5vw] md:py-0">
        <div className="relative z-10">
          <p className="q-hl flex items-center gap-4 font-mono text-[11px] tracking-[0.28em] uppercase opacity-80">
            <span>Nº {L.n}</span><span className="h-px w-14 bg-current opacity-50" /><span>{L.title}</span>
          </p>
          <h2 className="mt-5 md:mt-7 font-display uppercase leading-[0.9] tracking-[-0.005em]" style={{ fontSize: 'clamp(2.9rem, 7.2vw, 8rem)' }}>
            {L.lines.map((l) => <span key={l} className="q-hl block">{l}</span>)}
            <span className="q-it block italic normal-case" style={{ color: L.accent }}>{L.italic}</span>
          </h2>
          <p className="q-side mt-4 md:mt-6 font-serif text-[15px] md:text-base opacity-75 max-w-[30ch]">{L.sub}</p>
          <a href="#builder" className="q-side group mt-5 md:mt-9 inline-flex items-center gap-4 font-mono text-[11px] tracking-[0.28em] uppercase">
            Send this letter <span className="font-display italic text-xl tracking-normal normal-case" style={{ color: L.accent }}>€{L.price}</span> <Arrow />
          </a>
        </div>

        <div className="q-bq relative mx-auto md:mx-0 md:-ml-[6vw] z-0">
          <div className="q-shake origin-[50%_95%]" style={{ filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.3))' }}>
            <Bouquet letter={L} index={i} className="h-[38svh] md:h-[62vh] w-auto aspect-[2/3]" />
          </div>
          <button type="button" onClick={() => onShake(i)}
            className="absolute left-[54%] top-[70%] w-16 h-16 md:w-20 md:h-20 rounded-full border border-current/60 font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase transition-colors hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current cursor-pointer">
            Shake
          </button>
        </div>

        <button type="button" onClick={() => setCardOpen((v) => !v)} aria-expanded={cardOpen}
          className="md:hidden self-start font-mono text-[11px] tracking-[0.28em] uppercase underline underline-offset-4">
          {cardOpen ? 'Close the card' : 'Read the card'}
        </button>

        <dl className={`${cardOpen ? 'flex' : 'hidden'} md:flex flex-col gap-6 md:gap-8 z-10 max-md:absolute max-md:inset-x-6 max-md:bottom-24 max-md:p-5 max-md:border max-md:border-current/20 md:pl-[2vw]`}
          style={{ background: cardOpen ? L.bg : undefined }}>
          {[['In the letter', L.flowers], ['Sent for', L.sentFor]].map(([k, v]) => (
            <div key={k} className="q-side">
              <dt className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">— {k}</dt>
              <dd className="mt-2 font-serif text-[15px] leading-snug max-w-[26ch]">{v}</dd>
            </div>
          ))}
          <div className="q-side">
            <dt className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">— The card reads</dt>
            <dd className="mt-2 font-serif italic text-lg leading-snug max-w-[22ch]">“{L.card}”</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function App() {
  const journey = useRef(), bg = useRef(), intro = useRef(), introFlower = useRef(), canvas = useRef(), ribbon = useRef(), bar = useRef();
  const layers = useRef([]);
  const field = useRef(null);
  const tls = useRef({});
  const activeRef = useRef(-1);
  const lenisRef = useRef(null);
  const [active, setActive] = useState(-1);
  const [inFinale, setInFinale] = useState(false);

  const q = (i, sel) => layers.current[i].querySelectorAll(sel);

  function show(i) {
    tls.current[i]?.kill();
    const L = layers.current[i];
    if (REDUCED) { tls.current[i] = gsap.fromTo(L, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }); return; }
    gsap.set(L, { autoAlpha: 1 });
    tls.current[i] = gsap.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo(q(i, '.q-wm'), { autoAlpha: 0, filter: 'blur(0px)' }, { autoAlpha: 1, duration: 1.6, ease: 'power3.out' }, 0.2)
      .fromTo(q(i, '.q-bq'), { scale: 0.85, rotate: -4, autoAlpha: 0, filter: 'blur(8px)' }, { scale: 1, rotate: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.5 }, 0.35)
      .fromTo(q(i, '.q-hl'), { yPercent: 45, autoAlpha: 0, filter: 'blur(10px)' }, { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.1, stagger: 0.03 }, 0.45)
      .fromTo(q(i, '.q-it'), { x: -90, autoAlpha: 0, filter: 'blur(6px)' }, { x: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.3, ease: 'power3.out' }, 0.6)
      .fromTo(q(i, '.q-side'), { autoAlpha: 0, y: 12, filter: 'blur(0px)' }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out' }, 0.95);
  }

  function hide(i) {
    tls.current[i]?.kill();
    const L = layers.current[i];
    if (REDUCED) { tls.current[i] = gsap.to(L, { autoAlpha: 0, duration: 0.6 }); return; }
    tls.current[i] = gsap.timeline()
      .to(q(i, '.q-bq'), { scale: 1.08, autoAlpha: 0, filter: 'blur(10px)', duration: 0.5, ease: 'power3.in' }, 0)
      .to(q(i, '.q-hl, .q-it, .q-side, .q-wm'), { autoAlpha: 0, filter: 'blur(6px)', duration: 0.4, ease: 'power3.in' }, 0)
      .set(L, { autoAlpha: 0 });
  }

  function bouquetCenter(i) {
    const r = layers.current[i].querySelector('.q-bq').getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height * 0.3];
  }

  function streak(color) {
    const paths = ribbon.current.querySelectorAll('path');
    gsap.set(paths[0], { stroke: color });
    gsap.fromTo(paths, { strokeDashoffset: 0.55 }, { strokeDashoffset: -1.05, duration: 1.5, ease: 'power3.inOut', stagger: 0.04 });
  }

  function transition(prev, next) {
    const f = field.current;
    // Measure before hide() starts blurring the old bouquet away.
    const from = prev >= 0 ? bouquetCenter(prev) : null;
    if (prev >= 0) hide(prev);
    if (next >= 0) show(next);
    gsap.to(bg.current, { backgroundColor: LETTERS[Math.max(next, 0)].bg, duration: REDUCED ? 0.6 : 1.2, ease: 'power3.inOut', overwrite: true });
    if (!f) return;
    f.drizzle(next >= 0 ? LETTERS[next].petals : null);
    if (from && next >= 0) {
      f.burst(from[0], from[1], LETTERS[prev].petals, 280);
      streak(LETTERS[next].accent);
      gsap.delayedCall(0.3, () => { if (activeRef.current === next) f.gather(...bouquetCenter(next), LETTERS[next].petals, 130); });
    } else if (prev === -1 && next === 0) {
      f.burst(innerWidth / 2, innerHeight / 2, LETTERS[0].petals, 160, 0.8);
    }
  }

  function shake(i) {
    const el = layers.current[i].querySelector('.q-shake');
    gsap.fromTo(el, { rotate: 0 }, { keyframes: { rotate: [0, -6, 5, -3.5, 2, -1, 0] }, duration: 1.1, ease: 'power2.out', overwrite: true });
    if (field.current) { const [x, y] = bouquetCenter(i); field.current.burst(x, y, LETTERS[i].petals, 60, 0.55); }
  }

  function goTo(e, hash) {
    e.preventDefault();
    const el = document.querySelector(hash);
    // Letters link lands on letter 1, just past the intro segment.
    const offset = hash === '#journey' ? ((el.offsetHeight - innerHeight) / UNITS) * INTRO_END + 2 : 0;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset, duration: 1.6 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset });
  }

  useLayoutEffect(() => {
    if (!REDUCED) field.current = new PetalField(canvas.current, { mobile: matchMedia('(max-width: 767px)').matches });
    let raf;
    if (!REDUCED) {
      const lenis = (lenisRef.current = new Lenis({ lerp: 0.085 }));
      lenis.on('scroll', ScrollTrigger.update);
      raf = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      gsap.set(layers.current, { autoAlpha: 0 });
      gsap.set(bar.current, { scaleX: 0 });
      gsap.set(ribbon.current.querySelectorAll('path'), { strokeDashoffset: 0.55 });

      ScrollTrigger.create({
        trigger: journey.current, start: 'top top', end: 'bottom bottom',
        onUpdate(self) {
          const u = self.progress * UNITS;
          const ip = Math.min(1, u / 0.9);
          gsap.set(intro.current, { autoAlpha: 1 - gsap.utils.clamp(0, 1, (ip - 0.5) / 0.5) });
          if (!REDUCED) gsap.set(introFlower.current, { scale: 1 + ip * ip * 2.6, rotate: ip * 110 });
          const next = letterAt(u);
          if (next !== activeRef.current) { const prev = activeRef.current; activeRef.current = next; transition(prev, next); setActive(next); }
          if (next >= 0 && !REDUCED) gsap.set(q(next, '.q-wm'), { xPercent: (0.5 - ((u - INTRO_END) / SEG - next)) * 24 });
          gsap.set(bar.current, { scaleX: gsap.utils.clamp(0, 1, (u - INTRO_END) / (SEG * 6)) });
        },
      });

      ScrollTrigger.create({
        trigger: '#finale', start: 'top 55%',
        onEnter: () => { field.current?.burst(innerWidth / 2, innerHeight * 0.7, ALL_PETALS, 340, 1.2); field.current?.drizzle(null); },
        onLeaveBack: () => field.current?.drizzle(LETTERS[5].petals),
      });
      ScrollTrigger.create({ trigger: '#finale', start: 'top 40px', endTrigger: 'html', end: 'bottom bottom', onToggle: (s) => setInFinale(s.isActive) });
    });

    return () => {
      ctx.revert();
      if (raf) gsap.ticker.remove(raf);
      lenisRef.current?.destroy(); lenisRef.current = null;
      field.current?.destroy(); field.current = null;
    };
  }, []);

  const L = LETTERS[Math.max(active, 0)];
  const ink = inFinale ? FINALE_INK : active < 0 ? INTRO_INK : L.ink;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 md:px-[5vw] py-6 transition-colors duration-700" style={{ color: ink }}>
        <a href="#top" onClick={(e) => goTo(e, '#top')} className="font-display italic text-2xl leading-none">Petal &amp; Post</a>
        <nav aria-label="Main" className="flex gap-4 md:gap-8 font-sans text-[13px]">
          <a className="hidden sm:inline hover:opacity-60 transition-opacity" href="#journey" onClick={(e) => goTo(e, '#journey')}>Letters</a>
          <a className="hidden sm:inline hover:opacity-60 transition-opacity" href="#finale" onClick={(e) => goTo(e, '#finale')}>Atelier</a>
          <a className="hidden md:inline hover:opacity-60 transition-opacity" href="#builder" onClick={(e) => goTo(e, '#builder')}>Write a bouquet</a>
          <a className="hidden md:inline hover:opacity-60 transition-opacity" href="#delivery" onClick={(e) => goTo(e, '#delivery')}>Delivery</a>
          <button type="button" className="hover:opacity-60 transition-opacity cursor-pointer">Bag (0)</button>
        </nav>
      </header>

      <main id="top">
        <section id="journey" ref={journey} className="journey relative" aria-label="Six letters">
          <div className="sticky top-0 h-svh overflow-hidden">
            <div ref={bg} className="absolute inset-0" style={{ background: LETTERS[0].bg }} />

            {LETTERS.map((l, i) => <Letter key={l.n} L={l} i={i} refCb={(el) => (layers.current[i] = el)} onShake={shake} />)}

            <div ref={intro} className="absolute inset-0 z-20 flex items-center justify-center bg-[#EEEAE4]" style={{ color: INTRO_INK }}>
              <div ref={introFlower}>
                <svg viewBox="-110 -110 220 220" className="spin w-[62vmin] h-[62vmin]" role="img" aria-label="A red ranunculus seen from above">
                  <Rosette s={100} c="#C0302A" rings={9} />
                </svg>
              </div>
              <div className="absolute bottom-10 inset-x-0 text-center">
                <p className="font-display italic text-3xl md:text-4xl">Every bouquet is a letter.</p>
                <p className="mt-3 font-mono text-[11px] tracking-[0.3em] uppercase opacity-60">Scroll to open the first</p>
              </div>
            </div>

            <div className="absolute left-6 md:left-[5vw] bottom-6 z-10 transition-colors duration-700" style={{ color: active < 0 ? INTRO_INK : L.ink, opacity: active < 0 ? 0 : 1 }}>
              <p className="font-display text-6xl md:text-8xl leading-none opacity-15">{L.n}</p>
              <div className="mt-2 h-px w-32 md:w-48 bg-current/20"><div ref={bar} className="h-full bg-current origin-left" /></div>
            </div>
            <div className="absolute right-6 md:right-[4vw] bottom-6 z-10 transition-opacity duration-700" style={{ opacity: active < 0 ? 0 : 1 }}>
              <Stamp n={L.n} ink={L.ink} />
            </div>
          </div>
        </section>

        <section id="finale" className="relative bg-[#F1ECE4] text-[#1B1714] pt-[20vh] pb-[12vh] overflow-hidden">
          <h2 className="text-center font-display leading-[0.92]" style={{ fontSize: 'clamp(3rem, 8vw, 8.5rem)' }}>
            SIX LETTERS.<br /><em className="text-[#B08A3E]">Every feeling.</em>
          </h2>
          <ul className="mt-[10vh] flex md:justify-center items-end gap-6 md:gap-[1.5vw] px-6 overflow-x-auto pb-4">
            {LETTERS.map((l, i) => (
              <li key={l.n} className="shrink-0 text-center">
                <a href="#builder" onClick={(e) => goTo(e, '#builder')} className="group block">
                  <div className="transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-5 group-focus-visible:-translate-y-5" style={{ filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.18))' }}>
                    <Bouquet letter={l} index={i} className="h-[30vh] w-auto aspect-[2/3]" />
                  </div>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">Nº {l.n} · {l.title.replace('The ', '')}</p>
                  <p className="font-display italic text-lg" style={{ color: l.accent }}>€{l.price}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="builder" className="bg-[#17302C] text-[#F1EBE2] px-6 md:px-[5vw] py-[16vh] grid md:grid-cols-2 gap-10 items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-70">Nº 07 — The one only you can write</p>
            <h2 className="mt-6 font-display uppercase leading-[0.9]" style={{ fontSize: 'clamp(2.8rem, 6vw, 6.5rem)' }}>
              Write a<br /><em className="normal-case text-[#E07A64]">bouquet.</em>
            </h2>
          </div>
          <div className="font-serif">
            <p className="text-lg opacity-80 max-w-[42ch]">Choose the feeling, pick the stems, write the card in your own words. Our florists wrap it by hand and seal it like a letter.</p>
            <a href="#builder" className="group mt-8 inline-flex items-center gap-4 font-mono text-[11px] tracking-[0.28em] uppercase border border-current/40 px-6 py-4 hover:bg-[#F1EBE2] hover:text-[#17302C] transition-colors duration-500">
              Start writing <Arrow />
            </a>
          </div>
        </section>

        <section id="delivery" className="bg-[#F1ECE4] text-[#1B1714] px-6 md:px-[5vw] py-[12vh]">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase opacity-60">— Delivery</p>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {[
              ['Same day', 'Order before 1 pm and we deliver in the city by evening, by bicycle courier.'],
              ['Next day', 'Nationwide in a protective letterbox sleeve, stems in water.'],
              ['Handwritten', 'Every card is written by hand in ink. Your words, never printed.'],
            ].map(([h, t]) => (
              <div key={h} className="border-t border-current/20 pt-6">
                <h3 className="font-display italic text-3xl">{h}</h3>
                <p className="mt-3 font-serif opacity-75 max-w-[36ch]">{t}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#1B1714] text-[#F1ECE4] px-6 md:px-[5vw] py-12 flex flex-col md:flex-row gap-6 justify-between items-start md:items-end">
        <p className="font-display italic text-4xl">Petal &amp; Post</p>
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">© 2026 · Sent with feeling · Instagram · Journal · Contact</p>
      </footer>

      <canvas ref={canvas} className="fixed inset-0 w-full h-full z-30 pointer-events-none" aria-hidden="true" />
      <svg ref={ribbon} className="fixed inset-0 w-full h-full z-30 pointer-events-none" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-140 870 C 290 630, 550 830, 840 430 S 1320 110, 1610 -60" pathLength="1" strokeDasharray="0.5 1.6" stroke="#E07A64" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M-140 870 C 290 630, 550 830, 840 430 S 1320 110, 1610 -60" pathLength="1" strokeDasharray="0.5 1.6" stroke="#fff" strokeOpacity=".35" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
