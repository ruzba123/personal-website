import { useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExplorationsSection } from './components/ExplorationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const contactNameInputRef = useRef<HTMLInputElement>(null);

  const handleContactClick = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      contactNameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#FFF5F8] text-[#1C1518] flex flex-col">
      <Navbar onContactClick={handleContactClick} />
      <main className="flex-1">
        <Hero onContactClick={handleContactClick} />
        <AboutSection />
        <ExplorationsSection />
        <ContactSection nameInputRef={contactNameInputRef} />
      </main>
      <Footer />
    </div>
  );
}
