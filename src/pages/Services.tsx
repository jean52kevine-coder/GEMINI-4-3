import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, ShoppingCart, Wrench, CheckCircle2 } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function Services() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { label: 'Étape 1', title: 'Découverte', desc: 'Analyse de vos besoins, de votre cible et de vos objectifs commerciaux lors d\'un appel de 30 minutes.', tag: 'Jour 1' },
    { label: 'Étape 2', title: 'Maquette', desc: 'Création d\'un design sur-mesure, moderne et adapté à votre image de marque. Validation ensemble.', tag: 'Jours 2-5' },
    { label: 'Étape 3', title: 'Développement', desc: 'Intégration technique, optimisation pour les mobiles et mise en place des bases SEO.', tag: 'Jours 5-12' },
    { label: 'Étape 4', title: 'Lancement', desc: 'Tests finaux, mise en ligne de votre site et formation à l\'outil d\'administration.', tag: 'Jours 12-14' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <div className="pill-badge mb-6">NOS SERVICES</div>
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          Propulsez votre présence <br className="hidden md:block" />
          <RotatingText words={["vers l'avenir.", "vers le succès.", "vers le sommet."]} />
        </h1>
        
        {/* Laser lines converging */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-32 overflow-hidden opacity-50">
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#1DB954] to-transparent laser-pulse"></div>
          <div className="absolute bottom-0 left-1/2 w-1/2 h-px bg-gradient-to-r from-[#00c2ff] to-transparent origin-left -rotate-12 laser-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-0 right-1/2 w-1/2 h-px bg-gradient-to-l from-[#1DB954] to-transparent origin-right rotate-12 laser-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Service Blocks */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col">
        {/* Vitrine */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-24 border-t border-white/10 items-center">
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <div className="pill-badge self-start">À PARTIR DE 497€</div>
            <h2 className="font-display text-4xl text-white">Site Vitrine</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              La carte de visite digitale parfaite pour votre entreprise. Présentez vos services, votre équipe et attirez de nouveaux clients locaux grâce à un référencement optimisé.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              {['Design 100% sur-mesure', 'Jusqu\'à 5 pages optimisées', 'Formulaire de contact & devis', 'Intégration Google Maps', 'Hébergement et nom de domaine 1 an'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <span className="text-[#1DB954] font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="text-[#1DB954] font-medium mt-4 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
              Demander un devis →
            </Link>
          </div>
          <div className="order-1 md:order-2 relative aspect-square rounded-3xl border-[0.75px] border-white/10 p-2 md:p-3">
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
            />
            <div className="relative h-full w-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center border border-white/5 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1DB954]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Globe size={120} className="text-white/10 group-hover:text-white/20 transition-colors duration-500" />
            </div>
          </div>
        </div>

        {/* E-commerce */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-24 border-t border-white/10 items-center">
          <div className="order-1 relative aspect-square rounded-3xl border-[0.75px] border-white/10 p-2 md:p-3">
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
            />
            <div className="relative h-full w-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center border border-white/5 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00c2ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <ShoppingCart size={120} className="text-white/10 group-hover:text-white/20 transition-colors duration-500" />
            </div>
          </div>
          <div className="flex flex-col gap-6 order-2">
            <div className="pill-badge self-start">À PARTIR DE 747€</div>
            <h2 className="font-display text-4xl text-white">Site E-commerce</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Vendez vos produits 24h/24 et 7j/7. Une boutique en ligne performante, sécurisée et facile à gérer au quotidien pour développer votre chiffre d'affaires.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              {['Catalogue produits illimité', 'Paiement sécurisé (Stripe/PayPal)', 'Gestion des stocks et commandes', 'Espace client dédié', 'Formation à l\'utilisation'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <span className="text-[#1DB954] font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="text-[#1DB954] font-medium mt-4 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
              Demander un devis →
            </Link>
          </div>
        </div>

        {/* Maintenance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-24 border-t border-white/10 items-center">
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <div className="pill-badge self-start">DÈS 39€/MOIS</div>
            <h2 className="font-display text-4xl text-white">Maintenance & SEO</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Un site web a besoin d'entretien pour rester performant et sécurisé. Nous gérons la technique pour que vous puissiez vous concentrer sur votre métier.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              {['Mises à jour de sécurité régulières', 'Sauvegardes automatiques', 'Modifications de contenu incluses', 'Optimisation continue du référencement', 'Rapport de performances mensuel'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <span className="text-[#1DB954] font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="text-[#1DB954] font-medium mt-4 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
              Demander un devis →
            </Link>
          </div>
          <div className="order-1 md:order-2 relative aspect-square rounded-3xl border-[0.75px] border-white/10 p-2 md:p-3">
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
            />
            <div className="relative h-full w-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center border border-white/5 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1DB954]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Wrench size={120} className="text-white/10 group-hover:text-white/20 transition-colors duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Stepper */}
      <section className="py-24 px-6 bg-[#1a1a1a]/30 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 gap-4">
            <div className="pill-badge">NOTRE MÉTHODE</div>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              Notre Méthode en <span className="text-gradient">4 Étapes</span>
            </h2>
          </div>

          <div className="flex flex-col items-center gap-12">
            {/* Step Buttons */}
            <div className="flex gap-4 sm:gap-8">
              {[1, 2, 3, 4].map((num, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center font-display text-xl sm:text-2xl transition-all duration-300 ${
                    activeStep === i
                      ? 'bg-gradient-primary text-white scale-110 shadow-[0_0_20px_rgba(29,185,84,0.4)]'
                      : 'bg-white/5 border border-white/10 text-white/50 hover:bg-white/10'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {/* Step Detail Card */}
            <div className="w-full max-w-2xl relative" style={{ minHeight: '280px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3 absolute inset-0"
                >
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                  />
                  <div className="relative h-full w-full bg-[#1a1a1a] rounded-xl border-[0.75px] border-white/5 p-8 sm:p-10 flex flex-col gap-4 overflow-hidden">
                    <div className="flex justify-between items-start">
                      <span className="text-[#1DB954] font-bold tracking-widest uppercase text-sm">{steps[activeStep].label}</span>
                      <span className="pill-badge bg-[#1DB954]/20 border-[#1DB954]/40 text-[#1DB954]">{steps[activeStep].tag}</span>
                    </div>
                    <h3 className="font-display text-4xl text-white">{steps[activeStep].title}</h3>
                    <p className="text-white/70 text-lg leading-relaxed mt-2">
                      {steps[activeStep].desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Dots */}
            <div className="flex gap-2 mt-4">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeStep === i ? 'w-8 bg-gradient-primary' : 'w-2 bg-white/20'
                  }`}
                  aria-label={`Aller à l'étape ${i + 1}`}
                />
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
              <p className="text-white/60">Prêt à commencer ?</p>
              <Link to="/contact" className="btn-primary">
                Demander un devis →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
