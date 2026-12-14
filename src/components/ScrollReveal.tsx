import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const SWISS_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale' | 'none';
  distance?: number;
  duration?: number;
  once?: boolean;
  'data-testid'?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  distance = 22,
  duration = 0.58,
  once = true,
  'data-testid': testId,
}) => {
  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0, scale: 1 }
      : direction === 'left'
        ? { x: -distance, y: 0, scale: 1 }
        : direction === 'right'
          ? { x: distance, y: 0, scale: 1 }
          : direction === 'scale'
            ? { x: 0, y: 12, scale: 0.975 }
            : { x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      data-testid={testId}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration, delay, ease: SWISS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface GlassHoverCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Interactive refractive frosted-glass card that updates CSS custom properties
 * (--gx, --gy) directly on pointer move with zero React re-renders.
 */
export const GlassHoverCard: React.FC<GlassHoverCardProps> = ({
  children,
  className = '',
  onMouseMove,
  ...rest
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--gx', `${x}px`);
    e.currentTarget.style.setProperty('--gy', `${y}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`glass-hover-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

/**
 * Razor-thin 2px scroll-progress bar pinned to the bottom of the sticky Header.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      style={{ scaleX }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] origin-left bg-gradient-to-r from-[#0B6B63] via-[#14B8A6] to-[#D9B36C] shadow-[0_0_10px_rgba(20,184,166,0.45)]"
    />
  );
};
