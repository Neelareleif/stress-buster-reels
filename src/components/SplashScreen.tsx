import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import logoImg from '../assets/images/stress_buster_reels_title_1785353507208.jpg';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    // 2.6 seconds display duration before transitioning to Home
    const timer = setTimeout(() => {
      onFinish();
    }, 2600);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#1e2329] via-[#121519] to-[#0a0c0e] overflow-hidden select-none"
    >
      {/* Soft Ambient Radial Spotlight Background */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-neutral-600/15 via-[#E50914]/10 to-amber-500/10 blur-[120px] pointer-events-none transform -translate-y-6" />

      {/* Subtle Luxury Glassmorphic Overlay Frame */}
      <div className="relative z-10 flex flex-col items-center justify-center p-8 sm:p-12 rounded-3xl bg-[#181c20]/40 backdrop-blur-2xl border border-white/10 shadow-[0_20px_70px_rgba(0,0,0,0.8)] max-w-[90%] sm:max-w-sm text-center">
        {/* Animated Logo Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1], // Custom smooth 60 FPS cubic-bezier
          }}
          className="relative group mb-6"
        >
          {/* Pulsing Soft Glow Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.6, 0.4], scale: [0.9, 1.08, 1] }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#E50914]/30 via-amber-400/20 to-[#FFFFE3]/20 blur-xl -z-10"
          />

          {/* Logo Graphic Card */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-[#FFFFE3]/30 shadow-[0_10px_40px_rgba(0,0,0,0.9)] bg-[#121518]">
            <img
              src={logoImg}
              alt="Stress Buster Reels"
              className="w-full h-full object-cover shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Animated Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          {/* Soft Ivory Tagline */}
          <span className="text-[#FFFFE3] text-[11px] sm:text-xs font-bold tracking-[0.38em] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] font-sans">
            ADDICTIVE TAMIL REELS
          </span>
          {/* Subtle Decorative Gold Accent Divider Line */}
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#FFFFE3]/40 to-transparent mt-2.5" />
        </motion.div>
      </div>
    </motion.div>
  );
};
