import { motion } from 'motion/react';
import SectionWrapper from './SectionWrapper';
import { personalInfo, skills } from '../data/portfolio';

// Pick the six featured skills for the animated bars
const FEATURED_SKILL_NAMES = ['Python', 'React', 'LangChain', 'Machine Learning', 'Node.js', 'Docker'] as const;

/**
 * Resolve featured skills from the data file.
 * If a name doesn't exist in the data (e.g. "Machine Learning"), we create a
 * fallback entry so the bar still renders.
 */
const featuredSkills = FEATURED_SKILL_NAMES.map((name) => {
  const found = skills.find((s) => s.name === name);
  if (found) return found;
  // Fallback for skills not literally in the data set
  if (name === 'Machine Learning')
    return { name: 'Machine Learning', icon: '🤖', category: 'AI/ML', proficiency: 90 };
  return { name, icon: '⚙️', category: 'Other', proficiency: 80 };
});

// ── Animation variants ────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const barVariants = {
  hidden: { width: '0%' },
  visible: (proficiency: number) => ({
    width: `${proficiency}%`,
    transition: {
      duration: 1.2,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

/**
 * About — Profile overview with an initials card and animated skill bars.
 *
 * Layout:
 * - Left column: Glassmorphism profile card with initials & freelance badge
 * - Right column: Bio paragraph + six animated skill bars (whileInView)
 */
const About = () => {
  return (
    <SectionWrapper id="about" className="section-container">
      {/* ── Section heading ─────────────────────────────────────────── */}
      <h2 className="section-title gradient-text">About Me</h2>
      <p className="section-subtitle">
        A snapshot of who I am and the tools I wield to build things that matter.
      </p>

      {/* ── Two-column grid ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* ── Left: Profile card ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center lg:items-start"
        >
          <div className="glass-card rounded-2xl overflow-hidden w-full max-w-sm mx-auto lg:mx-0">
            {/* Image placeholder — gradient BG with centered initials */}
            <div
              className="relative w-full aspect-square flex items-center justify-center rounded-xl overflow-hidden"
              style={{ background: 'var(--gradient-primary)' }}
            >
              <span className="text-7xl md:text-8xl font-extrabold text-white/90 select-none tracking-wider">
                RK
              </span>

              {/* Subtle noise / pattern overlay */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 25% 25%, rgba(255,255,255,.18) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />
            </div>
          </div>

          {/* "Available for Freelance" badge */}
          <motion.div
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {/* Green pulsing dot */}
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              Available for Freelance
            </span>
          </motion.div>
        </motion.div>

        {/* ── Right: Bio + skill bars ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Bio */}
          <p className="text-[var(--text-secondary)] leading-relaxed mb-10 text-base md:text-lg">
            {personalInfo.bio}
          </p>

          {/* Skill bars */}
          <motion.div
            className="space-y-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {featuredSkills.map((skill) => (
              <div key={skill.name}>
                {/* Label row */}
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {skill.icon} {skill.name}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {skill.proficiency}%
                  </span>
                </div>

                {/* Bar track */}
                <div
                  className="h-2 rounded-full overflow-hidden"
                  style={{ background: 'var(--bg-tertiary)' }}
                >
                  {/* Filled bar — animates from 0% → proficiency% */}
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'var(--gradient-primary)' }}
                    variants={barVariants}
                    custom={skill.proficiency}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default About;
