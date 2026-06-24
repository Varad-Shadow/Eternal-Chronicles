import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import useQuizStore from '../store/useQuizStore';

// ─── Shared NavBar ────────────────────────────────────────────────────────────
function QuizNav({ current, total }) {
  const navigate = useNavigate();
  return (
    <nav className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12 py-5">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2.5 group"
      >
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-nova-400 to-iris-500 flex items-center justify-center shadow-glow-nova group-hover:scale-110 transition-transform">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
            <circle cx="8" cy="8" r="2" fill="white"/>
          </svg>
        </div>
        <span className="brand-logo text-lg">NovaSync</span>
      </button>
      {total > 0 && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl text-xs font-semibold text-white/50 tracking-wider uppercase">
          Question {current} / {total}
        </div>
      )}
    </nav>
  );
}

// ─── Loading Spinner ──────────────────────────────────────────────────────────
function LoadingSpinner() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.14) 0%, transparent 70%)', animationDelay: '1.5s' }} />

      <QuizNav current={0} total={0} />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Spinning hexagon-style ring */}
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-white/[0.06]" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-nova-400 border-r-iris-400 animate-spin" />
          <div className="absolute inset-3 rounded-full bg-gradient-to-br from-nova-400/10 to-iris-500/10 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="rgba(45,212,191,0.8)" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="8" cy="8" r="2" fill="rgba(45,212,191,0.8)"/>
            </svg>
          </div>
        </div>

        <div className="text-center">
          <p className="font-display font-bold text-xl text-white mb-1">
            Preparing Your Assessment
          </p>
          <p className="text-sm text-white/40 font-medium tracking-wide animate-pulse">
            Selecting 10 personalised questions…
          </p>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-nova-400/60 animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Error Box ────────────────────────────────────────────────────────────────
