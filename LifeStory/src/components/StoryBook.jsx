import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStoryStore, CATEGORY_META } from '../store/useStoryStore';

// ─── PDF Download ─────────────────────────────────────────────────────────────
async function downloadPDF(authorName) {
  const element = document.getElementById('story-content');
  if (!element) return;

  try {
    const html2pdf = (await import('html2pdf.js')).default;

    const opt = {
      margin:      [20, 20, 20, 20],   // mm
      filename:    `${authorName || 'My'}_Life_Story.pdf`,
      image:       { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF:       { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak:   { mode: ['avoid-all', 'css', 'legacy'] },
    };

    await html2pdf().set(opt).from(element).save();
  } catch (err) {
    console.error('PDF generation failed:', err);
    alert('PDF download failed. Try printing the page instead (Ctrl+P).');
  }
}

function ChapterSection({ index, category, text }) {
  const meta = CATEGORY_META[category] || { label: category, color: '#C5A059' };
  const paragraphs = text
    ? text.split(/\n+/).filter((p) => p.trim())
    : ['The ink on these pages is yet to dry...'];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8 }}
      className="relative z-10 mb-20 pb-10 border-b border-gray-200 last:border-b-0"
      style={{ pageBreakInside: 'avoid' }}
    >
      {/* Decorative Subtle Background Illustration (CSS gradient/blob) */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none z-[-1] rounded-[100%]"
        style={{
          background: `radial-gradient(ellipse at center, ${meta.color} 0%, transparent 60%)`,
          transform: 'scale(1.5)',
        }}
      />

      <div className="text-center mb-10">
        <h2 className="font-cinzel text-lg tracking-[0.2em] uppercase mb-2" style={{ color: meta.color }}>
          Chapter {index + 1}
        </h2>
        <h3 className="font-display text-4xl text-[#2C3539] font-bold">
          {meta.label}
        </h3>
        <div className="ornate-divider" />
      </div>

      <div className="story-content space-y-6 columns-1 md:columns-2 gap-12 text-justify relative z-10">
        {paragraphs.map((para, i) => (
          <p key={i} className="break-inside-avoid">{para}</p>
        ))}
      </div>
    </motion.section>
  );
}

