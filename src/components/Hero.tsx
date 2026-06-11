import { motion } from 'motion/react';
import { personalInfo } from '../data/portfolio';
import useTypewriter from '../hooks/useTypewriter';

// ── Animation variants ────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 18 },
  },
};

/**
 * Hero — Full-screen hero section with typewriter effect and floating decorations.
 *
 * Uses the animated-gradient CSS class for the shifting background,
 * a subtle grid overlay, blurred gradient orbs, and a bouncing scroll indicator.
 */
const Hero = () => {
  const { text } = useTypewriter({
    strings: personalInfo.roles,
    typingSpeed: 80,
    deletingSpeed: 45,
    pauseDuration: 2000,
  });

  return (
    <section
      id="home"
      className="animated-gradient relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Decorative grid overlay ───────────────────────────────────── */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--text-muted) 1px, transparent 1px), linear-gradient(90deg, var(--text-muted) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Floating gradient orbs ────────────────────────────────────── */}
      <div
        className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full opacity-20 blur-[100px] animate-float pointer-events-none"
        style={{ background: 'var(--accent-violet)' }}
      />
      <div
        className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full opacity-15 blur-[120px] pointer-events-none"
        style={{
          background: 'var(--accent-blue)',
          animation: 'float 8s ease-in-out 2s infinite',
        }}
      />
      <div
        className="absolute top-[55%] right-[35%] w-60 h-60 rounded-full opacity-10 blur-[90px] pointer-events-none"
        style={{
          background: 'var(--accent-cyan)',
          animation: 'float 7s ease-in-out 4s infinite',
        }}
      />

      {/* ── Main content ──────────────────────────────────────────────── */}
      <motion.div
        className="relative z-10 text-center px-[var(--container-padding)] max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Greeting line */}
        <motion.p
          variants={childVariants}
          className="text-[var(--text-secondary)] text-lg md:text-xl mb-4 font-medium"
        >
          Hi, I'm
        </motion.p>

        {/* Name — large gradient text */}
        <motion.h1
          variants={childVariants}
          className="gradient-text text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight mb-6"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Typewriter role text */}
        <motion.div variants={childVariants} className="mb-6 h-10">
          <span
            className="text-xl md:text-2xl font-medium"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}
          >
            {text}
          </span>
          <span
            className="ml-0.5 inline-block w-[2px] h-6 align-middle"
            style={{
              background: 'var(--accent-cyan)',
              animation: 'blink-cursor 0.75s step-end infinite',
            }}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={childVariants}
          className="text-[var(--text-secondary)] text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Building intelligent, scalable applications that merge cutting-edge AI with
          beautiful, modern web experiences.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={childVariants} className="flex items-center justify-center gap-4 flex-wrap">
          <a href="#contact" className="btn-primary cursor-none">
            <span>Hire Me</span>
          </a>
          <a href="#projects" className="btn-outline cursor-none">
            View Projects
          </a>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ──────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span className="text-[var(--text-muted)] text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent-blue)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </motion.div>

      {/* ── Blinking cursor keyframe (injected once) ──────────────────── */}
      <style>{`
        @keyframes blink-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
