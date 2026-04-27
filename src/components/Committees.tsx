import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Users, MapPin, Calendar, BookOpen } from 'lucide-react';
import { COMMITTEES } from '../data';

export default function Committees() {
  const [search, setSearch] = useState('');
  const [selectedCommittee, setSelectedCommittee] = useState<any>(null);

  const filtered = COMMITTEES.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.agenda.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="committees" className="section-padding bg-navy-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">The Forums</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Our <span className="text-royal">Committees</span></h2>
          
          <div className="max-w-md mx-auto relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Search by name or agenda..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-12 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((c) => (
              <motion.div
                layout
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass group p-8 rounded-2xl hover:bg-white/10 transition-all border-b-2 border-transparent hover:border-gold relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 group-hover:rotate-12 transition-all">
                    <c.icon size={120} />
                </div>
                
                <div className="relative z-10 flex flex-col h-full">
                    <div className="bg-gold/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <c.icon className="text-gold w-6 h-6" />
                    </div>
                    
                    <h3 className="text-xl font-display font-bold mb-4">{c.name}</h3>
                    <div className="text-[10px] uppercase font-bold text-royal tracking-widest mb-4">Agenda</div>
                    <p className="text-sm text-white/60 mb-6 line-clamp-3 leading-relaxed flex-grow">
                    {c.agenda}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                    <span className="text-[10px] font-bold text-white/30 tracking-widest">{c.eligibility}</span>
                    <button 
                      onClick={() => setSelectedCommittee(c)}
                      className="text-xs font-bold text-gold hover:underline"
                    >
                      Learn More →
                    </button>
                    </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Committee Details Modal */}
        <AnimatePresence>
          {selectedCommittee && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCommittee(null)}
                className="absolute inset-0 bg-navy-dark/90 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="glass w-full max-w-2xl rounded-[2.5rem] border-white/5 relative overflow-hidden p-8 md:p-12 shadow-2xl"
              >
                <button 
                  onClick={() => setSelectedCommittee(null)}
                  className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center border border-gold/20">
                    <selectedCommittee.icon size={40} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-bold text-white mb-2">{selectedCommittee.name}</h3>
                    <div className="flex items-center gap-4 text-xs font-bold text-gold tracking-widest uppercase">
                      <span className="flex items-center gap-1"><Users size={14} /> {selectedCommittee.capacity} Seats</span>
                      <span className="flex items-center gap-1"><BookOpen size={14} /> {selectedCommittee.eligibility}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <div className="text-[10px] uppercase font-black text-royal tracking-[0.3em] mb-4">Official Agenda</div>
                    <p className="text-lg font-display text-white font-bold italic leading-tight">
                      "{selectedCommittee.agenda}"
                    </p>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase font-black text-white/30 tracking-[0.3em] mb-4">Background & Context</div>
                    <p className="text-white/60 leading-relaxed text-sm">
                      {selectedCommittee.details}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
                    <div>
                      <div className="text-[10px] uppercase font-black text-gold/50 tracking-[0.3em] mb-4">Presiding Chair</div>
                      {selectedCommittee.chairs.map((chair: string) => (
                        <div key={chair} className="text-white font-bold text-lg font-display italic">{chair}</div>
                      ))}
                    </div>
                    <div className="flex flex-col justify-end items-end">
                       <button 
                         onClick={() => setSelectedCommittee(null)}
                         className="px-8 py-3 bg-gold text-navy-dark font-black rounded-xl hover:bg-gold-light transition-all active:scale-95"
                       >
                         Close Details
                       </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/40 italic">No committees found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
}
