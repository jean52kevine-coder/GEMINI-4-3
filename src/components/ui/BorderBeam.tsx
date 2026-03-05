import { motion } from 'framer-motion';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

export function BorderBeam({ size = 150, duration = 3, colorFrom = '#1DB954', colorTo = '#00c2ff' }: BorderBeamProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', overflow: 'hidden', pointerEvents: 'none' }}>
      <motion.div
        style={{
          position: 'absolute',
          width: size,
          height: size,
          background: `conic-gradient(from 0deg, transparent 0%, ${colorFrom} 20%, ${colorTo} 40%, transparent 60%)`,
          borderRadius: '50%',
          filter: 'blur(8px)',
          opacity: 0.8,
        }}
        animate={{
          rotate: 360,
          x: [0, 100, 200, 100, 0, -100, -200, -100, 0],
          y: [0, -50, 0, 50, 0],
        }}
        transition={{
          rotate: { duration, ease: 'linear', repeat: Infinity },
          x: { duration: duration * 2, ease: 'linear', repeat: Infinity },
          y: { duration: duration * 1.5, ease: 'linear', repeat: Infinity },
        }}
      />
    </div>
  );
}
