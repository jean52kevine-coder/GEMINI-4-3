import type { ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  pauseOnHover?: boolean;
}

export default function Marquee({ children, className = '', pauseOnHover = false }: MarqueeProps) {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className={`marquee-track ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}>
        {children}
      </div>
      <div className={`marquee-track ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`} aria-hidden>
        {children}
      </div>
    </div>
  );
}
