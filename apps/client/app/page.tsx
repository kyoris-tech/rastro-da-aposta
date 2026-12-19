import { Categories } from '@/components/home/categories';
import { Hero } from '@/components/home/hero';
import { HowItWorks } from '@/components/home/how-it-works';
import { JournalTeaser } from '@/components/home/journal-teaser';
import { PrivacyPromise } from '@/components/home/privacy-promise';
import { TrackSection } from '@/components/home/track-section';

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Categories />
      <PrivacyPromise />
      <TrackSection />
      <JournalTeaser />
    </>
  );
}
