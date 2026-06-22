import React, { useRef, useEffect, useState } from 'react';
import { VideoOff, RefreshCw, Info, X } from 'lucide-react';
import GlareHover from './GlareHover';
import ShinyText from './ShinyText';

const FULL_MESSAGE = `Project 1 — 3D Animated Scrolling Website

This is my 3D animated scrolling website — an interactive portfolio experience designed to guide you through content with smooth, scroll-driven 3D transitions. As you explore, 3D models, layered scenes, and animated micro-interactions respond to scrolling and cursor movement to create a cinematic, immersive journey. The site balances visual richness with performance: models are optimized, animations are GPU-accelerated, and lazy-loading is used to keep load times low across devices. Built using modern web technologies, the project demonstrates my skills in 3D asset integration, responsive layout design, scroll-based animation choreography, and front-end optimization.

Key features:

Scroll-driven 3D scene transitions and parallax depth

Interactive micro-interactions tied to cursor and scroll

Optimized 3D assets and texture compression for fast loads

Responsive design for desktop and mobile`;

const FAUG_MESSAGE = `🎮 FAU-G Domination Web Project

Quick Overview
A responsive web project showcasing FAU-G: Domination — India's premier 5v5 military combat FPS game featuring elite border defense operations.

🔧 Technical Details
Aspect	Information
Platform	Vercel (Next.js/React deployment)
URL	fau-g-saumyabari.vercel.app
Tech Stack	HTML, CSS, JavaScript, Responsive UI
Type	Game Showcase / Portfolio Website

⭐ Key Features
Game Lore Showcase — Interactive storytelling featuring FAU-G specialized unit narrative led by commander Dhillon

Feature Highlights — Detailed breakdown of 40+ weapons, 10 unique characters, and 4 Indian maps (Jodhpur, Mumbai, Delhi, Chennai)

Visual Design — Clean, modern UI with military-themed aesthetics and responsive layout

Operation Status Display — Live feed indicator showing "Sector 7 Briefing - Operation Silent Sentry"

🎯 What I Built
Developed a professional gaming showcase website that:

Introduces FAU-G: Domination game mechanics (5v5 FPS, Team Deathmatch, 1v1 modes)

Presents immersive plot narrative with branching story elements

Displays technical specifications (Unity engine, 460MB size, 90fps support)

Features India map locations with regional authenticity

💡 Skills Demonstrated
Front-end Web Development (HTML, CSS, JavaScript)

Responsive UI Design

Content Structure & Information Architecture

Storytelling Through Web Design

Vercel Deployment & Hosting

🏆 Personal Connection
Top 10 Finalist — FAU-G Bharat League (FBL) 2.0 Grand Finals

Competed among 50 elite players in league | Top 150 nationwide

Prize Pool: ₹1 Crore INR

Fau-G ID: 8564E421DDBEE95F

Met Akshay Kumar (FAU-G mentor) at LAN finals`;

