import type { CSSProperties } from 'react';
import { ADMIN_MODULES } from '../labels';
import { AdminHeader } from './AdminHeader';
import { ModuleCard } from './ModuleCard';

export function ModulesView() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <AdminHeader />
      <ul className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_MODULES.map((module, index) => (
          <li
            key={module.title}
            className="stagger animate-fade-up"
            style={{ '--stagger': index } as CSSProperties}
          >
            <ModuleCard module={module} />
          </li>
        ))}
      </ul>
    </main>
  );
}
