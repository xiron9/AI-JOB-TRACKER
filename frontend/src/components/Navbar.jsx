import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Menu, X, LayoutDashboard, LogOut, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLandingPage = location.pathname === '/';

  // Handle scroll detection for dynamic styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Floating Mac-style Navbar */}
      <header className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-[150] transition-all duration-300 select-none rounded-full border border-zinc-700/40 bg-ivory/80 backdrop-blur-md px-6 py-2.5 flex items-center justify-between ${
        scrolled 
          ? 'shadow-[0_12px_40px_var(--shadow-color)] py-2 border-zinc-700 bg-ivory/90' 
          : 'shadow-[0_8px_30px_var(--shadow-color)]'
      }`}>
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-zinc-100 font-extrabold text-sm group" onClick={() => setMobileMenuOpen(false)}>
          <div className="flex items-center justify-center w-7 h-7 bg-obsidian border border-zinc-700 rounded-full text-white transition-transform duration-300 group-hover:scale-105">
            <Sparkles size={13} className="text-primary" />
          </div>
          <span>TrackHire <span className="logo-accent font-bold">AI</span></span>
        </Link>

        {/* Centered Navigation Links (Apple/SaaS style) */}
        {isLandingPage ? (
          <nav className="hidden md:flex items-center gap-1.5 bg-obsidian/40 p-1 rounded-full border border-zinc-750/30">
            <a href="#features" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5 rounded-full hover:bg-zinc-800/60 transition-all duration-200">Features</a>
            <a href="#how-it-works" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5 rounded-full hover:bg-zinc-800/60 transition-all duration-200">How It Works</a>
            <span className="text-[10px] font-mono text-zinc-500 px-3 py-1.5 cursor-default select-none uppercase tracking-wider font-semibold">Pricing (Coming Soon)</span>
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-1.5 bg-obsidian/40 p-1 rounded-full border border-zinc-750/30">
            <Link to="/dashboard" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5 rounded-full hover:bg-zinc-800/60 transition-all duration-200 flex items-center gap-1">
              <LayoutDashboard size={12}/> Dashboard
            </Link>
            <Link to="/applications" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5 rounded-full hover:bg-zinc-800/60 transition-all duration-200">Tracker</Link>
            <Link to="/ai-hub" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5 rounded-full hover:bg-zinc-800/60 transition-all duration-200">AI Intel Lab</Link>
          </nav>
        )}

        {/* Right side Actions */}
        <div className="hidden md:flex items-center gap-2">
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full border border-zinc-700 bg-obsidian/40 text-zinc-405 hover:text-zinc-100 hover:bg-zinc-800/60 transition-all cursor-pointer mr-1"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
          </button>
          {user ? (
            <>
              <Link to="/dashboard" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5">Workspace</Link>
              <button 
                onClick={handleLogout} 
                className="bg-zinc-950 border border-zinc-800 text-white rounded-full text-[10px] font-bold uppercase tracking-wider px-4 py-2 hover:bg-orange-600 hover:border-orange-600 transition-all active:scale-[0.97] cursor-pointer"
              >
                <span className="flex items-center gap-1.5"><LogOut size={11}/> Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-[11px] font-semibold text-zinc-405 hover:text-zinc-100 px-3 py-1.5">Sign In</Link>
              <Link 
                to="/signup" 
                className="bg-zinc-950 border border-zinc-800 text-white rounded-full text-[10px] font-bold uppercase tracking-wider px-4 py-2 hover:bg-primary hover:border-primary transition-all active:scale-[0.97]"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center md:hidden gap-1.5">
          {/* Mobile Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          {/* Responsive Mobile Toggle */}
          <button 
            className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer via Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[140]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              className="fixed top-20 left-4 right-4 z-[145] bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-5 md:hidden"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            >
              <div className="flex flex-col gap-4 text-sm font-semibold">
                {isLandingPage ? (
                  <>
                    <a href="#features" className="text-zinc-400 hover:text-zinc-100 py-1" onClick={() => setMobileMenuOpen(false)}>Features</a>
                    <a href="#how-it-works" className="text-zinc-400 hover:text-zinc-100 py-1" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
                    <span className="text-zinc-600 py-1 cursor-default">Pricing (Coming Soon)</span>
                  </>
                ) : (
                  <>
                    <Link to="/dashboard" className="text-zinc-400 hover:text-zinc-100 py-1 flex items-center gap-1.5" onClick={() => setMobileMenuOpen(false)}>
                      <LayoutDashboard size={14}/> Dashboard
                    </Link>
                    <Link to="/applications" className="text-zinc-400 hover:text-zinc-100 py-1" onClick={() => setMobileMenuOpen(false)}>Tracker Board</Link>
                    <Link to="/ai-hub" className="text-zinc-400 hover:text-zinc-100 py-1" onClick={() => setMobileMenuOpen(false)}>AI Intel Lab</Link>
                    <Link to="/profile" className="text-zinc-400 hover:text-zinc-100 py-1" onClick={() => setMobileMenuOpen(false)}>Profile</Link>
                  </>
                )}
              </div>
              
              <hr className="border-zinc-800" />
              
              <div className="flex flex-col gap-2.5">
                {user ? (
                  <>
                    <Link to="/dashboard" className="btn btn-ghost w-full py-2.5 text-xs text-center font-bold" onClick={() => setMobileMenuOpen(false)}>Workspace</Link>
                    <button 
                      onClick={handleLogout} 
                      className="bg-zinc-950 text-white border border-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-wider py-3 flex items-center justify-center gap-1.5 w-full hover:bg-primary transition-colors cursor-pointer"
                    >
                      <LogOut size={12}/> Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-ghost w-full py-2.5 text-xs text-center font-bold" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                    <Link 
                      to="/signup" 
                      className="bg-zinc-950 text-white border border-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-wider py-3 text-center w-full block hover:bg-primary transition-colors" 
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
