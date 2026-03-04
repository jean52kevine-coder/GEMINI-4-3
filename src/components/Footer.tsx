import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#121212] pt-24 pb-8 border-t border-white/10 mt-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[#1DB954]/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="font-display text-white text-xl">A</span>
            </div>
            <span className="font-display text-2xl tracking-wide text-white">
              ALT<span className="text-gradient">É</span>RA
            </span>
          </Link>
          <p className="text-white/60 leading-relaxed max-w-sm">
            Agence web premium française. Des sites performants pour artisans, commerçants et PME.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-display text-[#1DB954] text-lg mb-2">NAVIGATION</h4>
          <Link to="/" className="text-white/70 hover:text-white transition-colors">Accueil</Link>
          <Link to="/services" className="text-white/70 hover:text-white transition-colors">Services</Link>
          <Link to="/tarifs" className="text-white/70 hover:text-white transition-colors">Tarifs</Link>
          <Link to="/pourquoi-un-site" className="text-white/70 hover:text-white transition-colors">Pourquoi un site ?</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-display text-[#1DB954] text-lg mb-2">SERVICES</h4>
          <Link to="/services" className="text-white/70 hover:text-white transition-colors">Site Vitrine</Link>
          <Link to="/services" className="text-white/70 hover:text-white transition-colors">Site E-commerce</Link>
          <Link to="/services" className="text-white/70 hover:text-white transition-colors">Maintenance & SEO</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-display text-[#1DB954] text-lg mb-2">CONTACT</h4>
          <a href="mailto:contact@altera.fr" className="text-white/70 hover:text-white transition-colors">contact@altera.fr</a>
          <Link to="/contact" className="text-[#1DB954] hover:text-[#1ed760] transition-colors font-medium flex items-center gap-2 mt-2">
            Demander un devis <span className="text-lg">→</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
        <p>© {new Date().getFullYear()} ALTÉRA. Tous droits réservés.</p>
        <p>Fait avec ❤️ en France</p>
      </div>
    </footer>
  );
}
