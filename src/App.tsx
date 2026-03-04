import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Index } from './pages/Index';
import { Services } from './pages/Services';
import { Tarifs } from './pages/Tarifs';
import { PourquoiUnSite } from './pages/PourquoiUnSite';
import { Contact } from './pages/Contact';
import { SiteVitrine } from './pages/SiteVitrine';
import { SiteEcommerce } from './pages/SiteEcommerce';
import { Maintenance } from './pages/Maintenance';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/vitrine" element={<SiteVitrine />} />
            <Route path="/services/ecommerce" element={<SiteEcommerce />} />
            <Route path="/services/maintenance" element={<Maintenance />} />
            <Route path="/tarifs" element={<Tarifs />} />
            <Route path="/pourquoi-un-site" element={<PourquoiUnSite />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
