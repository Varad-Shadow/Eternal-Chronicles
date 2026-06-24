import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { useStoryStore } from '../store/useStoryStore';

/* ─────────────────────────────────────────────────────────────────────────── */
/* GSAP Background Atmosphere (Rays, Dust, Foliage)                            */
/* ─────────────────────────────────────────────────────────────────────────── */
function AtmosphericBackground() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      // Light Rays looping
      gsap.to('.light-ray', {
        x: '+=50',
        opacity: 0.7,
        duration: 8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        stagger: 2,
      });

      // Dust Motes looping
      gsap.to('.dust-mote', {
        y: '-=100',
        x: 'random(-50, 50)',
        rotation: 'random(-90, 90)',
        opacity: 0,
        duration: 'random(5, 10)',
        repeat: -1,
        ease: 'none',
        stagger: {
          each: 0.5,
          from: 'random'
        }
      });

      // Rustling Foliage looping (gentle sway)
      gsap.to('.foliage', {
        rotation: 'random(-2, 2)',
        transformOrigin: 'top center',
        duration: 'random(3, 5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.2
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Ancient Library Ambient Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FDFBF7] via-[#F4EFEB] to-[#E6E0D4] opacity-90" />
      
      {/* Crepuscular Rays */}
      <div className="light-ray absolute -top-20 left-[10%] w-[30%] h-[150%] bg-gradient-to-b from-white/30 to-transparent transform -rotate-45 blur-2xl" />
      <div className="light-ray absolute -top-20 left-[40%] w-[20%] h-[150%] bg-gradient-to-b from-white/20 to-transparent transform -rotate-45 blur-3xl" />
      
      {/* Dust Motes */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div 
          key={i} 
          className="dust-mote absolute rounded-full bg-[#C5A059]"
          style={{
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + 20 + '%',
            opacity: Math.random() * 0.5 + 0.1,
            filter: 'blur(1px)'
          }}
        />
      ))}
      
      {/* Rustling Foliage Silhouettes at the edges */}
      <div className="foliage absolute -top-10 -left-10 w-64 h-64 bg-[#2A4B7C] opacity-5 blur-[40px] rounded-full" />
      <div className="foliage absolute top-1/2 -right-20 w-96 h-96 bg-[#2A4B7C] opacity-5 blur-[50px] rounded-full" />

      {/* Note: Faint 3D Books are handled by MagicBackground with Three.js now */}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* Interactive Particle Cursor System                                          */
