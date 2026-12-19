import { Categories } from './Categories';
import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';
import { JournalTeaser } from './JournalTeaser';
import { PrivacyPromise } from './PrivacyPromise';
import { TrackSection } from './TrackSection';

export function HomeView() {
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
