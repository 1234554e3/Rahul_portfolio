import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import useMousePosition from '../hooks/useMousePosition';

/**
 * CustomCursor — A premium dual-element custom cursor.
 *
 * - Inner dot: 8px solid circle, centered exactly on the mouse, accent-blue with
 *   mix-blend-mode: difference for a striking visual effect.
 * - Outer ring: 40px border-only ring in accent-violet, follows the mouse with
 *   spring physics for a satisfying trailing delay. Scales up to 1.5× when
 *   hovering interactive elements (buttons, links, [data-hover]).
 *
 * Hidden entirely on touch/coarse-pointer devices.
 */
const CustomCursor = () => {
  const { x, y } = useMousePosition();
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Motion values for the outer ring (spring-delayed follow)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Spring config for a smooth, natural trailing feel
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  // Update motion values whenever mouse position changes
  useEffect(() => {
    cursorX.set(x - 20); // 20 = half of 40px outer ring
    cursorY.set(y - 20);
  }, [x, y, cursorX, cursorY]);

  // Detect touch devices on mount
  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isCoarse);
  }, []);

  // Attach hover listeners on interactive elements
  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseOver = () => setIsHovering(true);
    const handleMouseOut = () => setIsHovering(false);

    // Select all interactive elements
    const interactiveElements = document.querySelectorAll(
      'a, button, [data-hover], input[type="submit"], [role="button"]'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseover', handleMouseOver);
      el.addEventListener('mouseout', handleMouseOut);
    });

    return () => {
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseover', handleMouseOver);
        el.removeEventListener('mouseout', handleMouseOut);
      });
    };
  }, [isTouchDevice]);

  // Don't render anything on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Inner dot — snaps exactly to mouse position */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        style={{
          width: 8,
          height: 8,
          backgroundColor: 'var(--accent-blue)',
          x: x - 4, // 4 = half of 8px dot
          y: y - 4,
          mixBlendMode: 'difference',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />

      {/* Outer ring — follows with spring physics delay */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        style={{
          width: 40,
          height: 40,
          border: '2px solid var(--accent-violet)',
          x: springX,
          y: springY,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: 1,
        }}
        initial={{ opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />
    </>
  );
};

export default CustomCursor;
