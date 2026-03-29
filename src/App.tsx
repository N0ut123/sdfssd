/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import HeroSection from './components/HeroSection';
import TruthSection from './components/TruthSection';
import SecretSection from './components/SecretSection';
import PracticeSection from './components/PracticeSection';
import WorkshopSection from './components/WorkshopSection';
import IncludedSection from './components/IncludedSection';
import CompetitionSection from './components/CompetitionSection';
import MarqueeSection from './components/MarqueeSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import FooterSection from './components/FooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0410] text-white selection:bg-purple-500/30">
      <HeroSection />
      <TruthSection />
      <SecretSection />
      <PracticeSection />
      <WorkshopSection />
      <IncludedSection />
      <CompetitionSection />
      <MarqueeSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}
