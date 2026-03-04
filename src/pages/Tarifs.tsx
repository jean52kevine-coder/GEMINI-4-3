import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Plus } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function Tarifs() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: 'Quels sont les délais de livraison ?', a: 'Vitrine 7-14j, E-commerce 12-21j, tenus dans 98% des cas.' },
    { q: 'Le nom de domaine est-il inclus ?', a: 'Hébergement offert 1 an, domaine selon forfait ou option.' },
    { q: 'Puis-je faire évoluer mon site ?', a: 'Oui, modifications à la carte avec devis préalable.' },
    { q: 'Comment se passe le paiement ?', a: '50% à la signature, 50% à la livraison. Virement ou carte.' },
  ];

  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          Des Tarifs <RotatingText words={["Clairs.", "Transparents.", "Simples."]} /> <br className="hidden md:block" /> Zéro Surprise.
        </h1>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Vitrine */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3"
          >
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
            />
            <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-8 shadow-sm">
              <div className="text-white/50 font-bold tracking-widest uppercase text-sm">Site Vitrine</div>
              <div className="font-display text-6xl text-white">497€</div>
              <p className="text-white/60 leading-relaxed">
                Idéal pour présenter votre activité et attirer de nouveaux clients.
              </p>
              <ul className="flex flex-col gap-4 py-6 border-y border-white/10 my-2">
                {['Design sur-mesure', 'Jusqu\'à 5 pages', 'Optimisation SEO', 'Formulaire de contact', 'Hébergement 1 an inclus'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-[#1DB954]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-outline text-center mt-auto">
                Choisir cette offre
              </Link>
            </div>
          </motion.div>

          {/* E-commerce */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative h-full rounded-[1.25rem] border-[#1DB954]/55 p-2 md:rounded-[1.5rem] md:p-3 shadow-[0_0_56px_rgba(29,185,84,0.2)] scale-100 md:scale-105 z-10"
          >
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
            />
            <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-10 shadow-sm">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-primary text-white text-xs font-bold tracking-widest uppercase px-6 py-2 rounded-full z-10">
                BEST SELLER
              </div>
              <div className="text-[#1DB954] font-bold tracking-widest uppercase text-sm">Site E-commerce</div>
              <div className="font-display text-6xl text-white">747€</div>
              <p className="text-white/60 leading-relaxed">
                La solution complète pour vendre vos produits en ligne 24/7.
              </p>
              <ul className="flex flex-col gap-4 py-6 border-y border-white/10 my-2">
                {['Design sur-mesure premium', 'Pages illimitées', 'Catalogue & Panier', 'Paiement sécurisé', 'Dashboard administrateur', 'Hébergement 1 an inclus'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-[#1DB954]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary text-center mt-auto">
                Choisir cette offre
              </Link>
            </div>
          </motion.div>

          {/* Maintenance */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3"
          >
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
            />
            <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-8 shadow-sm">
              <div className="text-white/50 font-bold tracking-widest uppercase text-sm">Maintenance & SEO</div>
              <div className="font-display text-5xl text-white">39€<span className="text-2xl text-white/50 font-sans font-normal italic">/mois</span></div>
              <p className="text-white/60 leading-relaxed">
                Tranquillité d'esprit totale et amélioration continue de votre site.
              </p>
              <ul className="flex flex-col gap-4 py-6 border-y border-white/10 my-2">
                {['Sauvegardes automatiques', 'Mises à jour de sécurité', 'Modifications mineures incluses', 'Rapport mensuel SEO', 'Support prioritaire'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-[#1DB954]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-outline text-center mt-auto">
                Choisir cette offre
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">COMPARATIF</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Comparez nos <span className="text-gradient">offres</span>
          </h2>
        </div>

        <div className="card-base overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-6 text-white/50 font-medium uppercase tracking-wider text-sm">Fonctionnalité</th>
                <th className="p-6 text-white font-bold text-lg">Vitrine</th>
                <th className="p-6 text-[#1DB954] font-bold text-lg">E-commerce</th>
                <th className="p-6 text-white font-bold text-lg">Maintenance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { f: 'Pages personnalisées', v: '5', e: '5+', m: '—' },
                { f: 'Design responsive', v: '✓', e: '✓', m: '—' },
                { f: 'SEO de base', v: '✓', e: '✓', m: '✓' },
                { f: 'SSL inclus', v: '✓', e: '✓', m: '✓' },
                { f: 'Formulaire de contact', v: '✓', e: '✓', m: '—' },
                { f: 'Google Maps', v: '✓', e: '✓', m: '—' },
                { f: 'Hébergement 1 an', v: '✓', e: '✓', m: '—' },
                { f: 'Catalogue produits', v: '—', e: '✓', m: '—' },
                { f: 'Panier d\'achat', v: '—', e: '✓', m: '—' },
                { f: 'Paiement sécurisé', v: '—', e: '✓', m: '—' },
                { f: 'Dashboard admin', v: '—', e: '✓', m: '—' },
                { f: 'Sauvegardes auto', v: '—', e: '—', m: '✓' },
                { f: 'Monitoring 24/7', v: '—', e: '—', m: '✓' },
                { f: 'Support prioritaire', v: '—', e: '—', m: '✓' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="p-6 text-white/80">{row.f}</td>
                  <td className={`p-6 ${row.v === '✓' ? 'text-[#1DB954]' : 'text-white/40'}`}>{row.v}</td>
                  <td className={`p-6 ${row.e === '✓' ? 'text-[#1DB954]' : 'text-white/40'}`}>{row.e}</td>
                  <td className={`p-6 ${row.m === '✓' ? 'text-[#1DB954]' : 'text-white/40'}`}>{row.m}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Questions <span className="text-gradient">fréquentes</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="card-base overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-lg font-bold text-white pr-8">{faq.q}</span>
                <span className={`text-[#1DB954] transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>
                  <Plus size={24} />
                </span>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-white/60 leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
