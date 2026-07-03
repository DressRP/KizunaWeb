import { Hero } from '../components/Hero';
import { DashboardCards } from '../components/DashboardCards';
import { Stats } from '../components/Stats';
import { HowItWorks } from '../components/HowItWorks';
import { Benefits } from '../components/Benefits';
import { MapSection } from '../components/MapSection';
import { DashboardPreview } from '../components/DashboardPreview';
import { Community } from '../components/Community';
import { CTA } from '../components/CTA';

export const Home = () => {
  return (
    <>
      <Hero />
      <DashboardCards />
      <Stats />
      <HowItWorks />
      <Benefits />
      <MapSection />
      <DashboardPreview />
      <Community />
      <CTA />
    </>
  );
};
