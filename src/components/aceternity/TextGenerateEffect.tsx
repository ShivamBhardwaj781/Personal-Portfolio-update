// Adapted from Aceternity UI "Text Generate Effect": https://ui.aceternity.com/components/text-generate-effect
// Words fade in from a blur, one after another.
// Changes:
// - starts when scrolled into view, not on mount;
// - plain text for reduced motion;
// - screen readers get the full sentence at once.
import { useEffect } from 'react';
import { motion, stagger, useAnimate, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export const TextGenerateEffect = ({ words, className, duration = 0.45 }: { words: string; className?: string; duration?: number }) => {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (inView && !reduce) animate('span', { opacity: 1, filter: 'blur(0px)' }, { duration, delay: stagger(0.06) });
  }, [inView, reduce, animate, duration]);

  return (
    <p ref={scope} className={className}>
      <span className="sr-only">{words}</span>
      <span aria-hidden>
        {words.split(' ').map((word, i) => (
          <motion.span key={word + i} className={cn(!reduce && 'opacity-0')} style={reduce ? undefined : { filter: 'blur(8px)' }}>
            {word}{' '}
          </motion.span>
        ))}
      </span>
    </p>
  );
};
