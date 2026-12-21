import ContactHero from '@/components/contact/ContactHero';
import ContactMain from '@/components/contact/ContactMain';
import ContactFAQ from '@/components/contact/ContactFAQ';

export const metadata = {
  title: 'Contact | ARINTLS',
  description: 'Get in touch with ARINTLS. Offices in Lahore and Karachi — ready to discuss your international education partnership.',
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactMain />
      <ContactFAQ />
    </main>
  );
}
