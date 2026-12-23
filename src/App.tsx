
import AboutSection from '@/components/AboutSection';
import AdvantagesSection from '@/components/AdvantagesSection';
import ContactSection from '@/components/ContactSection';
import FAQSection from '@/components/FAQSection';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import Footer from '@/components/Footer';
import GallerySection from '@/components/GallerySection';
import HeroSection from '@/components/HeroSection';
import Navbar from '@/components/Navbar';
import ProcessSection from '@/components/ProcessSection';
import ServiceAreaSection from '@/components/ServiceAreaSection';
import ServiceCardsSection from '@/components/ServiceCardsSection';
import ServicePriceSection from '@/components/ServicePriceSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BrandMarquee from '@/components/BrandMarquee';
import Preloader from '@/components/Preloader';

export default function App() {
  return (
    <>
      <Preloader />

      <div className="min-h-screen bg-ivory overflow-x-hidden">
        <Navbar />

        <main>
          <HeroSection />

          <BrandMarquee />

          <AboutSection />

          <ServicesSection />

          {/* Card detail layanan */}
          <ServiceCardsSection />

          {/* Mengapa Harus Memilih Kami */}
          <AdvantagesSection />

          {/* Tabel daftar harga lama, tetap dipertahankan */}
          <ServicePriceSection />

          <ProcessSection />

          <GallerySection />

          <ServiceAreaSection />

          <TestimonialsSection />

          <FAQSection />

          <ContactSection />
        </main>

        <Footer />

        <FloatingWhatsAppButton />
      </div>
    </>
  );
}
