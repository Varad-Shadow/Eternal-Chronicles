import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useLifeStoryStore } from '../../store/useLifeStoryStore';
import { ChevronRight, ChevronLeft, BookOpen } from 'lucide-react';

// Same forest image used on the Home Page for visual continuity
const FOREST_BG = 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2400&auto=format&fit=crop';

export default function Questionnaire() {
  const navigate = useNavigate();
  const {
    questions,
    answers,
    currentQuestionIndex,
    setAnswer,
    nextQuestion,
    prevQuestion,
    generateStory,
    isGenerating,
    storyGenerated,
  } = useLifeStoryStore();

  const containerRef = useRef(null);
  const cardRef      = useRef(null);
  const bgRef        = useRef(null);   // ambient drift target

  // ── Ambient background drift (composite only: scale + translateY) ──────────
  useEffect(() => {
    if (!bgRef.current) return;

    // Slow, looping parallax drift — only animates transform, zero layout cost
    const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } });
    tl.to(bgRef.current, {
      scale: 1.06,
      y: '-2%',
      duration: 30,
      willChange: 'transform',
    });

    return () => tl.kill();
  }, []);

  // ── Card entrance on every question change ─────────────────────────────────
  useEffect(() => {
    if (questions.length === 0) {
      navigate('/');
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 28, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', willChange: 'transform, opacity' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [currentQuestionIndex, questions, navigate]);

  // ── Navigate to results once story is generated ────────────────────────────
  useEffect(() => {
    if (storyGenerated) navigate('/results');
  }, [storyGenerated, navigate]);

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const progress        = (currentQuestionIndex / questions.length) * 100;
  const isLastQuestion  = currentQuestionIndex === questions.length - 1;
  const selectedAnswer  = answers[currentQuestionIndex];

  const handleNext = () => {
    if (!selectedAnswer) return;
    if (isLastQuestion) generateStory();
    else nextQuestion();
  };

  return (
    <div
      ref={containerRef}
      className="h-[100dvh] w-full flex flex-col items-center justify-center relative overflow-hidden font-serif"
    >
      {/* ════════════════════════════════════════════════════════════════════════
          LAYER 0 — Animated thematic background
          Only transform / opacity are animated (GPU composited, zero reflow)
      ════════════════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* The forest photograph — slow drift via GSAP */}
        <div
          ref={bgRef}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${FOREST_BG}")`,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        />

        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Warm gold tint wash matching home-page palette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(130deg, rgba(180,130,40,0.08) 0%, rgba(210,175,80,0.05) 40%, transparent 70%)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Bottom fade so footer text pops */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent 50%, rgba(8,10,6,0.70) 100%)',
          }}
        />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          LAYER 1 — Top bar: back link + chapter progress
      ════════════════════════════════════════════════════════════════════════ */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-[#d4af37] font-sans text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100"
          style={{ transition: 'opacity 0.2s', willChange: 'opacity' }}
        >
          <ChevronLeft size={12} /> Back to Library
        </button>

        <div className="flex flex-col items-end gap-1 min-w-[160px]">
          <span className="text-[#d4af37] text-[9px] uppercase tracking-widest font-sans font-semibold opacity-70">
            Chapter {currentQuestionIndex + 1} of {questions.length}
          </span>
          <div className="w-full h-[1px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8a6a24] to-[#d4af37]"
              style={{ width: `${progress}%`, transition: 'width 0.7s ease-in-out' }}
            />
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          LAYER 2 — Main card (larger, floating above background)
      ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={cardRef}
        className="relative z-10 w-full flex flex-col border border-[#d4af37]/25 overflow-hidden"
        style={{
          background: '#f4ebd8',
          maxWidth: '860px',
          maxHeight: 'calc(100dvh - 90px)',
          borderRadius: '8px',
          /* Floating card shadow with warm amber undertone */
          boxShadow: '0 32px 80px rgba(0,0,0,0.80), 0 0 0 1px rgba(212,175,55,0.10), inset 0 0 60px rgba(139,69,19,0.04)',
          willChange: 'transform, opacity',
        }}
      >
        {/* Subtle inner decorative border */}
        <div
          className="absolute pointer-events-none"
          style={{ inset: '7px', border: '1px solid rgba(139,69,19,0.07)', borderRadius: '4px' }}
        />

        {/* ── Question header ── */}
        <div className="text-center px-10 pt-8 pb-5 flex-shrink-0">
          <p className="text-[#8b4513] text-[10px] uppercase tracking-[0.28em] mb-3 font-sans font-semibold">
            {currentQuestion.chapterTitle}
          </p>
          <h1 className="text-2xl md:text-3xl leading-snug text-[#3e2723]">
            {currentQuestion.text}
          </h1>
        </div>

        {/* ── Options ── */}
        <div className="flex flex-col gap-2.5 px-10 pb-5 overflow-y-auto flex-shrink-0">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer && selectedAnswer.text === option.text;
            const letter = String.fromCharCode(65 + idx);
            return (
              <button
                key={idx}
                onClick={() => setAnswer(currentQuestionIndex, option)}
                className={`group text-left py-3 px-5 rounded border font-serif text-[0.95rem] flex items-center gap-4 ${
                  isSelected
                    ? 'border-[#d4af37] bg-[#d4af37]/12'
                    : 'border-[#8b4513]/10 bg-white/35 hover:border-[#8b4513]/35 hover:bg-white/55'
                }`}
                style={{ transition: 'border-color 0.2s, background-color 0.2s' }}
              >
                {/* Letter badge */}
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-sans font-bold border"
                  style={{
                    background: isSelected ? '#d4af37' : 'transparent',
                    color: isSelected ? '#1c1815' : '#8b4513',
                    borderColor: isSelected ? '#d4af37' : 'rgba(139,69,19,0.20)',
                    transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                  }}
                >
                  {letter}
                </div>
                <span
                  className="leading-snug"
                  style={{ color: isSelected ? '#5d4037' : 'rgba(93,64,55,0.80)' }}
                >
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Navigation (always anchored to bottom via mt-auto) ── */}
        <div className="mt-auto flex justify-between items-center px-10 py-4 border-t border-[#8b4513]/10 flex-shrink-0">
          <button
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-1.5 font-sans text-[10px] tracking-widest uppercase text-[#8b4513]"
            style={{
              opacity: currentQuestionIndex === 0 ? 0.2 : 0.7,
              cursor: currentQuestionIndex === 0 ? 'not-allowed' : 'pointer',
              transition: 'opacity 0.2s',
              willChange: 'opacity',
            }}
          >
            <ChevronLeft size={13} /> Previous
          </button>

          <button
            onClick={handleNext}
            disabled={isGenerating || !selectedAnswer}
            className="relative group flex items-center gap-2 font-sans text-[10px] tracking-widest uppercase overflow-hidden"
            style={{
              background: 'linear-gradient(to right, #2c1e16, #3e2723)',
              color: '#f4ebd8',
              padding: '8px 24px',
              borderRadius: '2px',
              border: '1px solid rgba(212,175,55,0.15)',
              opacity: isGenerating || !selectedAnswer ? 0.3 : 1,
              cursor: isGenerating || !selectedAnswer ? 'not-allowed' : 'pointer',
              transition: 'opacity 0.2s',
              willChange: 'opacity',
            }}
          >
            {/* Gold shimmer sweep — only animates transform */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'rgba(212,175,55,0.06)',
                transform: 'translateX(-100%)',
                transition: 'transform 0.55s ease-out',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateX(0)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateX(-100%)')}
            />
            <span className="relative z-10 flex items-center gap-2">
              {isGenerating ? 'Weaving…' : isLastQuestion ? 'Generate Story' : 'Next Chapter'}
              {!isGenerating && (
                isLastQuestion
                  ? <BookOpen size={13} />
                  : <ChevronRight size={13} className="group-hover:translate-x-1 transition-transform duration-200" />
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
