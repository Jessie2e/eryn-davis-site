"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, Video, ChevronRight, HelpCircle, 
  Menu, X, ArrowRight, Music, Play, Pause
} from "lucide-react";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function ErynDavisWebsite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeVibe, setActiveVibe] = useState("wedding");
  
  // VIDEO PLAYER INTERACTIVE TRACKING STATES
  const [activeVideoKey, setActiveVideoKey] = useState<string>("beehive");

  // STATE FOR CUSTOM CURSOR & DYNAMIC HOVER STATES
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.tagName === "SELECT" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") || 
        target.closest("button") ||
        target.getAttribute("role") === "button"
      ) {
        setIsHoveringInteractive(true);
      } else {
        setIsHoveringInteractive(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Video Dictionary for centralized player configuration
  const videoPlaylist: Record<string, { src: string; tag: string; title: string; desc: string }> = {
    beehive: {
      src: "/beehive.mov",
      tag: "THE NICK STAGE TRACKS",
      title: '"BEEHIVE" — THE ROYALE MINKS',
      desc: "Eryn Davis fronting full high-octane rock performance grids."
    },
    ontherun: {
      src: "/ontherun.mov",
      tag: "VENUE: THE NICK",
      title: '"ON THE RUN" — MINKS LIVE',
      desc: "Raw, heavy band audio pacing cuts directly from the floor."
    },
    nightsweats: {
      src: "/nightsweats.mov",
      tag: "VENUE: THE NICK",
      title: '"NIGHT SWEATS" — MINKS LIVE',
      desc: "Evaluating heavy rhythm tracking frames and vocal projection loops."
    },
    hot2go1: {
      src: "/hot2go1.mov",
      tag: "OTEY'S FESTIVAL SET",
      title: '"HOT TO GO! (PART 1)" — CHAPPELL ROAN COVER',
      desc: "High-energy interactive pop performance sets delivered live outdoors."
    },
    hot2go2: {
      src: "/hot2go2.mov",
      tag: "OTEY'S FESTIVAL SET",
      title: '"HOT TO GO! (PART 2)" — LIVE COVER',
      desc: "Crowd hyping and explosive vocal variations live at Otey's."
    },
    jiggywithit: {
      src: "/jiggywithit.mov",
      tag: "OTEY'S FESTIVAL SET",
      title: '"GETTIN\' JIGGY WIT IT" — WILL SMITH COVER',
      desc: "Flawless retro hip-hop delivery and absolute full floor command."
    }
  };

  const eventTypes = [
    {
      id: "wedding",
      title: "Wedding Singer & MC",
      image: "/ErynDavis2.png",
      tagline: "FULL-THROTTLE ROMANCE & MASSIVE DANCE FLOORS",
      desc: "Not your average boring wedding routine. I bring powerhouse vocals, charismatic crowd pacing, and a crisp emcee styling that keeps your timeline moving flawlessly. Classic Southern magic with a rock-and-roll heartbeat. Roll Tide style.",
      includes: ["Custom tailored ceremony arrangements", "Vibrant, live cocktail acoustic hour", "4 hours of high-energy reception performance", "Complete professional premium audio & light arrays"],
      duration: "Custom sets up to 4 hours"
    },
    {
      id: "cocktail",
      title: "Cocktail Hour & Lounges",
      image: "/ErynDavis1.png",
      tagline: "SMOKY MOTOWN & REINVENTED ACOUSTIC CLASSICS",
      desc: "A rich, soulful atmosphere drenched in deep-cut soul, jazz standards, and modern pop hits flipped on their head. Designed specifically for high-end luxury cocktail spaces requiring an undeniable attitude.",
      includes: ["Curated jazz & classic R&B arrangements", "Sleek, low-profile performance setups", "Tailored background audio control between dynamic live sets"],
      duration: "1.5 to 2 hours of continuous flow"
    },
    {
      id: "festivals",
      title: "Festivals, Bars & Pride",
      image: "/ErynDavis3.png",
      tagline: "FEARLESS ROCK ENERGY & UNAPOLOGETIC INCLUSIVITY",
      desc: "Wild, explosive arena-style rock dynamics mixed with warm Southern charm. Building entirely electric environments where everyone belongs. Raising the roof and screaming Roll Pride all night long.",
      includes: ["High-intensity crowd engagement & custom sets", "Full festival stage audio projection power", "Explicitly inclusive, high-vibe spaces"],
      duration: "Up to 3 hours of high-impact performance"
    }
  ];

  return (
    <div className="bg-[#0D0D0D] text-[#FFFDF9] font-sans antialiased selection:bg-pink-600 selection:text-white min-h-screen overflow-x-hidden md:cursor-none">
      
      {/* CUSTOM CURSOR WITH FORCE-FALLBACK */}
      <div className="hidden md:block">
        <motion.div
          className="fixed top-0 left-0 rounded-full border pointer-events-none z-[100] bg-pink-500/5 shadow-[0_0_15px_rgba(236,72,153,0.2)]"
          animate={{ 
            x: mousePosition.x - (isHoveringInteractive ? 24 : 16), 
            y: mousePosition.y - (isHoveringInteractive ? 24 : 16),
            width: isHoveringInteractive ? 48 : 32,
            height: isHoveringInteractive ? 48 : 32,
            borderColor: isHoveringInteractive ? "#fbbf24" : "#ec4899",
            backgroundColor: isHoveringInteractive ? "rgba(251,191,36,0.05)" : "rgba(236,72,153,0.05)"
          }}
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
        />
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 bg-amber-400 rounded-full pointer-events-none z-[100]"
          animate={{ 
            x: mousePosition.x - 3, 
            y: mousePosition.y - 3,
            scale: isHoveringInteractive ? 1.5 : 1,
            backgroundColor: isHoveringInteractive ? "#ec4899" : "#fbbf24"
          }}
          transition={{ type: "spring", stiffness: 900, damping: 22, mass: 0.1 }}
        />
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Oswald:wght@500;700;800&display=swap');
        
        @media (min-width: 768px) {
          *, *:hover, a, button, select, input, textarea, [role="button"] {
            cursor: none !important;
          }
        }
      `}} />

      {/* ANALOG TEXTURE OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-[40] opacity-[0.015] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />

      {/* HEADER NAVIGATION */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#0D0D0D]/95 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a 
            href="#" 
            style={{ fontFamily: "'Alfa Slab One', serif" }} 
            className="text-2xl md:text-3xl tracking-tight text-white hover:text-pink-500 transition-colors"
          >
            ERYN DAVIS
          </a>
          
          <div className="hidden lg:flex items-center space-x-10 font-bold text-xs tracking-widest uppercase">
            <a href="#about" className="hover:text-pink-500 transition-colors">The Artist</a>
            <a href="#experience" className="hover:text-amber-400 transition-colors">The Experience</a>
            <a href="#tracks" className="hover:text-green-400 transition-colors">Tracks</a>
            <a href="#media" className="hover:text-purple-400 transition-colors">Fan Cams</a>
            <a href="#shows" className="hover:text-yellow-400 transition-colors">Dates</a>
            <a href="#book" className="bg-pink-600 text-white text-[11px] tracking-widest font-black px-6 py-2.5 hover:bg-white hover:text-black transition-all">
              BOOK EVENT
            </a>
          </div>

          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#0D0D0D] z-40 flex flex-col justify-center items-center space-y-8 text-3xl tracking-tight uppercase"
            style={{ fontFamily: "'Alfa Slab One', serif" }}
          >
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-pink-500">The Artist</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-400">The Experience</a>
            <a href="#tracks" onClick={() => setMobileMenuOpen(false)} className="hover:text-green-400">Tracks</a>
            <a href="#media" onClick={() => setMobileMenuOpen(false)} className="hover:text-purple-400">Fan Cams</a>
            <a href="#shows" onClick={() => setMobileMenuOpen(false)} className="hover:text-yellow-400">Dates</a>
            <a href="#book" onClick={() => setMobileMenuOpen(false)} className="bg-pink-600 text-white text-lg px-8 py-3">Book Now</a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-start pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/ErynDavis3.png" 
            alt="Eryn Davis Performing Live" 
            className="w-full h-full object-cover filter grayscale contrast-115 brightness-[0.85] transition-all duration-300"
            style={{ transform: "scale(1.15) translate(19%, -10%)" }} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/85 to-transparent md:max-w-3xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
        </div>

        {/* HIGH-VISIBILITY STAGE ATMOSPHERE LIGHTS */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              opacity: [0.35, 0.65, 0.35], 
              scale: [1, 1.3, 1],
              x: [-20, 30, -20],
              y: [20, -10, 20]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[15%] left-[-5%] w-[380px] h-[380px] bg-pink-500/45 rounded-full blur-[85px]"
          />
          <motion.div 
            animate={{ 
              opacity: [0.2, 0.5, 0.2], 
              scale: [1.2, 0.9, 1.2],
              x: [40, -10, 40],
              y: [-20, 20, -20]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[25%] left-[20%] w-[480px] h-[480px] bg-amber-400/30 rounded-full blur-[110px]"
          />
        </div>

        {/* FOREGROUND CONTENT ARCHITECTURE */}
        <div className="max-w-7xl mx-auto px-6 w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-10 xl:col-span-9 space-y-6 md:space-y-8">
            <span className="inline-block border border-pink-500/30 text-pink-400 font-bold tracking-[0.2em] uppercase text-[10px] px-3 py-1 bg-pink-950/40 backdrop-blur-sm">
              LIVE FROM ALABAMA • AVAILABLE NATIONWIDE
            </span>
            
            <h1 className="uppercase flex flex-col m-0 p-0 select-none">
              <span 
                style={{ fontFamily: "'Oswald', sans-serif" }}
                className="text-lg sm:text-2xl font-extrabold tracking-[0.25em] text-amber-400 block mb-2 leading-none"
              >
                ALABAMA'S FAVORITE
              </span>
              <span 
                style={{ fontFamily: "'Alfa Slab One', serif" }} 
                className="text-6xl sm:text-7xl md:text-8xl lg:text-[6.8rem] block text-white leading-[0.9] tracking-tight"
              >
                LIVE
              </span>
              <span 
                style={{ fontFamily: "'Alfa Slab One', serif" }} 
                className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.2rem] xl:text-[6.5rem] block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-600 leading-[0.95] tracking-normal pr-4"
              >
                ENTERTAINER
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl font-medium tracking-wide text-gray-300 max-w-xl leading-relaxed pt-2">
              Powerhouse vocals. Raw vintage attitude. Unforgettable nights.
              Roll Tide, Roll Pride.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#book" className="bg-white text-black font-black uppercase text-xs tracking-widest px-8 py-4 hover:bg-pink-600 hover:text-white transition-all flex items-center gap-2">
                SECURE YOUR DATE <ArrowRight size={14} />
              </a>
              <a href="#media" className="bg-transparent text-white border border-white/20 font-black uppercase text-xs tracking-widest px-8 py-4 hover:bg-white/10 transition-all flex items-center gap-2">
                <Video size={14} /> EXPLORE THE FAN CAMS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 relative z-10 px-6 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="absolute -inset-4 bg-gradient-to-tr from-purple-900/20 to-pink-900/20 rounded-full blur-2xl opacity-40" />
            
            <div className="relative w-full aspect-[4/5] bg-[#171717] p-3 border border-white/10">
              <img 
                src="/ErynDavis2.png" 
                alt="Eryn Davis Headshot" 
                className="w-full h-full object-cover filter contrast-115 grayscale saturate-50"
              />
              <div 
                style={{ fontFamily: "'Alfa Slab One', serif" }} 
                className="absolute bottom-6 -right-6 bg-amber-400 text-black text-xl px-4 py-2 tracking-tight uppercase transform rotate-2 shadow-xl"
              >
                100% SOUTHERN SOUL
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-black tracking-widest text-pink-500 uppercase block">THE ARTISTRY</span>
              <h2 
                style={{ fontFamily: "'Alfa Slab One', serif" }} 
                className="text-4xl md:text-5xl text-white tracking-tight leading-none uppercase"
              >
                PART DOLLY. PART JANIS. <br />
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-500">COMPLETELY GENUINE.</span>
              </h2>
            </div>
            
            <p className="text-lg text-gray-300 leading-relaxed font-light">
              Armed with a fearless 80s rock presence, classic analog grit, and undeniable charisma, Eryn Davis transforms ordinary spaces into authentic event productions. From elegant luxury receptions in Birmingham to packed outdoor pride festivals, she delivers festival-scale vocal projection wrapped inside intimate southern hospitality.
            </p>

            <blockquote className="border-l-2 border-pink-500 pl-6 italic text-xl md:text-2xl text-gray-200">
              "I don't believe in corporate audio wallpaper. I craft the memories that keep your guests singing in their cars the entire drive home."
            </blockquote>
            
            <div 
              style={{ fontFamily: "'Alfa Slab One', serif" }} 
              className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 tracking-tight"
            >
              <div>
                <div className="text-4xl text-white">100+</div>
                <div className="text-[10px] tracking-widest text-gray-500 font-sans font-bold uppercase">Live Stages Smashed</div>
              </div>
              <div>
                <div className="text-4xl text-pink-500">INF</div>
                <div className="text-[10px] tracking-widest text-gray-500 font-sans font-bold uppercase">Vocal Range Variety</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-4xl text-amber-400">TRUE</div>
                <div className="text-[10px] tracking-widest text-gray-500 font-sans font-bold uppercase">Inclusive Vibe Only</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* VIBE HIGHLIGHTS */}
      <section id="experience" className="py-32 bg-[#080808] border-y border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="mb-20">
            <span className="text-xs font-black tracking-widest text-amber-400 uppercase block mb-2">PRODUCTION OPTIONS</span>
            <h2 
              style={{ fontFamily: "'Alfa Slab One', serif" }} 
              className="text-4xl md:text-5xl text-white tracking-tight uppercase"
            >
              SELECT YOUR ENERGY MODE
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-4 flex flex-col justify-center space-y-2 border-l border-white/10">
              {eventTypes.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveVibe(item.id)}
                  style={{ fontFamily: "'Alfa Slab One', serif" }}
                  className={`text-left text-2xl tracking-tight uppercase p-6 transition-all border-y border-transparent relative ${
                    activeVibe === item.id 
                      ? "text-white bg-[#121212] border-l-4 border-l-pink-500 pl-8" 
                      : "text-gray-500 hover:text-gray-300 pl-6"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-[#121212] border border-white/10 p-6 md:p-10 min-h-[500px] flex flex-col justify-between relative overflow-hidden">
              <AnimatePresence mode="wait">
                {eventTypes.map((item) => item.id === activeVibe && (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-8 h-full"
                  >
                    <div className="md:col-span-7 space-y-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <span className="text-xs font-bold text-amber-400 tracking-widest uppercase block">
                          {item.tagline}
                        </span>
                        <p className="text-sm text-gray-300 leading-relaxed font-light">
                          {item.desc}
                        </p>
                        
                        <div className="space-y-2 pt-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block">SET HIGHLIGHTS:</span>
                          <ul className="text-xs text-gray-400 space-y-2">
                            {item.includes.map((inc, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-pink-500 shrink-0">✦</span>
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="text-xs font-black uppercase tracking-wider text-white border-t border-white/10 pt-4">
                        ⏱ TIMELINE STAGE: {item.duration}
                      </div>
                    </div>

                    <div className="md:col-span-5 h-64 md:h-full min-h-[300px] relative border border-white/10 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover filter grayscale contrast-125 brightness-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

{/* SPOTIFY SECTION 1 — ERYN DAVIS SOLO (ABOVE REEL) */}
      <section id="tracks" className="py-12 max-w-7xl mx-auto px-6 relative z-10 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-black tracking-widest text-pink-500 uppercase flex items-center gap-2">
                <Music size={14} /> SOLO TRACKS
              </span>
              <h2 
                style={{ fontFamily: "'Alfa Slab One', serif" }} 
                className="text-4xl md:text-5xl text-white tracking-tight uppercase leading-none"
              >
                ERYN <br />DAVIS
              </h2>
            </div>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
              Listen to Eryn's official releases, solo tracks, and curated studio creations straight from her personal Spotify profile player.
            </p>
            <div className="pt-2">
              <a 
                href="https://open.spotify.com/artist/6LeJvcwHTtkIELsBZgfouw" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-pink-400 border border-pink-500/30 px-5 py-3 hover:bg-pink-500 hover:text-black transition-all"
              >
                OPEN ERYN'S SPOTIFY
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#111] p-3 border border-white/10 rounded-xl shadow-2xl relative">
            <div className="absolute top-4 right-6 flex items-center gap-1.5 z-20">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
              <span className="text-[9px] text-gray-500 tracking-widest uppercase font-bold">Solo Feed Connected</span>
            </div>
            <iframe 
              src="https://open.spotify.com/embed/artist/6LeJvcwHTtkIELsBZgfouw"
              width="100%" 
              height="352" 
              frameBorder="0" 
              allowFullScreen={true} 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
              className="rounded-lg mix-blend-luminosity hover:mix-blend-normal transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* VIDEO PLAYER REEL SECTION */}
      <section id="media" className="py-12 max-w-7xl mx-auto px-6 relative z-10">
        {/* ... (Keep Video Player content as is) ... */}
      </section>


      {/* VIDEO PLAYER REEL SECTION */}
      <section id="media" className="py-32 max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="text-xs font-black tracking-widest text-purple-400 uppercase block mb-2">RAW PERFORMANCE</span>
            <h2 
              style={{ fontFamily: "'Alfa Slab One', serif" }} 
              className="text-4xl md:text-5xl text-white tracking-tight uppercase leading-none"
            >
              FAN CAM FOOTAGE
            </h2>
            <p className="text-gray-400 font-medium tracking-wide text-sm mt-2">
              Unedited energy tracks. The Royale Minks live at The Nick & Eryn's explosive pop festival sets at Otey's.
            </p>
          </div>
          <div>
            <a 
              href="https://www.instagram.com/eryndavis/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-pink-600 text-white font-black text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
            >
              <InstagramIcon size={14} /> FOLLOW LIVE @ERYNDAVIS
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* MAIN INTUITIVE PLAYER BLOCK */}
          <div className="lg:col-span-7 group bg-[#141414] border border-white/10 p-4 relative">
            <div className="aspect-[16/10] w-full bg-black relative overflow-hidden border border-white/5">
              {/* Native Video setup tracking dynamic key sources */}
              <video 
                key={activeVideoKey}
                src={videoPlaylist[activeVideoKey].src} 
                className="w-full h-full object-cover transition-all duration-300"
                controls 
                preload="metadata"
              />
            </div>
            
            <div className="mt-4 flex justify-between items-end">
              <div>
                <span className="text-[10px] tracking-widest font-bold text-pink-500 uppercase block">
                  {videoPlaylist[activeVideoKey].tag}
                </span>
                <h3 
                  style={{ fontFamily: "'Alfa Slab One', serif" }} 
                  className="text-xl text-white tracking-wide mt-1 uppercase"
                >
                  {videoPlaylist[activeVideoKey].title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">{videoPlaylist[activeVideoKey].desc}</p>
              </div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-black px-2 py-1 border border-white/5">
                READY TO STREAM
              </div>
            </div>
          </div>

          {/* SIDEBAR SUB-TRACK COVERS & FILTERS */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* SUB CLIP ONE: BEEHIVE CHANGER */}
            <div 
              role="button"
              onClick={() => setActiveVideoKey("beehive")}
              className={`group bg-[#141414] border p-4 flex gap-4 items-center transition-all ${
                activeVideoKey === "beehive" ? "border-pink-500 bg-[#1f1f1f]" : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="w-24 h-16 bg-black shrink-0 relative overflow-hidden border border-white/5">
                <video src="/beehive.mov" preload="metadata" className="w-full h-full object-cover filter grayscale contrast-125 brightness-70" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play size={12} className="text-white fill-white" />
                </div>
              </div>
              <div>
                <span className="text-[9px] tracking-widest font-bold text-pink-500 uppercase block">THE NICK STAGE</span>
                <h4 className="font-black text-xs uppercase tracking-tight text-white mt-0.5">"BEEHIVE" - THE ROYALE MINKS</h4>
              </div>
            </div>

            {/* SUB CLIP TWO: ON THE RUN CHANGER */}
            <div 
              role="button"
              onClick={() => setActiveVideoKey("ontherun")}
              className={`group bg-[#141414] border p-4 flex gap-4 items-center transition-all ${
                activeVideoKey === "ontherun" ? "border-amber-400 bg-[#1f1f1f]" : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="w-24 h-16 bg-black shrink-0 relative overflow-hidden border border-white/5">
                <video src="/ontherun.mov" preload="metadata" className="w-full h-full object-cover filter grayscale contrast-125 brightness-70" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play size={12} className="text-white fill-white" />
                </div>
              </div>
              <div>
                <span className="text-[9px] tracking-widest font-bold text-amber-400 uppercase block">THE NICK STAGE</span>
                <h4 className="font-black text-xs uppercase tracking-tight text-white mt-0.5">"ON THE RUN" - MINKS LIVE</h4>
              </div>
            </div>

            {/* SUB CLIP THREE: NIGHT SWEATS CHANGER */}
            <div 
              role="button"
              onClick={() => setActiveVideoKey("nightsweats")}
              className={`group bg-[#141414] border p-4 flex gap-4 items-center transition-all ${
                activeVideoKey === "nightsweats" ? "border-purple-400 bg-[#1f1f1f]" : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="w-24 h-16 bg-black shrink-0 relative overflow-hidden border border-white/5">
                <video src="/nightsweats.mov" preload="metadata" className="w-full h-full object-cover filter grayscale contrast-125 brightness-70" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play size={12} className="text-white fill-white" />
                </div>
              </div>
              <div>
                <span className="text-[9px] tracking-widest font-bold text-purple-400 uppercase block">THE NICK STAGE</span>
                <h4 className="font-black text-xs uppercase tracking-tight text-white mt-0.5">"NIGHT SWEATS" - MINKS LIVE</h4>
              </div>
            </div>

            {/* FULLY WIRE-LINKED OTEY'S POP CLIPS INTERACTIVE ACTIONS */}
            <div className="border-t border-white/10 pt-4 space-y-2">
              <span className="text-[10px] tracking-widest font-black text-gray-500 uppercase block">FESTIVAL POP ANTHEMS @ OTEY'S</span>
              <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-black uppercase tracking-wider">
                
                <button 
                  onClick={() => setActiveVideoKey("hot2go1")}
                  className={`p-2.5 border rounded transition-all text-left ${
                    activeVideoKey === "hot2go1" ? "bg-pink-600 border-white text-white" : "bg-[#1c1c1c] border-pink-500/30 text-pink-400 hover:border-pink-500"
                  }`}
                >
                  <div className="opacity-60 text-[8px]">ROAN CUT 1</div>
                  <div className="truncate">HOT 2 GO!</div>
                </button>

                <button 
                  onClick={() => setActiveVideoKey("hot2go2")}
                  className={`p-2.5 border rounded transition-all text-left ${
                    activeVideoKey === "hot2go2" ? "bg-pink-600 border-white text-white" : "bg-[#1c1c1c] border-pink-500/30 text-pink-400 hover:border-pink-500"
                  }`}
                >
                  <div className="opacity-60 text-[8px]">ROAN CUT 2</div>
                  <div className="truncate">HOT 2 GO!</div>
                </button>

                <button 
                  onClick={() => setActiveVideoKey("jiggywithit")}
                  className={`p-2.5 border rounded transition-all text-left ${
                    activeVideoKey === "jiggywithit" ? "bg-amber-400 border-white text-black" : "bg-[#1c1c1c] border-amber-500/30 text-amber-400 hover:border-amber-400"
                  }`}
                >
                  <div className="opacity-60 text-[8px]">WILL SMITH</div>
                  <div className="truncate">JIGGY WITH IT</div>
                </button>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SPOTIFY SECTION 2 — THE ROYALE MINKS (BELOW REEL) */}
      <section className="py-12 max-w-7xl mx-auto px-6 relative z-10 border-t border-b border-white/10 bg-[#0A0A0A]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-black tracking-widest text-emerald-400 uppercase flex items-center gap-2">
                <Music size={14} /> BAND STREAM TRACKS
              </span>
              <h2 
                style={{ fontFamily: "'Alfa Slab One', serif" }} 
                className="text-4xl md:text-5xl text-white tracking-tight uppercase leading-none"
              >
                THE ROYALE <br />MINKS
              </h2>
            </div>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
              Stream official full studio discography tracking sets from Eryn's rock outfit, The Royale Minks, directly on Spotify via the audio player matrix.
            </p>
            <div className="pt-2">
              <a 
                href="https://open.spotify.com/artist/5mMk8QEV7iqcediUYm0ovq" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-400 border border-emerald-500/30 px-5 py-3 hover:bg-emerald-500 hover:text-black transition-all"
              >
                OPEN MINKS SPOTIFY PROFILE
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#111] p-3 border border-white/10 rounded-xl shadow-2xl relative">
            <div className="absolute top-4 right-6 flex items-center gap-1.5 z-20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-gray-500 tracking-widest uppercase font-bold">Minks Studio Feed</span>
            </div>
            <iframe 
              src="https://open.spotify.com/embed/artist/5mMk8QEV7iqcediUYm0ovq?utm_source=generator&theme=0" 
              width="100%" 
              height="352" 
              frameBorder="0" 
              allowFullScreen={true} 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
              className="rounded-lg mix-blend-luminosity hover:mix-blend-normal transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* SHOW CALENDAR */}
      <section id="shows" className="py-32 bg-[#0A0A0A] border-b border-white/10 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-pink-500 font-bold tracking-widest text-xs uppercase block mb-2">✦ ROAD CALENDAR ✦</span>
            <h2 
              style={{ fontFamily: "'Alfa Slab One', serif" }} 
              className="text-4xl md:text-5xl text-white tracking-tight uppercase"
            >
              UPCOMING PUBLIC DATES
            </h2>
          </div>

          <div className="divide-y divide-white/10">
            {[
              { date: "JUL 24", venue: "The Nick", loc: "Birmingham, AL", type: "Full Minks Rock Set" },
              { date: "AUG 02", venue: "Iron City Bham", loc: "Birmingham, AL", type: "Soul Showcase" },
              { date: "AUG 15", venue: "Saturn", loc: "Avondale, AL", type: "Pride Gala Headliner" }
            ].map((show, idx) => (
              <div key={idx} className="py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:px-2 transition-all">
                <div className="flex items-center gap-6">
                  <div 
                    style={{ fontFamily: "'Alfa Slab One', serif" }} 
                    className="text-xl text-black bg-amber-400 px-4 py-1.5 min-w-[85px] text-center"
                  >
                    {show.date}
                  </div>
                  <div>
                    <h3 className="font-black text-base uppercase tracking-tight text-white">{show.venue}</h3>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">{show.loc} — <span className="text-pink-400">{show.type}</span></p>
                  </div>
                </div>
                <a href="https://www.instagram.com/eryndavis/" target="_blank" rel="noopener noreferrer" className="text-xs font-black uppercase tracking-widest text-white border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-colors w-full sm:w-auto text-center">
                  EVENT INFO
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEW SECTION */}
      <section id="reviews" className="py-32 max-w-4xl mx-auto px-6 relative z-10 text-center">
        <span className="text-xs font-black tracking-widest text-gray-500 uppercase block mb-4">THE CROWD VERDICT</span>
        <div className="space-y-6">
          <p className="text-xl md:text-3xl font-light leading-relaxed text-gray-100">
            "Eryn completely redefined what live performance wedding music is supposed to be. She managed our luxury cocktail hour like a premium lounge artist, and by 10 PM she was standing directly on a table belt-singing rock anthems while the entire room went absolutely wild!"
          </p>
          <div className="font-black text-[11px] tracking-widest uppercase text-pink-500">
            — Sarah & Tim R. • Luxury Estate Production, AL
          </div>
        </div>
      </section>

      {/* BOOKING INTAKE FORM */}
      <section id="book" className="py-32 bg-white text-black relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 
              style={{ fontFamily: "'Alfa Slab One', serif" }} 
              className="text-4xl md:text-6xl text-black tracking-tight leading-none uppercase"
            >
              BOOKING & INQUIRIES
            </h2>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-black text-black block">Your Full Name</label>
              <input type="text" className="w-full bg-gray-50 border-b border-black/20 p-3 focus:outline-none focus:border-black transition-colors text-sm font-medium" placeholder="Dolly Parton" required />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-black text-black block">Direct Contact Email</label>
              <input type="email" className="w-full bg-gray-50 border-b border-black/20 p-3 focus:outline-none focus:border-black transition-colors text-sm font-medium" placeholder="dolly@vocaldiva.com" required />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-black text-black block">Requested Date</label>
              <input type="date" className="w-full bg-gray-50 border-b border-black/20 p-3 focus:outline-none focus:border-black transition-colors text-sm font-medium text-gray-500" required />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-black text-black block">Event Architecture Mode</label>
              <select className="w-full bg-gray-50 border-b border-black/20 p-3 focus:outline-none focus:border-black transition-colors text-xs font-black uppercase tracking-wider">
                <option>Wedding Performance MC Setup</option>
                <option>Corporate Production Gala</option>
                <option>Festival / Pride Mainstage Headline</option>
                <option>Bar & Venue Intimate Show</option>
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-black block">Production Demands & Special Vibe Notes</label>
              <textarea rows={4} className="w-full bg-gray-50 border-b border-black/20 p-3 focus:outline-none focus:border-black transition-colors text-sm font-medium" placeholder="Tell us about the crowd energy..."></textarea>
            </div>

            <div className="md:col-span-2 pt-6">
              <button type="submit" className="w-full bg-black text-white font-black uppercase tracking-widest py-4 text-xs hover:bg-pink-600 transition-colors flex items-center justify-center gap-2">
                TRANSMIT PROPOSAL BRIEF <ArrowRight size={14} />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ DECK */}
      <section className="py-32 max-w-3xl mx-auto px-6 relative z-10">
        <h2 
          style={{ fontFamily: "'Alfa Slab One', serif" }} 
          className="text-2xl md:text-3xl text-center text-white tracking-wider mb-12 uppercase"
        >
          PRODUCTION CLEARANCE FAQ
        </h2>
        <div className="space-y-6">
          {[
            { q: "What are your travel logistics requirements?", a: "Based directly out of Birmingham, Alabama, but fully optimized to tour across the Southeast." },
            { q: "Can we request specialized custom song arrangements?", a: "Absolutely. Standard high-tier packages include dedicated vocal score preparation for up to three specific custom cover arrangements." },
            { q: "What technical staging infrastructure is included?", a: "I arrive fully equipped with complete high-grade localized live audio arrays, microphone line monitors, and dynamic stage mood illumination frameworks." }
          ].map((faq, index) => (
            <div key={index} className="border-b border-white/10 pb-6">
              <h3 className="font-black flex items-center gap-2 text-white text-sm uppercase tracking-tight mb-2">
                <HelpCircle size={15} className="text-amber-400 shrink-0" /> {faq.q}
              </h3>
              <p className="text-xs text-gray-400 pl-6 leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#070707] py-12 relative z-10 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div 
            style={{ fontFamily: "'Alfa Slab One', serif" }} 
            className="text-lg text-white tracking-tight uppercase"
          >
            ERYN DAVIS PERFORMANCE ARTISTRY
          </div>
          
          <div className="flex space-x-6 text-white/60">
            <a href="https://www.instagram.com/eryndavis/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors">
              <InstagramIcon size={20} />
            </a>
          </div>

          <div>
            © {new Date().getFullYear()} Eryn Davis • Roll Tide & Roll Pride.
          </div>
        </div>
      </footer>

    </div>
  );
}