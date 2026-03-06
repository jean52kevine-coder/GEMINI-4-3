import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import NumberTicker from '../components/ui/number-ticker';
import { AnimatedGradientText } from '../components/ui/animated-gradient-text';
import { BlurFade } from '../components/ui/blur-fade';
import { BorderBeam } from '../components/ui/border-beam';

export function SiteVitrine() {
  return (
    <div className="pt-28 px-6 pb-24">
      <section className="max-w-4xl mx-auto text-center">
        <BlurFade inView>
          <span className="pill-badge mb-6">SITE VITRINE</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white">L'offre <AnimatedGradientText><span className="text-gradient">497€</span></AnimatedGradientText> qui lance votre présence premium.</h1>
          <p className="mt-6 text-slate-400 text-lg">Un site professionnel prêt à convertir vos visiteurs en demandes de devis.</p>
        </BlurFade>
      </section>

      <section className="max-w-5xl mx-auto mt-16">
        <BlurFade inView>
          <div className="relative rounded-3xl border border-[#1E1E3A] bg-[#0F0F20] p-10 overflow-hidden">
            <BorderBeam size={220} duration={7} colorFrom="#7B5CF0" colorTo="#06B6D4" borderWidth={1.2} />
            <div className="flex items-end justify-between gap-6 border-b border-[#1E1E3A] pb-6">
              <div>
                <h2 className="text-3xl font-bold text-white">Pack Site Vitrine</h2>
                <p className="text-slate-400 mt-1">Conçu pour PME, artisans et indépendants.</p>
              </div>
              <div className="text-5xl font-black text-[#7B5CF0]"><NumberTicker value={497} />€</div>
            </div>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {['Design sur-mesure', 'Jusqu’à 5 pages', 'SEO local optimisé', 'Formulaire de contact', 'Responsive complet', 'SSL + analytics'].map((item) => (
                <p key={item} className="flex items-center gap-2 text-slate-300"><CheckCircle2 size={18} className="text-[#06B6D4]" />{item}</p>
              ))}
            </div>
            <Link to="/contact" className="mt-8 inline-block btn-primary">Démarrer mon projet</Link>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
