import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

// Theme-specific photo collections
const VALENTINE_PHOTOS = [
    {
        url: "/LTpic5.jpeg",
        caption: "Forever Together ❤️"
    },
    {
        url: "/LTpic4.jpeg",
        caption: "Our Love Story 💕"
    },
    {
        url: "/LTpic3.jpeg",
        caption: "Sweet Moments 💗"
    },
    {
        url: "/LTpic2.jpeg",
        caption: "You & Me 💖"
    },
    {
        url: "/LTpic1.jpeg",
        caption: "Always & Forever 💝"
    }
];

const BIRTHDAY_PHOTOS = [
    {
        url: "/Lpic1.jpeg",
        caption: "Happy Birthday"
    },
    {
        url: "/Lpic2.jpeg",
        caption: "Celebrate You! 🎉"
    },
    {
        url: "/Lpic3.jpeg",
        caption: "Make A Wish! 🎈"
    },
    {
        url: "/Lpic4.jpeg",
        caption: "Party Time! 🎊"
    },
    {
        url: "/Lpic5.jpeg",
        caption: "Special Day! 🎁"
    }
];

const PhotoSlideshow = ({ theme = 'valentine' }) => {
    const [index, setIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef(null);

    // Mouse position tracking for 3D tilt
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Transform mouse position to rotation values
    const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

    // Select photos based on theme
    const photos = theme === 'birthday' ? BIRTHDAY_PHOTOS : VALENTINE_PHOTOS;

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % photos.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [photos.length]);

    const handleMouseMove = (e) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const x = (e.clientX - centerX) / rect.width;
        const y = (e.clientY - centerY) / rect.height;

        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-64 h-80 md:w-80 md:h-96 mx-auto"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: '1000px' }}
        >
            <AnimatePresence mode="popLayout">
                {photos.map((photo, i) => {
                    if (i !== index) return null;

                    return (
                        <motion.div
                            key={photo.url}
                            initial={{ opacity: 0, scale: 0.8, z: -100 }}
                            animate={{ opacity: 1, scale: 1, z: 0 }}
                            exit={{ opacity: 0, scale: 1.1, z: 100 }}
                            transition={{ duration: 0.8, ease: "backOut" }}
                            style={{
                                rotateX: isHovered ? rotateX : 0,
                                rotateY: isHovered ? rotateY : 0,
                                transformStyle: 'preserve-3d'
                            }}
                            className="absolute inset-0 bg-white p-4 rounded-sm transform origin-center"
                        >
                            {/* Enhanced shadow with 3D depth */}
                            <motion.div
                                className="absolute inset-0 bg-black/20 rounded-sm blur-xl -z-10"
                                style={{
                                    transform: `translateZ(-20px) translateY(${isHovered ? 20 : 10}px)`,
                                    opacity: isHovered ? 0.3 : 0.2
                                }}
                            />

                            {/* Photo frame with glare effect */}
                            <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
                                <div className="w-full h-[85%] overflow-hidden bg-gray-100 relative">
                                    <img
                                        src={photo.url}
                                        alt="Memory"
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Glare/shine effect */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0 pointer-events-none"
                                        animate={{
                                            opacity: isHovered ? 0.2 : 0
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </div>

                                <div className="h-[15%] flex items-center justify-center">
                                    <p className="text-gray-400 font-handwriting text-sm italic">{photo.caption}</p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};

export default PhotoSlideshow;
