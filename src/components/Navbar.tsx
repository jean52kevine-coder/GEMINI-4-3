import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AlteraLogo } from './AlteraLogo';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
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
      ]
    },
    { name: 'Tarifs', path: '/tarifs' },
    { name: 'Pourquoi un site ?', path: '/pourquoi-un-site' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121212]/90 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <AlteraLogo className="w-10 h-10 transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-2xl tracking-wide text-white">
            ALT<span className="text-gradient">É</span>RA
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || link.sublinks?.some(sub => location.pathname === sub.path);
            
            if (link.sublinks) {
              return (
                <div 
                  key={link.path} 
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <Link
                    to={link.path}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                      isActive
                        ? 'bg-gradient-primary text-white shadow-lg'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </Link>
                  
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48"
                      >
                        <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-2 shadow-2xl flex flex-col gap-1">
                          {link.sublinks.map(sub => (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                location.pathname === sub.path
                                  ? 'bg-[#1DB954]/10 text-[#1DB954]'
                                  : 'text-white/70 hover:text-white hover:bg-white/5'
                              }`}
                            >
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
              <Link
                key={link.path}
                to={link.path}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link to="/contact" className="hidden md:block btn-primary text-sm py-2.5 px-6">
            Devis gratuit
          </Link>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-[#121212] border-b border-white/10 py-4 px-6 flex flex-col gap-4 shadow-2xl overflow-hidden"
          >
            {navLinks.map((link) => (
              <div key={link.path} className="flex flex-col gap-2">
                <Link
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-medium ${
                    location.pathname === link.path ? 'text-[#1DB954]' : 'text-white/70'
                  }`}
                >
                  {link.name}
                </Link>
                {link.sublinks && (
                  <div className="flex flex-col gap-3 pl-4 border-l border-white/10 mt-2">
                    {link.sublinks.map(sub => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`text-base ${
                          location.pathname === sub.path ? 'text-[#1DB954]' : 'text-white/50'
                        }`}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-primary text-center mt-4"
            >
              Devis gratuit
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
