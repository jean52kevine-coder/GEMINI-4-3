import { Link } from 'react-router-dom';
import { Globe, ShoppingCart, Wrench } from 'lucide-react';
import { Spotlight } from '../components/ui/spotlight';
import { BlurFade } from '../components/ui/blur-fade';
import { BorderBeam } from '../components/ui/border-beam';

const services = [
  { icon: Globe, title: 'Site Vitrine', desc: 'Présence premium orientée crédibilité et génération de leads.', href: '/services/vitrine' },
  { icon: ShoppingCart, title: 'Site E-commerce', desc: 'Boutique en ligne performante pensée pour augmenter vos ventes.', href: '/services/ecommerce' },
  { icon: Wrench, title: 'Maintenance & SEO', desc: 'Suivi mensuel, sécurité, optimisation et croissance continue.', href: '/services/maintenance' },
];

export function Services() {
  return (
    <div className="pt-28">
      <section className="relative px-6 pb-20 text-center overflow-hidden">
        <Spotlight className="-top-40 left-1/2 -translate-x-1/2" fill="#7B5CF0" />
        <BlurFade inView>
          <div className="max-w-4xl mx-auto relative z-10">
            <span className="pill-badge mb-6">NOS SERVICES</span>
            <h1 className="text-5xl md:text-7xl font-bold text-white">L'Excellence Digitale au service de votre croissance.</h1>
            <p className="mt-6 text-slate-400 text-lg">Des offres claires, orientées performance et conçues pour les PME ambitieuses.</p>
          </div>
        </BlurFade>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={service.title}><BlurFade delay={0.1 + index * 0.1} inView>
            <div className="relative rounded-2xl border border-[#1E1E3A] bg-[#0F0F20] p-8 overflow-hidden group hover:-translate-y-1 transition-transform">
              <BorderBeam size={180} duration={6} colorFrom="#7B5CF0" colorTo="#06B6D4" borderWidth={1} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              <service.icon className="text-[#7B5CF0]" size={32} />
              <h2 className="mt-6 text-2xl font-bold text-white">{service.title}</h2>
              <p className="mt-3 text-slate-400">{service.desc}</p>
              <Link className="mt-6 inline-block text-[#06B6D4] font-semibold" to={service.href}>Découvrir →</Link>
            </div>
          </BlurFade></div>
        ))}
      </section>
    </div>
  );
}
