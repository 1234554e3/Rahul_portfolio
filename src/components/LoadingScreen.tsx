import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

/**
 * LoadingScreen — Full-screen loading animation.
 *
 * Displays 'Rahul' in large gradient text with a pulsing scale animation,
 * and a thin progress bar that fills over ~2 seconds. The parent wraps this
 * in AnimatePresence for smooth exit animation.
 */
const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  // Animate progress bar from 0 → 100 over ~2 seconds
  useEffect(() => {
    setProgress(0);
    const duration = 2000; // 2 seconds total
    const interval = 20; // update every 20ms
    const step = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        transition: { duration: 0.5, ease: 'easeInOut' },
      }}
    >
      {/* Name with pulsing scale animation */}
      <motion.h1
        className="gradient-text text-6xl md:text-7xl font-extrabold tracking-tight select-none"
        style={{ fontFamily: 'var(--font-sans)' }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        Rahul
      </motion.h1>

      {/* Progress bar container */}
      <div
        className="mt-8 overflow-hidden rounded-full"
        style={{
          width: 200,
          height: 3,
          backgroundColor: 'var(--bg-tertiary)',
        }}
      >
        {/* Progress bar fill with gradient */}
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'var(--gradient-primary)',
            width: `${progress}%`,
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
