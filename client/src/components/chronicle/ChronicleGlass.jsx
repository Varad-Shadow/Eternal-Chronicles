import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useLifeStoryStore } from '../../store/useLifeStoryStore';
import './ChronicleGlass.css';

// ─────────────────────────────────────────────────────────────────────────────
// PREMIUM PARTICLE SYSTEM — Brownian motion + soft radial glow
// Each mote has independent noise offset, blur, and color temperature variation
// ─────────────────────────────────────────────────────────────────────────────
const AmbientCanvas = () => {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);
  const timeRef   = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');

    // ── Resize handler ──
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // ── Build particle pool ──
    const COUNT = 180;
    const motes = Array.from({ length: COUNT }, (_, i) => ({
      x:       Math.random() * window.innerWidth,
      y:       Math.random() * window.innerHeight,
      // Each mote has its own phase offsets so motion is uncorrelated
      phaseX:  Math.random() * Math.PI * 2,
      phaseY:  Math.random() * Math.PI * 2,
      phaseA:  Math.random() * Math.PI * 2,
      // Speed multiplier — slower = lazier drift
      speed:   0.08 + Math.random() * 0.14,
      // Wander radius in pixels
      wX:      6  + Math.random() * 22,
      wY:      8  + Math.random() * 28,
      // Base position — motes wander around this anchor
      bx:      Math.random() * window.innerWidth,
      by:      Math.random() * window.innerHeight,
      // Visual properties
      radius:  0.6 + Math.random() * 2.2,
      blur:    Math.random() < 0.35 ? 1.5 + Math.random() * 3 : 0,
      // Gold warm spectrum: amber → cream → gold
      hue:     32 + Math.floor(Math.random() * 28),
      sat:     70 + Math.floor(Math.random() * 30),
      lit:     60 + Math.floor(Math.random() * 30),
      // Slow vertical rise for the bigger motes
      rise:    (Math.random() - 0.5) * 0.06,
    }));

    // ── Draw loop ──
    const draw = () => {
      timeRef.current += 0.004;
      const T = timeRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const m of motes) {
        // Organic position via sine waves (Brownian approximation)
        const nx = m.bx + Math.sin(T * m.speed + m.phaseX) * m.wX
                        + Math.cos(T * m.speed * 0.7 + m.phaseY) * (m.wX * 0.4);
        const ny = m.by + Math.sin(T * m.speed * 0.9 + m.phaseY) * m.wY
                        + Math.cos(T * m.speed * 0.5 + m.phaseX) * (m.wY * 0.3);

        m.x = nx;
        // Slow vertical rise
        m.by -= m.rise;
        if (m.by < -10) m.by = canvas.height + 10;

        // Soft alpha pulsing — completely independent per mote
        const alpha = (Math.sin(T * m.speed * 1.3 + m.phaseA) * 0.5 + 0.5)
                      * 0.55 + 0.05;

        // Optional per-mote blur (paint a soft glow for larger ones)
        if (m.blur > 0) {
          ctx.save();
          ctx.filter = `blur(${m.blur}px)`;
        }

        // Radial gradient for a soft glow core
        const gr = ctx.createRadialGradient(m.x, ny, 0, m.x, ny, m.radius * 3.5);
        gr.addColorStop(0,   `hsla(${m.hue},${m.sat}%,${m.lit}%,${alpha})`);
        gr.addColorStop(0.5, `hsla(${m.hue},${m.sat}%,${m.lit}%,${alpha * 0.5})`);
        gr.addColorStop(1,   `hsla(${m.hue},${m.sat}%,${m.lit}%,0)`);

        ctx.beginPath();
        ctx.arc(m.x, ny, m.radius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = gr;
        ctx.fill();

        if (m.blur > 0) ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// StaggeredText — knit-on reveal
// ─────────────────────────────────────────────────────────────────────────────
const StaggeredText = ({ text }) => (
  <span className="knit-text">
    {text.split('').map((char, i) => (
      <span key={i} style={{ animationDelay: `${i * 0.07}s` }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))}
  </span>
);

// ─────────────────────────────────────────────────────────────────────────────
// ULTRA-PREMIUM 3D STORYBOOK (GSAP Articulated)
// Uses a 2-segment articulated page system for realistic organic bending.
// ─────────────────────────────────────────────────────────────────────────────
const PageTurningBook = () => {
  const bookRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const wrappers = gsap.utils.toArray('.page-turn-wrapper');
      
      wrappers.forEach((wrapper, index) => {
        const seg1 = wrapper.querySelector('.page-segment-1');
        const seg2 = wrapper.querySelector('.page-segment-2');
        const frontShadows = wrapper.querySelectorAll('.page-front .shadow-overlay');
        const backShadows  = wrapper.querySelectorAll('.page-back .shadow-overlay');

        const tl = gsap.timeline({
          repeat: -1,
          delay: index * 2.4, // Staggered entry
        });

        const DURATION = 6.0; // ultra-slow, cinematic turn

        // 1. The main wrapper flips over the spine (0 to -180)
        tl.fromTo(wrapper, 
          { rotateY: 0 },
          {
            rotateY: -180,
            duration: DURATION,
            ease: 'power3.inOut',
          }, 0);

        // Arching the page (translateZ for a realistic lift effect)
        tl.fromTo(wrapper,
          { z: 0.1 },
          {
            z: 80, // Lifts off the book elegantly
            duration: DURATION / 2,
            ease: 'sine.out',
            yoyo: true,
            repeat: 1
          }, 0);

        // Z-Index Swap halfway to ensure correct stacking on the left side
        tl.set(wrapper, { zIndex: index }, DURATION / 2);
        tl.set(wrapper, { zIndex: 10 - index }, DURATION + 1.2);

        // 2. Inner segment bends to simulate curling paper
        tl.fromTo(seg2,
          { rotateY: 0 },
          {
            rotateY: -35, // Curl inward dynamically
            duration: DURATION / 2,
            ease: 'power2.out',
          }, 0)
          .to(seg2, {
            rotateY: 0, // Flatten out beautifully as it lands
            duration: DURATION / 2,
            ease: 'power2.inOut',
          }, DURATION / 2);

        // 3. Dynamic soft shadows (Front darkens as it folds, Back lightens)
        tl.fromTo(frontShadows,
          { opacity: 0 },
          { opacity: 0.85, duration: DURATION, ease: 'power2.inOut' }, 0);

        tl.fromTo(backShadows,
          { opacity: 0.85 },
          { opacity: 0, duration: DURATION, ease: 'power2.inOut' }, 0);

        // Pause at the end before snapping back seamlessly under the stack
        tl.set(wrapper, { rotateY: 0, z: 0.1 }, DURATION + 1.2);
      });
    }, bookRef);

    return () => ctx.revert();
  }, []);

  const renderLines = (count, seed) => (
    <div className="book-lines-container">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="book-line-bar" style={{ width: `${40 + ((seed + i * 23) % 55)}%` }} />
      ))}
    </div>
  );

  return (
    <div className="book-scene-3d" ref={bookRef}>
      {/* Heavy, Cinematic Book Covers */}
      <div className="book-cover book-cover-left" />
      <div className="book-cover book-cover-right" />
      <div className="book-spine-3d" />

      {/* Static Base Spreads */}
      <div className="static-page static-page-left">
        <div className="page-texture">
          <div className="page-ornament">✦</div>
          {renderLines(12, 5)}
          <div className="page-number">i</div>
        </div>
      </div>

      <div className="static-page static-page-right">
         <div className="page-texture">
          <div className="page-ornament">✦</div>
          {renderLines(12, 19)}
          <div className="page-number">ii</div>
        </div>
      </div>

      {/* Center Crease Shadow for ultimate realism */}
      <div className="book-crease-shadow" />

      {/* Articulated Turning Pages */}
      {[1, 2, 3, 4, 5].map((num, i) => (
        <div className="page-turn-wrapper" key={num} style={{ zIndex: 10 - i }}>
          <div className="page-segment page-segment-1">
            
            {/* Left Half of Turning Page */}
            <div className="page-face page-front">
              <div className="page-texture">{renderLines(7, num * 3)}</div>
              <div className="shadow-overlay shadow-spine-inner" />
            </div>
            <div className="page-face page-back">
              <div className="page-texture back-texture">{renderLines(7, num * 7)}</div>
              <div className="shadow-overlay shadow-spine-outer" />
            </div>
            
            {/* Right Half of Turning Page (Hinged to bend) */}
            <div className="page-segment page-segment-2">
              <div className="page-face page-front page-front-edge">
                <div className="page-texture">{renderLines(7, num * 5 + 2)}</div>
                <div className="shadow-overlay shadow-edge" />
              </div>
              <div className="page-face page-back page-back-edge">
                <div className="page-texture back-texture">{renderLines(7, num * 11 + 3)}</div>
                <div className="shadow-overlay shadow-edge-back" />
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function ChronicleGlass() {
  const containerRef  = useRef(null);
  const bgRef         = useRef(null);     // parallax root
  const photoRef      = useRef(null);     // the photo element
  const raysRef       = useRef(null);     // light rays element
  const panelRef      = useRef(null);
  const mouseRef      = useRef({ x: 0, y: 0 });
  const rafParallax   = useRef(null);
  const navigate      = useNavigate();
  const startSession  = useLifeStoryStore(state => state.startSession);

  // ── 1. GSAP entrance + foliage breathing + light rays ──────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Camera dolly-in (on load) ──
      gsap.fromTo(bgRef.current,
        { scale: 1.12, opacity: 0 },
        { scale: 1, opacity: 1, duration: 14, ease: 'power2.out' }
      );

      // ── Panel fade-up ──
      gsap.fromTo(panelRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 3.2, ease: 'power3.out', delay: 0.8 }
      );

      // ── Foliage "breathing" — very slow sine scale, never skews or warps ──
      gsap.to(photoRef.current, {
        scale: 1.035,
        duration: 18,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: 'center bottom',
      });

      // ── Crepuscular rays — ultra-slow, ethereal yoyo ──
      if (raysRef.current) {
        gsap.fromTo(raysRef.current,
          { opacity: 0.15, skewX: -2 },
          {
            opacity: 0.55,
            skewX: 2,
            duration: 9,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          }
        );
      }

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // ── 2. Mouse-tracking parallax (fractional, opposite to cursor) ──────────
  useEffect(() => {
    const MAX_SHIFT = 18; // px — how far the bg can travel

    const onMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * -MAX_SHIFT,
        y: (e.clientY / window.innerHeight - 0.5) * -MAX_SHIFT,
      };
    };
    window.addEventListener('mousemove', onMove);

    // Lerp toward target every frame — buttery smooth, no jank
    let currentX = 0, currentY = 0;
    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      currentX = lerp(currentX, mouseRef.current.x, 0.045);
      currentY = lerp(currentY, mouseRef.current.y, 0.045);
      if (bgRef.current) {
        // Only translate (no layout triggers)
        bgRef.current.style.transform =
          `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafParallax.current = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafParallax.current);
    };
  }, []);

  const handleBegin = () => {
    startSession();
    navigate('/assessment');
  };

  return (
    <div
      ref={containerRef}
      className="chronicle-root"
    >
      {/* ── LAYER 0 — Background photo + atmospheric overlays ───────────────── */}
      {/*
        bgRef receives the parallax translate3d — a separate wrapper so the
        GSAP scale animation on photoRef is independent and doesn't fight it.
      */}
      <div
        ref={bgRef}
        className="bg-parallax-root"
        style={{ willChange: 'transform' }}
      >
        {/* The actual forest photograph */}
        <div
          ref={photoRef}
          className="bg-photo"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2400&auto=format&fit=crop")',
            willChange: 'transform',
          }}
        />

        {/* Vignette — darkens edges, focuses attention on the centre */}
        <div className="bg-vignette" />

        {/* Bottom-to-centre gradient fade for readability */}
        <div className="bg-bottom-fade" />

        {/* Warm tint wash — gives the scene its golden-hour feel */}
        <div className="bg-warm-wash" />

        {/* Crepuscular light rays — driven by GSAP yoyo */}
        <div ref={raysRef} className="crepuscular-rays" />
      </div>

      {/* ── LAYER 1 — Canvas particle system ───────────────────────────────── */}
      <AmbientCanvas />

      {/* ── LAYER 2 — Main UI panel ─────────────────────────────────────────── */}
      <div
        ref={panelRef}
        className="manuscript-panel"
        style={{ opacity: 0 }}  // GSAP will animate this in
      >

        {/* ── Header ── */}
        <header className="panel-header">

          {/* Narrative Threads logo */}
          <div className="brand-lockup">
            <svg
              width="28" height="28" viewBox="0 0 30 30"
              fill="none" aria-label="Narrative Threads"
            >
              <path d="M25 3 C20 3, 8 10, 5 27"
                stroke="rgba(253,230,138,0.80)" strokeWidth="1.3"
                strokeLinecap="round" fill="none" />
              <path d="M25 3 C22 8, 14 14, 5 27"
                stroke="rgba(253,230,138,0.45)" strokeWidth="0.9"
                strokeLinecap="round" fill="none" />
              {[6,9,12,15,18,21].map((t, i) => {
                const p  = t / 24;
                const cx = 25 - p * 20;
                const cy = 3  + p * 24;
                return (
                  <line key={i}
                    x1={cx} y1={cy}
                    x2={cx - 5 + i * 0.3} y2={cy - 3 - i * 0.2}
                    stroke="rgba(253,230,138,0.35)"
                    strokeWidth="0.65" strokeLinecap="round"
                  />
                );
              })}
              <circle cx="5.5" cy="26.5" r="1.2" fill="rgba(253,230,138,0.9)" />
              <line x1="5" y1="27" x2="5" y2="29.5"
                stroke="rgba(253,230,138,0.5)" strokeWidth="0.8"
                strokeLinecap="round" />
            </svg>
            <span className="brand-name">Narrative Threads</span>
          </div>

          {/* Main title — untouched */}
          <div className="title-block">
            <h1 className="main-title">Eternal Chronicles</h1>
          </div>

          {/* Spacer to balance flex */}
          <div style={{ width: 130 }} />
        </header>

        {/* ── Central hero copy ── */}
        <div className="hero-copy">
          <h3 className="hero-heading">
            <StaggeredText text="The Life Story" />
          </h3>
          <p className="hero-sub">
            Uncover the archetype of your soul through the chronicles of your past.
          </p>
        </div>

        {/* ── Book + CTA ── */}
        <div className="book-cta-block">
          <PageTurningBook />

          <button
            onClick={handleBegin}
            className="cta-button"
            style={{ marginTop: '-85px' }}
          >
            <span className="cta-inner">Begin Your Chronicle</span>
            <span className="cta-glow" />
          </button>
        </div>

        {/* ── Archetype legend ── */}
        <footer className="archetype-footer">
          {[
            ['The Creator/Artist',    'Focus on beauty & expression'],
            ['The Explorer/Adventurer','Focus on novelty & action'],
            ['The Architect/Thinker', 'Focus on logic & structure'],
            ['The Empath/Companion',  'Focus on people & relationships'],
          ].map(([title, desc]) => (
            <div key={title} className="archetype-pill">
              <strong className="archetype-title">{title}</strong>
              <span className="archetype-desc">{desc}</span>
            </div>
          ))}
        </footer>

      </div>
    </div>
  );
}
