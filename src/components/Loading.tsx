import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const messages = [
    "Decoding your sonic signature...", "Calibrating the vibe-o-meter 3000...",
    "Consulting the ancient genre spirits...", "Mixing your perfect sound cocktail (shaken, not stirred)...",
    "Aligning your aural chakras (hope they're not wonky)...", "Quantifying your rhythm quotient (it's over 9000?)...",
    "Synthesizing your melody matrix... beep boop...", "Tuning into your frequency... don't touch that dial!",
    "Checking if the vibe is, indeed, immaculate..."
];

const Loading: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
             <h2 className="text-3xl font-bold mb-12 neon-text text-white">Analyzing Your Vibes...</h2>

            <div className="relative w-32 h-32 mb-12 flex items-center justify-center">
                 {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className={`absolute border-2 rounded-full ${
                            i === 0 ? 'border-teal-400 w-12 h-12' :
                            i === 1 ? 'border-blue-500 w-20 h-20' : 'border-pink-500 w-32 h-32'
                        }`}
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.8, 0, 0.8],
                            rotate: i % 2 === 0 ? 360 : -360
                        }}
                        transition={{
                            duration: 2 + i * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.2
                        }}
                    />
                 ))}
            </div>

            <AnimatePresence mode="wait">
                 <motion.div
                    key={messageIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xl text-gray-300 italic mb-8 h-8"
                >
                    {messages[messageIndex]}
                </motion.div>
            </AnimatePresence>

            <div className="flex items-end justify-center h-12 space-x-1 mt-10">
                 {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-1 bg-gray-500 rounded-t"
                        animate={{ height: ['20%', '100%', '20%'] }}
                        transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.1,
                        }}
                    />
                 ))}
            </div>
        </div>
    );
};

// Simple import fix for AnimatePresence
import { AnimatePresence } from 'framer-motion';

export default Loading;
