import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { AdminReportStats } from '@rastro/contracts';
import { ADMIN } from '@/test/fixtures';
import { renderUi } from '@/test/render-ui';
import { delta, niceMax } from '../lib/format';
import { DashboardView } from './DashboardView';

const STATS: AdminReportStats = {
  days: 7,
  generatedAt: '2026-12-19T21:00:00.000Z',
  totals: {
    all: 40,
    period: 12,
    previousPeriod: 8,
    today: 3,
    awaitingReview: 5,
    withSubmission: 3,
  },
  daily: ['13', '14', '15', '16', '17', '18', '19'].map((day, index) => ({
    date: `2026-12-${day}`,
    count: index,
  })),
  byStatus: [{ key: 'READY_FOR_REVIEW', label: 'READY_FOR_REVIEW', count: 12 }],
  byCategory: [{ key: 'divulgacao-perfil', label: 'Divulgação por perfil', count: 9 }],
  byPlatform: [{ key: 'INSTAGRAM', label: 'INSTAGRAM', count: 7 }],
  byFormat: [{ key: 'STORY', label: 'STORY', count: 4 }],
  submissions: [{ destination: 'Fala.BR', filed: 3, answered: 1, withProtocol: 2 }],
  topProfiles: [{ platform: 'INSTAGRAM', handle: 'perfil.exemplo', count: 4 }],
  topPromoCodes: [{ code: 'EXEMPLO50', count: 2 }],
};

describe('DashboardView', () => {
  it('mostra os números do período, gráficos e envios aos órgãos', () => {
    renderUi(<DashboardView admin={ADMIN} stats={STATS} />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Painel de denúncias' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Recebidas em 7 dias')).toBeInTheDocument();
    expect(screen.getByText('+50% sobre os 7 dias anteriores')).toBeInTheDocument();
    expect(screen.getByText('25% das recebidas no período')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '7 dias' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('table', { name: 'Tabela de denúncias por dia' })).toBeInTheDocument();

    const submissions = screen.getByRole('region', { name: 'Envios aos órgãos' });
    expect(within(submissions).getByRole('rowheader', { name: 'Fala.BR' })).toBeInTheDocument();
    expect(within(submissions).getByText('Aguardando revisão')).toBeInTheDocument();

    expect(screen.getByText('Instagram')).toBeInTheDocument();
    expect(screen.getByText('Story')).toBeInTheDocument();
    expect(screen.getByText('@perfil.exemplo · Instagram')).toBeInTheDocument();
  });
});

describe('formatos do painel', () => {
  it('calcula variação e teto do eixo', () => {
    expect(delta(12, 8)).toEqual({ kind: 'up', pct: 50 });
    expect(delta(0, 0)).toEqual({ kind: 'flat' });
    expect(delta(3, 0)).toEqual({ kind: 'new' });
    expect(niceMax(3)).toBe(3);
    expect(niceMax(37)).toBe(50);
  });
});
