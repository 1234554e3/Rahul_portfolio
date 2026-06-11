import { useEffect, useRef } from 'react';

// ===== Types =====
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  /** Hex colour string — either accent-blue or accent-violet */
  color: string;
}

// Design-token colours (mirrored from CSS custom properties so the canvas
// can use them without getComputedStyle on every frame).
const ACCENT_BLUE = '#3b82f6';
const ACCENT_VIOLET = '#8b5cf6';

const PARTICLE_COUNT = 80;
const CONNECTION_DISTANCE = 150;
const PARALLAX_FACTOR = 0.02; // how much the field shifts with the mouse

/**
 * ParticleBackground — full-viewport animated particle canvas.
 *
 * • 80 randomly-positioned particles drift at low speed, wrapping at edges.
 * • Lines are drawn between particles within 150 px, fading with distance.
 * • The entire field shifts subtly in response to the global mouse position
 *   (parallax).
 * • A single rAF loop handles update + draw; all listeners are cleaned up on
 *   unmount.
 */
const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Mouse position (normalised –0.5 → 0.5 from viewport centre)
    let mouseX = 0;
    let mouseY = 0;

    // ---- Resize handler ----
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    handleResize(); // set initial size

    // ---- Mouse handler (parallax) ----
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5);
      mouseY = (e.clientY / height - 0.5);
    };

    // ---- Create particles ----
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => {
      const speed = 0.2 + Math.random() * 0.3; // 0.2 – 0.5 px/frame
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1 + Math.random() * 2,          // 1 – 3 px
        opacity: 0.1 + Math.random() * 0.4,   // 0.1 – 0.5
        color: Math.random() > 0.5 ? ACCENT_BLUE : ACCENT_VIOLET,
      };
    });

    // ---- Animation loop ----
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Global parallax offset
      const offsetX = mouseX * width * PARALLAX_FACTOR;
      const offsetY = mouseY * height * PARALLAX_FACTOR;

      // --- Update positions ---
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x += width;
        if (p.x > width) p.x -= width;
        if (p.y < 0) p.y += height;
        if (p.y > height) p.y -= height;
      }

      // --- Draw connections (batch as a single path per opacity bucket) ---
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x + offsetX;
        const ay = a.y + offsetY;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x + offsetX;
          const by = b.y + offsetY;

          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            const lineOpacity = (1 - dist / CONNECTION_DISTANCE) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(148, 163, 184, ${lineOpacity})`; // text-secondary tint
            ctx.lineWidth = 0.5;
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // --- Draw particles ---
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const px = p.x + offsetX;
        const py = p.y + offsetY;

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          p.color === ACCENT_BLUE
            ? `rgba(59, 130, 246, ${p.opacity})`
            : `rgba(139, 92, 246, ${p.opacity})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    // ---- Start ----
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    animationId = requestAnimationFrame(animate);

    // ---- Cleanup ----
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  );
};

export default ParticleBackground;