const GREETINGS_MESSAGE = `Project Title: Interactive Personalized Greetings & Celebration Platform


Role: Frontend Developer / UI-UX Designer

Tech Stack: HTML5, CSS3 (Tailwind CSS / Glassmorphic UI), Vanilla JavaScript, Netlify Deployment.

1. Project Overview
An immersive, interactive web application designed to create, customize, and share dynamic digital greeting experiences for special occasions like Birthdays, Anniversaries, Achievements, and Festive Functions. Moving away from static, traditional e-cards, this platform leverages modern web technologies to deliver cinematic, high-end visual animations and personalized multimedia experiences that users can gift to their loved ones.

2. Core & Newly Added Key Features
Occasion-Specific Templates: Dedicated, curated themes for various events including Happy Birthday, Wedding Anniversaries, Graduation, and Festive Functions, each featuring unique color palettes and visual styles.

Modern Premium UI/UX Aesthetic: Designed using a sleek Glassmorphism interface combined with luxurious or cyberpunk-inspired visual elements, responsive layouts, and interactive micro-interactions.

Dynamic Multimedia Integration: Suppports integrated audio configurations (AUDIO_CONFIG) allowing users to pair custom background tracks or thematic songs matching the occasion.

Interactive Event Triggers: Implements custom JavaScript logic to drive animations, timed message reveals, visual countdowns, and confetti bursts when a recipient opens their digital gift.

Fully Responsive Architecture: Optimized for a seamless viewing experience across all devices, ensuring the greeting layout looks pristine on smartphones, tablets, and desktops alike.

3. Technical Accomplishments & Implementation Details
DOM Manipulation & State Management: Used clean, vanilla JavaScript to handle user choices, control animations, configure sound playback states, and dynamically update the interface without heavy external frameworks.

Advanced Styling: Engineered lightweight styling via Tailwind CSS / pure CSS transitions, leveraging glass effect backdrops, custom glow effects, and physics-optimized animation keyframes.

Production Deployment: Configured a continuous deployment pipeline using Git and Netlify to ensure instant updates and reliable uptime for live viewing.`;

interface TypewriterTextProps {
  text: string;
  onComplete?: () => void;
}

function TypewriterText({ text, onComplete }: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    setDisplayedText('');

    // Write snappy typewriter styling preserving long words seamlessly
    const timer = setInterval(() => {
      index += 3;
      if (index >= text.length) {
        setDisplayedText(text);
        clearInterval(timer);
        if (onComplete) onComplete();
      } else {
        setDisplayedText(text.slice(0, index));
      }
    }, 10);

    return () => clearInterval(timer);
  }, [text, onComplete]);

  return (
    <div className="whitespace-pre-line leading-relaxed">
      {displayedText}
      {displayedText.length < text.length && (
        <span className="inline-block w-2 sm:w-2.5 h-5 sm:h-7 bg-yellow-400 animate-pulse ml-1 align-middle" />
      )}
    </div>
  );
}

