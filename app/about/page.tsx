import AboutHero from '@/components/about/AboutHero';
import MissionVision from '@/components/about/MissionVision';
import OurStory from '@/components/about/OurStory';
import OurValues from '@/components/about/OurValues';
import LeadershipTeam from '@/components/about/LeadershipTeam';
import OfficePresence from '@/components/about/OfficePresence';
import CTASection from '@/components/CTASection';

export const metadata = {
  title: 'About Us | ARINTLS',
  description:
    'ARINTLS empowers universities, colleges, educational organisations, and recruitment partners to expand internationally through strategic student recruitment, market development, and institutional partnerships across South and Southeast Asia.',
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <MissionVision />
      <OurStory />
      <OurValues />
      <LeadershipTeam />
      <OfficePresence />
      <CTASection />
    </main>
  );
}
