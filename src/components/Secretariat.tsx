import { motion } from 'motion/react';
import { SECRETARIAT, USGS } from '../data';

export default function Secretariat() {
  return (
    <section id="secretariat" className="section-padding bg-navy-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">The Command</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Official <span className="text-royal">Secretariat</span></h2>
          <p className="text-white/40 text-sm italic">The architects behind Harmonia 2026.</p>
        </div>

        {/* Core Five */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-24">
          {SECRETARIAT.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative border border-white/5 group-hover:border-gold/50 transition-all shadow-xl">
                <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h4 className="font-display font-bold text-lg mb-1">{member.name}</h4>
              <div className="text-[10px] uppercase tracking-widest text-gold font-bold">{member.role}</div>
            </motion.div>
          ))}
        </div>

        {/* USGs Grid */}
        <div className="glass rounded-3xl p-12 border-royal/20">
            <h3 className="text-2xl font-display font-bold mb-12 text-center text-royal">Under Secretary Generals</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-10">
                {USGS.map((usg, i) => (
                    <motion.div 
                        key={usg.name}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-white/5 pb-4 group"
                    >
                        <div className="text-xs font-bold text-gold/40 group-hover:text-gold transition-colors">{usg.role}</div>
                        <div className="font-medium text-sm text-white/80">{usg.name}</div>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
