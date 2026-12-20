import type { Metadata } from 'next';
import { TrackingView } from '@/features/tracking/components/TrackingView';
import { TRACKING_VIEW_LABELS } from '@/features/tracking/labels';

export const metadata: Metadata = { title: TRACKING_VIEW_LABELS.loginTitle };

export default function Page() {
  return <TrackingView />;
}
