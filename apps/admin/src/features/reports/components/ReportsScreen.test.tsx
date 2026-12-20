import { QueryClientProvider } from '@tanstack/react-query';
import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AdminReportListResponse } from '@rastro/contracts';
import { ADMIN } from '@/test/fixtures';
import { renderUi } from '@/test/render-ui';
import { makeQueryClient } from '@/lib/query/query-client';
import { ReportsScreen } from './ReportsScreen';

const search = { current: new URLSearchParams() };
vi.mock('next/navigation', () => ({ useSearchParams: () => search.current }));

const LIST: AdminReportListResponse = {
  page: 2,
  pageSize: 10,
  total: 15,
  data: [
    {
      id: '0b6f2a52-6f0e-4a3e-9a51-4b2a9f6f1c11',
      protocol: 'RP-7K2M-9QXD',
      status: 'READY_FOR_REVIEW',
      categoryName: 'Divulgação por perfil',
      profile: null,
      linkCount: 0,
      promoCodeCount: 0,
      createdAt: '2026-12-19T12:00:00.000Z',
      updatedAt: '2026-12-19T12:00:00.000Z',
    },
  ],
};

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockImplementation(async () => Response.json(LIST));
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
});

describe('ReportsScreen', () => {
  it('busca a página pela rota interna e reaproveita o cache', async () => {
    search.current = new URLSearchParams('page=2&tamanho=10');
    const client = makeQueryClient();
    const { unmount } = renderUi(
      <QueryClientProvider client={client}>
        <ReportsScreen admin={ADMIN} />
      </QueryClientProvider>,
    );
    expect(await screen.findByText('RP-7K2M-9QXD')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/admin/reports?tamanho=10&page=2',
      expect.anything(),
    );
    unmount();

    renderUi(
      <QueryClientProvider client={client}>
        <ReportsScreen admin={ADMIN} />
      </QueryClientProvider>,
    );
    expect(screen.getByText('RP-7K2M-9QXD')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('troca de página sem recarregar, só mudando a URL', async () => {
    search.current = new URLSearchParams('page=2&tamanho=10');
    const pushState = vi.spyOn(window.history, 'pushState');
    const { user } = renderUi(
      <QueryClientProvider client={makeQueryClient()}>
        <ReportsScreen admin={ADMIN} />
      </QueryClientProvider>,
    );
    await user.click(await screen.findByRole('link', { name: 'Página 1' }));
    expect(pushState).toHaveBeenCalledWith(null, '', '/denuncias?tamanho=10');
  });

  it('avisa quando a lista não carrega', async () => {
    search.current = new URLSearchParams();
    fetchMock.mockImplementation(async () => new Response(null, { status: 502 }));
    renderUi(
      <QueryClientProvider client={makeQueryClient()}>
        <ReportsScreen admin={ADMIN} />
      </QueryClientProvider>,
    );
    expect(
      await screen.findByText(
        'Não foi possível carregar as denúncias agora. Tente de novo em instantes.',
        {},
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
  });
});
