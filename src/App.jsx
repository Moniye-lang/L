import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicIntro from './components/CinematicIntro';
import GiftBox from './components/GiftBox';
import FloatingHearts from './components/FloatingHearts';
import FloatingBalloons from './components/FloatingBalloons';
import PhotoSlideshow from './components/PhotoSlideshow';
import Confetti from './components/Confetti';
import CursorTrail from './components/CursorTrail';
import { getTheme } from './themes';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [flash, setFlash] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);

  // Load theme
  const theme = getTheme();
  const primaryColor = theme.colors.primary;

  // Autoplay music on page load
  useEffect(() => {
    const playMusic = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(err => {
          console.log("Auto-play blocked, waiting for user interaction", err);
        });
      }
    };

    // Try to play immediately
    playMusic();

    // Also try on first user interaction
    const handleInteraction = () => {
      playMusic();
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  const handleGiftOpen = () => {
    // Trigger flash transition
    setFlash(true);

    // Delay opening to allow flash to reach peak
    setTimeout(() => {
      setIsOpen(true);
      setFlash(false);
      setShowConfetti(true); // Trigger confetti!
    }, 300);
  };

  // Dynamic classes based on theme
  const headingGradient = primaryColor === 'purple'
    ? 'from-purple-300 via-purple-400 to-purple-500'
    : 'from-rose-300 via-rose-400 to-rose-500';

  const messageText = primaryColor === 'purple' ? 'text-purple-100' : 'text-rose-100';
  const footerText = primaryColor === 'purple' ? 'text-purple-300/60' : 'text-rose-300/60';
  const iconColor = primaryColor === 'purple' ? 'text-purple-200' : 'text-rose-200';

  return (
    <div
      className="min-h-screen overflow-hidden flex flex-col items-center justify-center relative transition-colors duration-1000 ease-in-out custom-cursor-area"
      style={{ backgroundColor: isOpen ? theme.colors.openBackground : theme.colors.background }}
    >

      {/* Flash Overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, times: [0, 0.3, 1] }}
            className="fixed inset-0 bg-white z-[100] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Animated Gradient Background Overlay */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-0"
        animate={{
          background: isOpen
            ? theme.id === 'birthday'
              ? [
                'radial-gradient(circle at 20% 50%, rgba(168,85,247,0.15) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(236,72,153,0.15) 0%, transparent 50%)',
                'radial-gradient(circle at 50% 80%, rgba(168,85,247,0.15) 0%, transparent 50%)'
              ]
              : [
                'radial-gradient(circle at 20% 50%, rgba(244,63,94,0.15) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(251,113,133,0.15) 0%, transparent 50%)',
                'radial-gradient(circle at 50% 80%, rgba(244,63,94,0.15) 0%, transparent 50%)'
              ]
            : 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 50%)'
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
      />

      {/* Confetti */}
      <Confetti trigger={showConfetti} theme={theme.id} />

      {/* Cursor Trail */}
      {!showIntro && <CursorTrail theme={theme.id} />}

      {/* Background Music - Always Playing */}
      <audio ref={audioRef} src={theme.assets.audio} loop autoPlay />

      {/* Theme Switcher Links */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-2"
        >
          <motion.a
            href="/"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full backdrop-blur-md border transition-all text-sm font-light ${theme.id === 'valentine'
              ? 'bg-rose-500/30 border-rose-300/50 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.2)]'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
              }`}
          >
            ❤️ Valentine
          </motion.a>
          <motion.a
            href="/?theme=birthday"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full backdrop-blur-md border transition-all text-sm font-light ${theme.id === 'birthday'
              ? 'bg-purple-500/30 border-purple-300/50 text-purple-100 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
              }`}
          >
            🎂 Birthday
          </motion.a>
        </motion.div>
      )}

      {/* Cinematic Intro */}
      <AnimatePresence>
        {showIntro && <CinematicIntro onComplete={handleIntroComplete} text={theme.text.intro} />}
      </AnimatePresence>

      {/* Main Content */}
      {!showIntro && (
        <main className="z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center">

          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="gift-box"
                exit={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
                transition={{ duration: 0.5 }}
              >
                <GiftBox
                  onOpen={handleGiftOpen}
                  color={primaryColor}
                  instructionText={theme.text.giftInstruction}
                />
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: { staggerChildren: 0.3, delayChildren: 0.2 }
                  }
                }}
                className="w-full space-y-12 pb-20"
              >
                {/* Background Effect */}
                {theme.effect === 'balloons' ? <FloatingBalloons /> : <FloatingHearts />}

                {/* Header */}
                <motion.h1
                  variants={{
                    hidden: { y: -50, opacity: 0, filter: "blur(10px)" },
                    visible: { y: 0, opacity: 1, filter: "blur(0px)" }
                  }}
                  transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
                  className={`text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r ${headingGradient} drop-shadow-2xl tracking-tight leading-tight pt-10`}
                >
                  {theme.text.heading}
                </motion.h1>

                {/* Slideshow */}
                <motion.div
                  variants={{
                    hidden: { scale: 0.8, opacity: 0, y: 30 },
                    visible: { scale: 1, opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 1, type: "spring" }}
                  className="z-20 relative py-8"
                >
                  <PhotoSlideshow theme={theme.id} />
                </motion.div>

                {/* Message */}
                <motion.div
                  variants={{
                    hidden: { y: 50, opacity: 0, scale: 0.95 },
                    visible: { y: 0, opacity: 1, scale: 1 }
                  }}
                  transition={{ duration: 1 }}
                  className="glass-morphism p-8 md:p-12 rounded-[2rem] max-w-3xl mx-auto relative overflow-hidden group"
                >
                  {/* Animated grain/noise texture overlay */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />

                  <p className={`relative z-10 text-xl md:text-2xl ${messageText} font-light leading-relaxed italic`}>
                    {theme.text.message}
                  </p>
                </motion.div>

                {/* Final Touch */}
                <motion.p
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 }
                  }}
                  transition={{ duration: 2 }}
                  className={`text-xs md:text-sm ${footerText} mt-12 tracking-[0.4em] uppercase font-bold`}
                >
                  {theme.text.footer}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      )}
    </div>
  );
}

export default App;
