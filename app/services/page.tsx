import ServicesHero from '@/components/services/ServicesHero';
import OurServices from '@/components/services/OurServices';
import WhyChooseUs from '@/components/services/WhyChooseUs';
import HowWeWork from '@/components/services/HowWeWork';
import CTASection from '@/components/CTASection';

export const metadata = {
  title: 'Services | ARINTLS',
  description: 'International student recruitment, market development, institutional partnerships, in-country representation, international marketing, and strategic consultancy — delivered across South and Southeast Asia.',
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <OurServices />
      <WhyChooseUs />
      <HowWeWork />
      <CTASection />
    </main>
  );
}
