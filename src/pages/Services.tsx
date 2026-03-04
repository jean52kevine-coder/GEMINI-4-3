import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, ShoppingCart, Wrench, CheckCircle2, ShieldCheck, TrendingUp, Target, Zap } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function Services() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { label: 'Étape 1', title: 'Immersion', desc: 'Analyse approfondie de votre écosystème, de votre cible et de vos enjeux commerciaux pour définir une stratégie digitale sur-mesure.', tag: 'Stratégie' },
    { label: 'Étape 2', title: 'Conception', desc: 'Création d\'une direction artistique unique et élaboration des maquettes haute fidélité. Chaque détail est pensé pour l\'impact.', tag: 'Design' },
    { label: 'Étape 3', title: 'Développement', desc: 'Intégration pixel-perfect avec les technologies les plus performantes. Un code propre, rapide et optimisé pour les moteurs de recherche.', tag: 'Technique' },
    { label: 'Étape 4', title: 'Déploiement', desc: 'Tests rigoureux, mise en production sécurisée et passation. Votre nouvel atout digital est prêt à générer des résultats.', tag: 'Lancement' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <div className="pill-badge mb-6">NOS SERVICES</div>
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          L'Excellence Digitale au <br className="hidden md:block" />
          <RotatingText words={["service de votre croissance.", "service de votre marque.", "service de vos ventes."]} />
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          Des solutions web sur-mesure, conçues pour captiver votre audience, asseoir votre autorité et convertir vos visiteurs en clients fidèles.
        </p>
        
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
            <h2 className="font-display text-4xl text-white">Site Vitrine</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              L'écrin digital de votre marque. Un site sur-mesure qui reflète votre prestige et positionne votre entreprise comme la référence de votre secteur.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              {['Design exclusif et aligné sur votre identité', 'Expérience utilisateur (UX) fluide et intuitive', 'Optimisation technique pour des temps de chargement éclairs', 'Architecture pensée pour la conversion', 'Interface d\'administration simplifiée', 'Adaptabilité parfaite sur tous les écrans'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <span className="text-[#1DB954] font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="text-[#1DB954] font-medium mt-4 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
              Discuter de mon projet vitrine →
            </Link>
          </div>
          <div className="order-1 md:order-2 relative aspect-square rounded-3xl border-[0.75px] border-white/10 p-2 md:p-3">
            <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
            <div className="relative h-full w-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center border border-white/5 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1DB954]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <Globe size={120} className="text-white/10 group-hover:text-white/20 transition-colors duration-500" />
            </div>
          </div>
        </div>

        {/* E-commerce */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-24 border-t border-white/10 items-center">
          <div className="order-1 relative aspect-square rounded-3xl border-[0.75px] border-white/10 p-2 md:p-3">
            <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
            <div className="relative h-full w-full bg-[#1a1a1a] rounded-2xl flex items-center justify-center border border-white/5 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00c2ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <ShoppingCart size={120} className="text-white/10 group-hover:text-white/20 transition-colors duration-500" />
            </div>
          </div>
          <div className="flex flex-col gap-6 order-2">
            <h2 className="font-display text-4xl text-white">Site E-commerce</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Votre canal de vente le plus performant. Une boutique en ligne haut de gamme, sécurisée et optimisée pour maximiser votre chiffre d'affaires.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              {['Parcours d\'achat optimisé pour réduire les abandons', 'Design produit immersif et valorisant', 'Système de paiement ultra-sécurisé', 'Gestion simplifiée des stocks et des commandes', 'Synchronisation avec vos outils métiers', 'Stratégie de fidélisation intégrée'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <span className="text-[#1DB954] font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="text-[#1DB954] font-medium mt-4 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
              Lancer ma boutique en ligne →
            </Link>
          </div>
        </div>

        {/* Maintenance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-24 border-t border-white/10 items-center">
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <h2 className="font-display text-4xl text-white">Maintenance & SEO</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              La garantie d'une performance continue. Nous assurons la pérennité, la sécurité et la visibilité de votre investissement digital.
            </p>
            <ul className="flex flex-col gap-3 mt-4">
              {['Sécurité proactive et protection anti-intrusion', 'Sauvegardes automatisées et redondantes', 'Mises à jour techniques invisibles pour vos utilisateurs', 'Optimisation continue du référencement naturel (SEO)', 'Suivi des performances et rapports détaillés', 'Accompagnement prioritaire et évolutions sur-mesure'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80">
                  <span className="text-[#1DB954] font-bold mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="text-[#1DB954] font-medium mt-4 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
              Sécuriser mon site web →
            </Link>
          </div>
          <div className="order-1 md:order-2 relative aspect-square rounded-3xl border-[0.75px] border-white/10 p-2 md:p-3">
            <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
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
              L'Excellence en <span className="text-gradient">4 Étapes</span>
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
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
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
          </div>
        </div>
      </section>

      {/* Pourquoi un site professionnel ? */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">VOTRE AVANTAGE DIGITAL</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            L'Impact d'une <span className="text-gradient">Présence Premium</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mt-4">
            Dans un monde hyper-connecté, votre site est souvent le premier point de contact avec vos futurs clients. Il ne doit laisser aucune place au doute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: <ShieldCheck size={24} />, title: 'Crédibilité immédiate', desc: 'Un design soigné rassure instantanément et justifie votre positionnement haut de gamme.' },
            { icon: <TrendingUp size={24} />, title: 'Acquisition en continu', desc: 'Un site optimisé travaille pour vous 24h/24, 7j/7, générant des opportunités même quand vous dormez.' },
            { icon: <Target size={24} />, title: 'Avantage concurrentiel', desc: 'Démarquez-vous instantanément sur votre marché avec une image de marque forte et mémorable.' },
            { icon: <Zap size={24} />, title: 'Rentabilité mesurable', desc: 'Transformez votre trafic en opportunités commerciales concrètes grâce à des parcours de conversion optimisés.' },
          ].map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3"
            >
              <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
              <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-10 shadow-sm group">
                <div className="w-14 h-14 rounded-xl bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954] group-hover:scale-110 transition-transform duration-300">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">{pillar.title}</h3>
                <p className="text-white/60 text-lg leading-relaxed">{pillar.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-[660px] mx-auto relative group rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
          <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
          <div className="relative overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-10 md:p-14 flex flex-col items-center text-center gap-8">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1DB954]/10 to-[#00c2ff]/5 opacity-50"></div>
            
            {/* Laser lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#1DB954] to-transparent laser-pulse"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#00c2ff] to-transparent laser-pulse" style={{ animationDelay: '1s' }}></div>
            
            <div className="relative flex flex-col items-center text-center gap-8">
              <h2 className="font-display text-4xl md:text-5xl text-white">
                Concrétisons <span className="text-gradient">Votre Vision</span>
              </h2>
              <p className="text-white/60 text-lg">
                Confiez votre projet à des experts dédiés à votre réussite. Échangeons sur vos ambitions lors d'une consultation confidentielle.
              </p>
              <Link to="/contact" className="btn-primary text-xl px-10 py-4 w-full sm:w-auto">
                Planifier mon appel découverte
              </Link>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Audit offert</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Sur-mesure</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Sans engagement</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
