import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BALLOONS = ["🎈", "🎉", "✨", "🎂", "🎁"];

const FloatingBalloons = () => {
    const [balloons, setBalloons] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const id = Math.random().toString(36).substr(2, 9);
            const size = Math.random() * 35 + 25;
            const left = Math.random() * 100;
            const duration = Math.random() * 5 + 5;
            const content = BALLOONS[Math.floor(Math.random() * BALLOONS.length)];
            const rotation = Math.random() * 30 - 15;
            const wobble = Math.random() * 40 - 20;
            const opacity = Math.random() * 0.4 + 0.3;

            setBalloons(prev => [...prev, { id, size, left, duration, content, rotation, wobble, opacity }]);

            setTimeout(() => {
                setBalloons(prev => prev.filter(h => h.id !== id));
            }, duration * 1000);
        }, 350);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {balloons.map(item => (
                <motion.div
                    key={item.id}
                    initial={{
                        y: '110vh',
                        opacity: 0,
                        rotate: 0,
                        x: 0,
                        scale: 0.7
                    }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, item.opacity, item.opacity, 0],
                        rotate: [0, item.rotation, -item.rotation, item.rotation / 2],
                        x: [0, item.wobble, -item.wobble / 2, item.wobble / 3, 0],
                        scale: [0.7, 1.1, 1, 0.9]
                    }}
                    transition={{
                        duration: item.duration,
                        ease: "easeOut",
                        rotate: {
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            repeatType: "mirror"
                        },
                        x: {
                            duration: item.duration,
                            ease: "easeInOut"
                        },
                        scale: {
                            duration: item.duration / 2,
                            ease: "easeOut"
                        }
                    }}
                    className="absolute"
                    style={{
                        left: `${item.left}%`,
                        fontSize: `${item.size}px`,
                        filter: `drop-shadow(0 0 ${item.size / 2}px rgba(168, 85, 247, 0.4))`,
                        textShadow: `0 0 ${item.size / 3}px rgba(168, 85, 247, 0.5)`
                    }}
                >
                    {item.content}
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingBalloons;
