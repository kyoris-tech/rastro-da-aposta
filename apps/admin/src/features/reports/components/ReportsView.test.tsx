import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { AdminReportListResponse } from '@rastro/contracts';
import { renderUi } from '@/test/render-ui';
import { ReportDetailView } from './ReportDetailView';
import { ReportsView } from './ReportsView';

const REPORT_ID = '0b6f2a52-6f0e-4a3e-9a51-4b2a9f6f1c11';

const RESULT: AdminReportListResponse = {
  page: 1,
  pageSize: 20,
  total: 1,
  data: [
    {
      id: REPORT_ID,
      status: 'READY_FOR_REVIEW',
      categoryName: 'Divulgação por perfil',
      profile: { platform: 'INSTAGRAM', handle: 'perfil.exemplo', url: null },
      linkCount: 2,
      promoCodeCount: 1,
      createdAt: '2026-12-19T12:00:00.000Z',
      updatedAt: '2026-12-19T12:05:00.000Z',
    },
  ],
};

describe('ReportsView', () => {
  it('lista cada denúncia com categoria, perfil e situação', () => {
    renderUi(<ReportsView result={RESULT} />);
    const row = screen.getAllByRole('row')[1];
    expect(row).toBeDefined();
    const cells = within(row as HTMLElement);
    expect(cells.getByText('Divulgação por perfil')).toBeInTheDocument();
    expect(cells.getByText('@perfil.exemplo')).toBeInTheDocument();
    expect(cells.getByText('Aguardando revisão')).toBeInTheDocument();
    expect(cells.getByRole('link', { name: '19/12/2026, 09:00' })).toHaveAttribute(
      'href',
      `/denuncias/${REPORT_ID}`,
    );
    expect(screen.getByText('1 denúncia')).toBeInTheDocument();
  });

  it('marca o filtro ativo e mostra estado vazio', () => {
    renderUi(<ReportsView result={{ ...RESULT, total: 0, data: [] }} status="SPAM" />);
    expect(screen.getByRole('link', { name: 'Spam' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Nenhuma denúncia por aqui ainda.')).toBeInTheDocument();
  });
});

describe('ReportDetailView', () => {
  it('mostra perfil, links e códigos da denúncia', () => {
    renderUi(
      <ReportDetailView
        report={{
          id: REPORT_ID,
          status: 'READY_FOR_REVIEW',
          category: { slug: 'divulgacao-perfil', name: 'Divulgação por perfil' },
          profile: { platform: 'TIKTOK', handle: 'perfil.exemplo', url: null },
          links: ['https://casa-exemplo.bet/?ref=abc'],
          promoCodes: [],
          createdAt: '2026-12-19T12:00:00.000Z',
          updatedAt: '2026-12-19T12:05:00.000Z',
        }}
      />,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: 'Divulgação por perfil' }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Perfil' })).getByText('@perfil.exemplo · TikTok'),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Links divulgados' })).getByText(
        'https://casa-exemplo.bet/?ref=abc',
      ),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Códigos promocionais' })).getByText(
        'Nenhum informado',
      ),
    ).toBeInTheDocument();
  });
});
