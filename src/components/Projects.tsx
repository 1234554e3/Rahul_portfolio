import { motion } from 'motion/react';
import SectionWrapper from './SectionWrapper';
import TiltCard from './TiltCard';
import { projects, type Project } from '../data/portfolio';

// ===== Category → Gradient mapping =====
const categoryGradients: Record<string, string> = {
  'AI/ML': 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
  'Web Development': 'linear-gradient(135deg, #3b82f6, #10b981)',
  Automation: 'linear-gradient(135deg, #f59e0b, #f43f5e)',
};

// ===== Category → TiltCard glow color =====
const categoryGlow: Record<string, string> = {
  'AI/ML': 'rgba(139,92,246,0.4)',
  'Web Development': 'rgba(59,130,246,0.4)',
  Automation: 'rgba(245,158,11,0.4)',
};

// ===== Stagger animation variants =====
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

/**
 * Projects — Featured projects grid with 3-D tilt cards.
 *
 * Each card shows a category-themed gradient header with the project title,
 * a description, tech-stack pill badges, and GitHub / Live Demo links.
 */
const Projects = () => {
  return (
    <SectionWrapper id="projects" className="section-container">
      {/* ── Section heading ── */}
      <h2 className="section-title">
        <span className="gradient-text">Featured Projects</span>
      </h2>
      <p className="section-subtitle">
        A showcase of intelligent applications, full-stack platforms, and
        automation tools I've built.
      </p>

      {/* ── Project grid ── */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {projects.map((project: Project) => (
          <motion.div key={project.id} variants={cardVariants}>
            <TiltCard
              className="h-full !p-0 rounded-xl"
              glowColor={categoryGlow[project.category] ?? 'rgba(59,130,246,0.4)'}
            >
              {/* ── Gradient header with title overlay ── */}
              <div
                className="relative flex items-end justify-start rounded-t-xl overflow-hidden"
                style={{
                  height: 200,
                  background:
                    categoryGradients[project.category] ??
                    'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                }}
              >
                {/* Subtle dark overlay so text stays legible */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="relative z-10 p-6 text-2xl font-bold text-white leading-tight">
                  {project.title}
                </h3>
              </div>

              {/* ── Body ── */}
              <div className="p-6 flex flex-col gap-4">
                {/* Title & description */}
                <h3
                  className="text-lg font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-sm leading-relaxed line-clamp-3"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.description}
                </p>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full glass-light text-xs"
                      style={{ color: 'var(--accent-cyan)' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links row */}
                <div className="flex items-center gap-4 pt-2 mt-auto">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm transition-colors duration-200"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = 'var(--accent-blue)')
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = 'var(--text-secondary)')
                    }
                  >
                    {/* GitHub SVG */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm transition-colors duration-200"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = 'var(--accent-blue)')
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = 'var(--text-secondary)')
                    }
                  >
                    {/* External link SVG */}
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
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default Projects;
