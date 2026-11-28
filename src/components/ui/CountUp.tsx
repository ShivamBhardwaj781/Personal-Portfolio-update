// A figure that counts up with anime.js once `start` is true. The real value is always in the page for screen readers
// and search engines; the moving number is decorative. Reduced motion shows the final value at once.
import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { useReducedMotion } from 'motion/react';

export interface CountUpProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  start: boolean;
  delay?: number;
  suffixClassName?: string;
}

export function CountUp({ value, decimals = 0, prefix = '', suffix = '', start, delay = 0, suffixClassName = 'text-ember' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const final = value.toFixed(decimals);

  useEffect(() => {
    const el = ref.current;
    if (!el || !start || reduce) return;
    const counter = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    const anim = animate(counter, {
      v: value,
      duration: 1800,
      delay,
      ease: 'outExpo',
      onUpdate: () => {
        el.textContent = counter.v.toFixed(decimals);
      },
    });
    return () => {
      anim.complete();
    };
  }, [start, reduce, value, decimals, delay]);

  return (
    <>
      <span className="sr-only">{prefix + final + suffix}</span>
      <span aria-hidden>
        {prefix}
        <span ref={ref}>{final}</span>
        {suffix && <span className={suffixClassName}>{suffix}</span>}
      </span>
    </>
  );
}
