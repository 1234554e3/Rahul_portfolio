import { useState, useEffect, useCallback, useRef } from 'react';

interface UseTypewriterOptions {
  strings: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

interface UseTypewriterReturn {
  text: string;
  isTyping: boolean;
}

/**
 * Custom hook for a typewriter animation effect.
 * Cycles through an array of strings infinitely, typing each one out
 * character by character, pausing, then deleting before moving to the next.
 */
const useTypewriter = ({
  strings,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: UseTypewriterOptions): UseTypewriterReturn => {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Use refs for mutable state that doesn't need to trigger re-renders
  const stringIndex = useRef(0);
  const charIndex = useRef(0);
  const phase = useRef<'typing' | 'pausing' | 'deleting'>('typing');
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const tick = useCallback(() => {
    const currentString = strings[stringIndex.current];

    if (phase.current === 'typing') {
      // Type the next character
      charIndex.current += 1;
      setText(currentString.slice(0, charIndex.current));
      setIsTyping(true);

      if (charIndex.current >= currentString.length) {
        // Finished typing — move to pause phase
        phase.current = 'pausing';
        setIsTyping(false);
        timeoutId.current = setTimeout(tick, pauseDuration);
        return;
      }

      timeoutId.current = setTimeout(tick, typingSpeed);
    } else if (phase.current === 'pausing') {
      // After the pause, begin deleting
      phase.current = 'deleting';
      setIsTyping(false);
      timeoutId.current = setTimeout(tick, deletingSpeed);
    } else if (phase.current === 'deleting') {
      // Delete one character at a time
      charIndex.current -= 1;
      setText(currentString.slice(0, charIndex.current));
      setIsTyping(false);

      if (charIndex.current <= 0) {
        // Finished deleting — move to the next string
        phase.current = 'typing';
        stringIndex.current = (stringIndex.current + 1) % strings.length;
        timeoutId.current = setTimeout(tick, typingSpeed);
        return;
      }

      timeoutId.current = setTimeout(tick, deletingSpeed);
    }
  }, [strings, typingSpeed, deletingSpeed, pauseDuration]);

  useEffect(() => {
    // Reset state when strings change
    stringIndex.current = 0;
    charIndex.current = 0;
    phase.current = 'typing';
    setText('');
    setIsTyping(true);

    // Kick off the typing loop
    timeoutId.current = setTimeout(tick, typingSpeed);

    return () => {
      // Cleanup timeout on unmount or dependency change
      if (timeoutId.current !== null) {
        clearTimeout(timeoutId.current);
      }
    };
  }, [tick, typingSpeed]);

  return { text, isTyping };
};

export default useTypewriter;
