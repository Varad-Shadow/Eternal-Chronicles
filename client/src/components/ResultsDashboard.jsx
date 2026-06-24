import React, { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Tooltip,
} from 'recharts';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import useQuizStore from '../store/useQuizStore';

// ─── Trait Metadata ───────────────────────────────────────────────────────────
const TRAIT_META = {
  openness:          { label: 'Openness',          short: 'O', color: '#818cf8', glow: 'rgba(129,140,248,0.25)', icon: '✦' },
  conscientiousness: { label: 'Conscientiousness',  short: 'C', color: '#2dd4bf', glow: 'rgba(45,212,191,0.25)',  icon: '◈' },
  extraversion:      { label: 'Extraversion',       short: 'E', color: '#f472b6', glow: 'rgba(244,114,182,0.25)', icon: '◉' },
  agreeableness:     { label: 'Agreeableness',      short: 'A', color: '#34d399', glow: 'rgba(52,211,153,0.25)',  icon: '❋' },
  neuroticism:       { label: 'Neuroticism',        short: 'N', color: '#fb923c', glow: 'rgba(251,146,60,0.25)',  icon: '◬' },
};

const TRAIT_KEYS = Object.keys(TRAIT_META);

// ─── Shared NavBar ────────────────────────────────────────────────────────────
function ResultsNav({ onRetake }) {
  const navigate = useNavigate();
  return (
    <nav className="flex items-center justify-between mb-10">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2.5 group"
      >
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-nova-400 to-iris-500 flex items-center justify-center group-hover:scale-110 transition-transform"
          style={{ boxShadow: '0 0 16px rgba(45,212,191,0.35)' }}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
            <circle cx="8" cy="8" r="2" fill="white"/>
          </svg>
        </div>
        <span className="brand-logo text-lg">NovaSync</span>
      </button>
      <button
        onClick={onRetake}
        className="btn-ghost text-xs"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Retake
      </button>
    </nav>
  );
}

