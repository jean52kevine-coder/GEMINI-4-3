import { useEffect, useRef } from 'react';

export function MouseSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(460px circle at ${e.clientX}px ${e.clientY}px, rgba(0,194,255,0.08), transparent 45%)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div ref={spotlightRef} className="pointer-events-none fixed inset-0 z-0" />;
}

export function BackgroundPremium() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#05071c]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(103,114,255,0.35),transparent_40%),radial-gradient(circle_at_20%_90%,rgba(29,185,84,0.16),transparent_34%),radial-gradient(circle_at_85%_80%,rgba(0,194,255,0.18),transparent_38%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-35 [background-image:radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:34px_34px]" />
      <MouseSpotlight />
    </>
  );
}
