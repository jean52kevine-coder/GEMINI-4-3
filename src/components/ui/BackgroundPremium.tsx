import { useEffect, useRef } from 'react';

export function MouseSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `
        radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px,
          rgba(29,185,84,0.06), transparent 40%)
      `;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div ref={spotlightRef} className="pointer-events-none fixed inset-0 z-0 transition-all duration-300" />;
}

export function DotGrid() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
      }}
    />
  );
}

export function BackgroundHalos() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80vw',
          height: '60vh',
          background: 'radial-gradient(ellipse, rgba(29,185,84,0.14) 0%, transparent 65%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-10%',
          width: '50vw',
          height: '40vh',
          background: 'radial-gradient(ellipse, rgba(0,194,255,0.07) 0%, transparent 60%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '25%',
          left: '-8%',
          width: '35vw',
          height: '30vh',
          background: 'radial-gradient(ellipse, rgba(29,185,84,0.06) 0%, transparent 55%)',
        }}
      />
    </div>
  );
}

export function BackgroundPremium() {
  return (
    <>
      <BackgroundHalos />
      <DotGrid />
      <MouseSpotlight />
    </>
  );
}
