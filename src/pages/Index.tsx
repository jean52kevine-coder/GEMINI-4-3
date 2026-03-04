import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, ShoppingCart, Wrench, MessageCircle, Palette, Zap, Rocket, CheckCircle2, Star } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { ContainerScroll } from '../components/ui/container-scroll-animation';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function Index() {

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col items-center justify-center text-center px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-8 max-w-4xl"
        >
          <div className="pill-badge flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1DB954] animate-pulse-point"></span>
            AGENCE WEB PREMIUM
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-[110px] leading-[0.9] text-white">
            Le site web des
            <br />
            <RotatingText words={['artisans', 'commerçants', 'restaurants', 'PME locales', 'indépendants']} />
          </h1>

          <div className="w-14 h-0.5 bg-gradient-primary rounded-full my-2"></div>

          <p className="text-white/55 text-lg md:text-xl max-w-2xl leading-relaxed">
            Nous créons des sites professionnels qui attirent des clients. Design sur-mesure, livraison en 14 jours, résultats concrets.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto text-lg">
              Démarrer mon projet →
            </Link>
            <Link to="/tarifs" className="btn-outline w-full sm:w-auto text-lg">
              Voir les tarifs
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Container Scroll Animation */}
      <div className="flex flex-col overflow-hidden -mt-20">
        <ContainerScroll
          titleComponent={
            <></>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=3840&auto=format&fit=crop"
            alt="hero"
            className="mx-auto rounded-2xl object-cover h-full object-left-top w-full"
            draggable={false}
          />
        </ContainerScroll>
      </div>

      {/* Marquee */}
      <div className="border-y border-white/10 bg-[#1a1a1a]/50 overflow-hidden py-4 flex whitespace-nowrap">
        <div className="animate-marquee flex items-center gap-8">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Site E-commerce</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Maintenance & SEO</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Design Premium</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Référencement Local</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Livraison 14 jours</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Mobile First</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">SSL Inclus</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Support Dédié</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">PME & Artisans</span>
              <span className="text-[#1DB954]">•</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">Site Vitrine</span>
              <span className="text-[#1DB954]">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { value: '50+', label: 'Sites livrés' },
            { value: '14j', label: 'Délai moyen' },
            { value: '98%', label: 'Clients satisfaits' },
            { value: '497€', label: 'À partir de' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-2"
            >
              <span className="font-display text-5xl md:text-6xl text-gradient">{stat.value}</span>
              <span className="text-white/55 font-medium">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">NOS SERVICES</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Ce que nous créons <span className="text-gradient">pour vous</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
              <div className="w-12 h-12 rounded-xl bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Site Vitrine</h3>
                <p className="font-display text-2xl text-gradient">497€</p>
              </div>
              <p className="text-white/60 leading-relaxed">
                Présentez votre activité avec un site professionnel, rapide et optimisé pour Google.
              </p>
              <ul className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/10">
                {['Design sur-mesure', 'Jusqu\'à 5 pages', 'Optimisation SEO', 'Formulaire de contact'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-[#1DB954]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/vitrine" className="text-[#1DB954] font-medium mt-6 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
                En savoir plus →
              </Link>
            </div>
          </motion.div>

          {/* E-commerce */}
          <motion.div
            whileHover={{ y: -4 }}
            className="relative h-full rounded-[1.25rem] border-[#1DB954]/50 p-2 md:rounded-[1.5rem] md:p-3 shadow-[0_0_30px_rgba(29,185,84,0.1)]"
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
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-gradient-primary text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full z-10">
                BEST SELLER
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">
                <ShoppingCart size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Site E-commerce</h3>
                <p className="font-display text-2xl text-gradient">747€</p>
              </div>
              <p className="text-white/60 leading-relaxed">
                Vendez vos produits en ligne 24/7 avec une boutique performante et sécurisée.
              </p>
              <ul className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/10">
                {['Catalogue produits', 'Paiement sécurisé', 'Gestion des stocks', 'Dashboard admin'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-[#1DB954]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/ecommerce" className="text-[#1DB954] font-medium mt-6 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
                En savoir plus →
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
              <div className="w-12 h-12 rounded-xl bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">
                <Wrench size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Maintenance & SEO</h3>
                <p className="font-display text-2xl text-gradient">dès 39€/mois</p>
              </div>
              <p className="text-white/60 leading-relaxed">
                Dormez sur vos deux oreilles. On s'occupe des mises à jour, de la sécurité et du SEO.
              </p>
              <ul className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/10">
                {['Sauvegardes auto', 'Mises à jour sécurité', 'Rapport mensuel SEO', 'Support prioritaire'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <CheckCircle2 size={18} className="text-[#1DB954]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/services/maintenance" className="text-[#1DB954] font-medium mt-6 flex items-center gap-2 hover:text-[#1ed760] transition-colors">
                En savoir plus →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 max-w-7xl mx-auto bg-[#1a1a1a]/30 rounded-[40px] border border-white/5">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">NOTRE PROCESSUS</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Votre site en <span className="text-gradient">4 étapes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { num: '01', day: 'Jour 1', icon: <MessageCircle size={24} />, title: 'Découverte', desc: 'On échange sur vos besoins, votre cible et vos objectifs.' },
            { num: '02', day: 'Jours 2-5', icon: <Palette size={24} />, title: 'Maquette', desc: 'Création du design sur-mesure validé ensemble.' },
            { num: '03', day: 'Jours 5-12', icon: <Zap size={24} />, title: 'Développement', desc: 'Intégration technique, responsive et optimisation SEO.' },
            { num: '04', day: 'Jours 12-14', icon: <Rocket size={24} />, title: 'Lancement', desc: 'Mise en ligne, tests finaux et formation.' },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-5 relative"
            >
              <div className="font-display text-6xl text-gradient opacity-20 absolute -top-6 -left-2 z-0">{step.num}</div>
              <div className="flex items-center gap-3 z-10">
                <div className="pill-badge bg-[#1DB954]/20 border-[#1DB954]/40 text-[#1DB954]">{step.day}</div>
                <div className="text-white/80">{step.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-white z-10">{step.title}</h3>
              <p className="text-white/55 leading-relaxed z-10">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Distinctions */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">CE QUI NOUS DISTINGUE</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Pourquoi choisir <span className="text-gradient">ALTÉRA</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: '⚡', title: 'Livraison rapide', desc: 'Votre site en ligne en 14 jours chrono, sans compromis sur la qualité.' },
            { icon: '💎', title: 'Prix fixes', desc: 'Pas de mauvaises surprises. Nos devis sont clairs et définitifs.' },
            { icon: '📈', title: 'ROI mesurable', desc: 'Des sites conçus pour convertir vos visiteurs en clients.' },
            { icon: '⭐', title: 'Support dédié', desc: 'Une équipe réactive à votre écoute, même après le lancement.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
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
              <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-6 shadow-sm md:p-6">
                <div className="relative flex flex-1 flex-col justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="pt-0.5 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-white/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">TARIFS</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Des prix clairs. <span className="text-gradient">Zéro surprise.</span>
          </h2>
        </div>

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

      {/* Testimonials */}
      <section className="py-24 overflow-hidden">
        <div className="flex flex-col items-center text-center mb-16 gap-4 px-6">
          <div className="pill-badge">TÉMOIGNAGES</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Ce qu'en disent <span className="text-gradient">nos clients</span>
          </h2>
        </div>

        <div className="flex whitespace-nowrap overflow-hidden py-8">
          <div className="animate-testi flex items-center gap-6 px-3">
            {[
              { name: 'Sophie Martin', role: 'Directrice, Agence Immo SM', text: 'Livraison en 12 jours comme promis. Site parfait, je recommande à 100%.' },
              { name: 'Jean-Laurent Morel', role: 'Artisan Menuisier', text: 'Je ne suis pas informaticien, ils ont tout géré. Maintenant j\'ai un site pro.' },
              { name: 'Camille Rousseau', role: 'Gérante, Boulangerie du Centre', text: 'Référencement Google explosé. 3× plus d\'appels. Investissement ultra rentable.' },
              { name: 'Alexandre Chen', role: 'Fondateur, Chen Consulting', text: 'La maintenance vaut son prix. Site rapide, sécurisé, SEO meilleur chaque mois.' },
              { name: 'Marie Dupont', role: 'Fondatrice, Studio Floral Paris', text: 'ALTÉRA a transformé notre présence en ligne. Les demandes ont triplé en 3 mois.' },
              { name: 'Thomas Bernard', role: 'Gérant, TechSolutions Lyon', text: 'Notre e-commerce génère 40% de notre CA. Professionnalisme exemplaire.' },
            ].map((testi, i) => (
              <div key={i} className="relative w-[400px] flex-shrink-0 rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                />
                <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-8 shadow-sm whitespace-normal">
                  <div className="flex gap-1 text-[#1DB954]">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-white/80 text-lg italic leading-relaxed flex-grow">"{testi.text}"</p>
                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
                    <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testi.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-white font-bold">{testi.name}</h4>
                      <p className="text-white/50 text-sm">{testi.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
             {/* Duplicate for seamless loop */}
             {[
              { name: 'Sophie Martin', role: 'Directrice, Agence Immo SM', text: 'Livraison en 12 jours comme promis. Site parfait, je recommande à 100%.' },
              { name: 'Jean-Laurent Morel', role: 'Artisan Menuisier', text: 'Je ne suis pas informaticien, ils ont tout géré. Maintenant j\'ai un site pro.' },
              { name: 'Camille Rousseau', role: 'Gérante, Boulangerie du Centre', text: 'Référencement Google explosé. 3× plus d\'appels. Investissement ultra rentable.' },
              { name: 'Alexandre Chen', role: 'Fondateur, Chen Consulting', text: 'La maintenance vaut son prix. Site rapide, sécurisé, SEO meilleur chaque mois.' },
              { name: 'Marie Dupont', role: 'Fondatrice, Studio Floral Paris', text: 'ALTÉRA a transformé notre présence en ligne. Les demandes ont triplé en 3 mois.' },
              { name: 'Thomas Bernard', role: 'Gérant, TechSolutions Lyon', text: 'Notre e-commerce génère 40% de notre CA. Professionnalisme exemplaire.' },
            ].map((testi, i) => (
              <div key={`dup-${i}`} className="relative w-[400px] flex-shrink-0 rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                />
                <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-8 shadow-sm whitespace-normal">
                  <div className="flex gap-1 text-[#1DB954]">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-white/80 text-lg italic leading-relaxed flex-grow">"{testi.text}"</p>
                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
                    <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {testi.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-white font-bold">{testi.name}</h4>
                      <p className="text-white/50 text-sm">{testi.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-[660px] mx-auto relative group rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
          <GlowingEffect
            spread={40}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.01}
            borderWidth={3}
          />
          <div className="relative overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-10 md:p-14 flex flex-col items-center text-center gap-8">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1DB954]/10 to-[#00c2ff]/5 opacity-50"></div>
            
            {/* Laser lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#1DB954] to-transparent laser-pulse"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#00c2ff] to-transparent laser-pulse" style={{ animationDelay: '1s' }}></div>
            
            <div className="relative flex flex-col items-center text-center gap-8">
              <h2 className="font-display text-4xl md:text-5xl text-white">
                Prêt à lancer <span className="text-gradient">votre projet ?</span>
              </h2>
              <p className="text-white/60 text-lg">
                Contactez-nous aujourd'hui pour une consultation gratuite de 30 minutes. Sans engagement.
              </p>
              <Link to="/contact" className="btn-primary text-xl px-10 py-4 w-full sm:w-auto">
                Demander mon devis gratuit
              </Link>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Réponse sous 24h</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Prix fixes</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> 100% sur-mesure</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
