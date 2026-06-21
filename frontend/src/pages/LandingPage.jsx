import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, ChevronRight, BarChart3, Bell, Terminal, FileEdit, HelpCircle } from 'lucide-react';
import Lenis from 'lenis';

const LandingPage = () => {
  const { user } = useAuth();

  useEffect(() => {
    // Initialize Lenis smooth scroll for the landing page
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="landing-layout select-none bg-canvas">
      <Navbar />

      {/* Hero Station (2-Column macOS/Linear inspired grid) */}
      <section className="hero-section bg-canvas relative pt-36 pb-20 px-6">
        <div className="grid-glow"></div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Text & Actions */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <motion.div 
              className="hero-badge w-fit"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <span className="text-primary"><Sparkles size={11} /></span>
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase">[ ENGINE VERSION 2.0 ONBOARD ]</span>
            </motion.div>
            
            <motion.h1 
              className="hero-title headline-contrast text-5xl md:text-6xl text-white font-extrabold max-w-2xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 25, delay: 0.1 }}
            >
              Track Every Application.<br />
              <span className="serif-italic text-primary">Crack every interview.</span>
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle text-zinc-400 text-sm md:text-[15px] leading-relaxed max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              An AI-powered placement management platform that helps students organize job applications, analyze job descriptions, identify skill gaps, and prepare for interviews from one centralized dashboard.
            </motion.p>
            
            <motion.div 
              className="hero-buttons flex items-center gap-4 mt-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.4 }}
            >
              {user ? (
                <Link to="/dashboard" className="btn btn-primary btn-large btn-shine text-xs flex items-center gap-2 rounded-full">
                  Launch Core Engine <ArrowRight size={13}/>
                </Link>
              ) : (
                <Link to="/signup" className="btn btn-primary btn-large btn-shine text-xs flex items-center gap-2 rounded-full">
                  Launch Core Engine <ArrowRight size={13}/>
                </Link>
              )}
              <a href="#how-it-works" className="btn btn-secondary btn-large text-xs rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:bg-zinc-800 transition-colors">
                Watch Laboratory Demo
              </a>
            </motion.div>
          </div>

          {/* Right Column: Skeuomorphic Dashboard Viewport Mock */}
          <div className="lg:col-span-5 w-full relative">
            <motion.div 
              className="w-full border border-zinc-800 rounded-xl overflow-hidden bg-ivory p-4 shadow-2xl relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.5 }}
            >
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3 mb-3 text-zinc-500 font-mono text-[9px]">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
                  <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
                  <span className="w-2 h-2 rounded-full bg-zinc-800"></span>
                </div>
                <span>app.trackhire.ai/telemetry</span>
                <span className="text-primary font-bold">[ ONLINE ]</span>
              </div>

              {/* Viewport content */}
              <div className="flex flex-col gap-3">
                {/* Mock stats card */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-canvas border border-zinc-800/60 rounded-lg p-3 text-left">
                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">[ SUCCESS RATE ]</span>
                    <div className="font-mono text-xl font-extrabold text-white mt-1">88.2%</div>
                  </div>
                  <div className="bg-canvas border border-zinc-800/60 rounded-lg p-3 text-left">
                    <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">[ TOTAL APPLICATIONS ]</span>
                    <div className="font-mono text-xl font-extrabold text-primary mt-1">42</div>
                  </div>
                </div>

                {/* Mock timeline feed */}
                <div className="bg-canvas border border-zinc-800/60 rounded-lg p-3 text-left flex flex-col gap-2">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-850 pb-1.5">[ REAL-TIME INTEL STREAM ]</span>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    <span>[ Google • Moved to OA Cleared ]</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800"></span>
                    <span>[ Stripe • Applied Successfully ]</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800"></span>
                    <span>[ Airbnb • Interview Scheduled ]</span>
                  </div>
                </div>

                {/* Micro graphical bar represent */}
                <div className="bg-canvas border border-zinc-800/60 rounded-lg p-3 text-left flex flex-col gap-2">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">[ STAGE DYNAMICS ]</span>
                  <div className="flex items-end gap-1 h-8 pt-1">
                    <div className="bg-zinc-800/50 w-full h-[30%] rounded-sm"></div>
                    <div className="bg-zinc-800 w-full h-[60%] rounded-sm"></div>
                    <div className="bg-primary/40 w-full h-[45%] rounded-sm"></div>
                    <div className="bg-primary w-full h-[95%] rounded-sm"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Telemetry Strip */}
      <div className="border-t border-b border-zinc-800/60 bg-canvas py-3">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-between gap-4 text-zinc-500 font-mono text-[10px] tracking-wider">
          <span>[ COUNT: 1000+ APPLICATIONS TRACKED ]</span>
          <span>[ TELEMETRY: 500+ INTERVIEWS PREPARED ]</span>
          <span className="hidden sm:inline">[ ENGINE: GEMINI-1.5-FLASH-CONNECTED ]</span>
        </div>
      </div>

      {/* About Block (Problem vs Solution) */}
      <section className="py-24 px-6 bg-canvas" id="how-it-works">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Column 1: The Problem */}
          <div className="flex flex-col gap-6 text-left">
            <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-widest">[ THE ANARCHY ]</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-tight">
              Spreadsheets, missed emails, and chaotic folders.
            </h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              When applying to dozens of companies across multiple career boards, it takes only days to lose control. Upcoming Online Assessment links expire, interview formats get mixed up, and you lose track of crucial role requirements.
            </p>
            <div className="flex flex-col gap-4 font-mono text-[11px] text-zinc-500 pt-2">
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold">01</span>
                <span>Forgotten deadlines and expired test links.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold">02</span>
                <span>Lack of custom resume tailoring for specific roles.</span>
              </div>
            </div>
          </div>

          {/* Column 2: The Solution */}
          <div className="flex flex-col gap-6 text-left border-l border-zinc-800/60 pl-0 md:pl-8">
            <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-widest">[ THE APPARATUS ]</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-tight">
              Unified placement intelligence. Engineered from one dashboard.
            </h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              TrackHire AI centralizes your placement sprint into a tactile grid layout. It analyzes job descriptions using Gemini models, parses technical skill gaps, and prepares role-specific interview accordions that ensure absolute readiness.
            </p>
            <div className="flex flex-col gap-4 font-mono text-[11px] text-zinc-500 pt-2">
              <div className="flex items-start gap-3">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Drag-and-drop status pipelines mapping every stage.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Real-time skill gaps parsed immediately from JDs.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid (3x2 Layout) */}
      <section className="features-section bg-ivory" id="features">
        <div className="features-container">
          <div className="section-header">
            <span className="section-tag">[ PLATFORM SYSTEMS ]</span>
            <h2 className="text-white font-extrabold text-2xl md:text-3xl tracking-tight">Core System Modules</h2>
            <p className="text-zinc-400 text-xs">Tactile UI components designed to take you from initial ingestion to verified hire.</p>
          </div>

          <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            
            {/* Feature 1: Smart Tracker */}
            <div className="feature-card">
              <div className="feature-icon"><Terminal size={14} /></div>
              <h3>Smart Tracker</h3>
              <p>Organize placement stages (Wishlist, Applied, OA Scheduled, OA Cleared, Interview, Selected, Rejected) inside a skeuomorphic pipeline board.</p>
            </div>

            {/* Feature 2: JD Analyzer */}
            <div className="feature-card">
              <div className="feature-icon"><Cpu size={14} /></div>
              <h3>JD Analyzer</h3>
              <p>Paste job descriptions to match required technologies against your profile and receive instantly parsed skill gap telemetry.</p>
            </div>

            {/* Feature 3: Interview Generator */}
            <div className="feature-card">
              <div className="feature-icon"><Sparkles size={14} /></div>
              <h3>Interview Generator</h3>
              <p>Formulate behavioral, HR, and technical questions based on target roles, complete with monospaced model answer templates.</p>
            </div>

            {/* Feature 4: Deadline Alert */}
            <div className="feature-card">
              <div className="feature-icon"><Bell size={14} /></div>
              <h3>Deadline Alerts</h3>
              <p>Receive alerts for upcoming OAs, HR calls, and submission timelines. Keep your scheduling funnel fully operational.</p>
            </div>

            {/* Feature 5: Analytics */}
            <div className="feature-card">
              <div className="feature-icon"><BarChart3 size={14} /></div>
              <h3>Analytics Board</h3>
              <p>Monitor your conversion ratios, offer metrics, and log feeds to benchmark your progress during placement season.</p>
            </div>

            {/* Feature 6: Prep Notes */}
            <div className="feature-card">
              <div className="feature-icon"><FileEdit size={14} /></div>
              <h3>Prep Notes</h3>
              <p>Save contact details of recruiters, callback timestamps, and specific OA notes inside dedicated container workspaces.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Architectural System Footer */}
      <footer className="footer bg-canvas border-t border-zinc-800/60 pt-16 pb-0 overflow-hidden relative select-none">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
          
          <div className="flex flex-col gap-4 text-left">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">[ LOGO_APPARATUS ]</span>
            <div className="flex items-center gap-2 text-white font-extrabold text-sm">
              <div className="flex items-center justify-center w-6 h-6 bg-zinc-900 border border-zinc-800 rounded text-white">
                <Sparkles size={12} />
              </div>
              <span>TRACKHIRE <span className="text-primary">AI</span></span>
            </div>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-[240px]">
              The centralized platform for student placement organization and AI-assisted interview preparation.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">[ SYS_CORE ]</span>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-400">
              <li><a href="#features" className="hover:text-primary transition-colors">Platform Modules</a></li>
              <li><Link to="/login" className="hover:text-primary transition-colors">Core Ingestion Portal</Link></li>
              <li><Link to="/signup" className="hover:text-primary transition-colors">Signup Vector</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">[ RESOURCES ]</span>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-400">
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
              <li><a href="#" onClick={(e) => {e.preventDefault(); alert("Sandbox demo model");}} className="hover:text-primary transition-colors">System Telemetry</a></li>
              <li><a href="#" onClick={(e) => {e.preventDefault(); alert("Sandbox demo model");}} className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">[ CONNECT ]</span>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-400">
              <li><a href="https://github.com" className="hover:text-primary transition-colors">Github Source</a></li>
              <li><a href="https://twitter.com" className="hover:text-primary transition-colors">Twitter Feed</a></li>
              <li><a href="https://linkedin.com" className="hover:text-primary transition-colors">LinkedIn Network</a></li>
            </ul>
          </div>

        </div>

        {/* Gargantuan baseline screen-flooding typography block */}
        <div className="w-full text-center relative z-0 select-none overflow-hidden select-none pointer-events-none mt-10">
          <h2 className="text-[12vw] font-black text-zinc-900/30 leading-none tracking-tighter uppercase font-sans select-none" style={{ letterSpacing: '-0.06em', marginBottom: '-2.5vw' }}>
            TRACKHIRE AI
          </h2>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
