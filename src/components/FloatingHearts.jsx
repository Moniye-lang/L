import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const id = Math.random().toString(36).substr(2, 9);
            const size = Math.random() * 30 + 15;
            const left = Math.random() * 100;
            const duration = Math.random() * 4 + 6;
            const sway = Math.random() * 120 - 60;
            const rotation = Math.random() * 360;
            const opacity = Math.random() * 0.3 + 0.2;

            setHearts(prev => [...prev, { id, size, left, duration, sway, rotation, opacity }]);

            setTimeout(() => {
                setHearts(prev => prev.filter(h => h.id !== id));
            }, duration * 1000);
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map(heart => (
                <motion.div
                    key={heart.id}
                    initial={{
                        y: '100vh',
                        opacity: 0,
                        x: 0,
                        rotate: heart.rotation,
                        scale: 0.5
                    }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, heart.opacity, heart.opacity, 0],
                        x: [0, heart.sway, -heart.sway / 2, heart.sway / 2, 0],
                        rotate: heart.rotation + 360,
                        scale: [0.5, 1, 1, 0.8]
                    }}
                    transition={{
                        duration: heart.duration,
                        ease: "linear",
                        x: {
                            duration: heart.duration,
                            ease: "easeInOut"
                        },
                        rotate: {
                            duration: heart.duration,
                            ease: "linear"
                        },
                        scale: {
                            duration: heart.duration / 2,
                            ease: "easeOut"
                        }
                    }}
                    className="absolute"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        filter: `drop-shadow(0 0 ${heart.size / 2}px rgba(244, 63, 94, 0.3))`,
                        textShadow: `0 0 ${heart.size / 3}px rgba(244, 63, 94, 0.5)`
                    }}
                >
                    ❤️
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingHearts;
