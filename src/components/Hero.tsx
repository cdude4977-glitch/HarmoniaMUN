import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Globe2, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WORLD_FACTS } from '../data';

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    const target = new Date('2026-07-10T00:00:00');
    const timer = setInterval(() => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / 1000 / 60) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    const factTimer = setInterval(() => {
      setFactIndex((prev) => (prev + 1) % WORLD_FACTS.length);
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(factTimer);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-40 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-royal/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle at center, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.3em] mb-8 md:mb-12"
        >
          <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
          <span className="text-white/80">Registration is Live</span>
          <span className="text-gold opacity-50">•</span>
          <span className="text-gold">Harmonia 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl lg:text-9xl font-display font-black mb-10 md:mb-12 tracking-tighter leading-[0.9] uppercase italic"
        >
          SHALOM <br />
          <span className="text-outline text-transparent opacity-30">Model UN</span><br />
          <span className="text-gold">Harmonia</span>
        </motion.h1>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-16 md:mb-20"
        >
          <Link 
            to="/committees" 
            className="group px-8 md:px-10 py-4 md:py-5 bg-gold text-navy-dark font-black rounded-2xl hover:bg-gold-light transition-all flex items-center gap-3 shadow-2xl shadow-gold/20 text-sm md:text-base"
          >
            Explore Committees
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            to="/contact" 
            className="px-8 md:px-10 py-4 md:py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all backdrop-blur-xl text-sm md:text-base"
          >
            Register Now
          </Link>
        </motion.div>

        {/* Global Stats Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
            <div className="flex flex-col items-center">
              <div className="text-2xl md:text-4xl font-display font-bold text-white mb-1">10-11</div>
              <div className="text-[10px] uppercase tracking-widest text-gold font-black">July 2026</div>
            </div>
            <div className="w-px h-10 md:h-12 bg-white/10 hidden md:block" />
            <div className="flex flex-col items-center">
              <div className="text-2xl md:text-4xl font-display font-bold text-white mb-1">15+</div>
              <div className="text-[10px] uppercase tracking-widest text-gold font-black">Committees</div>
            </div>
            <div className="w-px h-10 md:h-12 bg-white/10 hidden md:block" />
            <div className="flex flex-col items-center">
              <div className="text-2xl md:text-4xl font-display font-bold text-white mb-1">500+</div>
              <div className="text-[10px] uppercase tracking-widest text-gold font-black">Delegates</div>
            </div>
        </motion.div>
      </div>

      {/* Hero Foot: Ticker */}
      <div className="absolute bottom-0 left-0 w-full p-4 md:p-6">

        <div className="max-w-7xl mx-auto glass p-3 rounded-2xl flex items-center gap-6 overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-royal animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-royal">Live Update</span>
          </div>
          <div className="relative flex-1 h-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={factIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute text-xs tracking-wide text-white/40 font-medium"
              >
                {WORLD_FACTS[factIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="hidden md:flex gap-1">
            {WORLD_FACTS.map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === factIndex ? 'bg-gold w-4' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
