import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { AdminReportListResponse } from '@rastro/contracts';
import { ADMIN } from '@/test/fixtures';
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
      protocol: 'RP-7K2M-9QXD',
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
    renderUi(<ReportsView admin={ADMIN} result={RESULT} params={{ page: 1, pageSize: 20 }} />);
    const row = screen.getAllByRole('row')[1];
    expect(row).toBeDefined();
    const cells = within(row as HTMLElement);
    expect(cells.getByText('Divulgação por perfil')).toBeInTheDocument();
    expect(cells.getByText('@perfil.exemplo')).toBeInTheDocument();
    expect(cells.getByText('Aguardando revisão')).toBeInTheDocument();
    expect(cells.getByText('RP-7K2M-9QXD')).toBeInTheDocument();
    expect(cells.getByRole('link', { name: '19/12/2026, 09:00' })).toHaveAttribute(
      'href',
      `/denuncias/${REPORT_ID}`,
    );
    expect(screen.getByText('1–1 de 1')).toBeInTheDocument();
  });

  it('pagina com números, mantém filtros e permite mudar o tamanho', () => {
    renderUi(
      <ReportsView
        admin={ADMIN}
        result={{ ...RESULT, total: 95, page: 3 }}
        params={{ page: 3, pageSize: 20, q: 'perfil' }}
      />,
    );
    const pages = screen.getByRole('navigation', { name: 'Páginas' });
    expect(within(pages).getByRole('link', { name: 'Página 3' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(pages).getByRole('link', { name: 'Página 5' })).toHaveAttribute(
      'href',
      '/denuncias?q=perfil&page=5',
    );
    expect(screen.getByText('41–60 de 95')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '50 por página' })).toHaveAttribute(
      'href',
      '/denuncias?q=perfil&tamanho=50',
    );
    expect(screen.getByRole('searchbox', { name: /Buscar por protocolo/ })).toHaveValue('perfil');
  });

  it('marca o filtro ativo e mostra estado vazio', () => {
    renderUi(
      <ReportsView
        admin={ADMIN}
        result={{ ...RESULT, total: 0, data: [] }}
        params={{ page: 1, pageSize: 20, status: 'SPAM' }}
      />,
    );
    expect(screen.getByRole('link', { name: 'Spam' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Nenhuma denúncia por aqui ainda.')).toBeInTheDocument();
  });
});

describe('ReportDetailView', () => {
  it('mostra perfil, links, códigos e o texto gerado da denúncia', async () => {
    const { user } = renderUi(
      <ReportDetailView
        admin={ADMIN}
        report={{
          id: REPORT_ID,
          status: 'READY_FOR_REVIEW',
          category: { slug: 'divulgacao-perfil', name: 'Divulgação por perfil' },
          profile: { platform: 'TIKTOK', handle: 'perfil.exemplo', url: null },
          links: ['https://casa-exemplo.bet/?ref=abc'],
          promoCodes: [],
          narrative: 'Vi no story ontem.',
          protocol: 'RP-7K2M-9QXD',
          format: 'LIVE',
          observedAt: '2026-12-18',
          observedTime: '21:30',
          legalRule: {
            slug: 'mp-1394-2026',
            title: 'Medida Provisória nº 1.394/2026',
            summary: 'Proíbe a publicidade de apostas de quota fixa no Brasil.',
            sourceUrl: 'https://exemplo.test/norma',
            validFrom: '2026-09-25T00:00:00.000Z',
          },
          submissions: [
            {
              destinationName: 'Fala.BR',
              protocol: '00106.1/2026',
              status: 'FILED',
              filedAt: '2026-12-19T13:00:00.000Z',
            },
          ],
          createdAt: '2026-12-19T12:00:00.000Z',
          updatedAt: '2026-12-19T12:05:00.000Z',
        }}
      />,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: /Divulgação por perfil/ }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Perfil' })).getByText('@perfil.exemplo · TikTok'),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Links divulgados' })).getByText(
        'https://casa-exemplo.bet/?ref=abc',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('RP-7K2M-9QXD')).toBeInTheDocument();
    expect(screen.getByText('Live')).toBeInTheDocument();
    expect(screen.getByText('18/12/2026 às 21:30')).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Envios aos órgãos' })).getByText('00106.1/2026'),
    ).toBeInTheDocument();

    const text = screen.getByRole('textbox', { name: 'Texto gerado: Órgão público' });
    expect((text as HTMLTextAreaElement).value).toContain(
      'Protocolo no Rastro da Aposta: RP-7K2M-9QXD',
    );
    expect((text as HTMLTextAreaElement).value).toContain('Formato: Live');
    expect((text as HTMLTextAreaElement).value).toContain(
      'Regra vigente: Medida Provisória nº 1.394/2026.',
    );
    await user.click(screen.getByRole('button', { name: 'Plataforma (TikTok)' }));
    expect(
      (
        screen.getByRole('textbox', {
          name: 'Texto gerado: Plataforma (TikTok)',
        }) as HTMLTextAreaElement
      ).value,
    ).toContain('Olá, equipe do TikTok.');
    expect(
      within(screen.getByRole('region', { name: 'Códigos promocionais' })).getByText(
        'Nenhum informado',
      ),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Relato de quem denunciou' })).getByText(
        'Vi no story ontem.',
      ),
    ).toBeInTheDocument();
  });
});