// ─── Custom Radar Tooltip ─────────────────────────────────────────────────────
function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const label = payload[0].payload.subject;
  const val   = payload[0].value;
  return (
    <div className="px-4 py-3 rounded-2xl text-sm backdrop-blur-2xl"
      style={{ background: 'rgba(6,9,17,0.92)', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
      <p className="font-semibold text-white mb-0.5">{label}</p>
      <p className="text-nova-400 font-bold text-lg">{val} <span className="text-white/30 text-xs font-normal">pts</span></p>
    </div>
  );
}

// ─── Trait Score Row ──────────────────────────────────────────────────────────
function TraitRow({ traitKey, value, maxValue, delay }) {
  const meta = TRAIT_META[traitKey];
  const pct  = maxValue > 0 ? Math.round((value / maxValue) * 100) : 0;

  return (
    <div className="result-bar flex flex-col gap-1.5 opacity-0">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2.5">
          <span className="text-base" style={{ color: meta.color }}>{meta.icon}</span>
          <span className="font-semibold text-white/85">{meta.label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold tabular-nums" style={{ color: meta.color }}>{value}</span>
          <span className="text-white/20 text-xs">pts</span>
        </div>
      </div>
      <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${meta.color}99, ${meta.color})`,
            boxShadow: `0 0 10px ${meta.glow}`,
          }}
        />
      </div>
    </div>
  );
}

// ─── Dominant Trait Badge ─────────────────────────────────────────────────────
function DominantBadge({ traitKey }) {
  const meta = TRAIT_META[traitKey] || {};
  return (
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold"
      style={{
        background: `${meta.color}18`,
        border: `1px solid ${meta.color}35`,
        color: meta.color,
        boxShadow: `0 0 20px ${meta.glow}`,
      }}
    >
      <span>{meta.icon}</span>
      Dominant Trait: {meta.label}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ResultsDashboard() {
  const navigate        = useNavigate();
  const { id }          = useParams();
  const { results, resetQuiz } = useQuizStore();
  const containerRef    = useRef(null);

  // Redirect if no results in store
  useEffect(() => {
    if (!results) navigate('/');
  }, [results, navigate]);

  // Entrance animation
  useGSAP(() => {
    if (!results || !containerRef.current) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.result-header',
        { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 })
      .fromTo('.result-chart',
        { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.75 }, '-=0.4')
      .fromTo('.result-bar',
        { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }, '-=0.4')
      .fromTo('.result-summary',
        { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')
      .fromTo('.result-actions',
        { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.2');
  }, [results]);

  if (!results) return null;

  const scores    = results.scores || {};
  const summary   = results.summary || '';
  const highTrait = results.highestTrait || '';

  const maxValue  = Math.max(...TRAIT_KEYS.map((k) => scores[k] || 0), 10);

  const chartData = TRAIT_KEYS.map((key) => ({
    subject:  TRAIT_META[key]?.label || key,
    A:        scores[key] || 0,
    fullMark: maxValue,
  }));

  const handleRetake = () => {
    resetQuiz();
    navigate('/');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My NovaSync OCEAN Profile',
        text:  summary,
        url:   window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden py-10 px-4">
      {/* Ambient orbs */}
      <div className="fixed top-0 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)' }} />
      <div className="fixed bottom-0 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.12) 0%, transparent 70%)', animationDelay: '3s' }} />
      {/* Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div ref={containerRef} className="relative z-10 w-full max-w-5xl mx-auto">

        {/* NavBar */}
        <ResultsNav onRetake={handleRetake} />

        {/* ── Header ── */}
        <div className="result-header opacity-0 mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/30 mb-3">
            NovaSync · Psychometric Report
          </p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight mb-4"
            style={{
              backgroundImage: 'linear-gradient(135deg, #fff 0%, #c7d2fe 50%, #2dd4bf 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
            Your OCEAN Blueprint
          </h1>
          {highTrait && <DominantBadge traitKey={highTrait} />}
        </div>

        {/* ── Main content grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          {/* ── Radar chart panel ── */}
          <div
            className="result-chart opacity-0 rounded-3xl p-6 md:p-8 relative overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.075) 0%, rgba(255,255,255,0.025) 100%)',
              border: '1px solid rgba(255,255,255,0.11)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.10)',
              backdropFilter: 'blur(32px)',
            }}
          >
            {/* Top shimmer */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Trait Radar</p>
            <div className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="72%" data={chartData}>
                  <PolarGrid
                    stroke="rgba(255,255,255,0.07)"
                    gridType="polygon"
                  />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: 'rgba(203,213,225,0.80)', fontSize: 12, fontWeight: 600, fontFamily: 'Inter' }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, maxValue]}
                    tick={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Radar
                    name="Score"
                    dataKey="A"
                    stroke="#2dd4bf"
                    strokeWidth={2.5}
                    fill="url(#radarGradient)"
                    fillOpacity={1}
                  />
                  <defs>
                    <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%"   stopColor="#818cf8" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0.25} />
                    </radialGradient>
                  </defs>
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── Trait breakdown panel ── */}
          <div
            className="rounded-3xl p-6 md:p-8 relative overflow-hidden flex flex-col gap-5"
            style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.075) 0%, rgba(255,255,255,0.025) 100%)',
              border: '1px solid rgba(255,255,255,0.11)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.10)',
              backdropFilter: 'blur(32px)',
            }}
          >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30">Trait Breakdown</p>
            <div className="flex flex-col gap-4">
              {TRAIT_KEYS.map((key, i) => (
                <TraitRow
                  key={key}
                  traitKey={key}
                  value={scores[key] || 0}
                  maxValue={maxValue}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Summary panel ── */}
        <div
          className="result-summary opacity-0 rounded-3xl p-7 md:p-10 mb-6 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(45,212,191,0.07) 0%, rgba(99,102,241,0.05) 50%, rgba(255,255,255,0.03) 100%)',
            border: '1px solid rgba(255,255,255,0.10)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
            backdropFilter: 'blur(28px)',
          }}
        >
          {/* Decorative corner glow */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle at top right, rgba(45,212,191,0.12) 0%, transparent 70%)' }} />
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-nova-400/40 to-transparent" />

          <p className="text-xs font-semibold uppercase tracking-widest text-nova-400/70 mb-3">
            Personality Summary
          </p>
          <p className="text-white/80 leading-relaxed text-lg font-light relative z-10">
            {summary}
          </p>
        </div>

        {/* ── Action buttons ── */}
        <div className="result-actions opacity-0 flex flex-wrap items-center gap-4">
          <button onClick={handleRetake} className="btn-primary">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Retake Assessment
          </button>
          <button onClick={handleShare} className="btn-ghost">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share Results
          </button>
          <p className="text-xs text-white/20 ml-auto tracking-wide hidden md:block">
            Result ID: {id?.slice(-8)?.toUpperCase()}
          </p>
        </div>

      </div>
    </div>
  );
}
