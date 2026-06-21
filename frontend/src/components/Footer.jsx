import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="w-full bg-white border-t border-zinc-200/80 py-12 md:py-16 selection:bg-orange-100 select-none">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-zinc-100">
          
          {/* Logo & Brand Info */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5 text-zinc-950 font-extrabold text-lg">
              <div className="flex items-center justify-center w-8 h-8 bg-zinc-900 border border-zinc-950 rounded-md text-white">
                <Sparkles size={16} className="text-white" />
              </div>
              <span>TrackHire <span className="logo-accent font-bold">AI</span></span>
            </Link>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
              Centralize your placement cycles. Optimize job description matching, automate interview simulations, and track every application status in real-time.
            </p>
            {/* Blinking Live Status Indicator */}
            <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-200/60 rounded-full px-3 py-1 w-fit mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className="font-mono text-[9.5px] font-bold text-zinc-500 uppercase tracking-wider">Telemetry: Node Active</span>
            </div>
          </div>

          {/* Nav Links columns */}
          <div className="md:col-span-5 grid grid-cols-3 gap-4">
            <div className="flex flex-col gap-3">
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest font-mono">[ PRODUCT ]</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
                <li><a href="#features" className="hover:text-orange-600 transition-colors">Features</a></li>
                <li><Link to="/jd-analyzer" className="hover:text-orange-600 transition-colors">JD Analyzer</Link></li>
                <li><Link to="/interview-prep" className="hover:text-orange-600 transition-colors">Interview Prep</Link></li>
                <li><Link to="/dashboard" className="hover:text-orange-600 transition-colors">Dashboard</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest font-mono">[ UTILITIES ]</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
                <li><a href="#stats" className="hover:text-orange-600 transition-colors">Telemetry</a></li>
                <li><a href="#faq" className="hover:text-orange-600 transition-colors">FAQ Support</a></li>
                <li><Link to="/login" className="hover:text-orange-600 transition-colors">Sign In</Link></li>
                <li><Link to="/signup" className="hover:text-orange-600 transition-colors">Register</Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest font-mono">[ LEGAL ]</h4>
              <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
                <li><a href="#" onClick={(e) => {e.preventDefault(); alert("Demo Mode");}} className="hover:text-orange-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => {e.preventDefault(); alert("Demo Mode");}} className="hover:text-orange-600 transition-colors">Terms of Service</a></li>
                <li><a href="#" onClick={(e) => {e.preventDefault(); alert("Demo Mode");}} className="hover:text-orange-600 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter section */}
          <div className="md:col-span-3 flex flex-col gap-3.5">
            <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest font-mono">[ UPDATE STREAM ]</h4>
            <p className="text-zinc-500 text-xs leading-normal">
              Subscribe to get placement blueprints, career guides, and feature releases.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="reception@univ.edu"
                className="input-recessed flex-grow text-xs px-3 py-2 border border-zinc-200 rounded-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-zinc-50"
              />
              <button 
                type="submit" 
                className="bg-zinc-950 text-white hover:bg-orange-600 transition-all rounded-md px-3 flex items-center justify-center cursor-pointer border border-zinc-950 hover:border-orange-600"
              >
                <Send size={12} />
              </button>
            </form>
            {subscribed && (
              <span className="text-[10px] text-orange-600 font-bold font-mono animate-fade-in">[ SUBSCRIPTION BROADCAST COMPLETE ]</span>
            )}
          </div>

        </div>

        {/* Bottom copyright & socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-zinc-400 font-mono text-[10px] text-center sm:text-left">
            &copy; {new Date().getFullYear()} TrackHire AI. Licensed for college candidate applications.
          </p>
          <div className="flex items-center gap-4 text-zinc-400">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-800 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-800 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-800 transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
