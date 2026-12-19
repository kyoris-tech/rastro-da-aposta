import { memo } from 'react';
import { Card } from '@rastro/ui';
import type { AdminModule } from '../types';

export interface ModuleCardProps {
  module: AdminModule;
}

function ModuleCardComponent({ module }: ModuleCardProps) {
  return (
    <Card className="h-full">
      <h2 className="m-0 font-display text-lg font-semibold">{module.title}</h2>
      <p className="mt-2 mb-0 text-muted">{module.text}</p>
    </Card>
  );
}

export const ModuleCard = memo(ModuleCardComponent);
