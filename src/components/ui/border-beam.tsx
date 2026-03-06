import type { CSSProperties } from 'react';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
  className?: string;
}

export function BorderBeam({
  size = 240,
  duration = 8,
  colorFrom = '#7B5CF0',
  colorTo = '#06B6D4',
  borderWidth = 1,
  className = '',
}: BorderBeamProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}
      style={{ '--beam-size': `${size}px`, '--beam-duration': `${duration}s`, '--beam-border': `${borderWidth}px`, '--beam-from': colorFrom, '--beam-to': colorTo } as CSSProperties}
    >
      <div className="border-beam-orbit" />
    </div>
  );
}
