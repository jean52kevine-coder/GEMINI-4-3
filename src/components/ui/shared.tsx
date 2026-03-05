import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return { ref, inView };
}

export function SectionPill({ label }: { label: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 16px',
        borderRadius: 999,
        border: '1px solid rgba(29,185,84,0.28)',
        background: 'rgba(29,185,84,0.10)',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.60)',
        marginBottom: 12,
      }}
    >
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#1DB954' }} />
      {label}
    </div>
  );
}

export function GradientText({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        background: 'linear-gradient(135deg, #1DB954, #00c2ff)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {children}
    </span>
  );
}

export function RevealOnScroll({
  children,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}) {
  const { ref, inView } = useInView(0.15);
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 30 : 0,
      x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function PrimaryButton({ children, href, onClick }: { children: React.ReactNode; href?: string; onClick?: () => void }) {
  const Tag = (href ? 'a' : 'button') as 'a' | 'button';
  return (
    <Tag
      href={href}
      onClick={onClick}
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '13px 30px',
        borderRadius: 10,
        background: 'linear-gradient(135deg, #1DB954, #00c2ff)',
        color: '#fff',
        fontWeight: 600,
        fontSize: 14,
        textDecoration: 'none',
        border: 'none',
        cursor: 'pointer',
        boxShadow: '0 4px 22px rgba(29,185,84,0.40)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        transition: 'transform 200ms, box-shadow 200ms',
      }}
    >
      <motion.div
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5, ease: 'linear' }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '35%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </Tag>
  );
}

export function OutlineButton({ children, href }: { children: React.ReactNode; href?: string }) {
  return (
    <a
      href={href}
      style={{
        padding: '13px 30px',
        borderRadius: 10,
        fontSize: 14,
        fontWeight: 500,
        border: '1px solid rgba(255,255,255,0.12)',
        background: 'rgba(255,255,255,0.04)',
        color: 'rgba(255,255,255,0.60)',
        textDecoration: 'none',
        transition: 'all 200ms',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {children}
    </a>
  );
}
