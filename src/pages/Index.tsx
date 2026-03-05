import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NumberTicker } from '../components/ui/NumberTicker';
import { BorderBeam } from '../components/ui/BorderBeam';
import { GradientText, SectionPill } from '../components/ui/shared';

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return { ref, inView };
}

function Sparkle({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
      transition={{ duration: 1.4, repeat: Infinity, repeatDelay: Math.random() * 3 + 1 }}
      style={{ position: 'absolute', width: 4, height: 4, borderRadius: '50%', background: '#1DB954', boxShadow: '0 0 6px #1DB954', ...style }}
    />
  );
}

function SparklesContainer({ children }: { children: React.ReactNode }) {
  const sparklePositions = [
    { top: '-8px', left: '10%' },
    { top: '-12px', right: '20%' },
    { bottom: '-8px', left: '30%' },
    { top: '50%', left: '-10px' },
    { top: '20%', right: '-8px' },
    { bottom: '20%', right: '15%' },
  ];
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      {sparklePositions.map((pos, i) => (
        <Sparkle key={i} style={pos} />
      ))}
      {children}
    </span>
  );
}

const MOTS = ['artisans', 'commerçants', 'restaurants', 'PME locales', 'indépendants'];

function HeroSection() {
  const [motIndex, setMotIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setMotIndex((i) => (i + 1) % MOTS.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'clamp(100px,14vh,140px) clamp(16px,4vw,64px) 0',
        position: 'relative',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', borderRadius: 999, border: '1px solid rgba(29,185,84,0.45)', background: 'rgba(29,185,84,0.10)', fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.60)', marginBottom: 28 }}
      >
        <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 6, height: 6, borderRadius: '50%', background: '#1DB954', flexShrink: 0 }} />
        Agence Web Premium
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(52px, 9vw, 118px)', lineHeight: 0.95, color: '#FFFFFF', margin: 0 }}
      >
        Le site web des
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(52px, 9vw, 118px)', lineHeight: 1, height: 'clamp(56px, 9.5vw, 124px)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={MOTS[motIndex]}
            initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -50, filter: 'blur(8px)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'linear-gradient(135deg, #1DB954, #00c2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}
          >
            <SparklesContainer>{MOTS[motIndex]}</SparklesContainer>
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.6 }} style={{ width: 52, height: 2, borderRadius: 2, background: 'linear-gradient(135deg, #1DB954, #00c2ff)', margin: '16px auto 26px' }} />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        style={{ fontSize: 'clamp(14px, 1.5vw, 17px)', color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, maxWidth: 500, margin: '0 auto 44px' }}
      >
        Nous créons des sites professionnels qui attirent des clients. Design sur-mesure, livraison en 14 jours, résultats concrets.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
        <a
          href="/contact"
          style={{ position: 'relative', overflow: 'hidden', padding: '14px 32px', borderRadius: 10, background: 'linear-gradient(135deg, #1DB954, #00c2ff)', color: '#fff', fontWeight: 600, fontSize: 15, textDecoration: 'none', boxShadow: '0 4px 22px rgba(29,185,84,0.42)', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'transform 200ms, box-shadow 200ms' }}
        >
          <motion.div animate={{ x: ['-100%', '200%'] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: 'linear' }} style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)', pointerEvents: 'none' }} />
          Démarrer mon projet →
        </a>
        <a href="/tarifs" style={{ padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 500, border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', transition: 'all 200ms' }}>
          Voir les tarifs
        </a>
      </motion.div>

      <MarqueePremium />
    </section>
  );
}

function MarqueePremium() {
  const items = ['Site E-commerce', 'Maintenance & SEO', 'Design Premium', 'Référencement Local', 'Livraison 14 jours', 'Mobile First', 'SSL Inclus', 'Support Dédié', 'PME & Artisans', 'Site Vitrine'];

  return (
    <div style={{ width: '100%', marginTop: 72, borderTop: '1px solid rgba(255,255,255,0.08)', padding: '14px 0', overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)' }}>
      <div style={{ display: 'flex', width: 'max-content', animation: 'marqueeScroll 28s linear infinite' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 20, padding: '0 20px' }}>
            <span style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.28)', whiteSpace: 'nowrap' }}>{item}</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(29,185,84,0.60)', flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  );
}

