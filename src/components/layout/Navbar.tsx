import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { to: '/', label: 'Platform' },
  { to: '/services', label: 'Solutions' },
  { to: '/tarifs', label: 'Resources' },
  { to: '/pourquoi-un-site', label: 'About' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-[300] px-4 pt-3 md:px-8">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-xl border border-white/10 bg-[#0b0d2a]/80 px-4 backdrop-blur-xl">
        <NavLink to="/" className="flex items-center gap-2 text-white no-underline">
          <div className="h-6 w-6 rounded-md bg-[linear-gradient(140deg,#1DB954,#00c2ff)] shadow-[0_0_24px_rgba(0,194,255,.45)]" />
          <span className="font-semibold tracking-wide">ALTÉRA</span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-xs no-underline transition ${isActive ? 'text-white' : 'text-white/65 hover:text-white'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <NavLink
            to="/contact"
            className="hidden rounded-lg border border-white/40 bg-[linear-gradient(180deg,#f7f9ff,#bec6dc)] px-5 py-2 text-xs font-semibold text-[#11142b] no-underline shadow-[0_2px_12px_rgba(255,255,255,.28)] md:inline-flex"
          >
            Get started
          </NavLink>
          <button className="md:hidden text-white" onClick={() => setOpen((v) => !v)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 flex max-w-6xl flex-col rounded-xl border border-white/10 bg-[#0b0d2a]/95 p-3 backdrop-blur"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-white/75 no-underline hover:bg-white/5"
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/contact" onClick={() => setOpen(false)} className="mt-2 rounded-lg bg-white px-3 py-2 text-center text-sm text-[#11142b] no-underline">
              Get started
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
