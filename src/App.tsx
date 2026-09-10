import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HistorySection } from './components/HistorySection';
import { WorkshopSection } from './components/WorkshopSection';
import { CategoryGrid } from './components/CategoryGrid';
import { WatchSection } from './components/WatchSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <HistorySection />
        <WorkshopSection />
        <CategoryGrid />
        <WatchSection />
        <BenefitsSection />
        <ContactSection />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}

export default App;
