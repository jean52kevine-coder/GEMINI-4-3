interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({ className = '', fill = '#7B5CF0' }: SpotlightProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute h-72 w-72 md:h-[28rem] md:w-[28rem] rounded-full blur-3xl opacity-45 ${className}`}
      style={{ background: `radial-gradient(circle, ${fill} 0%, transparent 70%)` }}
    />
  );
}
