import { motion } from 'framer-motion';

const featureCards = [
  'Alerting',
  'Compliance Tracking',
  'Team Performance',
  'Portfolio Health',
  'Project Reporting',
  'Safety Assessment',
  'Forensic Schedule Analysis',
  'Risk Mitigation',
  'Financial Forecasts',
];

const testimonials = [
  {
    brand: 'ORR PARTNERS',
    quote:
      'Transparency is key to a successful project. ALTÉRA increases transparency for all key stakeholders.',
    author: 'B. Kerem Demirci | Orr Partners',
  },
  {
    brand: 'HARKINS',
    quote:
      'If you do not have the resources to build risk metrics from the ground up, ALTÉRA can be that easy button.',
    author: 'Patrick Hennessy | Harkins Builders',
  },
  {
    brand: 'RAND*',
    quote:
      'When you can shed light on what is not obvious in your data, you can protect your bottom line earlier.',
    author: 'David Childress | rand* Corp.',
  },
];

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && <p className="mb-3 text-[11px] tracking-[0.16em] text-white/45">{eyebrow}</p>}
      <h2 className="text-4xl font-semibold leading-tight text-white md:text-6xl">{title}</h2>
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-white/50">{subtitle}</p>}
    </div>
  );
}

export function Index() {
  return (
    <div className="px-4 pb-4 pt-24 md:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-[#5a64ff33] bg-[#05071c] shadow-[0_0_120px_rgba(66,76,213,.25)]">
        <section className="relative px-6 pb-16 pt-20 md:px-14 md:pt-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_center,rgba(120,130,255,.45),transparent_70%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-80 [background:repeating-linear-gradient(82deg,transparent,transparent_14px,rgba(0,194,255,.22)_15px,transparent_18px)]" />

          <SectionTitle
            title="The platform that makes construction data work for you"
            subtitle="Nous transformons la complexité en clarté avec une expérience premium, lisible et orientée décision."
          />
          <div className="mb-12 flex justify-center">
            <a href="/contact" className="rounded-lg border border-white/40 bg-[linear-gradient(180deg,#f7f9ff,#bec6dc)] px-16 py-3 font-semibold text-[#11142b] no-underline">
              Set up a Demo
            </a>
          </div>

          <div className="mx-auto max-w-5xl rounded-2xl border border-[#6d74ff2b] bg-[linear-gradient(180deg,#0a0d30,#070a22)] p-4 shadow-[0_0_90px_rgba(95,105,255,.25)] md:p-6">
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-3 h-6 w-28 rounded bg-white/10" />
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="mb-2 h-3 w-full rounded bg-white/10" />
                ))}
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-6 h-6 w-32 rounded bg-white/10" />
                <div className="space-y-3">
                  <div className="h-5 w-[85%] rounded bg-[linear-gradient(90deg,#2b3c8b,#35d8a0)]" />
                  <div className="h-5 w-[60%] rounded bg-white/15" />
                  <div className="h-5 w-[40%] rounded bg-white/10" />
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-6 h-6 w-24 rounded bg-white/10" />
                <div className="h-32 rounded bg-[radial-gradient(circle_at_30%_20%,rgba(0,194,255,.3),transparent_45%),linear-gradient(180deg,rgba(120,130,255,.24),transparent)]" />
              </div>
            </div>
          </div>

          <div className="mt-10 text-center text-xs tracking-[0.16em] text-white/35">SUPPORTED BY OUR STRATEGIC PARTNERS</div>
          <div className="mt-5 grid grid-cols-2 gap-3 opacity-65 md:grid-cols-6">
            {['HARKINS', 'NTI', 'EMBARC', 'DAVIS', 'PARK ELEAZER', 'HC'].map((p) => (
              <div key={p} className="rounded-lg border border-white/10 bg-white/[0.02] py-3 text-center text-sm text-white/55">
                {p}
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 md:px-14">
          <SectionTitle
            title="What can ALTÉRA do for you?"
            subtitle="Des modules lisibles et actionnables, pensés pour améliorer la performance opérationnelle."
          />
          <div className="grid gap-3 md:grid-cols-6">
            {featureCards.map((card, i) => (
              <motion.div
                key={card}
                whileHover={{ y: -4, borderColor: 'rgba(0,194,255,0.45)' }}
                className={`rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(112,122,255,.22),rgba(255,255,255,.03))] p-5 ${i % 3 === 2 ? 'md:col-span-2' : 'md:col-span-2'}`}
              >
                <div className="mb-10 h-24 rounded-xl bg-[radial-gradient(circle_at_center,rgba(120,130,255,.35),transparent_65%)]" />
                <h3 className="text-2xl font-medium text-white/90">{card}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 md:px-14">
          <SectionTitle
            eyebrow="OUR SOLUTIONS BY CUSTOMER"
            title="See what ALTÉRA is already doing for the industry"
          />
          <div className="mx-auto flex max-w-xl items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2">
            {['Developer', 'Owner', 'Subcontractor', 'Property'].map((t, i) => (
              <button key={t} className={`rounded-lg px-4 py-2 text-sm ${i === 0 ? 'bg-[radial-gradient(circle,#3654ff,#1d2148)] text-white' : 'text-white/60'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <a href="/services" className="rounded-lg border border-white/15 bg-white/[0.03] px-14 py-3 text-white no-underline">
              Learn more
            </a>
          </div>
        </section>

        <section className="px-6 py-20 md:px-14">
          <div className="mx-auto max-w-4xl">
            <div className="relative mx-auto h-[340px] w-[340px] rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(0,194,255,.15),transparent_65%)]">
              <div className="absolute inset-8 rounded-full border border-[#65cfff7a] shadow-[0_0_45px_rgba(84,214,255,.4)]" />
              <div className="absolute inset-12 rounded-full border border-[#1DB95466]" />
            </div>
            {['Innovation', 'Empowerment', 'Clarity', 'Interconnectivity', 'Futurism'].map((label, i) => (
              <span key={label} className="inline-flex rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-white/80" style={{ margin: i % 2 === 0 ? '12px 20px' : '12px 60px' }}>
                {label}
              </span>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 md:px-14">
          <SectionTitle
            title="What makes ALTÉRA different?"
            subtitle="Nous venons du terrain, pas des dashboards génériques."
          />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[linear-gradient(160deg,rgba(128,138,255,.35),rgba(255,255,255,.02))] p-8">
              <h3 className="mb-4 text-4xl font-semibold text-white">A Partner, Not Just a Platform</h3>
              <p className="text-white/60">Une solution externalisée, sur-mesure, orientée résultats concrets.</p>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-3xl text-white">Industry-smart analytics</h3>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-3xl text-white">Faster access to answers</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:px-14">
          <SectionTitle title="How ALTÉRA makes an impact" subtitle="Cas clients réels de décideurs qui utilisent la plateforme au quotidien." />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <article key={t.brand} className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(99,109,255,.18),rgba(255,255,255,.02))] p-6">
                <p className="mb-6 text-2xl font-semibold text-white/90">{t.brand}</p>
                <p className="mb-8 text-lg text-white/75">“{t.quote}”</p>
                <p className="text-sm text-white/50">{t.author}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative px-6 pb-24 pt-8 md:px-14">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#626dff42] bg-[linear-gradient(180deg,#13163f,#090b24)] p-8 text-center shadow-[0_0_90px_rgba(88,102,255,.3)] md:p-14">
            <h3 className="text-5xl font-semibold text-white">Ready to see ALTÉRA in action?</h3>
            <p className="mt-4 text-white/60">The right insights at the right time. Let&apos;s build smarter — together.</p>
            <a href="/contact" className="mt-8 inline-flex rounded-lg border border-white/40 bg-[linear-gradient(180deg,#f7f9ff,#bec6dc)] px-16 py-3 font-semibold text-[#11142b] no-underline">
              Set up a Demo
            </a>
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-[radial-gradient(circle_at_center,rgba(0,194,255,.35),transparent_60%)]" />
        </section>
      </div>
    </div>
  );
}
