import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function NavBorderBeam({ scrolled }: { scrolled: boolean }) {
  return (
    <AnimatePresence>
      {scrolled && (
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(29,185,84,0.6), rgba(0,194,255,0.4), transparent)',
            transformOrigin: 'center',
          }}
        />
      )}
    </AnimatePresence>
  );
}

const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Tarifs', to: '/tarifs' },
  { label: 'Pourquoi un site ?', to: '/pourquoi-un-site' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 300,
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 clamp(16px, 4vw, 64px)',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(18,18,18,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'background 300ms, backdrop-filter 300ms',
      }}
    >
      <NavBorderBeam scrolled={scrolled} />
      <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 7,
            background: 'linear-gradient(135deg, #1DB954, #00c2ff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Barlow, sans-serif',
            fontWeight: 900,
            fontStyle: 'italic',
            fontSize: 15,
            color: '#fff',
          }}
        >
          A
        </div>
        <span style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 800, fontSize: 17, letterSpacing: '0.06em', color: '#fff' }}>
          ALT
          <span style={{ background: 'linear-gradient(135deg, #1DB954, #00c2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            É
          </span>
          RA
        </span>
      </NavLink>

      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 3,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 999,
          padding: 4,
        }}
        className="hidden md:flex"
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            style={({ isActive }) => ({
              padding: '7px 18px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 500,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
              background: isActive ? 'linear-gradient(135deg, #1DB954, #00c2ff)' : 'transparent',
              textDecoration: 'none',
              transition: 'all 200ms',
              whiteSpace: 'nowrap',
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <NavLink
          to="/contact"
          style={{
            padding: '10px 22px',
            borderRadius: 10,
            fontSize: 13,
            fontWeight: 600,
            background: 'linear-gradient(135deg, #1DB954, #00c2ff)',
            color: '#fff',
            textDecoration: 'none',
            boxShadow: '0 4px 18px rgba(29,185,84,0.40)',
          }}
          className="hidden md:inline-flex"
        >
          Devis gratuit
        </NavLink>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: 8,
            padding: '8px 10px',
            cursor: 'pointer',
            color: 'rgba(255,255,255,0.80)',
          }}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'absolute',
              top: '68px',
              left: 0,
              right: 0,
              background: 'rgba(18,18,18,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              padding: '16px 24px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  padding: '12px 16px',
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 500,
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.60)',
                  background: isActive ? 'rgba(29,185,84,0.12)' : 'transparent',
                  textDecoration: 'none',
                  borderLeft: isActive ? '2px solid #1DB954' : '2px solid transparent',
                })}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              style={{
                marginTop: 8,
                padding: '13px 16px',
                borderRadius: 10,
                background: 'linear-gradient(135deg, #1DB954, #00c2ff)',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 14,
                textAlign: 'center',
              }}
            >
              Devis gratuit
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