/* ─────────────────────────────────────────────────────────────────────────── */
function StardustCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      // Spawn new particles on mouse move
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: mouse.x,
          y: mouse.y,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 1,
          size: Math.random() * 3 + 1
        });
      }
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;
        p.size *= 0.95;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        // Light gold trail
        ctx.fillStyle = `rgba(197, 160, 89, ${p.life})`;
        ctx.fill();
      }
      particles = particles.filter(p => p.life > 0);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50 mix-blend-screen" />;
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* 10 Chapters Masonry Grid Card                                               */
/* ─────────────────────────────────────────────────────────────────────────── */
function StoryCard({ cardData, onStart }) {
  const { index, isAction, title, subtitle, pathData } = cardData;
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Hover 3D Perspective shift
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = (x / rect.width - 0.5) * 20; // max 10 deg
    const yPct = (y / rect.height - 0.5) * -20;
    
    // Performance Optimization: 
    // will-change: transform is applied via CSS class `will-change-transform` 
    // GSAP effectively uses requestAnimationFrame internally for smooth performance without frame drops
    gsap.to(cardRef.current, {
      rotateY: xPct,
      rotateX: yPct,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.7,
      ease: 'power2.out'
    });
  };

  // Increasing the speed of the internal card animations by 1.5x on hover
  const animDuration = isHovered ? 0.66 : 1;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      // Glassmorphism 2.0 with refractive quality (backdrop-saturate-150 and blur-xl)
      className={`relative shrink-0 w-[300px] h-[400px] rounded-2xl cursor-pointer flex flex-col justify-between p-8 border backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 will-change-transform ${
        isAction 
          ? 'bg-[#2A4B7C]/10 border-[#2A4B7C]/40 hover:bg-[#2A4B7C]/20' 
          : 'bg-white/40 border-white/60 hover:bg-white/60 shadow-[0_15px_35px_rgba(197,160,89,0.05)]'
      }`}
      style={{ transformStyle: 'preserve-3d' }}
      onClick={isAction ? onStart : undefined}
    >
      {/* Dynamic Icon SVG with SVG Path Masking (Write-On) and Breathing Effect */}
      <div className="relative w-16 h-16 rounded-full flex items-center justify-center bg-white/50 shadow-inner">
        <motion.svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke={isAction ? "#2A4B7C" : "#C5A059"}
          strokeWidth="1.5" 
          className="w-8 h-8"
          animate={{ 
            scale: isHovered ? 1.15 : 1,
            opacity: isHovered ? 1 : 0.8 
          }}
          transition={{ duration: animDuration, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        >
          <motion.path 
            d={pathData}
            initial={{ pathLength: 0, strokeDasharray: 1, strokeDashoffset: 1 }}
            animate={{ pathLength: 1, strokeDashoffset: 0 }}
            transition={{ duration: 2, ease: "easeInOut", delay: index * 0.2 }}
          />
        </motion.svg>
      </div>

      <div className="transform-style-3d translate-z-10">
        {/* Classic Serif for Old Headers */}
        <h3 className={`font-cinzel text-xl font-bold mb-2 tracking-widest ${isAction ? 'text-[#2A4B7C]' : 'text-[#2C3539]'}`}>
          {title}
        </h3>
        {/* Monospace/Sans for New Data Labels */}
        <p className="font-mono text-[10px] text-[#6B7A8F] uppercase tracking-widest">
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────── */
/* Main Landing Page Component                                                 */
/* ─────────────────────────────────────────────────────────────────────────── */
export default function LandingPage() {
  const navigate = useNavigate();
  const { initializeQuestions } = useStoryStore();
  
  // Horizontal scroll logic
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  // Momentum smooth spring
  const springX = useSpring(x, { stiffness: 100, damping: 30, mass: 1 });

  const handleStart = () => {
    initializeQuestions();
    navigate('/questions');
  };

  useEffect(() => {
    initializeQuestions();
  }, []);

  return (
    <>
      <StardustCursor />

      {/* The 10-second Dolly-In Entrance Container */}
      <motion.div 
        className="fixed inset-0 w-full h-full overflow-hidden bg-[#FDFBF7]"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'easeOut' }}
      >
        <AtmosphericBackground />
        
        {/* Header (Old meets New contrast) */}
        <header className="absolute top-0 left-0 w-full z-40 p-8 flex justify-between items-start pointer-events-none">
          <div>
            <h1 className="font-cinzel text-4xl font-bold text-[#2C3539] tracking-widest drop-shadow-md">
              Eternal Chronicles
            </h1>
            <p className="font-sans text-[#2A4B7C] font-mono text-xs uppercase tracking-[0.3em] mt-2">
              SYS.ARCHIVE_VER_2.0
            </p>
          </div>
          <div className="font-sans font-mono text-[#6B7A8F] text-xs text-right hidden md:block">
            <p>AWAITING_INPUT...</p>
            <p className="opacity-50">CONNECTION_SECURE</p>
          </div>
        </header>

        {/* Horizontal Scroll Container (Pagination Scroll) */}
        <div ref={targetRef} className="absolute inset-0 z-20 h-[300vh]">
          {/* Sticky view that actually scrolls horizontally */}
          <div className="sticky top-0 w-full h-screen flex items-center overflow-hidden">
            <motion.div 
              style={{ x: springX }}
              className="flex gap-10 px-[10vw] pt-[10vh] pb-[5vh] items-center h-full w-[max-content]"
            >
              
              {/* Introduction Text Side Panel */}
              <div className="shrink-0 w-[400px] mr-12 transform-style-3d">
                <h2 className="font-cinzel text-5xl font-bold text-[#2C3539] leading-tight mb-6">
                  The <br/> Chronicle Glass
                </h2>
                <p className="font-sans text-[#6B7A8F] text-lg font-light leading-relaxed mb-8">
                  Step into the ethereal library. A bridge between ancient illuminated manuscripts and modern systemic truth. Scroll to reveal the chapters of your legacy.
                </p>
                <div className="font-sans font-mono text-[#2A4B7C] text-xs uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-ping" />
                  Scroll Down To Explore
                </div>
              </div>

              {/* 10 Chapters Masonry Row */}
              <div className="flex gap-8 items-center">
                {Array.from({ length: 10 }).map((_, i) => {
                  const isAction = i === 9;
                  const cardData = {
                    index: i,
                    isAction,
                    title: isAction ? "Begin Journey" : `Chapter ${i + 1}`,
                    subtitle: isAction ? "INITIALIZE_SEQUENCE" : "DATA_FRAGMENT_LOCKED",
                    pathData: isAction 
                      ? "M5 12H19M19 12L12 5M19 12L12 19" 
                      : "M12 2L2 7L12 12L22 7L12 2Z M2 17L12 22L22 17 M2 12L12 17L22 12"
                  };
                  return (
                    <div key={i} className={isAction ? "mt-16 ml-12" : (i % 2 === 0 ? "mt-16" : "-mt-16")}>
                      <StoryCard cardData={cardData} onStart={isAction ? handleStart : undefined} />
                    </div>
                  );
                })}
              </div>

            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
