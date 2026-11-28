// Adapted from Aceternity UI "3D Card Effect": https://ui.aceternity.com/components/3d-card-effect
// Changes:
// - mouse only (touch does nothing, so scrolling isn't hijacked);
// - no tilt for reduced-motion visitors;
// - the wrapper has no default padding;
// - typed CardItem props.
import { createContext, useContext, useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

const MouseEnterContext = createContext<boolean>(false);

export const CardContainer = ({ children, className, containerClassName }: { children?: ReactNode; className?: string; containerClassName?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const reduce = useReducedMotion();

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 28;
    const y = (e.clientY - top - height / 2) / 28;
    ref.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  };

  return (
    <MouseEnterContext.Provider value={entered && !reduce}>
      <div className={cn('flex items-center justify-center', containerClassName)} style={{ perspective: '1000px' }}>
        <div
          ref={ref}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setEntered(true)}
          onPointerMove={onMove}
          onPointerLeave={() => {
            setEntered(false);
            if (ref.current) ref.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
          }}
          className={cn('relative flex items-center justify-center transition-all duration-200 ease-linear', className)}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {children}
        </div>
      </div>
    </MouseEnterContext.Provider>
  );
};

export const CardBody = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('[transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]', className)}>{children}</div>
);

interface CardItemProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  translateX?: number;
  translateY?: number;
  translateZ?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
}

export const CardItem = ({ as: Tag = 'div', children, className, translateX = 0, translateY = 0, translateZ = 0, rotateX = 0, rotateY = 0, rotateZ = 0 }: CardItemProps) => {
  const ref = useRef<HTMLElement>(null);
  const entered = useContext(MouseEnterContext);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.style.transform = entered
      ? `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`
      : 'translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)';
  }, [entered, translateX, translateY, translateZ, rotateX, rotateY, rotateZ]);

  return (
    <Tag ref={ref} className={cn('transition duration-200 ease-linear', className)}>
      {children}
    </Tag>
  );
};
