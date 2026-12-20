import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthShell } from '@/features/auth/components/AuthShell';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { LOGIN_LABELS } from '@/features/auth/labels';
import { getCurrentAdmin } from '@/features/auth/session.server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: LOGIN_LABELS.title };

export default async function LoginPage({ searchParams }: PageProps<'/entrar'>) {
  if (await getCurrentAdmin()) {
    redirect('/');
  }
  const params = await searchParams;
  const notice = params.ativado
    ? LOGIN_LABELS.activated
    : params.sessao
      ? LOGIN_LABELS.expired
      : null;
  return (
    <AuthShell title={LOGIN_LABELS.title} lead={LOGIN_LABELS.lead}>
      <LoginForm notice={notice} />
    </AuthShell>
  );
}
