import { useState } from 'react';
import { motion } from 'motion/react';
import SectionWrapper from './SectionWrapper';
import TiltCard from './TiltCard';
import { services, type Service } from '../data/portfolio';

// ===== Derive a glow colour from the service gradient string =====
function glowFromGradient(gradient: string): string {
  // Pull the first hex colour from the gradient and add alpha
  const match = gradient.match(/#([0-9a-fA-F]{6})/);
  if (!match) return 'rgba(59,130,246,0.4)';
  const hex = match[1];
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r},${g},${b},0.45)`;
}

// ===== Stagger variants =====
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18 },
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
 * ServiceCard — Individual service card with hover-reveal bottom gradient line.
 */
const ServiceCard = ({ service }: { service: Service }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <TiltCard
      className="h-full !p-0 rounded-xl"
      glowColor={glowFromGradient(service.gradient)}
    >
      <div
        className="p-8 flex flex-col h-full relative overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ── Icon on gradient circle ── */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl"
          style={{ background: service.gradient }}
        >
          {service.icon}
        </div>

        {/* ── Title ── */}
        <h3
          className="font-bold mt-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {service.title}
        </h3>

        {/* ── Description ── */}
        <p
          className="mt-3 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {service.description}
        </p>

        {/* ── Animated bottom border ── */}
        <div className="mt-auto pt-6">
          <div
            className="h-[2px] rounded-full transition-all duration-500 ease-out"
            style={{
              background: service.gradient,
              width: hovered ? '100%' : '0%',
            }}
          />
        </div>
      </div>
    </TiltCard>
  );
};

/**
 * Services — "What I Offer" section with glowing tilt cards.
 */
const Services = () => {
  return (
    <SectionWrapper id="services" className="section-container">
      {/* ── Section heading ── */}
      <h2 className="section-title">
        <span className="gradient-text">What I Offer</span>
      </h2>
      <p className="section-subtitle">
        End-to-end technical solutions — from AI-powered intelligence to
        pixel-perfect front-ends and streamlined automation.
      </p>

      {/* ── Service cards grid ── */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {services.map((service: Service) => (
          <motion.div key={service.id} variants={cardVariants}>
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default Services;
