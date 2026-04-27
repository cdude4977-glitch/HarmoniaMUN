import { motion } from 'motion/react';
import { Bell, ArrowRight } from 'lucide-react';

export function Notices({ items = [] }: { items?: any[] }) {
  return (
    <section id="notices" className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center border border-gold/20">
            <Bell className="text-gold w-6 h-6" />
          </div>
          <div>
            <h2 className="text-4xl font-display font-bold">Latest <span className="text-gold italic">Notices</span></h2>
            <p className="text-white/40 text-sm">Stay updated with the latest conference bulletins.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {items.map((notice, i) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2rem] border-white/5 hover:border-gold/20 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gold px-3 py-1 bg-gold/10 rounded-full">{notice.date}</span>
                <ArrowRight size={16} className="text-white/20 group-hover:text-gold transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{notice.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{notice.content}</p>
            </motion.div>
          ))}
          {items.length === 0 && (
            <div className="col-span-full text-center py-20 text-white/20 glass rounded-[2rem] border-dashed border-white/10">
              <p>No new notices at this time. Check back later!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Gallery({ items = [] }: { items?: string[] }) {
  return (
    <section id="gallery" className="section-padding bg-navy-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Visual Archive</span>
          <h2 className="text-5xl font-display font-bold">Captured <span className="text-royal italic">Memories</span></h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={i % 5 === 0 ? "md:col-span-2 md:row-span-2 relative overflow-hidden rounded-[2rem] group" : "relative overflow-hidden rounded-[2rem] group"}
            >
              <img 
                src={img} 
                alt="MUN gallery" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
          {items.length === 0 && (
            <div className="col-span-full text-center py-20 text-white/20 glass rounded-[2rem] border-dashed border-white/10">
              <p>The gallery is being curated. Stay tuned!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
