import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';

interface FlyThroughSectionProps {
  children: React.ReactNode;
  variant?: 'hero' | 'standard' | 'terminal';
  className?: string;
}

export const FlyThroughSection: React.FC<FlyThroughSectionProps> = ({
  children,
  variant = 'standard',
  className = '',
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Track entrance: top edge of section moves from bottom of viewport (100%) to 65% of viewport height
  const { scrollYProgress: enterRaw } = useScroll({
    target: stageRef,
    offset: ['start end', 'start 0.62'],
  });

  // Track exit: bottom edge of section moves from 38% of viewport height up past the top edge
  const { scrollYProgress: exitRaw } = useScroll({
    target: stageRef,
    offset: ['end 0.38', 'end start'],
  });

  const springConfig = { stiffness: 170, damping: 28, mass: 0.35 };
  const enter = useSpring(enterRaw, springConfig);
  const exit = useSpring(exitRaw, springConfig);

  // Entrance transforms (deep Z-space -> flat focal plane)
  const enterZ = useTransform(enter, [0, 1], [-220, 0]);
  const enterScale = useTransform(enter, [0, 1], [0.89, 1]);
  const enterRotateX = useTransform(enter, [0, 1], [10, 0]);
  const enterY = useTransform(enter, [0, 1], [44, 0]);
  const enterOpacity = useTransform(enter, [0, 0.35, 1], [0.15, 0.65, 1]);

  // Exit transforms (flat focal plane -> flying forward past camera)
  const exitZ = useTransform(exit, [0, 1], [0, 150]);
  const exitScale = useTransform(exit, [0, 1], [1, 1.07]);
  const exitRotateX = useTransform(exit, [0, 1], [0, -7]);
  const exitY = useTransform(exit, [0, 1], [0, -28]);
  const exitOpacity = useTransform(exit, [0, 0.65, 1], [1, 0.72, 0.12]);

  // Combine entrance and exit cleanly without fighting (entrance finishes well before exit starts)
  const z = useTransform([enterZ, exitZ], ([ez, xz]: number[]) => {
    if (variant === 'hero') return xz;
    if (variant === 'terminal') return ez;
    return ez + xz;
  });

  const scale = useTransform([enterScale, exitScale], ([es, xs]: number[]) => {
    if (variant === 'hero') return xs;
    if (variant === 'terminal') return es;
    return es * xs;
  });

  const rotateX = useTransform([enterRotateX, exitRotateX], ([er, xr]: number[]) => {
    if (variant === 'hero') return xr;
    if (variant === 'terminal') return er;
    return er + xr;
  });

  const y = useTransform([enterY, exitY], ([ey, xy]: number[]) => {
    if (variant === 'hero') return xy;
    if (variant === 'terminal') return ey;
    return ey + xy;
  });

  const opacity = useTransform([enterOpacity, exitOpacity], ([eo, xo]: number[]) => {
    if (variant === 'hero') return xo;
    if (variant === 'terminal') return eo;
    return eo * xo;
  });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={stageRef}
      data-fly-stage="true"
      className={`w-full ${className}`}
      style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
    >
      <motion.div
        style={{
          transformPerspective: 1400,
          z,
          scale,
          rotateX,
          y,
          opacity,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
