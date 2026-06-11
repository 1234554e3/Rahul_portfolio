import { motion } from 'motion/react';

/**
 * Footer — Minimal, dark footer with gradient top border.
 *
 * • Row 1 — Attribution with gradient-highlighted name
 * • Row 2 — Copyright year
 * • Back-to-top button (absolute right) with smooth scroll
 */
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      className="relative glass"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* ── Gradient top border ── */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--accent-blue), var(--accent-violet), var(--accent-cyan), transparent)',
        }}
      />

      {/* ── Content ── */}
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)] py-8 text-center">
        {/* Attribution */}
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Designed &amp; Built by{' '}
          <span className="gradient-text font-semibold">Rahul</span>
        </p>

        {/* Copyright */}
        <p
          className="text-sm mt-1"
          style={{ color: 'var(--text-muted)' }}
        >
          © 2025 All rights reserved.
        </p>
      </div>

      {/* ── Back-to-top button ── */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(59,130,246,0.2)' }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
        style={{
          color: 'var(--text-secondary)',
          background: 'var(--bg-glass-light)',
          border: '1px solid var(--bg-glass-border)',
        }}
        aria-label="Back to top"
      >
        {/* Up arrow */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </motion.button>
    </motion.footer>
  );
};

export default Footer;