export default function ProjectVideoScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [videoDuration, setVideoDuration] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [showRedInfoButton, setShowRedInfoButton] = useState(false);
  const [showYellowInfoButton, setShowYellowInfoButton] = useState(false);
  const [showBlueInfoButton, setShowBlueInfoButton] = useState(false);
  const [showThankYouText, setShowThankYouText] = useState(false);
  const [activeModal, setActiveModal] = useState<'red' | 'yellow' | 'blue' | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [windowHeight, setWindowHeight] = useState(typeof window !== 'undefined' ? window.innerHeight : 800);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Targets and lerped metrics for buttery fluid video scrubbing
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const nextTimeRef = useRef<number | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);
  const isModalOpenRef = useRef(activeModal !== null);
  const isInViewRef = useRef(false);
  const lastSeekTimeRef = useRef(0);

  // Setup IntersectionObserver so we only run rendering cycles when inside or close to the viewport
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        isInViewRef.current = entry.isIntersecting;
      },
      {
        rootMargin: '100px 0px 100px 0px',
        threshold: 0.01
      }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    isModalOpenRef.current = activeModal !== null;
    
    // Smoothly disable background body scrolling to preserve scroll focus and prevent disjointed jumps
    if (activeModal !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  const posterUrl = '/src/assets/images/project_poster_1781782070658.jpg';
  const videoUrl = 'https://res.cloudinary.com/dhc0phwyg/video/upload/q_auto:best/v1781779822/project_ejooim.mp4';

  // 1. Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // 2. Continuous animation loop for buttery smooth (lerped) video seeking
  useEffect(() => {
    if (prefersReducedMotion || videoError) return;
    if (!isInView) {
      return;
    }

    let activeVideo = videoRef.current;
    let seekedAttached = false;

    const handleSeekedEvent = () => {
      if (nextTimeRef.current !== null) {
        const time = nextTimeRef.current;
        nextTimeRef.current = null;
        if (activeVideo) {
          activeVideo.currentTime = time;
        }
      }
    };

    const animateSeek = () => {
      if (!activeVideo && videoRef.current) {
        activeVideo = videoRef.current;
      }

      if (activeVideo && !seekedAttached) {
        activeVideo.addEventListener('seeked', handleSeekedEvent);
        seekedAttached = true;
      }

      // Freeze scrolling and seeking of video when the info modal is open
      if (isModalOpenRef.current) {
        animationFrameIdRef.current = requestAnimationFrame(animateSeek);
        return;
      }

      // Responsive lerpFactor: Snappier on mobile (0.08) for lag-free responsiveness, highly damped (0.04) on PC for cinematic luxury motion
      const isMobile = window.innerWidth < 768;
      const lerpFactor = isMobile ? 0.08 : 0.04; 

      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0001) {
        currentProgressRef.current += diff * lerpFactor;
        
        // Bind range to exact boundaries
        if (currentProgressRef.current < 0) currentProgressRef.current = 0;
        if (currentProgressRef.current > 1) currentProgressRef.current = 1;

        if (activeVideo && videoDuration !== null && videoDuration > 0) {
          const targetTime = currentProgressRef.current * videoDuration;
          
          if (Math.abs(activeVideo.currentTime - targetTime) > 0.01) {
            if (!isNaN(targetTime) && isFinite(targetTime)) {
              const now = performance.now();
              const isMoving = Math.abs(diff) > 0.005;
              const throttleInterval = (isMobile && isMoving) ? 30 : 16;
              
              if (now - lastSeekTimeRef.current >= throttleInterval) {
                lastSeekTimeRef.current = now;
                if (activeVideo.seeking) {
                  nextTimeRef.current = targetTime;
                } else {
                  activeVideo.currentTime = targetTime;
                }
              }
            }
          }
        }
      } else if (currentProgressRef.current !== targetProgressRef.current) {
        currentProgressRef.current = targetProgressRef.current;

        if (activeVideo && videoDuration !== null && videoDuration > 0) {
          const targetTime = currentProgressRef.current * videoDuration;
          if (!isNaN(targetTime) && isFinite(targetTime)) {
            const now = performance.now();
            const throttleInterval = isMobile ? 30 : 16;
            if (now - lastSeekTimeRef.current >= throttleInterval) {
              lastSeekTimeRef.current = now;
              if (activeVideo.seeking) {
                nextTimeRef.current = targetTime;
              } else {
                activeVideo.currentTime = targetTime;
              }
            }
          }
        }
      }

      // Check for exact state display ranges:
      // Red button appears after 5.0s of scroll/video and disappears after 1s (at 6.0s)
      // Yellow button appears after 6.0s and stays for 1.18 seconds (to 7.18s)
      // Blue button appears 0.22s after yellow disappears (at 7.40s) and stays for 1.0 second (to 8.40s)
      // Thank you text appears after 10.0s of scroll/video and stays for 2.15s (to 12.15s)
      const maxDuration = Math.max(videoDuration || 0, 13.0);
      const estimatedTime = currentProgressRef.current * maxDuration;
      const shouldShowRed = estimatedTime >= 5.0 && estimatedTime < 6.0;
      const shouldShowYellow = estimatedTime >= 6.0 && estimatedTime < 7.18;
      const shouldShowBlue = estimatedTime >= 7.40 && estimatedTime < 8.40;
      const shouldShowThankYou = estimatedTime >= 10.0 && estimatedTime < 12.15;

      setShowRedInfoButton(shouldShowRed);
      setShowYellowInfoButton(shouldShowYellow);
      setShowBlueInfoButton(shouldShowBlue);
      setShowThankYouText(shouldShowThankYou);
      setScrollProgress(currentProgressRef.current);

      animationFrameIdRef.current = requestAnimationFrame(animateSeek);
    };

    animationFrameIdRef.current = requestAnimationFrame(animateSeek);

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (activeVideo && seekedAttached) {
        activeVideo.removeEventListener('seeked', handleSeekedEvent);
      }
    };
  }, [videoDuration, prefersReducedMotion, videoError, isInView]);

  // 3. Scroll event listener updating a raw Ref coordinates instead of state
  useEffect(() => {
    const handleScroll = () => {
      if (isModalOpenRef.current) return;
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
      const totalScrollableHeight = rect.height - viewportHeight;
      const currentScroll = -rect.top;

      let progress = 0;
      if (totalScrollableHeight > 0) {
        progress = Math.max(0, Math.min(1, currentScroll / totalScrollableHeight));
      }

      targetProgressRef.current = progress;

      // Fallback progress-based lookup when animate loop is not running (reduced motion or video error)
      if (prefersReducedMotion || videoError) {
        const maxDuration = Math.max(videoDuration || 0, 13.0);
        const estimatedTime = progress * maxDuration;
        setShowRedInfoButton(estimatedTime >= 5.0 && estimatedTime < 6.0);
        setShowYellowInfoButton(estimatedTime >= 6.0 && estimatedTime < 7.18);
        setShowBlueInfoButton(estimatedTime >= 7.40 && estimatedTime < 8.40);
        setShowThankYouText(estimatedTime >= 10.0 && estimatedTime < 12.15);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion, videoError]);

  // Handle meta loaded successfully
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const duration = videoRef.current.duration;
      if (duration && !isNaN(duration)) {
        setVideoDuration(duration);
        setIsLoading(false);
        videoRef.current.currentTime = 0;
      }
    }
  };

  // Fallback if video failed to load properly
  const handleVideoError = () => {
    setVideoError(true);
    setIsLoading(false);
  };

  // High-performance mathematical easing for buttons & text with subtle depth-of-field blur and 3D parallax
  const getOverlayStyles = (item: 'red' | 'yellow' | 'blue' | 'thankyou') => {
    const maxDuration = Math.max(videoDuration || 0, 13.0);
    const t = scrollProgress * maxDuration;
    
    let start = 0;
    let end = 0;
    let baseTranslateY = 0;

    const isPortrait = windowHeight > windowWidth;
    const isShortHeight = windowHeight < 720;
    const isMobileSimulated = isPortrait || isShortHeight;
    
    if (item === 'red') {
      start = 5.0;
      end = 6.0;
      baseTranslateY = 0;
    } else if (item === 'yellow') {
      start = 6.0;
      end = 7.18;
      baseTranslateY = isMobileSimulated
        ? (windowWidth < 640 ? 30 : 45)
        : (windowWidth < 640 ? 56 : windowWidth < 768 ? 80 : 96);
    } else if (item === 'blue') {
      start = 7.40;
      end = 8.40;
      baseTranslateY = isMobileSimulated
        ? (windowWidth < 640 ? 55 : 85)
        : (windowWidth < 640 ? 88 : windowWidth < 768 ? 160 : 192);
    } else if (item === 'thankyou') {
      start = 10.0;
      end = 12.15;
      baseTranslateY = 0;
    }

    if (t < start || t > end) {
      return { 
        opacity: 0, 
        transform: `translateY(${baseTranslateY + 48}px) scale(0.95)`, 
        filter: 'blur(12px)',
        pointerEvents: 'none' as const 
      };
    }

    const duration = end - start;
    const mid = (start + end) / 2;
    const progress = (t - start) / duration; // 0 to 1
    const offsetPercent = (t - mid) / (duration / 2); // -1 to +1

    let blur = 0;
    let opacity = 1;
    let scale = 1;
    let translateY = baseTranslateY;

    if (progress < 0.25) {
      // Entering: Fade in, scale up, and sharpen
      const ratio = progress / 0.25; 
      opacity = ratio;
      blur = (1 - ratio) * 12;
      scale = 0.95 + (0.05 * ratio);
      translateY = baseTranslateY + (48 * (1 - ratio));
    } else if (progress > 0.75) {
      // Exiting: Fade out, scale up larger, and defocus blur
      const ratio = (1 - progress) / 0.25; 
      opacity = ratio;
      blur = (1 - ratio) * 16;
      scale = 1.05 - (0.05 * ratio);
      translateY = baseTranslateY - (48 * (1 - ratio));
    }

    // Parallax sliding depth drift
    const parallaxY = offsetPercent * -24; 

    return {
      opacity,
      transform: `translateY(${translateY + parallaxY}px) scale(${scale})`,
      filter: `blur(${blur}px)`,
      transition: 'opacity 150ms cubic-bezier(0.16, 1, 0.3, 1), transform 150ms cubic-bezier(0.16, 1, 0.3, 1), filter 150ms cubic-bezier(0.16, 1, 0.3, 1)',
      pointerEvents: opacity > 0.1 ? ('auto' as const) : ('none' as const),
    };
  };

  return (
    <section
      ref={containerRef}
      id="project-scroll-section"
      className="relative w-full h-[450vh] md:h-[1100vh] bg-black text-white border-t border-white/5"
    >
      {/* Sticky viewport content block supporting dynamic dynamic-height viewports (100dvh) for mobile */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-black">
        {/* Luxury Black Leather Texture Background Underlay */}
        <div className="absolute inset-0 w-full h-full -z-20 select-none pointer-events-none overflow-hidden">
          <img
            src="https://st2.depositphotos.com/4327493/6400/i/450/depositphotos_64000271-Luxury-black-leather-texture-background.jpg"
            alt="Luxury Leather Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90 transition-opacity duration-700"
          />
          {/* Subtle dark vignette overlay to enhance premium look and deep contrast */}
          <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black via-transparent to-black/50 pointer-events-none" />
        </div>

        {/* Soft background ambient underlay */}
        <div className="absolute w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-indigo-500/10 blur-[130px] -z-10 pointer-events-none" />

        {/* Video Frame: Using object-contain on mobile/tablets to prevent cropped details, switching seamlessly to object-cover on wider PC displays */}
        {!prefersReducedMotion && !videoError ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl}
            muted
            playsInline
            autoPlay={false}
            controls={false}
            preload="auto"
            className={`absolute inset-0 w-full h-full select-none pointer-events-none transition-all duration-300 md:duration-500 ${
              windowHeight > windowWidth ? 'object-contain' : 'object-contain md:object-cover'
            }`}
            style={{
              opacity: isInView ? 1 : 0,
              visibility: isInView ? 'visible' : 'hidden',
            }}
            onLoadedMetadata={handleLoadedMetadata}
            onError={handleVideoError}
          />
        ) : (
          /* Reduced Motion / Fallback Poster */
          <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
            <img
              src={posterUrl}
              alt="Project background poster mockup"
              referrerPolicy="no-referrer"
              className={`w-full h-full select-none pointer-events-none transition-all duration-300 ${
                windowHeight > windowWidth ? 'object-contain' : 'object-contain md:object-cover'
              }`}
            />
          </div>
        )}

        {/* Video Initialization Overlay with Indigo Custom Premium Cybernetic Loading Skeleton */}
        {isLoading && !prefersReducedMotion && !videoError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/95 select-none pointer-events-none p-4 overflow-hidden">
            {/* Ambient tech grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-45" />
            
            {/* Indigo styling corner brackets */}
            <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-indigo-500/60 animate-pulse" />
            <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-indigo-500/60 animate-pulse" />
            <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-indigo-500/60 animate-pulse" />
            <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-indigo-500/60 animate-pulse" />

            {/* Shimmering scanning laser effect across the screen */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50 blur-[1px] animate-[bounce_3.5s_infinite]" />

            {/* Simulated Header HUD */}
            <div className="absolute top-6 left-16 right-16 flex justify-between items-center text-[10px] font-mono tracking-widest text-zinc-500 max-sm:hidden">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                <span>FEED: COMPONENT_SCROLL_STREAM</span>
              </div>
              <div>COORDINATE: 34.052 / -118.243 [STABLE]</div>
              <div>RENDERER: WEBGL_CYBER_PIPELINE</div>
            </div>

            {/* Central Holographic Cybernetic Reticle */}
            <div className="relative flex flex-col items-center justify-center gap-6 max-w-md w-full">
              {/* Outer pulsing ring */}
              <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full border border-dashed border-indigo-500/30 animate-[spin_12s_linear_infinite] flex items-center justify-center">
                {/* Inner solid glowing circle */}
                <div className="w-20 h-20 md:w-26 md:h-26 rounded-full border border-indigo-500/40 flex items-center justify-center">
                  <RefreshCw className="w-8 h-8 text-indigo-400 animate-[spin_2s_linear_infinite]" />
                </div>
                {/* Visual tech crosshairs */}
                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[1px] h-2 bg-indigo-500/70" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[1px] h-2 bg-indigo-500/70" />
                <div className="absolute top-1/2 -translate-y-1/2 left-0 h-[1px] w-2 bg-indigo-500/70" />
                <div className="absolute top-1/2 -translate-y-1/2 right-0 h-[1px] w-2 bg-indigo-500/70" />
              </div>

              {/* Status and message console */}
              <div className="text-center space-y-2">
                <div className="text-indigo-400 font-mono text-xs md:text-sm tracking-[0.25em] font-black uppercase max-w-xs animate-pulse">
                  FEED QUALITY VERIFICATION...
                </div>
                <div className="text-zinc-400 font-mono text-[9px] md:text-[11px] tracking-wide max-w-xs animate-pulse uppercase">
                  Stabilizing video matrices & rendering device frames. Adapting stream telemetry dynamically...
                </div>
              </div>

              {/* Simulated progress wireframe skeleton bar */}
              <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden relative">
                <div className="absolute left-0 top-0 h-full w-2/3 bg-gradient-to-r from-indigo-600 to-violet-500 rounded-full animate-[shimmer_1.5s_infinite] bg-[length:200%_100%]" style={{
                  backgroundImage: 'linear-gradient(90deg, #4f46e5 0%, #8b5cf6 50%, #4f46e5 100%)',
                  animation: 'shimmer 1.5s infinite linear'
                }} />
              </div>
            </div>

            {/* Bottom metadata footer bar */}
            <div className="absolute bottom-6 left-10 right-10 flex justify-between items-center font-mono text-[9px] text-zinc-600 max-sm:hidden">
              <div>PREVENT_LAYOUT_SHIFT: ON</div>
              <div>GRID_ALIGNMENT: ACTIVE</div>
              <div>STABILIZING_BUFFER...</div>
            </div>

            {/* Custom inline styling for shimmer animation to guarantee load-time beauty */}
            <style>{`
              @keyframes shimmer {
                0% { background-position: -200% 0; }
                100% { background-position: 200% 0; }
              }
            `}</style>
          </div>
        )}

        {/* Centered Red Info Button (5s to 6s) */}
        {showRedInfoButton && activeModal === null && (
          <div style={getOverlayStyles('red')} className="absolute z-25 select-none transition-all duration-150 flex flex-col items-center justify-center text-center gap-3 max-w-[90vw]">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-red-400 font-bold uppercase text-shadow-cinematic">
              Featured Project I
            </span>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-sans font-extrabold text-white tracking-tight uppercase leading-none text-shadow-cinematic mb-1">
              3D Animated Scroll
            </h3>
            <GlareHover
              borderRadius="0px"
              background="transparent"
              borderColor="transparent"
              glareColor="#ffffff"
              glareOpacity={0.4}
              className="hover:scale-105 sm:hover:scale-110 active:scale-95 animate-bounce cursor-pointer flex-shrink-0"
              style={{ animationDuration: '3s' }}
            >
              <button
                onClick={() => setActiveModal('red')}
                className="flex items-center justify-center bg-gradient-to-r from-red-600 via-rose-500 to-red-700 text-white font-sans font-bold text-[10px] sm:text-base px-3.5 sm:px-8 py-2 sm:py-3.5 rounded-none shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_30px_rgba(220,38,38,0.85)] border border-red-500 uppercase tracking-wider cursor-pointer font-semibold"
                title="View Red Project Info"
              >
                <Info className="w-3.5 h-3.5 sm:w-5 sm:h-5 mr-1 sm:mr-2 animate-pulse text-white flex-shrink-0" />
                <span>Info</span>
              </button>
            </GlareHover>
          </div>
        )}

        {/* Centered Yellow Info Button (6s to 7.18s) - Rendered slightly lower using custom responsive transform */}
        {showYellowInfoButton && activeModal === null && (
          <div style={getOverlayStyles('yellow')} className="absolute z-25 select-none transition-all duration-150 flex flex-col items-center justify-center text-center gap-3 max-w-[90vw]">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-yellow-400 font-bold uppercase text-shadow-cinematic">
              Featured Project II
            </span>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-sans font-extrabold text-white tracking-tight uppercase leading-none text-shadow-cinematic mb-1">
              FAU-G Domination
            </h3>
            <GlareHover
              borderRadius="0px"
              background="transparent"
              borderColor="transparent"
              glareColor="#ffffff"
              glareOpacity={0.4}
              className="hover:scale-105 sm:hover:scale-110 active:scale-95 animate-bounce cursor-pointer flex-shrink-0"
              style={{ animationDuration: '3s' }}
            >
              <button
                onClick={() => setActiveModal('yellow')}
                className="flex items-center justify-center bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 text-black font-sans font-bold text-xs sm:text-base px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-none shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:shadow-[0_0_30px_rgba(234,179,8,0.85)] border border-yellow-400 uppercase tracking-wider cursor-pointer font-semibold"
                title="View Yellow Project Info"
              >
                <Info className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 animate-pulse text-black flex-shrink-0" />
                <span>Info</span>
              </button>
            </GlareHover>
          </div>
        )}

        {/* Centered Blue Info Button (7.40s to 8.40s) - Rendered further down below yellow button using custom responsive transform */}
        {showBlueInfoButton && activeModal === null && (
          <div style={getOverlayStyles('blue')} className="absolute z-25 select-none transition-all duration-150 flex flex-col items-center justify-center text-center gap-3 max-w-[90vw]">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-blue-400 font-bold uppercase text-shadow-cinematic">
              Featured Project III
            </span>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-sans font-extrabold text-white tracking-tight uppercase leading-none text-shadow-cinematic mb-1">
              Interactive Greetings
            </h3>
            <GlareHover
              borderRadius="0px"
              background="transparent"
              borderColor="transparent"
              glareColor="#ffffff"
              glareOpacity={0.4}
              className="hover:scale-105 sm:hover:scale-110 active:scale-95 animate-bounce cursor-pointer flex-shrink-0"
              style={{ animationDuration: '3s' }}
            >
              <button
                onClick={() => setActiveModal('blue')}
                className="flex items-center justify-center bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 text-white font-sans font-bold text-xs sm:text-base px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-none shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.85)] border border-blue-500 uppercase tracking-wider cursor-pointer font-semibold"
                title="View Blue Project Info"
              >
                <Info className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 animate-pulse text-white flex-shrink-0" />
                <span>Info</span>
              </button>
            </GlareHover>
          </div>
        )}

        {/* Centered Golden "THANK YOU FOR VISIT" text with shiny effect, without background / fade / blur, in elegant wedding calligraphy */}
        {showThankYouText && activeModal === null && (
          <div style={getOverlayStyles('thankyou')} className="absolute inset-0 z-25 flex items-center justify-center p-4 select-none pointer-events-none transition-all duration-150">
            <div className="text-center max-w-xs sm:max-w-xl flex items-center justify-center">
              <ShinyText
                text="Thankyou For Visit"
                speed={2.5}
                color="#e0a92a"
                shineColor="#ffffff"
                spread={70}
                className="font-romantic text-5xl sm:text-7xl md:text-8xl text-center filter drop-shadow-[0_3px_15px_rgba(0,0,0,0.95)] drop-shadow-[0_0_20px_rgba(224,169,42,0.3)] select-none leading-normal py-4"
              />
            </div>
          </div>
        )}

        {/* Floating Black Box Modal with Typewriter Animation */}
        {activeModal !== null && (
          <div className="absolute inset-0 z-30 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/95 backdrop-blur-md">
            <div className={`relative w-full max-w-4xl max-h-[85vh] overflow-y-auto bg-zinc-950/98 p-6 sm:p-10 md:p-12 rounded-2xl flex flex-col scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent ${
              activeModal === 'red'
                ? 'border border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.15)]'
                : activeModal === 'yellow'
                ? 'border border-yellow-500/30 shadow-[0_0_50px_rgba(234,179,8,0.15)]'
                : 'border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.15)]'
            }`}>
              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white border border-red-500/30 p-2 rounded-full transition-all duration-300 cursor-pointer z-40"
                aria-label="Close message"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Typewriter writing animation inside black box with cursive font with gradient and shadow behind */}
              <div className={`text-lg sm:text-2xl md:text-3xl lg:text-[28px] leading-relaxed font-semibold pr-4 py-2 mt-4 select-text ${
                activeModal === 'red'
                  ? 'glow-cursive-red-gradient'
                  : activeModal === 'yellow'
                  ? 'glow-cursive-golden-white'
                  : 'glow-cursive-blue-gradient'
              }`}>
                <TypewriterText text={
                  activeModal === 'red'
                    ? FULL_MESSAGE
                    : activeModal === 'yellow'
                    ? FAUG_MESSAGE
                    : GREETINGS_MESSAGE
                } />
              </div>

              {/* Source Button in Yellow/Golden Gradient for Yellow Modal */}
              {activeModal === 'yellow' && (
                <div className="mt-8 mb-4 flex justify-center">
                  <a
                    href="https://fau-g-saumyabari.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="z-40 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 hover:from-yellow-400 hover:via-amber-300 hover:to-yellow-500 text-black font-sans font-extrabold text-sm sm:text-base px-6 py-3 sm:py-3.5 rounded-xl shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_35px_rgba(234,179,8,0.75)] border border-yellow-400/50 transform hover:scale-105 active:scale-95 transition-all duration-300 select-none cursor-pointer uppercase tracking-wider"
                  >
                    Source
                  </a>
                </div>
              )}

              {/* Source Button in Blue Gradient for Blue Modal */}
              {activeModal === 'blue' && (
                <div className="mt-8 mb-4 flex justify-center">
                  <a
                    href="https://saanurexx.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="z-40 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600 hover:from-blue-400 hover:via-sky-300 hover:to-blue-500 text-white font-sans font-extrabold text-sm sm:text-base px-6 py-3 sm:py-3.5 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_35px_rgba(59,130,246,0.75)] border border-blue-400/50 transform hover:scale-105 active:scale-95 transition-all duration-300 select-none cursor-pointer uppercase tracking-wider"
                  >
                    Source
                  </a>
                </div>
              )}

              {/* Ambient premium lights */}
              {activeModal === 'red' ? (
                <>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
                </>
              ) : activeModal === 'yellow' ? (
                <>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
                </>
              ) : (
                <>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
