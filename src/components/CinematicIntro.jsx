import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CinematicIntro = ({ onComplete, text = "I made something for you..." }) => {
    const [step, setStep] = useState(0);
    const characters = Array.from(text);

    useEffect(() => {
        // Sequence timing
        const timers = [
            setTimeout(() => setStep(1), 500), // Start reveal
            setTimeout(() => setStep(2), 5000), // Start fade out
            setTimeout(() => onComplete(), 6000) // Intro complete
        ];

        return () => timers.forEach(timer => clearTimeout(timer));
    }, [onComplete]);

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.08, delayChildren: 0.1 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            filter: "blur(10px)",
        },
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black z-[100] pointer-events-none">
            <AnimatePresence>
                {step === 1 && (
                    <motion.h1
                        variants={container}
                        initial="hidden"
                        animate="visible"
                        exit={{
                            opacity: 0,
                            scale: 1.1,
                            filter: "blur(20px)",
                            transition: { duration: 1.5 }
                        }}
                        className="text-3xl md:text-5xl lg:text-6xl font-extralight text-white tracking-[0.2em] text-center px-8 max-w-4xl flex flex-wrap justify-center gap-y-4"
                    >
                        {characters.map((char, index) => (
                            <motion.span
                                key={index}
                                variants={child}
                                className="inline-block relative"
                                style={{
                                    textShadow: "0 0 20px rgba(255, 255, 255, 0.3)"
                                }}
                            >
                                {char === " " ? "\u00A0" : char}

                                {/* Subtle shimmer overlay */}
                                <motion.span
                                    className="absolute inset-0 text-rose-300 opacity-0 bg-clip-text"
                                    animate={{
                                        opacity: [0, 1, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: index * 0.1,
                                        repeatDelay: 3
                                    }}
                                >
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            </motion.span>
                        ))}
                    </motion.h1>
                )}
            </AnimatePresence>

            {/* Ambient vignette */}
            <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
        </div>
    );
};

export default CinematicIntro;
