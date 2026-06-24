import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';

// ─── Data ─────────────────────────────────────────────────────────────────────
const TRAITS = [
  {
    key:   'openness',
    label: 'Openness',
    icon:  '✦',
    color: '#818cf8',
    glow:  'rgba(129,140,248,0.20)',
    desc:  'Creativity & curiosity',
  },
  {
    key:   'conscientiousness',
    label: 'Conscientiousness',
    icon:  '◈',
    color: '#2dd4bf',
    glow:  'rgba(45,212,191,0.20)',
    desc:  'Discipline & focus',
  },
  {
    key:   'extraversion',
    label: 'Extraversion',
    icon:  '◉',
    color: '#f472b6',
    glow:  'rgba(244,114,182,0.20)',
    desc:  'Energy & sociability',
  },
  {
    key:   'agreeableness',
    label: 'Agreeableness',
    icon:  '❋',
    color: '#34d399',
    glow:  'rgba(52,211,153,0.20)',
    desc:  'Empathy & warmth',
  },
  {
    key:   'neuroticism',
    label: 'Neuroticism',
    icon:  '◬',
    color: '#fb923c',
    glow:  'rgba(251,146,60,0.20)',
    desc:  'Emotion regulation',
  },
];

const STATS = [
  { value: '75+',  label: 'Questions in Pool' },
  { value: '10',   label: 'Questions Per Test' },
  { value: '< 3m', label: 'Average Time'       },
  { value: '100%', label: 'Anonymous'           },
];

// ─── NovaSync NavBar ──────────────────────────────────────────────────────────
function NavBar() {
  return (
    <nav className="hero-nav opacity-0 absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12 py-5">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        {/* Logo mark */}
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-nova-400 to-iris-500 flex items-center justify-center shadow-glow-nova">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
            <circle cx="8" cy="8" r="2" fill="white"/>
          </svg>
        </div>
        <span className="brand-logo text-xl">NovaSync</span>
      </div>

      {/* Right side */}
      <div className="hidden sm:flex items-center gap-2">
        <span className="stat-pill">
          <span className="w-1.5 h-1.5 rounded-full bg-nova-400 animate-pulse" />
          OCEAN Assessment
        </span>
      </div>
    </nav>
  );
}

