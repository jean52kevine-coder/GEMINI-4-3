import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShoppingCart, CheckCircle2, ArrowRight } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function SiteEcommerce() {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <div className="pill-badge mb-6">SITE E-COMMERCE</div>
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          Vendez vos produits <br className="hidden md:block" />
          <RotatingText words={["en ligne.", "24h/24.", "partout."]} />
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          Une boutique performante, sécurisée et facile à gérer pour développer votre chiffre d'affaires.
        </p>
        <div className="mt-8">
          <Link to="/contact" className="btn-primary text-lg">
            Demander un devis gratuit
          </Link>
        </div>
      </section>

      {/* Features with Glowing Effect */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Catalogue Illimité', desc: 'Ajoutez autant de produits que vous le souhaitez, sans aucune restriction.' },
            { title: 'Paiement Sécurisé', desc: 'Intégration de Stripe et PayPal pour des transactions 100% sécurisées.' },
            { title: 'Gestion Simplifiée', desc: 'Un tableau de bord intuitif pour gérer vos commandes et vos stocks.' },
          ].map((feature, i) => (
            <div key={i} className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
              />
              <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-6 shadow-sm md:p-6">
                <div className="relative flex flex-1 flex-col justify-between gap-3">
                  <div className="w-12 h-12 rounded-lg border-[0.75px] border-white/10 bg-white/5 flex items-center justify-center text-[#1DB954]">
                    <ShoppingCart size={24} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="pt-0.5 text-xl font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm md:text-base text-white/60 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Details */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="relative h-full rounded-[1.25rem] border-[#1DB954]/55 p-2 md:rounded-[1.5rem] md:p-3 shadow-[0_0_56px_rgba(29,185,84,0.2)]">
          <GlowingEffect
            spread={40}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.01}
            borderWidth={3}
          />
          <div className="relative h-full w-full bg-[#1a1a1a] rounded-xl border-[0.75px] border-white/5 p-8 md:p-12 flex flex-col gap-8 overflow-hidden">
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-primary text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full z-10">
              BEST SELLER
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-8">
              <div>
                <h2 className="font-display text-3xl text-white">L'offre E-commerce</h2>
                <p className="text-white/60 mt-2">La solution complète pour vendre en ligne.</p>
              </div>
              <div className="font-display text-5xl text-gradient">747€</div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Design sur-mesure premium',
                'Pages illimitées',
                'Catalogue produits',
                'Panier & Paiement sécurisé',
                'Dashboard administrateur',
                'Hébergement 1 an inclus',
                'Nom de domaine 1 an inclus',
                'Certificat SSL (HTTPS)',
                'Optimisation SEO avancée',
                'Formation à l\'utilisation',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 size={20} className="text-[#1DB954] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10 flex justify-center">
              <Link to="/contact" className="btn-primary flex items-center gap-2">
                Commencer mon projet <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
