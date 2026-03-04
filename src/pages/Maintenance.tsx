import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Wrench, CheckCircle2, ArrowRight } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function Maintenance() {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <div className="pill-badge mb-6">MAINTENANCE & SEO</div>
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          Dormez sur vos <br className="hidden md:block" />
          <RotatingText words={["deux oreilles.", "lauriers.", "acquis."]} />
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          On s'occupe des mises à jour, de la sécurité et du SEO pour que vous puissiez vous concentrer sur votre métier.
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
            { title: 'Sécurité Maximale', desc: 'Mises à jour régulières et protection contre les attaques et les malwares.' },
            { title: 'Sauvegardes Auto', desc: 'Des sauvegardes quotidiennes pour ne jamais perdre vos données.' },
            { title: 'Optimisation SEO', desc: 'Amélioration continue de votre référencement pour rester en tête sur Google.' },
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
                    <Wrench size={24} />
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
        <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
          <GlowingEffect
            spread={40}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.01}
            borderWidth={3}
          />
          <div className="relative h-full w-full bg-[#1a1a1a] rounded-xl border-[0.75px] border-white/5 p-8 md:p-12 flex flex-col gap-8 overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-8">
              <div>
                <h2 className="font-display text-3xl text-white">L'offre Maintenance</h2>
                <p className="text-white/60 mt-2">Tranquillité d'esprit totale.</p>
              </div>
              <div className="font-display text-5xl text-gradient">39€<span className="text-2xl text-white/50 font-sans font-normal italic">/mois</span></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Sauvegardes automatiques',
                'Mises à jour de sécurité',
                'Modifications mineures incluses',
                'Rapport mensuel SEO',
                'Support prioritaire',
                'Monitoring 24/7',
                'Optimisation de la vitesse',
                'Correction de bugs',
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
