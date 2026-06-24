import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStoryStore, CATEGORY_META } from '../store/useStoryStore';
import { generateStory } from '../utils/generateStory';

/* ─────────────────────────────────────────────────────────────────────────── */
/* Glowing Constellation Progress Indicator                                    */
/* ─────────────────────────────────────────────────────────────────────────── */
function ConstellationProgress({ current, total }) {
  const progressPercent = (current / total) * 100;
  
  return (
    <div className="w-full flex flex-col items-center mb-10">
      <div className="relative w-full max-w-lg flex items-center justify-between h-8">
        {/* Background Track */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-black/5 -translate-y-1/2 z-0" />
        
        {/* Fill Track */}
        <motion.div 
          className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-[#9CAF88] to-[#C5A059] -translate-y-1/2 z-0"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        {/* Leading Edge Glowing Particle */}
        <motion.div 
          className="absolute top-1/2 -mt-1 w-2 h-2 rounded-full bg-white z-20"
          initial={{ left: 0 }}
          animate={{ left: `calc(${progressPercent}% - 4px)` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ boxShadow: '0 0 15px 4px rgba(197, 160, 89, 0.8)' }}
        />

        {/* Nodes */}
        {Array.from({ length: total }).map((_, i) => {
          const isActive = i + 1 <= current;
          const isCurrent = i + 1 === current;
          return (
            <div key={i} className="relative z-10 flex items-center justify-center">
              <motion.div
                className={`w-3 h-3 rounded-full transition-colors duration-500 border border-white/40 ${
                  isActive ? 'bg-[#C5A059]' : 'bg-white'
                }`}
                animate={{
                  scale: isCurrent ? [1, 1.3, 1] : 1,
                  boxShadow: isCurrent 
                    ? ['0 0 0px rgba(197,160,89,0)', '0 0 12px rgba(197,160,89,0.6)', '0 0 0px rgba(197,160,89,0)']
                    : isActive 
                      ? '0 0 5px rgba(197,160,89,0.3)' 
                      : 'none'
                }}
                transition={{
                  duration: 2,
                  repeat: isCurrent ? Infinity : 0,
                  ease: "easeInOut"
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 text-[#6B7A8F] font-cinzel text-xs tracking-[0.2em] uppercase font-bold">
        Chapter {current} of {total}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* Question Card                                                               */
/* ─────────────────────────────────────────────────────────────────────────── */
function QuestionCard({ question, answer, onChange, onNext, onPrev, isLast, isFirst, isLoading }) {
  const meta = CATEGORY_META[question?.category] || {};

  return (
    <div className="glass-panel text-center">
      
      {/* Category Tag */}
      <div className="mb-6 inline-block px-4 py-1 rounded-full bg-white/50 border border-white/60 shadow-sm">
        <span className="font-cinzel text-xs font-bold uppercase tracking-widest" style={{ color: meta.color || '#C5A059' }}>
          {meta.label || question.category}
        </span>
      </div>

      {/* Question Text */}
      <h2 className="font-display text-3xl md:text-4xl text-[#2C3539] mb-6 leading-tight">
        {question.questionText || question.text}
      </h2>

      {/* Options if provided (as hint text or actual selection - currently text input is used) */}
      <p className="text-gray-500 mb-8 font-sans font-light italic max-w-xl mx-auto">
        Select the resonance that best aligns with your soul.
      </p>

      {/* Options */}
      <div className="flex flex-col gap-3 max-w-xl mx-auto w-full text-left mb-4">
        {question.options?.map((opt, idx) => {
          const isSelected = answer === opt;
          return (
            <button
              key={idx}
              onClick={() => onChange(opt)}
              className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                isSelected 
                  ? 'border-[#C5A059] bg-[#C5A059]/10 shadow-[0_0_15px_rgba(197,160,89,0.2)]' 
                  : 'border-white/60 bg-white/40 hover:bg-white/60 hover:border-[#C5A059]/50'
              }`}
            >
              <span className="font-sans text-[#2C3539] text-sm md:text-base leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-12">
        {!isFirst ? (
          <button 
            onClick={onPrev} 
            className="flex items-center gap-2 text-gray-400 hover:text-[#2C3539] transition-colors font-sans uppercase tracking-widest text-sm font-semibold"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </button>
        ) : <div />}

        <button
          onClick={onNext}
          disabled={isLoading || answer.trim() === ''}
          className={isLast ? "btn-magic" : "flex items-center gap-2 text-[#C5A059] hover:text-[#2C3539] transition-colors font-sans uppercase tracking-widest text-sm font-bold"}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Conjuring Story...
            </span>
          ) : isLast ? (
            "Generate My Story"
          ) : (
            <span className="flex items-center gap-2">
              Continue
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* Main Questionnaire Page                                                     */
/* ─────────────────────────────────────────────────────────────────────────── */
export default function Questionnaire() {
  const navigate = useNavigate();
  const {
    questions,
    answers,
    currentStep,
    setAnswer,
    setCurrentStep,
    setIsGenerating,
    setGeneratedStory,
    authorName,
    getAnswersByCategory,
    initializeQuestions,
  } = useStoryStore();

  const [localAnswer, setLocalAnswer] = useState('');
  const [direction,   setDirection]   = useState(1);
  const [isLoading,   setIsLoading]   = useState(false);
  const [errorMsg,    setErrorMsg]    = useState('');

  useEffect(() => {
    if (!questions.length) {
      initializeQuestions();
    }
  }, []);

  useEffect(() => {
    const q = questions[currentStep];
    if (q) setLocalAnswer(answers[q.id] || '');
  }, [currentStep, questions]);

  if (!questions.length) return null;

  const question = questions[currentStep];
  const total    = questions.length;
  const isFirst  = currentStep === 0;
  const isLast   = currentStep === total - 1;

  const handleNext = async () => {
    if (question) setAnswer(question.id, localAnswer);

    if (isLast) {
      setIsLoading(true);
      setErrorMsg('');
      try {
        const grouped = getAnswersByCategory();
        const story   = await generateStory(authorName, grouped);
        setGeneratedStory(story);
        navigate('/storybook');
      } catch (err) {
        setErrorMsg('The ink spilled. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
        setIsGenerating(false);
      }
      return;
    }

    setDirection(1);
    setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (question) setAnswer(question.id, localAnswer);
    setDirection(-1);
    setCurrentStep(currentStep - 1);
  };

  // Dissolve Transitions: Outgoing fades out/scales down, Incoming fades in/slides up
  const variants = {
    enter: (dir) => ({ 
      opacity: 0, 
      y: dir > 0 ? 40 : -40,
      scale: 0.95
    }),
    center: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      filter: 'blur(0px)'
    },
    exit: (dir) => ({ 
      opacity: 0, 
      scale: 0.9,
      filter: 'blur(8px)',
      transition: { duration: 0.4 }
    }),
  };

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col pt-8 pb-12 px-4 md:px-8">
      
      {/* Top Bar */}
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-[#2C3539] transition-colors font-sans uppercase tracking-widest text-xs font-semibold"
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Leave Archive
        </button>
      </div>

      {/* Progress Constellation */}
      <ConstellationProgress current={currentStep + 1} total={total} />

      {/* Question Card Container */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={question?.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <QuestionCard
              question={question}
              answer={localAnswer}
              onChange={setLocalAnswer}
              onNext={handleNext}
              onPrev={handlePrev}
              isLast={isLast}
              isFirst={isFirst}
              isLoading={isLoading}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FDFBF7]/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center">
              <motion.div
                className="w-24 h-24 border-4 border-[#C5A059]/30 border-t-[#C5A059] rounded-full mx-auto mb-8 shadow-glass-glow"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
              <h2 className="font-display text-4xl text-[#2C3539] mb-3">Weaving Your Tale</h2>
              <p className="text-[#C5A059] font-sans tracking-widest uppercase text-sm font-bold">Please wait...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Toast */}
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur p-4 rounded-full border border-red-200 text-red-500 z-50 flex items-center gap-3 shadow-lg"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" className="text-red-500">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 8V12L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-sans text-sm tracking-wide font-medium">{errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
