export function AlteraLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1DB954" />
          <stop offset="100%" stopColor="#00c2ff" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <path 
        d="M50 15 L85 85 H65 L50 50 L35 85 H15 Z" 
        fill="url(#logo-grad)" 
        filter="url(#glow)"
      />
      <circle cx="50" cy="70" r="8" fill="url(#logo-grad)" filter="url(#glow)" />
    </svg>
  );
}
