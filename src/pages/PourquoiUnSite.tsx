import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Eye, Trophy, TrendingUp, Smartphone } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function PourquoiUnSite() {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <div className="pill-badge mb-6">VOTRE AVANTAGE DIGITAL</div>
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          Pourquoi votre entreprise a <br className="hidden md:block" />
          <RotatingText words={["besoin d'un site ?", "besoin de visibilité ?", "besoin de clients ?"]} />
        </h1>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Les chiffres parlent d'eux-mêmes. Ne laissez pas votre concurrence prendre l'avantage.
        </p>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-y border-white/10 bg-[#1a1a1a]/30">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 lg:divide-x divide-white/10">
          {[
            { value: '81%', label: 'des consommateurs recherchent en ligne avant d\'acheter' },
            { value: '46%', label: 'des recherches Google sont locales' },
            { value: '75%', label: 'jugent la crédibilité sur le design du site' },
            { value: '90%', label: 'des interactions commencent sur mobile' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-4 px-8"
            >
              <span className="font-display text-6xl md:text-[68px] text-gradient">{stat.value}</span>
              <span className="text-white/50 text-sm font-medium uppercase tracking-wider leading-relaxed">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <div className="pill-badge">LES 4 PILIERS</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Les raisons <span className="text-[#1DB954]">essentielles</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: <Eye size={24} />, title: 'Visibilité Absolue', desc: 'Soyez trouvé par vos clients potentiels 24h/24 sur Google et les réseaux.' },
            { icon: <Trophy size={24} />, title: 'Crédibilité Instantanée', desc: 'Un site professionnel inspire confiance et démarque votre activité de la concurrence.' },
            { icon: <TrendingUp size={24} />, title: 'Croissance Organique', desc: 'Générez des leads qualifiés sans dépendre uniquement de la publicité payante.' },
            { icon: <Smartphone size={24} />, title: 'Expérience Mobile-First', desc: 'Offrez une navigation parfaite sur tous les appareils pour ne perdre aucun visiteur.' },
          ].map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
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

      {/* Quote & CTA */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center flex flex-col items-center gap-12">
        <blockquote className="font-display text-3xl md:text-5xl text-white/80 leading-tight">
          "Un site internet n'est pas une dépense, c'est un <span className="text-gradient">investissement</span> dans la croissance de votre entreprise."
        </blockquote>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 mt-8">
          <Link to="/contact" className="btn-primary text-xl px-10 py-4 w-full sm:w-auto shadow-[0_0_30px_rgba(29,185,84,0.3)]">
            Démarrer mon projet →
          </Link>
          <Link to="/tarifs" className="btn-outline text-xl px-10 py-4 w-full sm:w-auto">
            Voir les tarifs
          </Link>
        </div>
      </section>
    </div>
  );
}
