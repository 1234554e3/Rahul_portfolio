import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionWrapper from './SectionWrapper';
import { socialLinks, personalInfo, type SocialLink } from '../data/portfolio';

// ===== Shared input styles (Tailwind + CSS vars) =====
const inputClass =
  'w-full bg-transparent border rounded-lg p-3 text-sm outline-none transition-colors duration-200';

const inputStyle: React.CSSProperties = {
  color: 'var(--text-primary)',
  borderColor: 'var(--bg-glass-border)',
  fontFamily: 'var(--font-sans)',
};

/**
 * Contact — "Get In Touch" section.
 *
 * Two-column desktop layout:
 *  • Left  → Glass-card contact form (Name, Email, Message)
 *  • Right → Info cards (email, location, availability) + social links
 */
const Contact = () => {
  // ── Form state ──
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production: send to API endpoint
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');

    // Auto-dismiss after 4 s
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <SectionWrapper id="contact" className="section-container">
      {/* ── Section heading ── */}
      <h2 className="section-title">
        <span className="gradient-text">Get In Touch</span>
      </h2>
      <p className="section-subtitle">
        Have a project idea, freelance opportunity, or just want to say hello?
        Drop me a message!
      </p>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* ========== LEFT — Contact form ========== */}
        <motion.form
          onSubmit={handleSubmit}
          className="glass-card p-8 rounded-2xl flex flex-col gap-5"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={inputClass}
              style={inputStyle}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-blue)';
                e.currentTarget.style.boxShadow =
                  '0 0 0 3px rgba(59,130,246,0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'var(--bg-glass-border)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
              style={inputStyle}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-blue)';
                e.currentTarget.style.boxShadow =
                  '0 0 0 3px rgba(59,130,246,0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'var(--bg-glass-border)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Message
            </label>
            <textarea
              id="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project..."
              className={`${inputClass} resize-none`}
              style={{ ...inputStyle, minHeight: 150 }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-blue)';
                e.currentTarget.style.boxShadow =
                  '0 0 0 3px rgba(59,130,246,0.2)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'var(--bg-glass-border)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Submit button */}
          <button type="submit" className="btn-primary w-full mt-4 justify-center">
            <span className="flex items-center gap-2">
              Send Message
              {/* Arrow icon */}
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
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </button>

          {/* Success message */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-center text-sm font-medium mt-2"
                style={{ color: '#10b981' }}
              >
                ✓ Message sent! I'll get back to you soon.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        {/* ========== RIGHT — Info cards + socials ========== */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Email */}
          <div className="glass-card p-5 rounded-xl flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(59,130,246,0.15)' }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent-blue)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 4l-10 7L2 4" />
              </svg>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Email
              </p>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                {personalInfo.email}
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="glass-card p-5 rounded-xl flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.15)' }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent-violet)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Location
              </p>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                {personalInfo.location}
              </p>
            </div>
          </div>

          {/* Availability */}
          <div className="glass-card p-5 rounded-xl flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(16,185,129,0.15)' }}
            >
              {/* Green pulsing dot */}
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Status
              </p>
              <p className="text-sm font-medium" style={{ color: 'var(--accent-emerald)' }}>
                Available for Freelance
              </p>
            </div>
          </div>

          {/* Social links row */}
          <div className="flex items-center gap-3 mt-2">
            {socialLinks.map((link: SocialLink) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="w-10 h-10 flex items-center justify-center rounded-full glass-light transition-colors duration-200"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--accent-blue)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--text-secondary)')
                }
                title={link.name}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={link.icon} />
                </svg>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
