import { motion } from 'motion/react';
import { Target, Lightbulb, Users, Search, Mic } from 'lucide-react';

const FEATURES = [
  { icon: Target, title: 'Leadership', desc: 'Developing the vision to lead with integrity and empathy.' },
  { icon: Mic, title: 'Public Speaking', desc: 'Mastering the art of persuasion and diplomatic communication.' },
  { icon: Search, title: 'Research', desc: 'Deep-diving into complex global issues to find viable solutions.' },
  { icon: Lightbulb, title: 'Critical Thinking', desc: 'Analyzing perspectives to navigate modern global challenges.' },
  { icon: Users, title: 'Networking', desc: 'Building lifelong connections with future global leaders.' },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Vision</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Empowering the Next Generation of <span className="text-royal">Global Diplomats</span>
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              Shalom Harmonia 2026 is a prestigious inter-school Model United Nations conference designed to empower future leaders through diplomacy, negotiation, critical thinking, and global discourse.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="bg-gold/10 p-2 rounded-lg">
                    <f.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{f.title}</h4>
                    <p className="text-xs text-white/40 leading-tight">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=800&auto=format&fit=crop" 
                alt="Diplomacy" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-gold/30 rounded-2xl z-0" />
            <div className="absolute -bottom-10 -left-10 bg-royal/80 backdrop-blur p-8 rounded-2xl z-20 shadow-xl max-w-xs text-center border border-white/10">
              <div className="text-4xl font-display font-bold text-gold mb-1">10th</div>
              <div className="text-xs uppercase tracking-widest text-white/60">Year of Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Messages() {
  const MESSAGES = [
    {
      role: 'Founder',
      name: 'Dr. (Mrs) Lilly George',
      msg: 'Welcome to Harmonia 2026. Our vision is to nurture students into empathetic global citizens who lead with wisdom.',
      color: 'gold'
    },
    {
      role: 'Sherpa & Vice Chairman',
      name: 'Mr Dennis George',
      msg: 'MUN is more than a simulation; it is a laboratory for peace. We expect rigorous debate and creative solutions.',
      color: 'royal'
    },
     {
      role: 'Convener',
      name: 'Ms Swastika Acharya',
      msg: 'Leadership is defined in times of crisis. Harmonia provides the platform to test your mettle as a diplomat.',
      color: 'gold'
    },
    {
      role: 'Convener',
      name: 'Ms Monika Sharma',
      msg: 'Empowering youth to think critically about global issues is the cornerstone of a better future.',
      color: 'royal'
    }
  ];

  return (
    <section className="section-padding relative overflow-hidden">
        <div className="absolute top-0 right-0 py-20 pointer-events-none opacity-5">
            <span className="text-[20vw] font-display font-black leading-none">MESSAGE</span>
        </div>
        
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-3xl font-display bold mb-12 text-center">Voices of <span className="text-gold italic">Leadership</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MESSAGES.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-2xl border-l-4 hover:translate-y-[-5px] transition-all"
              style={{ borderColor: m.color === 'gold' ? '#C5A059' : '#1B3B6F' }}
            >
              <div className="mb-4">
                <div className="text-xs font-bold text-gold uppercase tracking-widest mb-1">{m.role}</div>
                <div className="font-display font-bold text-lg">{m.name}</div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed italic">"{m.msg}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
