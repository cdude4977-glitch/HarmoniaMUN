import { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Star, TrendingUp, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { COMMITTEES } from '../data';

export default function Scores({ initialScores }: { initialScores?: any }) {
  const [selectedId, setSelectedId] = useState(COMMITTEES[0].id);
  const committee = COMMITTEES.find(c => c.id === selectedId);
  const delegates = initialScores?.[selectedId] || [];

  return (
    <section id="scores" className="section-padding bg-navy relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">The Arena</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Live <span className="text-gold italic">Scores</span></h2>
          <p className="text-white/40 text-sm italic">Real-time updates from committees across the floor.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
           {/* Sidebar: Committee Select */}
           <div className="lg:col-span-1 space-y-4">
              <div className="glass p-6 rounded-3xl border-white/5 bg-white/[0.02]">
                <h4 className="text-[10px] uppercase font-black text-gold mb-6 tracking-widest">Select Forum</h4>
                <div className="space-y-1">
                  {COMMITTEES.map(c => (
                    <button 
                      key={c.id}
                      onClick={() => setSelectedId(c.id)}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-xs transition-all flex items-center justify-between group",
                        selectedId === c.id ? "bg-gold/10 text-gold border border-gold/20" : "hover:bg-white/5 text-white/60"
                      )}
                    >
                      <span className="font-medium">{c.name}</span>
                      <ChevronRight size={12} className={cn(selectedId === c.id ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
                    </button>
                  ))}
                </div>
              </div>
           </div>

           {/* Results Pane */}
           <div className="lg:col-span-3">
              <div className="glass rounded-[2rem] border-white/5 relative overflow-hidden min-h-[500px]">
                 <div className="p-8 border-b border-white/5 bg-white/[0.02] flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
                       <Trophy size={24} />
                    </div>
                    <div>
                       <h3 className="text-xl font-display font-bold">{committee?.name}</h3>
                       <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Committee Leaderboard</p>
                    </div>
                 </div>

                 <div className="p-8">
                    {delegates.length > 0 ? (
                      <div className="space-y-4">
                        {[...delegates].sort((a, b) => (b.research + b.diplomacy + b.lobbying) - (a.research + a.diplomacy + a.lobbying)).map((d, i) => (
                          <motion.div 
                             key={d.id}
                             initial={{ opacity: 0, y: 10 }}
                             animate={{ opacity: 1, y: 0 }}
                             transition={{ delay: i * 0.05 }}
                             className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-gold/30 transition-all"
                          >
                             <div className="flex items-center gap-6">
                                <div className={cn(
                                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold font-display border",
                                  i === 0 ? "bg-gold text-navy-dark border-gold" : "bg-white/5 text-white/30 border-white/5"
                                )}>
                                  {i + 1}
                                </div>
                                <div>
                                  <div className="font-bold text-lg">{d.name}</div>
                                  <div className="text-[10px] text-white/30 uppercase tracking-widest">{d.country}</div>
                                </div>
                             </div>
                             <div className="flex items-center gap-8">
                                <div className="hidden md:flex gap-6 text-center">
                                   <div>
                                      <div className="text-[9px] text-white/30 uppercase tracking-widest">Res</div>
                                      <div className="text-sm font-bold text-gold/60">{d.research}</div>
                                   </div>
                                   <div>
                                      <div className="text-[9px] text-white/30 uppercase tracking-widest">Dip</div>
                                      <div className="text-sm font-bold text-gold/60">{d.diplomacy}</div>
                                   </div>
                                   <div>
                                      <div className="text-[9px] text-white/30 uppercase tracking-widest">Lob</div>
                                      <div className="text-sm font-bold text-gold/60">{d.lobbying}</div>
                                   </div>
                                </div>
                                <div className="text-right">
                                   <div className="text-[9px] text-white/30 uppercase tracking-widest">Total</div>
                                   <div className="text-2xl font-display font-bold text-gold">{d.research + d.diplomacy + d.lobbying}</div>
                                </div>
                             </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-20 text-white/20 border-2 border-dashed border-white/5 rounded-3xl">
                         <Medal size={48} className="mb-4 opacity-50" />
                         <p className="text-lg font-display">No Results Published</p>
                         <p className="text-sm">Scores are currently being tabulated for this committee.</p>
                      </div>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