// ─── Trait Card ───────────────────────────────────────────────────────────────
function TraitCard({ trait, index }) {
  return (
    <div
      className="hero-trait-card opacity-0 trait-card rounded-2xl p-4 border cursor-default select-none"
      style={{
        background:   `linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)`,
        borderColor:  `${trait.color}28`,
        boxShadow:    `0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-3 font-bold"
        style={{ background: trait.glow, color: trait.color }}
      >
        {trait.icon}
      </div>
      <p className="text-sm font-semibold text-white/90 mb-0.5">{trait.label}</p>
      <p className="text-xs text-white/45 leading-tight">{trait.desc}</p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function LandingHero() {
  const container = useRef(null);
  const navigate  = useNavigate();

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('.hero-nav',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
      .fromTo('.hero-tag',
        { opacity: 0, y: -14, scale: 0.95 },
        { opacity: 1, y: 0,  scale: 1, duration: 0.55 }, '-=0.3'
      )
      .fromTo('.hero-eyebrow',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }, '-=0.25'
      )
      .fromTo('.hero-title',
        { opacity: 0, y: 44, scale: 0.97 },
        { opacity: 1, y: 0,  scale: 1, duration: 1.0 }, '-=0.4'
      )
      .fromTo('.hero-sub',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.7 }, '-=0.55'
      )
      .fromTo('.hero-stats',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.07 }, '-=0.4'
      )
      .fromTo('.hero-cta',
        { opacity: 0, scale: 0.90, y: 10 },
        { opacity: 1, scale: 1,    y: 0, duration: 0.6 }, '-=0.25'
      )
      .fromTo('.hero-trait-card',
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0,  scale: 1, duration: 0.55, stagger: 0.07 }, '-=0.3'
      )
      .fromTo('.hero-footer',
        { opacity: 0 },
        { opacity: 1, duration: 0.5 }, '-=0.2'
      );
  }, { scope: container });

  return (
    <div
      ref={container}
      className="relative min-h-screen flex flex-col overflow-hidden text-white"
    >
      {/* ── Ambient background layers ── */}
      {/* Top-left indigo orb */}
      <div
        className="absolute -top-32 -left-32 w-[700px] h-[700px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%)' }}
      />
      {/* Bottom-right teal orb */}
      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.18) 0%, transparent 70%)', animationDelay: '2s' }}
      />
      {/* Center subtle violet */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 65%)' }}
      />
      {/* Top-right pink accent */}
      <div
        className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, rgba(244,114,182,0.10) 0%, transparent 70%)' }}
      />

      {/* ── Subtle grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── NavBar ── */}
      <NavBar />

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-24 pb-12">
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-7">

          {/* ── Brand tag ── */}
          <div className="hero-tag opacity-0 flex items-center gap-6">
            {/* NovaSync badge */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/12 bg-white/[0.07] backdrop-blur-xl shadow-glass">
              <div className="w-5 h-5 rounded-md bg-gradient-to-br from-nova-400 to-iris-500 flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                  <circle cx="8" cy="8" r="2" fill="white"/>
                </svg>
              </div>
              <span className="font-display font-700 text-xs text-white/70 tracking-widest uppercase">NovaSync</span>
            </div>
            {/* Divider */}
            <span className="hidden sm:block text-white/15">|</span>
            {/* Science badge */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-white/45 font-medium tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-nova-400 animate-pulse" />
              Validated Big Five OCEAN Framework
            </div>
          </div>

          {/* ── Eyebrow ── */}
          <p className="hero-eyebrow opacity-0 text-sm font-semibold tracking-[0.18em] uppercase text-nova-400/80">
            Psychometric Intelligence Platform
          </p>

          {/* ── Main headline ── */}
          <div className="hero-title opacity-0 text-center">
            <h1 className="font-display font-extrabold leading-[1.06] tracking-tight text-[clamp(2.8rem,8vw,5.5rem)]">
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(150deg, #ffffff 0%, #e0e7ff 40%, #c7d2fe 65%, #a5b4fc 100%)',
                }}
              >
                Know Your Mind.
              </span>
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2dd4bf 0%, #818cf8 45%, #a78bfa 80%, #f472b6 100%)',
                  backgroundSize: '200% auto',
                  animation: 'text-shimmer 5s linear infinite',
                }}
              >
                Master Your Potential.
              </span>
            </h1>
          </div>

          {/* ── Sub-headline ── */}
          <p className="hero-sub opacity-0 max-w-2xl text-center text-[1.1rem] md:text-xl text-white/55 leading-relaxed font-light">
            10 questions. 5 dimensions. Infinite self-awareness. NovaSync delivers
            your complete OCEAN personality blueprint — powered by{' '}
            <span className="text-white/80 font-medium">decades of peer-reviewed science</span>,
            rendered in under 3 minutes.
          </p>

          {/* ── Stats row ── */}
          <div className="flex flex-wrap justify-center gap-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="hero-stats opacity-0 flex flex-col items-center gap-0.5 px-6 py-3 rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl"
              >
                <span className="font-display font-bold text-xl text-white">{s.value}</span>
                <span className="text-xs text-white/40 font-medium tracking-wide">{s.label}</span>
              </div>
            ))}
          </div>

          {/* ── CTA buttons ── */}
          <div className="hero-cta opacity-0 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => navigate('/assessment')}
              className="btn-primary"
            >
              Begin Your Assessment
              <svg className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="btn-ghost" onClick={() => navigate('/assessment')}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How it works
            </button>
          </div>

          {/* ── Trust footer line ── */}
          <p className="hero-footer opacity-0 text-xs text-white/25 tracking-widest uppercase font-medium">
            Anonymous &nbsp;·&nbsp; Zero data stored &nbsp;·&nbsp; No sign-up &nbsp;·&nbsp; Free forever
          </p>

          {/* ── OCEAN Trait Cards ── */}
          <div className="w-full mt-4">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/30 mb-5">
              The Five Dimensions Measured
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {TRAITS.map((trait, i) => (
                <TraitCard key={trait.key} trait={trait} index={i} />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom gradient fade ── */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#060911] to-transparent pointer-events-none" />
    </div>
  );
}
