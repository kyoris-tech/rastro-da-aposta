import { buttonClasses } from '@rastro/ui';
import { AuthShell } from './AuthShell';
import { ActivationForm } from './ActivationForm';
import { FormMessage } from './FormMessage';
import type { ActivationLookup } from '../activation.server';
import { ACTIVATION_LABELS } from '../labels';

export interface ActivationViewProps {
  lookup: ActivationLookup;
}

function groupSecret(secret: string): string {
  return secret.match(/.{1,4}/g)?.join(' ') ?? secret;
}

export function ActivationView({ lookup }: ActivationViewProps) {
  if (lookup.kind !== 'ready') {
    return (
      <AuthShell title={ACTIVATION_LABELS.title} lead="">
        <FormMessage tone="error">
          {lookup.kind === 'invalid' ? ACTIVATION_LABELS.invalidLink : ACTIVATION_LABELS.loadFailed}
        </FormMessage>
      </AuthShell>
    );
  }
  const { activation } = lookup;

  return (
    <AuthShell
      title={ACTIVATION_LABELS.title}
      lead={ACTIVATION_LABELS.lead(activation.displayName)}
      wide
    >
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
        <section className="flex flex-col gap-2.5">
          <p className="m-0 text-sm">
            {ACTIVATION_LABELS.username}:{' '}
            <strong className="font-mono">{activation.username}</strong>
          </p>
          <p className="m-0 hidden text-sm text-muted sm:block">{ACTIVATION_LABELS.stepOne}</p>
          <p className="m-0 text-sm text-muted sm:hidden">{ACTIVATION_LABELS.stepOneMobile}</p>
          <div
            role="img"
            aria-label={ACTIVATION_LABELS.qrAlt}
            className="mx-auto hidden w-36 rounded-xl bg-white p-1.5 sm:block [&_svg]:h-auto [&_svg]:w-full"
            dangerouslySetInnerHTML={{ __html: activation.qrSvg }}
          />
          <a
            href={activation.otpauthUri}
            className={buttonClasses({ size: 'xs', className: 'w-full sm:hidden' })}
          >
            {ACTIVATION_LABELS.openApp}
          </a>
          <p className="m-0 text-xs text-muted">{ACTIVATION_LABELS.manual}</p>
          <code className="rounded-md bg-surface-2 px-3 py-1.5 text-center font-mono text-xs tracking-wide break-all select-all">
            {groupSecret(activation.secret)}
          </code>
        </section>
        <section className="flex flex-col gap-2.5">
          <p className="m-0 text-sm text-muted">{ACTIVATION_LABELS.stepTwo}</p>
          <ActivationForm token={activation.token} username={activation.username} />
        </section>
      </div>
    </AuthShell>
  );
}
