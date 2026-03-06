import { useEffect, useMemo, useState } from 'react';

interface NumberTickerProps {
  value: number;
  duration?: number;
}

export default function NumberTicker({ value, duration = 1200 }: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const reduceMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  useEffect(() => {
    if (reduceMotion) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const stepTime = 16;
    const increment = value / (duration / stepTime);

    const timer = window.setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        window.clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [duration, reduceMotion, value]);

  return <>{displayValue}</>;
}
