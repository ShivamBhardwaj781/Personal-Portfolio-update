// Adapted from Aceternity UI "Flip Words": https://ui.aceternity.com/components/flip-words
// Changes:
// - the timer is cleared on unmount (the original leaks a timeout);
// - the words hold still for reduced-motion visitors;
// - screen readers get one stable sentence (`srText`) instead of a word that keeps changing under them.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export const FlipWords = ({
  words,
  srText,
  duration = 2600,
  className,
}: {
  words: string[];
  /** What a screen reader announces instead of the rotating words. */
  srText: string;
  duration?: number;
  className?: string;
}) => {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % words.length), duration);
    return () => window.clearTimeout(id);
  }, [index, duration, words.length, reduce]);

  const word = words[index];

  return (
    <span className="relative inline-block">
      <span className="sr-only">{srText}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          aria-hidden
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -28, x: 24, filter: 'blur(8px)', scale: 1.6 }}
          transition={{ type: 'spring', stiffness: 100, damping: 12 }}
          className={cn('relative z-10 inline-block whitespace-nowrap', className)}
        >
          {word.split('').map((letter, i) => (
            <motion.span
              key={word + i}
              initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: i * 0.035, duration: 0.22 }}
              className="inline-block"
            >
              {letter === ' ' ? ' ' : letter}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
