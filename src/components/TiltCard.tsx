import React, { useRef, useCallback } from 'react';

// ===== Props =====
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Color of the radial glow that follows the cursor */
  glowColor?: string;
}

/**
 * TiltCard — A premium 3D tilt card with mouse-tracking hover effect.
 *
 * • Tracks the cursor position relative to the card center.
 * • Computes rotateX / rotateY (max ±15°) and applies a perspective transform.
 * • Renders a radial-gradient glow overlay that follows the pointer.
 * • Smoothly resets on mouse leave (500 ms ease-out).
 * • Uses direct DOM manipulation via refs for 60 fps performance — no React
 *   state updates are triggered during mousemove.
 */
const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(59,130,246,0.4)',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // ---- Mouse move: compute tilt + position glow ----
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      const glow = glowRef.current;
      if (!card || !glow) return;

      const rect = card.getBoundingClientRect();

      // Cursor position relative to card center (normalised –1 → 1)
      const x = (e.clientX - rect.left) / rect.width;   // 0 → 1
      const y = (e.clientY - rect.top) / rect.height;    // 0 → 1
      const centerX = x - 0.5;   // –0.5 → 0.5
      const centerY = y - 0.5;

      // Rotation (inverted so the card tilts *towards* the cursor)
      const rotateX = -centerY * 30;   // max ±15°
      const rotateY = centerX * 30;

      // Dynamic shadow that shifts in the tilt direction
      const shadowX = centerX * 20;
      const shadowY = centerY * 20;

      // Apply transform directly to avoid React re-renders
      card.style.transition = 'transform 100ms ease, box-shadow 100ms ease';
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      card.style.boxShadow = `${shadowX}px ${shadowY}px 30px rgba(0,0,0,0.35), 0 0 15px ${glowColor}`;

      // Position the glow overlay
      glow.style.opacity = '1';
      glow.style.background = `radial-gradient(600px circle at ${x * 100}% ${y * 100}%, ${glowColor}, transparent 40%)`;
    },
    [glowColor],
  );

  // ---- Mouse leave: smoothly reset ----
  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    card.style.transition = 'transform 500ms ease-out, box-shadow 500ms ease-out';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    card.style.boxShadow = '';

    glow.style.transition = 'opacity 500ms ease-out';
    glow.style.opacity = '0';
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card relative overflow-hidden ${className}`}
      style={{
        willChange: 'transform',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Radial glow overlay — follows cursor */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          opacity: 0,
          transition: 'opacity 500ms ease-out',
          borderRadius: 'inherit',
        }}
      />

      {/* Card content sits above the glow */}
      <div className="relative z-20">{children}</div>
    </div>
  );
};

export default TiltCard;