// ─── Main StoryBook Component ─────────────────────────────────────────────────
export default function StoryBook() {
  const navigate = useNavigate();
  const { generatedStory, authorName, resetStory } = useStoryStore();
  const [isPDFLoading, setIsPDFLoading] = useState(false);
  const storyRef = useRef(null);

  if (!generatedStory) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center gap-6 p-8">
        <span className="text-6xl opacity-50">📜</span>
        <p className="font-serif text-2xl text-[#2C3539] text-center">The archive holds no story for you yet.</p>
        <button onClick={() => navigate('/')} className="btn-magic">
          Begin Your Journey
        </button>
      </div>
    );
  }

  const displayName = authorName?.trim() || 'A Traveler';

  const handleDownload = async () => {
    setIsPDFLoading(true);
    await downloadPDF(authorName);
    setIsPDFLoading(false);
  };

  const handleRetake = () => {
    resetStory();
    navigate('/');
  };

  return (
    <div className="min-h-screen relative bg-[#FDFBF7]">

      {/* Floating Action Buttons */}
      <div className="fixed top-6 left-6 z-50 no-print">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-cinzel font-bold text-[#6B7A8F] bg-white/60 backdrop-blur px-5 py-2 rounded-full border border-gray-200 hover:bg-white transition-all shadow-sm uppercase tracking-widest text-xs"
        >
          ← Return
        </button>
      </div>

      <div className="fixed bottom-8 right-8 z-50 no-print flex flex-col gap-4">
        <button
          onClick={handleRetake}
          className="w-14 h-14 rounded-full bg-white text-[#6B7A8F] flex items-center justify-center shadow-lg hover:scale-105 transition-transform border border-gray-200 group"
          title="Write a new story"
        >
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="group-hover:-rotate-90 transition-transform duration-500">
            <path d="M21 3V8M21 8H16M21 8L16.05 12.95C15.5 13.5 14.81 13.9 14.05 14.15C13.29 14.4 12.48 14.48 11.69 14.39C10.9 14.3 10.14 14.04 9.46 13.63C8.78 13.22 8.2 12.68 7.77 12.04L3 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 21V16M3 16H8M3 16L7.95 11.05C8.5 10.5 9.19 10.1 9.95 9.85C10.71 9.6 11.52 9.52 12.31 9.61C13.1 9.7 13.86 9.96 14.54 10.37C15.22 10.78 15.8 11.32 16.23 11.96L21 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          onClick={handleDownload}
          disabled={isPDFLoading}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition-all border border-[#C5A059] group relative ${isPDFLoading ? 'bg-[#E1C588]' : 'bg-[#C5A059] hover:scale-105 hover:shadow-2xl'}`}
          title="Download PDF"
        >
          {isPDFLoading ? (
            <svg className="animate-spin w-8 h-8 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          ) : (
            // Antique Quill Icon
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" className="text-white">
              <path d="M12 19V22M15.5 22H8.5M17.5 11.5L20.5 8.5C21.3284 7.67157 21.3284 6.32843 20.5 5.5V5.5C19.6716 4.67157 18.3284 4.67157 17.5 5.5L14.5 8.5M17.5 11.5L15.3787 13.6213C14.2533 14.7467 12.7267 15.3787 11.136 15.3787H9C7.89543 15.3787 7 14.4833 7 13.3787V11.2426C7 9.65195 7.63203 8.12532 8.75736 7L10.8787 4.87868M17.5 11.5L10.8787 4.87868M10.8787 4.87868C11.5 4.25736 12.5 4.25736 13.1213 4.87868V4.87868C13.7426 5.5 13.7426 6.5 13.1213 7.12132L11 9.24264" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </div>

      <div className="py-20 px-4 md:px-10">
        <div id="story-content" ref={storyRef} className="storybook-paper relative overflow-hidden bg-white shadow-sm border border-gray-100">
          
          {/* Subtle Background Watermarks (Faint Trees/Compass via CSS) */}
          <div className="absolute top-20 right-10 opacity-[0.02] pointer-events-none">
            <svg width="300" height="300" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15 8L22 9L17 14L18.5 21L12 18L5.5 21L7 14L2 9L9 8L12 2Z" fill="#000"/>
            </svg>
          </div>
          <div className="absolute bottom-40 left-10 opacity-[0.02] pointer-events-none">
            <svg width="400" height="400" viewBox="0 0 24 24" fill="none">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#000" strokeWidth="1"/>
              <path d="M12 8V12L15 15" stroke="#000" strokeWidth="1"/>
            </svg>
          </div>

          {/* Book Title Page */}
          <div className="text-center mb-24 mt-12 pb-20 relative">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-[#2C3539] mb-6 tracking-tight leading-tight drop-shadow-sm">
              The Tale of <br/> <span className="italic text-[#C5A059]">{displayName}</span>
            </h1>
            <p className="font-cinzel text-lg tracking-[0.3em] uppercase text-[#6B7A8F] mb-8 font-bold">
              An Ethereal Record
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-[#C5A059]" />
              <span className="text-[#C5A059] text-2xl">✤</span>
              <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-[#C5A059]" />
            </div>
          </div>

          {/* Dynamic Chapters based on keys present in generatedStory */}
          {Object.keys(generatedStory).map((categoryKey, i) => (
            <ChapterSection
              key={categoryKey}
              index={i}
              category={categoryKey}
              text={generatedStory[categoryKey]}
            />
          ))}

          {/* The End */}
          <div className="text-center mt-32 pt-16 border-t border-gray-200">
            <h2 className="font-display text-4xl text-[#2C3539] font-bold mb-4">The End</h2>
            <p className="font-serif italic text-gray-500 text-lg">
              "...the ink fades, but the memory remains."
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
