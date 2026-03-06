interface SparklesCoreProps {
  className?: string;
  particleColor?: string;
}

export function SparklesCore({ className = '', particleColor = '#7B5CF0' }: SparklesCoreProps) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="sparkle-dot"
          style={{
            left: `${(i * 13) % 100}%`,
            top: `${(i * 23) % 100}%`,
            backgroundColor: particleColor,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}
