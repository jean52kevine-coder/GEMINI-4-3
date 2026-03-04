import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Mail, MapPin, Clock, CheckCircle2, Globe, ShoppingCart, Wrench, Edit3 } from 'lucide-react';
import { RotatingText } from '../components/RotatingText';
import { GlowingEffect } from '../components/ui/glowing-effect';

export function Contact() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    prenom: '', nom: '', email: '', telephone: '',
    typeProjet: '', budget: '', delai: '', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const projectTypes = [
    { id: 'vitrine', icon: <Globe size={20} />, title: 'Site Vitrine', price: '497€' },
    { id: 'ecommerce', icon: <ShoppingCart size={20} />, title: 'Site E-commerce', price: '747€' },
    { id: 'maintenance', icon: <Wrench size={20} />, title: 'Maintenance', price: 'dès 39€/m' },
    { id: 'refonte', icon: <Edit3 size={20} />, title: 'Refonte', price: 'Sur devis' },
  ];

  const budgets = ['< 500€', '500–800€', '800–1500€', '1500€+', 'À définir'];
  const delays = ['Le plus tôt', '1 mois', '2–3 mois', 'Flexible'];

  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 text-center max-w-4xl mx-auto relative pb-24">
        <div className="pill-badge mb-6 flex items-center gap-2 mx-auto">
          <span className="w-2 h-2 rounded-full bg-[#1DB954] animate-pulse-point"></span>
          CONTACT
        </div>
        <h1 className="font-display text-5xl md:text-7xl text-white mb-8">
          Parlons de votre <br className="hidden md:block" />
          <RotatingText words={["projet", "avenir", "réussite"]} />
        </h1>
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          Réponse garantie sous 24h · Consultation 30 min offerte · Devis gratuit
        </p>
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#1DB954] to-transparent mx-auto mt-8 laser-pulse"></div>
      </section>

      {/* Main Content */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column - Info */}
          <div className="flex flex-col gap-6">
            <div className="relative h-full rounded-[1.25rem] border-[#1DB954]/20 p-2 md:rounded-[1.5rem] md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
              />
              <div className="relative flex h-full flex-col gap-4 overflow-hidden rounded-xl border-[0.75px] border-[#1DB954]/20 bg-[#1DB954]/10 p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#1DB954]/20 flex items-center justify-center text-[#1DB954]">
                  <Calendar size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">Consultation offerte</h3>
                <p className="text-white/70 leading-relaxed">
                  30 minutes pour définir ensemble votre projet, vos objectifs et la meilleure stratégie digitale à adopter.
                </p>
              </div>
            </div>

            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
              />
              <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-8 shadow-sm">
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">
                    <Mail size={20} />
                  </div>
                  <span>contact@altera.fr</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">
                    <MapPin size={20} />
                  </div>
                  <span>Saint-Dizier, France (remote)</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-lg bg-[#1DB954]/10 flex items-center justify-center text-[#1DB954]">
                    <Clock size={20} />
                  </div>
                  <span>Réponse sous 24h</span>
                </div>
              </div>
            </div>

            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
              />
              <div className="relative flex h-full flex-col gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-[#1a1a1a] p-8 shadow-sm">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#1DB954]/5 rounded-full blur-3xl"></div>
                <blockquote className="text-white/80 italic leading-relaxed relative z-10">
                  "Votre investissement est récupéré en moyenne en 4 à 6 mois grâce aux nouveaux clients générés."
                </blockquote>
                <div className="text-white/40 text-sm mt-2 relative z-10">
                  — Résultat moyen · clients ALTÉRA
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-2">
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 md:rounded-[1.5rem] md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
              />
              <div className="relative h-full w-full bg-[#1a1a1a] rounded-xl border-[0.75px] border-white/5 p-8 md:p-10 overflow-hidden">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center gap-6 py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-[#1DB954]/20 flex items-center justify-center text-[#1DB954] mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="font-display text-4xl text-white">Demande envoyée !</h2>
                  <p className="text-white/60 text-lg max-w-md leading-relaxed">
                    Merci {formData.prenom}. Nous avons bien reçu votre demande et vous recontacterons sous 24h.
                  </p>
                  <button onClick={() => window.location.reload()} className="btn-outline mt-8">
                    Retour à l'accueil
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Stepper Header */}
                  <div className="flex items-center justify-between mb-12 relative">
                    <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -z-10 -translate-y-1/2"></div>
                    <div className="absolute top-1/2 left-0 h-px bg-gradient-primary -z-10 -translate-y-1/2 transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
                    
                    {['Votre projet', 'Vos besoins', 'Confirmation'].map((label, i) => {
                      const stepNum = i + 1;
                      const isActive = step === stepNum;
                      const isPast = step > stepNum;
                      
                      return (
                        <div key={i} className="flex flex-col items-center gap-3 bg-[#121212] px-2">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                            isActive ? 'bg-gradient-primary text-white shadow-[0_0_15px_rgba(29,185,84,0.4)]' :
                            isPast ? 'bg-[#1DB954]/20 text-[#1DB954] border border-[#1DB954]/30' :
                            'bg-white/5 text-white/40 border border-white/10'
                          }`}>
                            {isPast ? <CheckCircle2 size={20} /> : stepNum}
                          </div>
                          <span className={`text-xs font-medium uppercase tracking-wider hidden sm:block ${
                            isActive ? 'text-white' : isPast ? 'text-[#1DB954]' : 'text-white/40'
                          }`}>
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                    <AnimatePresence mode="wait">
                      {/* STEP 1 */}
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col gap-8"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                              <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Prénom *</label>
                              <input
                                type="text"
                                required
                                value={formData.prenom}
                                onChange={e => setFormData({...formData, prenom: e.target.value})}
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#1DB954] transition-colors"
                              />
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Nom *</label>
                              <input
                                type="text"
                                required
                                value={formData.nom}
                                onChange={e => setFormData({...formData, nom: e.target.value})}
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#1DB954] transition-colors"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                              <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Email *</label>
                              <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#1DB954] transition-colors"
                              />
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Téléphone</label>
                              <input
                                type="tel"
                                value={formData.telephone}
                                onChange={e => setFormData({...formData, telephone: e.target.value})}
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#1DB954] transition-colors"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col gap-4">
                            <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Type de projet *</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {projectTypes.map(pt => (
                                <button
                                  key={pt.id}
                                  type="button"
                                  onClick={() => setFormData({...formData, typeProjet: pt.title})}
                                  className={`p-4 rounded-xl border flex items-center gap-4 transition-all duration-200 text-left ${
                                    formData.typeProjet === pt.title
                                      ? 'bg-[#1DB954]/10 border-[#1DB954]/60 shadow-[0_0_15px_rgba(29,185,84,0.15)]'
                                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                                  }`}
                                >
                                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                    formData.typeProjet === pt.title ? 'bg-[#1DB954] text-white' : 'bg-white/10 text-white/60'
                                  }`}>
                                    {pt.icon}
                                  </div>
                                  <div>
                                    <h4 className={`font-bold ${formData.typeProjet === pt.title ? 'text-white' : 'text-white/80'}`}>{pt.title}</h4>
                                    <p className={`text-sm ${formData.typeProjet === pt.title ? 'text-[#1DB954]' : 'text-white/50'}`}>{pt.price}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={handleNext}
                            disabled={!formData.prenom || !formData.nom || !formData.email || !formData.typeProjet}
                            className="btn-primary w-full mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Suivant →
                          </button>
                        </motion.div>
                      )}

                      {/* STEP 2 */}
                      {step === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col gap-8"
                        >
                          <div className="flex flex-col gap-4">
                            <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Budget approximatif</label>
                            <div className="flex flex-wrap gap-3">
                              {budgets.map(b => (
                                <button
                                  key={b}
                                  type="button"
                                  onClick={() => setFormData({...formData, budget: b})}
                                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                                    formData.budget === b
                                      ? 'bg-gradient-primary border-transparent text-white shadow-lg'
                                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                                  }`}
                                >
                                  {b}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-col gap-4">
                            <label className="text-white/70 text-sm font-medium uppercase tracking-wider">Délai souhaité</label>
                            <div className="flex flex-wrap gap-3">
                              {delays.map(d => (
                                <button
                                  key={d}
                                  type="button"
                                  onClick={() => setFormData({...formData, delai: d})}
                                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                                    formData.delai === d
                                      ? 'bg-gradient-primary border-transparent text-white shadow-lg'
                                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                                  }`}
                                >
                                  {d}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <label className="text-white/70 text-sm font-medium uppercase tracking-wider flex justify-between">
                              Décrivez votre projet *
                              <span className="text-white/40 normal-case">{formData.message.length}/500</span>
                            </label>
                            <textarea
                              required
                              maxLength={500}
                              rows={5}
                              value={formData.message}
                              onChange={e => setFormData({...formData, message: e.target.value})}
                              placeholder="Parlez-nous de votre activité et de vos objectifs..."
                              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#1DB954] transition-colors resize-none"
                            ></textarea>
                          </div>

                          <div className="flex gap-4 mt-4">
                            <button type="button" onClick={handleBack} className="btn-outline flex-1">
                              ← Retour
                            </button>
                            <button
                              type="button"
                              onClick={handleNext}
                              disabled={!formData.message}
                              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              Voir le résumé →
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 3 */}
                      {step === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col gap-8"
                        >
                          <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col gap-4">
                            <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-2">Récapitulatif</h3>
                            
                            <div className="grid grid-cols-[100px_1fr] gap-y-3 gap-x-4 text-sm">
                              <div className="text-white/50">Contact :</div>
                              <div className="text-white">{formData.prenom} {formData.nom} · {formData.email}</div>
                              
                              <div className="text-white/50">Projet :</div>
                              <div className="text-white font-medium">{formData.typeProjet}</div>
                              
                              <div className="text-white/50">Budget :</div>
                              <div className="text-white">{formData.budget || 'Non spécifié'}</div>
                              
                              <div className="text-white/50">Délai :</div>
                              <div className="text-white">{formData.delai || 'Non spécifié'}</div>
                              
                              <div className="text-white/50">Message :</div>
                              <div className="text-white/80 italic line-clamp-2">"{formData.message}"</div>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row justify-center gap-6 text-sm text-white/70">
                            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Réponse sous 24h</span>
                            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Devis gratuit</span>
                            <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#1DB954]" /> Sans engagement</span>
                          </div>

                          <div className="flex gap-4 mt-4">
                            <button type="button" onClick={handleBack} className="btn-outline flex-1">
                              ← Retour
                            </button>
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="btn-primary flex-[2] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(29,185,84,0.3)]"
                            >
                              {isSubmitting ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                              ) : (
                                <>Envoyer ma demande <CheckCircle2 size={20} /></>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
