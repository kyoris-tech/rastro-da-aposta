import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { ADMIN_MODULES } from '../labels';
import { ModulesView } from './ModulesView';

describe('ModulesView', () => {
  it('lista todos os módulos do painel como títulos', () => {
    renderUi(<ModulesView />);
    for (const module of ADMIN_MODULES) {
      expect(screen.getByRole('heading', { name: module.title })).toBeInTheDocument();
    }
  });
});
