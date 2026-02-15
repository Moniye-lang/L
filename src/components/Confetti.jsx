import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Confetti = ({ trigger = false, theme = 'valentine' }) => {
    const [pieces, setPieces] = useState([]);

    useEffect(() => {
        if (!trigger) return;

        // Generate confetti pieces
        const newPieces = Array.from({ length: 100 }, (_, i) => ({
            id: i,
            x: Math.random() * window.innerWidth,
            y: -20,
            rotation: Math.random() * 360,
            color: theme === 'birthday'
                ? ['#a855f7', '#ec4899', '#fbbf24', '#3b82f6', '#10b981'][Math.floor(Math.random() * 5)]
                : ['#f43f5e', '#ec4899', '#fb7185', '#fda4af', '#fff'][Math.floor(Math.random() * 5)],
            shape: Math.random() > 0.5 ? 'square' : 'circle',
            size: Math.random() * 8 + 4,
            duration: Math.random() * 2 + 2,
            delay: Math.random() * 0.5,
            drift: (Math.random() - 0.5) * 200
        }));

        setPieces(newPieces);

        // Clear confetti after animation
        const timer = setTimeout(() => {
            setPieces([]);
        }, 5000);

        return () => clearTimeout(timer);
    }, [trigger, theme]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            <AnimatePresence>
                {pieces.map((piece) => (
                    <motion.div
                        key={piece.id}
                        initial={{
                            x: piece.x,
                            y: piece.y,
                            rotate: piece.rotation,
                            opacity: 1
                        }}
                        animate={{
                            y: window.innerHeight + 100,
                            x: piece.x + piece.drift,
                            rotate: piece.rotation + 720,
                            opacity: [1, 1, 0.8, 0]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: piece.duration,
                            delay: piece.delay,
                            ease: 'easeIn'
                        }}
                        className={`absolute ${piece.shape === 'circle' ? 'rounded-full' : ''}`}
                        style={{
                            width: piece.size,
                            height: piece.size,
                            backgroundColor: piece.color,
                            boxShadow: `0 0 ${piece.size}px ${piece.color}40`
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default Confetti;
