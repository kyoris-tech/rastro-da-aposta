import type { CSSProperties } from 'react';
import type { AdminProfile } from '@rastro/contracts';
import { Eyebrow } from '@rastro/ui';
import { ADMIN_MODULES, HUB_LABELS } from '../labels';
import { AdminShell } from '@/components/layout/AdminShell';
import { CompactModuleCard, FeatureModuleCard } from './ModuleCard';

export interface ModulesViewProps {
  admin: AdminProfile;
  waitingReview?: number | null;
}

function staggered(index: number): CSSProperties {
  return { '--stagger': index } as CSSProperties;
}

export function ModulesView({ admin, waitingReview = null }: ModulesViewProps) {
  const modules = ADMIN_MODULES.filter(
    (module) => !module.roles || module.roles.includes(admin.role),
  );
  const available = modules.filter((module) => module.href);
  const soon = modules.filter((module) => !module.href);

  return (
    <AdminShell admin={admin} mainClassName="scroll-area gap-6">
      <h1 className="sr-only">{HUB_LABELS.title}</h1>

      <section aria-labelledby="modulos-disponiveis">
        <Eyebrow tone="primary" className="mb-2" id="modulos-disponiveis">
          {HUB_LABELS.availableTitle}
        </Eyebrow>
        <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {available.map((module, index) => (
            <li
              key={module.title}
              className="stagger min-w-0 animate-fade-up"
              style={staggered(index)}
            >
              <FeatureModuleCard
                module={module}
                highlight={
                  module.href === '/denuncias' && waitingReview
                    ? HUB_LABELS.waiting(waitingReview)
                    : null
                }
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="modulos-em-breve">
        <Eyebrow className="mb-2" id="modulos-em-breve">
          {HUB_LABELS.soonTitle}
        </Eyebrow>
        <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3 lg:grid-cols-5">
          {soon.map((module, index) => (
            <li
              key={module.title}
              className="stagger min-w-0 animate-fade-up"
              style={staggered(available.length + index)}
            >
              <CompactModuleCard module={module} />
            </li>
          ))}
        </ul>
      </section>
    </AdminShell>
  );
}
