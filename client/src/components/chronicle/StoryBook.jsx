import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useLifeStoryStore } from '../../store/useLifeStoryStore';
import { Download, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { 
  Radar, RadarChart, PolarGrid, 
  PolarAngleAxis, ResponsiveContainer 
} from 'recharts';

export default function StoryBook() {
  const navigate = useNavigate();
  const { generatedStory } = useLifeStoryStore();
  const containerRef = useRef(null);
  const bookRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (!generatedStory) {
      navigate('/');
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(bookRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [generatedStory, navigate]);

  if (!generatedStory) return null;

  const handleDownloadPdf = async () => {
    if (!bookRef.current || isDownloading) return;
    setIsDownloading(true);

    try {
      const element = bookRef.current;
      
      // Temporarily adjust styles for better PDF rendering
      const originalShadow = element.style.boxShadow;
      const originalBorder = element.style.border;
      element.style.boxShadow = 'none';
      element.style.border = 'none';
      element.classList.add('pdf-exporting');

      const canvas = await html2canvas(element, {
        scale: 2, // Higher quality
        useCORS: true,
        backgroundColor: '#f4ebd8', // Ivory paper tone
      });

      // Restore styles
      element.classList.remove('pdf-exporting');
      element.style.boxShadow = originalShadow;
      element.style.border = originalBorder;

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
      pdf.save(`Life_Story_Chronicles_${generatedStory.archetype}.pdf`);
      
    } catch (error) {
      console.error("Failed to generate PDF", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#1c1815] py-20 px-4 font-serif relative overflow-y-auto">
      
      {/* Background texture */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/aged-paper.png")' }}></div>

      {/* Header Actions */}
      <div className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-[#1c1815] to-transparent">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#d4af37] font-sans text-xs tracking-widest uppercase hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Return to Archives
        </button>
        <button 
          onClick={handleDownloadPdf}
          disabled={isDownloading}
          className="flex items-center gap-2 bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 px-4 py-2 rounded-sm font-sans text-xs tracking-widest uppercase hover:bg-[#d4af37]/20 transition-colors disabled:opacity-50"
        >
          {isDownloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
          {isDownloading ? 'Generating PDF...' : 'Download PDF'}
        </button>
      </div>

      {/* Book Container - The element that will be captured for PDF */}
      <div 
        ref={bookRef}
        className="relative z-10 max-w-4xl mx-auto bg-[#f4ebd8] shadow-2xl border-l-[16px] border-[#3e2723]"
        style={{ minHeight: '100vh', padding: '60px 80px' }}
      >
        <div className="absolute inset-0 border border-[#8b4513]/10 pointer-events-none m-4"></div>
        <div className="absolute inset-0 border border-[#8b4513]/5 pointer-events-none m-5"></div>

        {/* Title Section */}
        <div className="text-center mb-16 pb-16 border-b border-[#8b4513]/20">
          <h2 className="text-[#8b4513] text-sm uppercase tracking-[0.4em] mb-8 font-sans">The Archives Present</h2>
          <h1 className="text-5xl md:text-6xl text-[#3e2723] mb-6 leading-tight">
            {generatedStory.title}
          </h1>
          <div className="flex flex-col items-center justify-center mb-6">
            <p className="text-[#d4af37] text-lg uppercase tracking-widest font-sans font-semibold">
              The {generatedStory.archetype}
            </p>
            <div className="w-48 h-48 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                  { subject: 'Creator', A: generatedStory.tally.Creator, fullMark: 10 },
                  { subject: 'Explorer', A: generatedStory.tally.Explorer, fullMark: 10 },
                  { subject: 'Architect', A: generatedStory.tally.Architect, fullMark: 10 },
                  { subject: 'Empath', A: generatedStory.tally.Empath, fullMark: 10 },
                ]}>
                  <PolarGrid stroke="#8b4513" strokeOpacity={0.2} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#8b4513', fontSize: 10, fontWeight: 600 }} />
                  <Radar
                    name="Archetype"
                    dataKey="A"
                    stroke="#d4af37"
                    fill="#d4af37"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="w-24 h-[1px] bg-[#8b4513]/30 mx-auto"></div>
        </div>

        {/* Rendered Story Content */}
        <div 
          className="story-content text-[#3e2723] leading-loose text-lg font-serif"
          dangerouslySetInnerHTML={{ __html: generatedStory.htmlContent }}
        />

        {/* End Page / Signature */}
        <div className="mt-24 pt-16 border-t border-[#8b4513]/20 text-center">
          <div className="text-[#d4af37] mb-6 text-2xl">❧</div>
          <h3 className="text-[#8b4513] text-xs uppercase tracking-[0.4em] font-sans">End of Record</h3>
          <p className="text-[#8b4513]/50 italic mt-4">Documented in the Life Story Chronicles</p>
        </div>

      </div>

      {/* Scoped CSS for the injected HTML content */}
      <style dangerouslySetInnerHTML={{__html: `
        .story-content h2 {
          color: #8b4513;
          font-family: 'Inter', 'Outfit', sans-serif;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          margin-top: 4rem;
          margin-bottom: 2rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .story-content h2::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(139, 69, 19, 0.1);
        }
        .story-content p {
          margin-bottom: 2.5rem;
          text-align: justify;
          line-height: 2;
          opacity: 0;
          transform: translateY(10px);
          animation: fade-in-up 1s forwards ease-out;
        }
        .story-content section:nth-child(1) p { animation-delay: 0.5s; }
        .story-content section:nth-child(2) p { animation-delay: 0.7s; }
        .story-content section:nth-child(3) p { animation-delay: 0.9s; }
        .story-content section:nth-child(4) p { animation-delay: 1.1s; }
        .story-content section:nth-child(5) p { animation-delay: 1.3s; }

        @keyframes fade-in-up {
          to { opacity: 1; transform: translateY(0); }
        }

        .pdf-exporting .story-content p {
          opacity: 1 !important;
          transform: none !important;
          animation: none !important;
        }

        .story-content p:first-of-type::first-letter {
          float: left;
          font-size: 5rem;
          line-height: 4rem;
          padding-top: 0.5rem;
          padding-right: 0.75rem;
          font-weight: bold;
          color: #d4af37;
          font-family: 'Cormorant Garamond', serif;
        }
      `}} />
    </div>
  );
}
