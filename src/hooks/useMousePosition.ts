import { useState, useEffect, useCallback, useRef } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

/**
 * Custom hook that tracks mouse position with requestAnimationFrame throttling.
 * Returns { x, y } coordinates of the mouse cursor.
 * Handles cleanup on unmount to prevent memory leaks.
 */
const useMousePosition = (): MousePosition => {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);
  const latestPosition = useRef<MousePosition>({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    // Store the latest position in a ref to avoid stale closures
    latestPosition.current = { x: e.clientX, y: e.clientY };

    // Throttle state updates via requestAnimationFrame
    if (rafId.current === null) {
      rafId.current = requestAnimationFrame(() => {
        setPosition(latestPosition.current);
        rafId.current = null;
      });
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);

      // Cancel any pending animation frame on unmount
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [handleMouseMove]);

  return position;
};

export default useMousePosition;
