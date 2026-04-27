import { motion } from 'motion/react';
import { TIMELINE } from '../data';
import { ExternalLink, CheckCircle2 } from 'lucide-react';

export function Timeline() {
  return (
    <section className="section-padding bg-navy">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-display font-bold mb-20 text-center">Itinerary of <span className="text-gold italic">Excellence</span></h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {TIMELINE.map((item, i) => (
            <div key={i} className="relative">
              <div className="text-[120px] font-display font-black text-white/[0.03] absolute -top-16 -left-8 pointer-events-none select-none">
                0{i + 1}
              </div>
              <div className="relative z-10 glass p-10 rounded-[2rem] border-royal/20 h-full">
                <h3 className="text-2xl font-display font-bold text-gold mb-8 flex items-center gap-4">
                  <span className="w-12 h-0.5 bg-gold/30" /> {item.day}
                </h3>
                <div className="space-y-6">
                  {item.events.map((event, ei) => (
                    <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: ei * 0.1 }}
                        key={ei} 
                        className="flex items-center gap-4"
                    >
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                      <span className="text-white/70 font-medium">{event}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Registration({ customLink }: { customLink?: string }) {
  const dynamicLink = customLink || (typeof window !== 'undefined' ? localStorage.getItem('googleFormLink') : 'https://forms.google.com');
  
  return (
    <section id="registration" className="section-padding relative overflow-hidden bg-navy-dark">
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-royal rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-gold rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center px-6">
        <div className="glass p-12 md:p-24 rounded-[3rem] border-gold/30">
          <span className="text-gold font-bold uppercase tracking-[0.5em] text-xs mb-6 block">Join the Legacy</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-10 leading-tight">
            Register for <span className="text-royal italic">Harmonia 2026</span>
          </h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">
            <div className="text-center md:text-left">
                <div className="text-sm font-bold text-white/30 uppercase tracking-widest mb-2">Registration Fee</div>
                <div className="text-4xl font-display font-bold text-gold">₹3,200</div>
                <div className="text-[10px] text-white/20 uppercase tracking-widest">Inclusive of meals & social night</div>
            </div>
            <div className="w-px h-16 bg-white/10 hidden md:block" />
            <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/60 text-sm justify-center md:justify-start">
                    <CheckCircle2 className="text-gold w-5 h-5" /> All-access pass to 13+ committees
                </div>
                <div className="flex items-center gap-3 text-white/60 text-sm justify-center md:justify-start">
                    <CheckCircle2 className="text-gold w-5 h-5" /> Official Shalom MUN Merchandise
                </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a 
              href={dynamicLink || "https://forms.google.com"} 
              target="_blank" 
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gold hover:bg-gold-light text-navy-dark font-black rounded-2xl overflow-hidden transition-all shadow-2xl shadow-gold/20 active:scale-95"
            >
              <span className="relative z-10 text-lg">Apply as Delegate</span>
              <ExternalLink className="relative z-10" size={20} />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </a>

            <a 
              href="https://forms.gle/EB-Registration" 
              target="_blank" 
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white/5 border border-white/20 hover:bg-white/10 text-white font-black rounded-2xl overflow-hidden transition-all active:scale-95"
            >
              <span className="relative z-10 text-lg tracking-tight">Apply for EB</span>
              <ExternalLink className="relative z-10" size={20} />
            </a>
          </div>
          
          <p className="mt-12 text-white/20 text-xs italic">* Last date for registration: 20 June 2026. Priority allotments close by June 1st.</p>
        </div>
      </div>
    </section>
  );
}
