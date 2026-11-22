import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2; // Naik cepat
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      className="minimal-loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="minimal-content">
        
        <motion.div 
          className="minimal-header"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          DAMAR RESTU SANTOSO
        </motion.div>

        <motion.div 
          className="minimal-percentage"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {Math.min(progress, 100)}<span className="percent-sign">%</span>
        </motion.div>

        <div className="minimal-bar-bg">
          <motion.div 
            className="minimal-bar-fill"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <motion.div 
          className="minimal-subtext"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          LOADING ASSETS &amp; EXPERIENCES...
        </motion.div>
        
      </div>
    </motion.div>
  );
}