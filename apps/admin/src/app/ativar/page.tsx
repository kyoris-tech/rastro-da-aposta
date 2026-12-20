import type { Metadata } from 'next';
import { loadActivation } from '@/features/auth/activation.server';
import { ActivationView } from '@/features/auth/components/ActivationView';
import { ACTIVATION_LABELS } from '@/features/auth/labels';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: ACTIVATION_LABELS.title };

export default async function ActivationPage({ searchParams }: PageProps<'/ativar'>) {
  const { token } = await searchParams;
  return <ActivationView lookup={await loadActivation(Array.isArray(token) ? token[0] : token)} />;
}
