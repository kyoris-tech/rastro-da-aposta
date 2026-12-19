import { Container } from '@rastro/ui';
import { REPORT_LABELS } from '../labels';
import type { ReportCatalog } from '../types';
import { LegalRuleNotice } from './LegalRuleNotice';
import { RulePopover } from './RulePopover';
import { ReportUnavailable } from './ReportUnavailable';
import { ReportWizard } from './ReportWizard';

export interface ReportViewProps {
  catalog: ReportCatalog | null;
  initialCategory: string | null;
  turnstileSiteKey?: string | null;
}

export function ReportView({ catalog, initialCategory, turnstileSiteKey = null }: ReportViewProps) {
  const rule = catalog?.rule ?? null;

  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] bg-[radial-gradient(40%_70%_at_8%_0%,color-mix(in_oklab,var(--rastro-color-trail)_28%,transparent),transparent_70%),radial-gradient(35%_60%_at_95%_10%,color-mix(in_oklab,var(--rastro-color-trail-end)_22%,transparent),transparent_70%),radial-gradient(30%_50%_at_55%_0%,color-mix(in_oklab,var(--rastro-color-violet)_16%,transparent),transparent_70%)]"
      />
      <Container className="min-h-dvh pt-[72px] pb-6 md:pt-20 md:pb-10">
        <div className="grid gap-8 2xl:grid-cols-[minmax(0,1fr)_300px] 2xl:gap-12">
          <div className="min-w-0">
            <header className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-4">
              <h1 className="m-0 animate-fade-in font-mono text-xs font-medium whitespace-nowrap text-signal-strong uppercase sm:tracking-wide">
                {REPORT_LABELS.title}
              </h1>
              {rule ? <RulePopover rule={rule} className="ml-auto 2xl:hidden" /> : null}
            </header>
            {catalog ? (
              <ReportWizard
                catalog={catalog}
                initialCategory={initialCategory}
                turnstileSiteKey={turnstileSiteKey}
              />
            ) : (
              <ReportUnavailable />
            )}
          </div>
          {rule ? (
            <div className="hidden 2xl:sticky 2xl:top-28 2xl:block 2xl:self-start">
              <LegalRuleNotice rule={rule} />
            </div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}