function StatsSection() {
  const stats = [
    { value: 50, suffix: '+', label: 'Sites livrés' },
    { value: 14, suffix: 'j', label: 'Délai moyen' },
    { value: 98, suffix: '%', label: 'Clients satisfaits' },
    { value: 497, suffix: '€', label: 'À partir de' },
  ];
  const { ref, inView } = useInView(0.2);

  return (
    <section ref={ref} style={{ padding: 'clamp(48px,6vw,72px) clamp(16px,4vw,64px)' }}>
      <div className="grid grid-cols-1 md:grid-cols-4" style={{ maxWidth: 1100, margin: '0 auto', gap: 12 }}>
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '26px 22px', textAlign: 'center', cursor: 'default', transition: 'border-color 250ms, transform 250ms, box-shadow 250ms' }}
            whileHover={{ borderColor: 'rgba(29,185,84,0.30)', y: -3, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
          >
            <span style={{ display: 'block', fontFamily: 'Barlow, sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(36px,4vw,52px)', background: 'linear-gradient(135deg, #1DB954, #00c2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 5 }}>
              <NumberTicker value={stat.value} suffix={stat.suffix} />
            </span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { ref, inView } = useInView(0.1);
  const services = [
    { id: 'vitrine', icon: '🌐', tag: 'POPULAIRE', prix: '497€', titre: 'Site Vitrine', desc: 'Présentez votre activité avec un site professionnel qui convertit les visiteurs en clients.', features: ['Design sur-mesure', '1 à 5 pages', 'SEO optimisé', 'Formulaire de contact', 'Hébergement 1 an'], featured: false },
    { id: 'ecommerce', icon: '🛒', tag: 'BEST SELLER', prix: '747€', titre: 'Site E-commerce', desc: "Vendez en ligne 24h/24 avec une boutique complète et un parcours d'achat optimisé.", features: ['Produits illimités', 'Paiement Stripe/PayPal', 'Gestion stocks', 'Dashboard admin', 'Formation incluse'], featured: true },
    { id: 'maintenance', icon: '🔧', tag: 'RÉCURRENT', prix: 'dès 39€/mois', titre: 'Maintenance & SEO', desc: 'Votre site toujours sécurisé, rapide et visible sur Google. Sans effort de votre part.', features: ['Sécurité & pare-feu', 'Sauvegardes hebdo', 'Monitoring 24/7', 'SEO continu', '1 modif/mois'], featured: false },
  ];

  return (
    <section ref={ref} style={{ padding: 'clamp(60px,8vw,100px) clamp(16px,4vw,64px)' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: 52 }}>
        <SectionPill label="NOS SERVICES" />
        <h2 style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(26px,3.5vw,44px)', color: '#fff', margin: '12px 0 0' }}>
          Ce que nous créons <GradientText>pour vous</GradientText>
        </h2>
        <div style={{ width: 52, height: 2, background: 'linear-gradient(135deg,#1DB954,#00c2ff)', borderRadius: 2, margin: '14px auto' }} />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3" style={{ maxWidth: 1100, margin: '0 auto', gap: 16, alignItems: 'start' }}>
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHoveredId(s.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{ position: 'relative', overflow: 'hidden', background: s.featured ? 'rgba(29,185,84,0.06)' : 'rgba(255,255,255,0.03)', border: s.featured ? '1px solid rgba(29,185,84,0.55)' : hoveredId === s.id ? '1px solid rgba(29,185,84,0.30)' : '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '28px 24px', boxShadow: s.featured ? '0 0 56px rgba(29,185,84,0.18)' : 'none', transition: 'border-color 250ms, transform 250ms, box-shadow 250ms', transform: hoveredId === s.id ? 'translateY(-4px)' : 'none' }}
          >
            {hoveredId === s.id && <BorderBeam />}
            {s.featured && <div style={{ position: 'absolute', top: 0, right: 20, background: 'linear-gradient(135deg, #1DB954, #00c2ff)', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff', padding: '4px 12px', borderRadius: '0 0 8px 8px' }}>BEST SELLER</div>}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(29,185,84,0.10)', border: '1px solid rgba(29,185,84,0.20)', borderRadius: 999, padding: '3px 10px', fontSize: 9, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 16 }}>{s.tag}</div>
            <div style={{ width: 44, height: 44, borderRadius: 11, background: 'rgba(29,185,84,0.14)', border: '1px solid rgba(29,185,84,0.24)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 18 }}>{s.icon}</div>
            <div style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(22px,2.5vw,32px)', background: 'linear-gradient(135deg, #1DB954, #00c2ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 3 }}>{s.prix}</div>
            <h3 style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 800, fontSize: 17, color: '#fff', margin: '0 0 8px' }}>{s.titre}</h3>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.50)', lineHeight: 1.7, marginBottom: 18 }}>{s.desc}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 22px', display: 'flex', flexDirection: 'column', gap: 7 }}>
              {s.features.map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
                  <span style={{ color: '#4ade80', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <a href="/services" style={{ fontSize: 13, fontWeight: 600, color: '#1DB954', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              En savoir plus <span>→</span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [paused, setPaused] = useState(false);
  const temoignages = [
    { initiales: 'SM', gradient: 'linear-gradient(135deg,#1DB954,#00c2ff)', nom: 'Sophie Martin', role: 'Directrice, Agence Immo SM', citation: 'Livraison en 12 jours comme promis. Site parfait, je recommande à 100%.' },
    { initiales: 'JM', gradient: 'linear-gradient(135deg,#00c2ff,#10b981)', nom: 'Jean-Laurent Morel', role: 'Artisan Menuisier', citation: "Je ne suis pas informaticien, ils ont tout géré. Maintenant j'ai un site pro." },
    { initiales: 'CR', gradient: 'linear-gradient(135deg,#1DB954,#ec4899)', nom: 'Camille Rousseau', role: 'Gérante, Boulangerie du Centre', citation: "Référencement Google explosé. 3× plus d'appels. Investissement ultra rentable." },
    { initiales: 'AC', gradient: 'linear-gradient(135deg,#f59e0b,#1DB954)', nom: 'Alexandre Chen', role: 'Fondateur, Chen Consulting', citation: 'La maintenance vaut son prix. Site rapide, sécurisé, SEO meilleur chaque mois.' },
    { initiales: 'MD', gradient: 'linear-gradient(135deg,#ec4899,#1DB954)', nom: 'Marie Dupont', role: 'Fondatrice, Studio Floral Paris', citation: 'ALTÉRA a transformé notre présence en ligne. Les demandes ont triplé en 3 mois.' },
    { initiales: 'TB', gradient: 'linear-gradient(135deg,#10b981,#00c2ff)', nom: 'Thomas Bernard', role: 'Gérant, TechSolutions Lyon', citation: 'Notre e-commerce génère 40% de notre CA. Professionnalisme exemplaire.' },
  ];

  return (
    <section style={{ padding: 'clamp(60px,8vw,100px) 0' }}>
      <div style={{ textAlign: 'center', marginBottom: 40, padding: '0 clamp(16px,4vw,64px)' }}>
        <SectionPill label="ILS NOUS FONT CONFIANCE" />
        <h2 style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(26px,3.5vw,44px)', color: '#fff', margin: '12px 0 0' }}>
          Ce qu'en disent nos <GradientText>clients</GradientText>
        </h2>
      </div>

      <div style={{ overflow: 'hidden', maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div style={{ display: 'flex', gap: 14, width: 'max-content', animation: 'testiScroll 36s linear infinite', animationPlayState: paused ? 'paused' : 'running' }}>
          {[...temoignages, ...temoignages].map((t, i) => (
            <motion.div key={i} whileHover={{ y: -4, borderColor: 'rgba(29,185,84,0.35)' }} style={{ width: 280, flexShrink: 0, padding: '20px 18px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, transition: 'border-color 200ms' }}>
              <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>{Array(5).fill(null).map((_, j) => <span key={j} style={{ color: '#FBBF24', fontSize: 12 }}>★</span>)}</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.60)', lineHeight: 1.7, marginBottom: 14, fontStyle: 'italic' }}>"{t.citation}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: t.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{t.initiales}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{t.nom}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Index() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <TestimonialsSection />
    </div>
  );
}
