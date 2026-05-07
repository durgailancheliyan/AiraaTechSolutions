import Header from '@/components/header';
import HeroSection from '@/components/hero';
import AboutSection from '@/components/about';
import ServicesSection from '@/components/services';
import WhyChooseUsSection from '@/components/why-choose-us';
import WorkProcessSection from '@/components/work-process';
import PortfolioSection from '@/components/portfolio';
import TestimonialsSection from '@/components/testimonials';
import FAQSection from '@/components/faq';
import ContactSection from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* Add top padding for fixed header */}
      <div className="pt-20">
        <section id="home">
          <HeroSection />
        </section>

        <section id="about">
          <AboutSection />
        </section>

        <section id="services">
          <ServicesSection />
        </section>

        <WhyChooseUsSection />

        <WorkProcessSection />

        <section id="portfolio">
          <PortfolioSection />
        </section>

        <TestimonialsSection />

        <FAQSection />

        <section id="contact">
          <ContactSection />
        </section>

        <Footer />
      </div>
    </main>
  );
}
