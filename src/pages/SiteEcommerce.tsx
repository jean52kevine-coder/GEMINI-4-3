import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import NumberTicker from '../components/ui/number-ticker';
import { Spotlight } from '../components/ui/spotlight';
import { AnimatedGradientText } from '../components/ui/animated-gradient-text';
import { BlurFade } from '../components/ui/blur-fade';
import { BorderBeam } from '../components/ui/border-beam';

export function SiteEcommerce() {
  return (
    <div className="pt-28 px-6 pb-24 relative overflow-hidden">
      <Spotlight className="-top-40 left-0" fill="#06B6D4" />
      <section className="max-w-4xl mx-auto text-center relative z-10">
        <BlurFade inView>
          <span className="pill-badge mb-6">SITE E-COMMERCE</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white">Un <AnimatedGradientText><span className="text-gradient">Business</span></AnimatedGradientText> en ligne qui vend 24/7.</h1>
          <p className="mt-6 text-slate-400 text-lg">Une boutique performante, sécurisée et pilotable simplement.</p>
        </BlurFade>
      </section>

      <section className="max-w-5xl mx-auto mt-16 relative z-10">
        <BlurFade inView>
          <div className="relative rounded-3xl border border-[#1E1E3A] bg-[#0F0F20] p-10 overflow-hidden">
            <BorderBeam size={220} duration={7} colorFrom="#06B6D4" colorTo="#7B5CF0" borderWidth={1.2} />
            <div className="flex items-end justify-between gap-6 border-b border-[#1E1E3A] pb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Pack E-commerce</h2>
                <p className="text-slate-400 mt-1">Prêt pour vos premières ventes dès le lancement.</p>
              </div>
              <div className="text-5xl font-black text-[#06B6D4]"><NumberTicker value={747} />€</div>
            </div>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {['Catalogue produits', 'Paiement sécurisé', 'Dashboard admin', 'SEO avancé', 'Responsive complet', 'Formation incluse'].map((item) => (
                <p key={item} className="flex items-center gap-2 text-slate-300"><CheckCircle2 size={18} className="text-[#7B5CF0]" />{item}</p>
              ))}
            </div>
            <Link to="/contact" className="mt-8 inline-block btn-primary">Lancer ma boutique</Link>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
