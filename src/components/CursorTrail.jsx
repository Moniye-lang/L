import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CursorTrail = ({ theme = 'valentine' }) => {
    const [particles, setParticles] = useState([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        let particleId = 0;

        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            // Create new particle
            const newParticle = {
                id: particleId++,
                x: e.clientX,
                y: e.clientY,
                color: theme === 'birthday'
                    ? ['#a855f7', '#ec4899', '#fbbf24'][Math.floor(Math.random() * 3)]
                    : ['#f43f5e', '#ec4899', '#fb7185'][Math.floor(Math.random() * 3)],
                size: Math.random() * 6 + 3,
                shape: theme === 'birthday' ? '✨' : '❤️'
            };

            setParticles(prev => [...prev, newParticle]);

            // Remove particle after animation
            setTimeout(() => {
                setParticles(prev => prev.filter(p => p.id !== newParticle.id));
            }, 1000);
        };

        // Throttle particle creation
        let lastTime = 0;
        const throttledMouseMove = (e) => {
            const now = Date.now();
            if (now - lastTime > 30) {
                handleMouseMove(e);
                lastTime = now;
            }
        };

        window.addEventListener('mousemove', throttledMouseMove);
        return () => window.removeEventListener('mousemove', throttledMouseMove);
    }, [theme]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9998]">
            <AnimatePresence>
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        initial={{
                            x: particle.x,
                            y: particle.y,
                            scale: 0,
                            opacity: 1
                        }}
                        animate={{
                            scale: [0, 1, 0.8],
                            opacity: [1, 0.8, 0],
                            y: particle.y - 20
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: 1,
                            ease: 'easeOut'
                        }}
                        className="absolute"
                        style={{
                            fontSize: particle.size,
                            filter: `drop-shadow(0 0 ${particle.size}px ${particle.color})`
                        }}
                    >
                        {particle.shape}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default CursorTrail;
