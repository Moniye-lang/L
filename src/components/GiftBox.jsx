import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Gift } from 'lucide-react';

const GiftBox = ({ onOpen, color = 'rose', instructionText = "Tap to open your surprise" }) => {
    const boxRef = useRef(null);
    const isPurple = color === 'purple';

    // Mouse tracking for 3D tilt
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

    const glowColor = isPurple ? '#a855f7' : '#f43f5e';
    const gradientClass = isPurple ? 'from-purple-400 to-purple-600' : 'from-rose-400 to-rose-600';
    const borderClass = isPurple ? 'border-purple-300/30' : 'border-rose-300/30';
    const textClass = isPurple ? 'text-purple-200' : 'text-rose-200';

    const handleMouseMove = (e) => {
        if (!boxRef.current) return;
        const rect = boxRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseX.set((e.clientX - centerX) / rect.width);
        mouseY.set((e.clientY - centerY) / rect.height);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
            className="flex flex-col items-center cursor-pointer group"
            onClick={onOpen}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileTap={{ scale: 0.95 }}
            style={{ perspective: '1000px' }}
        >
            <div ref={boxRef} className="relative">
                {/* Enhanced pulsing glow effect */}
                <motion.div
                    animate={{
                        opacity: [0.2, 0.4, 0.2],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute inset-0 blur-3xl rounded-full"
                    style={{ backgroundColor: glowColor }}
                />

                {/* Gift Icon with 3D tilt and shimmer */}
                <motion.div
                    animate={{
                        y: [0, -10, 0],
                        scale: [1, 1.02, 1]
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    whileHover={{
                        rotate: [0, -5, 5, -5, 5, 0],
                        transition: { duration: 0.5 }
                    }}
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: 'preserve-3d'
                    }}
                    className={`relative z-10 bg-gradient-to-br ${gradientClass} p-8 rounded-2xl shadow-2xl border-2 ${borderClass}`}
                >
                    {/* Shimmer/ribbon effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-2xl"
                        animate={{
                            x: ['-200%', '200%']
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                            repeatDelay: 2
                        }}
                    />

                    <Gift size={64} color="white" strokeWidth={1} />
                </motion.div>
            </div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className={`mt-6 ${textClass} text-lg font-light tracking-wide animate-pulse`}
            >
                {instructionText}
            </motion.p>
        </motion.div>
    );
};

export default GiftBox;