function ErrorBox({ message }) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      <QuizNav current={0} total={0} />

      {/* Red ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-md w-full rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(239,68,68,0.10) 0%, rgba(239,68,68,0.04) 100%)',
          border: '1px solid rgba(239,68,68,0.22)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(239,68,68,0.15)',
        }}
      >
        {/* Top accent line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-red-400/60 to-transparent" />

        <div className="p-10 text-center">
          {/* Icon */}
          <div className="w-14 h-14 rounded-2xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.25)' }}>
            <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          </div>

          <h2 className="font-display font-bold text-2xl text-white mb-2">Connection Failed</h2>
          <p className="text-red-300/70 text-sm mb-1 font-medium">Backend Error</p>
          <p className="text-red-200/50 text-xs mb-8 leading-relaxed font-mono bg-black/20 rounded-xl px-4 py-3 text-left">
            {message || 'Could not reach the NovaSync assessment engine. Ensure the server is running on port 5000.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => window.location.reload()}
              className="flex-1 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'rgba(239,68,68,0.18)', border: '1px solid rgba(239,68,68,0.30)', color: '#fca5a5' }}
            >
              Retry Connection
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 py-3 rounded-xl font-semibold text-sm text-white/60 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)' }}
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main QuizCard ────────────────────────────────────────────────────────────
export default function QuizCard() {
  const navigate = useNavigate();
  const {
    questions,
    currentQuestionIndex,
    fetchQuestions,
    setAnswer,
    nextQuestion,
    submitAssessment,
    isLoading,
    error,
    isSubmitting,
  } = useQuizStore();

  const cardRef     = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Fetch on mount
  useEffect(() => { fetchQuestions(); }, [fetchQuestions]);

  // Slide-in each new question
  useGSAP(() => {
    if (questions.length > 0 && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: 70, scale: 0.97 },
        { opacity: 1, x: 0, scale: 1, duration: 0.55, ease: 'power3.out' }
      );
    }
  }, [currentQuestionIndex, questions.length]);

  // ── Guards (after all hooks) ──────────────────────────────────────────────
  if (isLoading)         return <LoadingSpinner />;
  if (error)             return <ErrorBox message={error} />;
  if (!questions.length) return <LoadingSpinner />;

  const question        = questions[currentQuestionIndex];
  const progressPct     = ((currentQuestionIndex + 1) / questions.length) * 100;

  // ── Answer + transition ───────────────────────────────────────────────────
  const handleOptionClick = async (optionIndex) => {
    if (isAnimating || isSubmitting) return;
    setIsAnimating(true);
    setAnswer(question._id, optionIndex);

    gsap.to(cardRef.current, {
      x: -80, opacity: 0, scale: 0.96, duration: 0.35, ease: 'power2.in',
      onComplete: async () => {
        const isLast = currentQuestionIndex >= questions.length - 1;
        if (!isLast) {
          nextQuestion();
          setIsAnimating(false);
        } else {
          try {
            const result = await submitAssessment();
            if (result?._id) {
              navigate(`/results/${result._id}`);
            } else {
              setIsAnimating(false);
            }
          } catch (err) {
            console.error('Submission error:', err);
            setIsAnimating(false);
          }
        }
      },
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(45,212,191,0.12) 0%, transparent 70%)', animationDelay: '2s' }} />
      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* NavBar */}
      <QuizNav current={currentQuestionIndex + 1} total={questions.length} />

      <div className="w-full max-w-2xl relative z-10 mt-16">

        {/* ── Progress section ── */}
        <div className="mb-7 flex flex-col gap-3">
          {/* Step indicators */}
          <div className="flex items-center gap-1.5">
            {questions.map((_, i) => (
              <div
                key={i}
                className="h-1 flex-1 rounded-full transition-all duration-500"
                style={{
                  background: i < currentQuestionIndex
                    ? 'linear-gradient(90deg, #2dd4bf, #6366f1)'
                    : i === currentQuestionIndex
                      ? 'linear-gradient(90deg, #2dd4bf, #6366f1)'
                      : 'rgba(255,255,255,0.07)',
                  opacity: i === currentQuestionIndex ? 1 : i < currentQuestionIndex ? 0.85 : 1,
                  boxShadow: i === currentQuestionIndex ? '0 0 8px rgba(45,212,191,0.6)' : 'none',
                }}
              />
            ))}
          </div>
          {/* Label row */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/35">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-xs font-bold tabular-nums"
              style={{ color: '#2dd4bf', textShadow: '0 0 12px rgba(45,212,191,0.5)' }}>
              {Math.round(progressPct)}% complete
            </span>
          </div>
        </div>

        {/* ── Question Card ── */}
        <div
          ref={cardRef}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12)',
            backdropFilter: 'blur(32px) saturate(180%)',
          }}
        >
          {/* Top shimmer line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          {/* Left accent bar */}
          <div className="absolute left-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-nova-400/40 to-transparent" />

          <div className="p-8 md:p-12">
            {/* Question number badge */}
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{ background: 'rgba(45,212,191,0.10)', border: '1px solid rgba(45,212,191,0.20)', color: '#2dd4bf' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-nova-400" />
              Q{currentQuestionIndex + 1}
            </div>

            {/* Question text */}
            <h2 className="font-display font-semibold text-2xl md:text-3xl text-white leading-snug mb-10 tracking-tight">
              {question?.questionText || question?.text}
            </h2>

            {/* Answer options */}
            <div className="flex flex-col gap-3">
              {question?.options?.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnimating || isSubmitting}
                  className="group relative text-left w-full py-4 px-5 rounded-2xl transition-all duration-250 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.09)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
                    e.currentTarget.style.border = '1px solid rgba(45,212,191,0.35)';
                    e.currentTarget.style.boxShadow = '0 0 24px rgba(45,212,191,0.12), inset 0 1px 0 rgba(255,255,255,0.10)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.border = '1px solid rgba(255,255,255,0.09)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div className="flex items-center gap-4">
                    {/* Index letter */}
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-200"
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.10)',
                        color: 'rgba(255,255,255,0.45)',
                      }}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className="text-white/75 group-hover:text-white transition-colors text-[0.97rem] font-medium leading-snug">
                      {option.text}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Submitting overlay ── */}
          {isSubmitting && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              style={{ background: 'rgba(6,9,17,0.75)', backdropFilter: 'blur(8px)' }}>
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-white/[0.06]" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-nova-400 animate-spin" />
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-white mb-1">Analysing Your Profile</p>
                <p className="text-sm text-white/40 animate-pulse">Computing OCEAN scores…</p>
              </div>
            </div>
          )}
        </div>

        {/* ── Hint footer ── */}
        <p className="text-center text-xs text-white/20 mt-6 tracking-wide">
          Answer honestly — there are no right or wrong responses
        </p>
      </div>
    </div>
  );
}
