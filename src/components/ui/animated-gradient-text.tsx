import type { ReactNode } from 'react';

export function AnimatedGradientText({ children }: { children: ReactNode }) {
  return <span className="animated-gradient-text">{children}</span>;
}
