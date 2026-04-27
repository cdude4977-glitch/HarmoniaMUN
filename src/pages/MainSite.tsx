import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { About, Messages } from '../components/About';
import Committees from '../components/Committees';
import Scores from '../components/Scores';
import Secretariat from '../components/Secretariat';
import { Resources, PortalHero } from '../components/Portal';
import { Notices, Gallery } from '../components/InfoModules';
import { Timeline, Registration } from '../components/Timeline';
import { Contact, Footer } from '../components/Contact';
import { FAQ } from '../components/Extra';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';

export default function MainSite({ notices, gallery, scores, googleFormLink }: any) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-navy overflow-x-hidden">
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="pt-20"
        >
          <Routes location={location}>
            <Route path="/" element={
              <div className="space-y-0">
                <Hero />
                <About />
                <Messages />
              </div>
            } />
            <Route path="/committees" element={<Committees />} />
            <Route path="/scores" element={<Scores initialScores={scores} />} />
            <Route path="/portal" element={
              <div className="space-y-0">
                <PortalHero />
                <Notices items={notices} />
                <Gallery items={gallery} />
              </div>
            } />
            <Route path="/secretariat" element={<Secretariat />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={
              <div className="space-y-0">
                <Timeline />
                <FAQ />
                <Registration customLink={googleFormLink} />
                <Contact />
              </div>
            } />
          </Routes>
        </motion.main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}
