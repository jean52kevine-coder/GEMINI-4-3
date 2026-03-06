import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface BlurFadeProps {
  children: ReactNode;
  delay?: number;
  inView?: boolean;
  className?: string;
}

export function BlurFade({ children, delay = 0, inView = true, className = '' }: BlurFadeProps) {
  if (!inView) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(8px)', y: 18 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
