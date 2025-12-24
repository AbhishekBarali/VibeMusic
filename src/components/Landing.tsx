import React from 'react';
import { motion } from 'framer-motion';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] text-center"
    >
      <h1 className="text-5xl md:text-7xl font-bold mb-6 neon-text text-white">VIBE CHECK</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-300">Your Sonic Soulmate</h2>

      {/* Sound wave animation placeholder - can be improved with CSS or SVG */}
      <div className="flex items-end justify-center h-16 space-x-1 mb-10">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 bg-teal-500 rounded-t"
            animate={{ height: ['20%', '100%', '20%'] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      <p className="text-lg md:text-xl max-w-2xl mb-10 text-gray-400">
        Tired of the same old beats? Answer 10 quick, fun questions, and we'll decode your musical DNA to reveal the genres and tracks you were destined to hear. Probably. 😉
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="bg-gradient-to-r from-green-500 to-teal-400 text-white font-bold py-4 px-8 rounded-full text-xl shadow-[0_0_15px_rgba(16,185,129,0.5)] hover:shadow-[0_0_25px_rgba(16,185,129,0.7)] transition-all"
      >
        Let's Find Your Vibe!
      </motion.button>

      <div className="mt-8 text-gray-500 text-sm">
        <p>Prepare for sonic discovery...</p>
      </div>
    </motion.div>
  );
};

export default Landing;
