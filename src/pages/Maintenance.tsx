import { Link } from 'react-router-dom';
import { Shield, Gauge, Wrench } from 'lucide-react';
import { BlurFade } from '../components/ui/blur-fade';
import { BorderBeam } from '../components/ui/border-beam';

const plans = [
  { name: 'Essentiel', price: '39€/mois', icon: Wrench },
  { name: 'Croissance', price: '79€/mois', icon: Gauge, featured: true },
  { name: 'Performance', price: '129€/mois', icon: Shield },
];

export function Maintenance() {
  return (
    <div className="pt-28 px-6 pb-24">
      <section className="max-w-4xl mx-auto text-center">
        <BlurFade inView>
          <span className="pill-badge mb-6">MAINTENANCE & SEO</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white">Votre site reste rapide, sûr et visible.</h1>
          <p className="mt-6 text-slate-400 text-lg">Nous pilotons la partie technique pendant que vous développez votre activité.</p>
        </BlurFade>
      </section>

      <section className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div key={plan.name}><BlurFade delay={index * 0.1} inView>
            <div className="relative rounded-2xl border border-[#1E1E3A] bg-[#0F0F20] p-8 overflow-hidden">
              {plan.featured && <BorderBeam size={200} duration={6} colorFrom="#7B5CF0" colorTo="#06B6D4" borderWidth={1.2} />}
              <plan.icon className="text-[#7B5CF0]" size={28} />
              <h3 className="mt-4 text-2xl font-bold text-white">{plan.name}</h3>
              <p className="mt-2 text-[#06B6D4] font-semibold">{plan.price}</p>
              {plan.featured && <span className="mt-4 inline-block rounded-full border border-[#7B5CF0]/40 bg-[#7B5CF0]/20 px-3 py-1 text-xs tracking-widest text-[#c4b5fd]">RECOMMANDÉ</span>}
            </div>
          </BlurFade></div>
        ))}
      </section>

      <div className="mt-12 text-center">
        <Link to="/contact" className="btn-primary">Demander un audit</Link>
      </div>
    </div>
  );
}
