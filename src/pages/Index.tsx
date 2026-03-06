import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Spotlight } from '../components/ui/spotlight';
import { SparklesCore } from '../components/ui/sparkles';
import { AnimatedGradientText } from '../components/ui/animated-gradient-text';
import Marquee from '../components/ui/marquee';
import NumberTicker from '../components/ui/number-ticker';
import { InfiniteMovingCards } from '../components/ui/infinite-moving-cards';
import { BlurFade } from '../components/ui/blur-fade';
import { BorderBeam } from '../components/ui/border-beam';

const skills = [
  { label: 'Web Design', icon: '🎨' },
  { label: 'Développement', icon: '⚡' },
  { label: 'SEO Local', icon: '📍' },
  { label: 'E-commerce', icon: '🛒' },
  { label: 'Maintenance', icon: '🔧' },
  { label: 'Branding', icon: '✨' },
  { label: 'Performance', icon: '🚀' },
  { label: 'Sécurité SSL', icon: '🔒' },
];

const stats = [
  { value: 97, suffix: '%', label: 'Clients satisfaits', color: '#7B5CF0' },
  { value: 48, suffix: 'h', label: 'Délai moyen', color: '#06B6D4' },
  { value: 120, suffix: '+', label: 'Projets livrés', color: '#7B5CF0' },
  { value: 40, suffix: '%', label: 'Hausse des conversions', color: '#06B6D4' },
];

const testimonials = [
  { quote: "L'équipe d'ALTÉRA a su capturer l'essence de notre marque.", name: 'Jean-Laurent M.', title: 'Directeur, Cabinet L&M Paris' },
  { quote: 'Un professionnalisme rare et des délais respectés.', name: 'Sophie C.', title: 'Fondatrice, Atelier Maison Lyon' },
  { quote: 'Notre boutique en ligne génère 3x plus de commandes.', name: 'Mehdi R.', title: 'CEO, Maison Florale Bordeaux' },
  { quote: 'SEO local bluffant, résultats en moins d’un mois.', name: 'Claire T.', title: 'Gérante, Brasserie du Port Nantes' },
];

function WhyCard({ title, desc }: { title: string; desc: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1E1E3A] bg-[#0F0F20] p-8" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {hovered && <BorderBeam size={200} duration={6} colorFrom="#7B5CF0" colorTo="#06B6D4" borderWidth={1} />}
      <h3 className="text-2xl font-bold text-white">{title}</h3>
      <p className="mt-3 text-slate-400">{desc}</p>
    </div>
  );
}

export function Index() {
  return (
    <div className="pt-24">
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 overflow-hidden text-center">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#7B5CF0" />
        <Spotlight className="bottom-0 right-0" fill="#06B6D4" />
        <div className="relative z-10 max-w-5xl">
          <BlurFade inView>
            <span className="pill-badge mb-8">AGENCE WEB PREMIUM</span>
          </BlurFade>
          <BlurFade delay={0.1} inView>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[0.95]">
              Votre présence en ligne,{' '}
              <AnimatedGradientText>
                <span className="bg-gradient-to-r from-[#7B5CF0] to-[#06B6D4] bg-clip-text text-transparent">repensée.</span>
              </AnimatedGradientText>
            </h1>
          </BlurFade>
          <BlurFade delay={0.2} inView>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mt-8">Le design web premium pour les PME françaises ambitieuses.</p>
          </BlurFade>

          <BlurFade delay={0.3} inView>
            <div className="relative inline-block mt-10">
              <SparklesCore className="absolute -inset-4" particleColor="#7B5CF0" />
              <Link to="/contact" className="relative z-10 btn-primary px-10 py-4 text-lg">Démarrer mon projet</Link>
            </div>
          </BlurFade>
        </div>
      </section>

      <div className="border-y border-[#1E1E3A] bg-[#0D0D1A]/60 py-4 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:30s]">
          {skills.map((skill) => (
            <div key={skill.label} className="mx-8 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-slate-400">
              <span>{skill.icon}</span>
              <span>{skill.label}</span>
              <span className="ml-4 text-[#7B5CF0]">•</span>
            </div>
          ))}
        </Marquee>
      </div>

      <section className="py-24 px-6 bg-[#0D0D1A] border-y border-[#1E1E3A]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={stat.label}><BlurFade delay={0.1 + index * 0.1} inView>
              <div className="flex flex-col items-center gap-3">
                <div className="text-5xl md:text-6xl font-black" style={{ color: stat.color }}>
                  <NumberTicker value={stat.value} />
                  <span>{stat.suffix}</span>
                </div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            </BlurFade></div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <BlurFade inView>
          <div className="mb-16 text-center">
            <h2 className="text-[#7B5CF0] text-sm font-bold tracking-[0.3em] uppercase mb-4">Pourquoi ALTÉRA ?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-100">L'excellence à chaque étape</h3>
          </div>
        </BlurFade>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: 'Design premium', desc: 'Une image de marque forte et cohérente dès le premier regard.' },
            { title: 'Tech rapide', desc: 'Des performances optimisées pour le SEO et la conversion.' },
            { title: 'Accompagnement', desc: 'Un partenaire réactif qui comprend vos enjeux business.' },
            { title: 'Résultats', desc: 'Des parcours conçus pour générer des demandes qualifiées.' },
          ].map((card, i) => (
            <div key={card.title}><BlurFade delay={0.1 + i * 0.08} inView>
              <WhyCard title={card.title} desc={card.desc} />
            </BlurFade></div>
          ))}
        </div>
      </section>

      <section className="py-24 overflow-hidden bg-[#07070F] border-t border-[#1E1E3A]">
        <BlurFade inView>
          <div className="text-center mb-12 px-6">
            <p className="text-[#06B6D4] text-sm font-bold tracking-[0.3em] uppercase mb-4">Témoignages</p>
            <h2 className="text-4xl font-bold text-slate-100">Ce que disent nos clients</h2>
          </div>
        </BlurFade>
        <InfiniteMovingCards items={testimonials} className="py-4" />
      </section>

      <section className="py-24 px-6">
        <BlurFade inView>
          <div className="max-w-4xl mx-auto rounded-3xl border border-[#1E1E3A] bg-[#0F0F20] p-10 text-center relative overflow-hidden">
            <SparklesCore className="absolute inset-0" particleColor="#06B6D4" />
            <h2 className="relative text-4xl font-bold text-white">Prêt à transformer votre présence digitale ?</h2>
            <p className="relative mt-4 text-slate-400">Audit offert, accompagnement sur-mesure, sans engagement.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#7B5CF0]" />Audit offert</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#7B5CF0]" />Roadmap claire</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#7B5CF0]" />Livraison rapide</span>
            </div>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
