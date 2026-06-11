import { motion } from 'motion/react';
import SectionWrapper from './SectionWrapper';
import { skills, type Skill } from '../data/portfolio';

// ===== Group skills by category =====
const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = [];
  acc[skill.category].push(skill);
  return acc;
}, {});

// ===== Stagger variants =====
const groupVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const skillVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

/**
 * Skills — "Tech Stack" section with an animated, grouped grid.
 *
 * Skills are grouped by category (Languages, Frameworks, AI/ML, Tools).
 * Each skill card displays an emoji icon, name, and a small proficiency
 * bar with gradient fill. Hover triggers a spring-based scale effect.
 */
const Skills = () => {
  return (
    <SectionWrapper id="skills" className="section-container">
      {/* ── Section heading ── */}
      <h2 className="section-title">
        <span className="gradient-text">Tech Stack</span>
      </h2>
      <p className="section-subtitle">
        Technologies and tools I use daily to build intelligent, scalable
        applications.
      </p>

      {/* ── Category groups ── */}
      <div className="flex flex-col gap-10">
        {Object.entries(grouped).map(([category, categorySkills]) => (
          <div key={category}>
            {/* Category label */}
            <p
              className="text-sm uppercase tracking-wider mb-4"
              style={{
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent-cyan)',
              }}
            >
              {category}
            </p>

            {/* Skill cards */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              variants={groupVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              {categorySkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={skillVariants}
                  whileHover={{
                    scale: 1.05,
                    transition: { type: 'spring', stiffness: 300, damping: 18 },
                  }}
                  className="glass-card p-4 text-center rounded-xl cursor-default"
                >
                  {/* Emoji icon */}
                  <span className="text-3xl block">{skill.icon}</span>

                  {/* Skill name */}
                  <p
                    className="text-sm font-medium mt-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {skill.name}
                  </p>

                  {/* Proficiency bar */}
                  <div
                    className="h-1 mt-2 rounded-full overflow-hidden"
                    style={{ background: 'var(--bg-tertiary)' }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'var(--gradient-primary)' }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
