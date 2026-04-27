import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Committees', path: '/committees' },
  { name: 'Scores', path: '/scores' },
  { name: 'Portal', path: '/portal' },
  { name: 'Secretariat', path: '/secretariat' },
  { name: 'Resources', path: '/resources' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b',
        isScrolled ? 'bg-navy-dark/95 backdrop-blur-xl border-white/10 py-3 shadow-2xl' : 'bg-transparent border-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center border border-gold/20 group-hover:bg-gold transition-all">
            <Landmark className="text-gold w-6 h-6 group-hover:text-navy-dark transition-colors" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none tracking-tight">SHALOM MUN</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold/60 font-bold">Harmonia 2026</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => cn(
                "px-5 py-2 text-sm font-bold uppercase tracking-widest transition-all rounded-full border border-transparent",
                isActive 
                  ? "text-gold border-gold/20 bg-gold/5" 
                  : "text-white/50 hover:text-white"
              )}
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="ml-4 bg-gold hover:bg-gold-light text-navy-dark px-8 py-2.5 rounded-[1.25rem] text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-gold/20 active:scale-95"
          >
            Register
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-navy border-b border-white/10 lg:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => cn(
                    "px-6 py-4 rounded-2xl text-base font-bold uppercase tracking-widest border border-transparent transition-colors",
                    isActive ? "bg-gold/10 text-gold border-gold/20" : "text-white/60 hover:bg-white/5"
                  )}
                >
                  {link.name}
                </NavLink>
              ))}
              <Link 
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-gold text-navy-dark py-5 rounded-2xl font-black uppercase tracking-widest text-center mt-4"
              >
                Register Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
