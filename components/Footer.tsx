import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-altera-bg pt-24 pb-8 border-t border-white/5 mt-auto relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-bold text-3xl tracking-tight text-gradient transition-transform duration-300 group-hover:scale-105">
              Altéra
            </span>
          </Link>
          <p className="text-altera-muted leading-relaxed max-w-sm">
            Nous construisons des sites qui convertissent, performent et durent.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-white mb-2">Navigation</h4>
          <Link href="/" className="text-altera-muted hover:text-white transition-colors">Accueil</Link>
          <Link href="/services" className="text-altera-muted hover:text-white transition-colors">Services</Link>
          <Link href="/tarifs" className="text-altera-muted hover:text-white transition-colors">Tarifs</Link>
          <Link href="/pourquoi-un-site" className="text-altera-muted hover:text-white transition-colors">Pourquoi un site ?</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-white mb-2">Services</h4>
          <Link href="/site-vitrine" className="text-altera-muted hover:text-white transition-colors">Site Vitrine</Link>
          <Link href="/e-commerce" className="text-altera-muted hover:text-white transition-colors">Site E-commerce</Link>
          <Link href="/maintenance" className="text-altera-muted hover:text-white transition-colors">Maintenance & SEO</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-white mb-2">Contact</h4>
          <a href="mailto:contact@altera.fr" className="text-altera-muted hover:text-white transition-colors">contact@altera.fr</a>
          <Link href="/contact" className="text-altera-cyan hover:text-white transition-colors font-medium flex items-center gap-2 mt-2">
            Démarrer un projet <span>→</span>
          </Link>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-altera-muted">
        <p>© {new Date().getFullYear()} Altéra. Tous droits réservés.</p>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-white transition-colors">Mentions légales</Link>
          <Link href="#" className="hover:text-white transition-colors">Politique de confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
