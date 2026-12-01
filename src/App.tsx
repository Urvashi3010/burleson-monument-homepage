import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HeritageCraftSection } from './components/HeritageCraftSection';
import { CollectionsSection } from './components/CollectionsSection';
import { GraniteShowcaseSection } from './components/GraniteShowcaseSection';
import { InspirationGallerySection } from './components/InspirationGallerySection';
import { Story1970Section } from './components/Story1970Section';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedReference, setSelectedReference] = useState('');

  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForInquiry = (referenceLabel: string) => {
    setSelectedReference(referenceLabel);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F2] text-[#242423]">
      <Navbar onNavigateConsultation={scrollToConsultation} />

      <main className="flex-1">
        <HeroSection onScheduleClick={scrollToConsultation} />
        <HeritageCraftSection />
        <CollectionsSection onSelectCollectionForInquiry={handleSelectForInquiry} />
        <GraniteShowcaseSection />
        <InspirationGallerySection onReferenceDesign={handleSelectForInquiry} />
        <Story1970Section />
        <TestimonialsSection />
        <ConsultationSection
          selectedReference={selectedReference}
          onClearReference={() => setSelectedReference('')}
        />
      </main>

      <Footer />
    </div>
  );
}
