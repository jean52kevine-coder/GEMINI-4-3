import { Link } from 'react-router-dom';

const columns = [
  {
    title: 'PLATFORM',
    links: [
      { to: '/pourquoi-un-site', label: 'What is ALTÉRA?' },
      { to: '/', label: 'What can ALTÉRA do?' },
      { to: '/', label: 'How ALTÉRA is different?' },
      { to: '/contact', label: 'Set up a Demo' },
    ],
  },
  {
    title: 'SOLUTIONS',
    links: [
      { to: '/services/vitrine', label: 'Site Vitrine' },
      { to: '/services/ecommerce', label: 'Site E-commerce' },
      { to: '/services/maintenance', label: 'Maintenance' },
      { to: '/services', label: 'Tous les services' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { to: '/pourquoi-un-site', label: 'Mission' },
      { to: '/contact', label: 'Contact us' },
      { to: '/tarifs', label: 'Pricing' },
    ],
  },
  {
    title: 'RESOURCES',
    links: [
      { to: '/tarifs', label: 'FAQ' },
      { to: '/services', label: 'Press' },
      { to: '/contact', label: 'Terms & policies' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 px-4 pb-6 md:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#5c66ff33] bg-[#080a21]/95 px-5 py-8 shadow-[0_0_80px_rgba(84,95,255,.2)] md:px-8">
        <div className="mb-8 flex items-center gap-2 text-white">
          <div className="h-6 w-6 rounded-md bg-[linear-gradient(140deg,#1DB954,#00c2ff)]" />
          <span className="font-semibold">ALTÉRA</span>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
          {columns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h4 className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-white/35">{col.title}</h4>
              <div className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <Link key={l.label} to={l.to} className="text-sm text-white/70 no-underline hover:text-white">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <h4 className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-white/35">CONTACT</h4>
            <p className="text-sm text-white/70">contact@altera.fr</p>
            <p className="mt-2 text-sm text-white/50">+33 6 00 00 00 00</p>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-4 text-xs text-white/35">© {new Date().getFullYear()} ALTÉRA</div>
      </div>
    </footer>
  );
}
