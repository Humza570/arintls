import ClientsHero from '@/components/clients/ClientsHero';
import UniversityPartners from '@/components/clients/UniversityPartners';
import IndustriesWeSupport from '@/components/clients/IndustriesWeSupport';
import CTASection from '@/components/CTASection';

export const metadata = {
  title: 'Clients | ARINTLS',
  description: 'Trusted by leading universities, colleges, and education organisations to deliver student recruitment and market entry across South and Southeast Asia.',
};

export default function ClientsPage() {
  return (
    <main>
      <ClientsHero />
      <UniversityPartners />
      <IndustriesWeSupport />
      <CTASection />
    </main>
  );
}
