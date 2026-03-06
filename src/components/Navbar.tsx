import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AlteraLogo } from './AlteraLogo';
import { BorderBeam } from './ui/border-beam';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    {
      name: 'Services',
      path: '/services',
      sublinks: [
        { name: 'Site Vitrine', path: '/services/vitrine' },
        { name: 'Site E-commerce', path: '/services/ecommerce' },
        { name: 'Maintenance', path: '/services/maintenance' },
      ],
    },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Pourquoi un site ?', path: '/pourquoi-un-site' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 overflow-hidden transition-all duration-300 ${isScrolled ? 'bg-[#07070F]/85 border-b border-[#1E1E3A] py-3 backdrop-blur-xl' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <AlteraLogo className="w-10 h-10 transition-transform duration-300 group-hover:scale-110" />
          <span className="text-2xl tracking-wide text-white font-bold">ALT<span className="text-gradient">É</span>RA</span>
        </Link>

        <div className="hidden md:flex items-center bg-[#0F0F20]/80 border border-[#1E1E3A] rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || link.sublinks?.some((sub) => location.pathname === sub.path);
            if (link.sublinks) {
              return (
                <div key={link.path} className="relative" onMouseEnter={() => setIsServicesOpen(true)} onMouseLeave={() => setIsServicesOpen(false)}>
                  <Link to={link.path} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 ${isActive ? 'bg-gradient-to-r from-[#7B5CF0] to-[#06B6D4] text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                    {link.name}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </Link>
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48">
                        <div className="bg-[#0F0F20] border border-[#1E1E3A] rounded-2xl p-2 shadow-2xl flex flex-col gap-1">
                          {link.sublinks.map((sub) => (
                            <Link key={sub.path} to={sub.path} className={`px-4 py-2.5 rounded-xl text-sm font-medium ${location.pathname === sub.path ? 'bg-[#7B5CF0]/20 text-[#a78bfa]' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link key={link.path} to={link.path} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive ? 'bg-gradient-to-r from-[#7B5CF0] to-[#06B6D4] text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/contact" className="hidden md:block btn-primary text-sm py-2.5 px-6">Devis gratuit</Link>
          <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>

      {isScrolled && <BorderBeam size={260} duration={8} colorFrom="#7B5CF0" colorTo="#06B6D4" borderWidth={1.5} />}

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden absolute top-full left-0 right-0 bg-[#07070F] border-b border-[#1E1E3A] py-4 px-6 flex flex-col gap-4 shadow-2xl overflow-hidden">
            {navLinks.map((link) => (
              <div key={link.path} className="flex flex-col gap-2">
                <Link to={link.path} onClick={() => setIsMobileMenuOpen(false)} className={`text-lg font-medium ${location.pathname === link.path ? 'text-[#7B5CF0]' : 'text-slate-300'}`}>
                  {link.name}
                </Link>
                {link.sublinks && (
                  <div className="flex flex-col gap-3 pl-4 border-l border-[#1E1E3A] mt-2">
                    {link.sublinks.map((sub) => (
                      <Link key={sub.path} to={sub.path} onClick={() => setIsMobileMenuOpen(false)} className={`text-base ${location.pathname === sub.path ? 'text-[#06B6D4]' : 'text-slate-400'}`}>
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary text-center mt-4">Devis gratuit</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
