import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import WaveText from '../components/WaveText';
import Typewriter from '../components/Typewriter';

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="section hero" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', minHeight: '100vh', gap: '40px' }}>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="eyebrow">WELCOME TO MY DIGITAL UNIVERSE</p>
        <WaveText text="DAMAR" className="hero-title" />
        <WaveText text="RESTU SANTOSO" className="hero-name" />
        <p className="hero-desc" style={{ fontSize: "1.2rem", color: "#fff", fontWeight: "500" }}>
          <Typewriter words={["Aspiring Full-Stack Developer", "React & Node.js Enthusiast", "UI/UX Explorer", "Problem Solver"]} />
        </p>
        <p className="hero-desc" style={{ marginTop: "8px" }}>Focused on building clean, scalable web and mobile applications.</p>
        <div className="hero-actions">
          <Magnetic><button className="btn btn-primary" onClick={() => scrollTo('projects')}>Explore My Work <ArrowRight size={16} /></button></Magnetic>
          <Magnetic><button className="btn btn-ghost" onClick={() => scrollTo('contact')}>Contact Me</button></Magnetic>
        </div>
      </motion.div>

      {/* FOTO PROFIL (Bersih tanpa background bulan) */}
      <div style={{ height: '500px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="hero-image-container"
        >
          <img src="/profile.jpg" alt="Damar Restu Santoso" className="hero-image base-image" />
          <img src="/anime.jpg" alt="Anime Avatar" className="hero-image hover-image" />
        </motion.div>
      </div>
    </section>
  );
}