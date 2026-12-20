import { screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { TrackingReportResponse } from '@rastro/contracts';
import { renderUi } from '@/test/render-ui';
import { TRACKING_REPORT_ENDPOINT, trackingSubmissionEndpoint } from '../api';
import { TrackingView } from './TrackingView';

const REPORT: TrackingReportResponse = {
  protocol: 'RP-7K2M-9QXD',
  categoryName: 'Divulgação por perfil',
  createdAt: '2026-12-19T12:00:00.000Z',
  format: 'STORY',
  observedAt: '2026-12-18',
  observedTime: '21:30',
  profile: { platform: 'INSTAGRAM', handle: 'perfil.exemplo' },
  links: [],
  promoCodes: ['EXEMPLO50'],
  narrative: null,
  destinations: [
    {
      slug: 'fala-br',
      name: 'Fala.BR',
      kind: 'GOVERNMENT',
      url: 'https://falabr.cgu.gov.br',
      submission: null,
    },
  ],
};

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => vi.stubGlobal('fetch', fetchMock));
afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
});

describe('TrackingView', () => {
  it('pede protocolo e código quando não há sessão', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401 }));
    renderUi(<TrackingView />);
    expect(
      await screen.findByRole('heading', { name: 'Acompanhe sua denúncia' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Protocolo')).toBeInTheDocument();
  });

  it('mostra a denúncia e salva o protocolo do órgão', async () => {
    fetchMock.mockImplementation(async (url) =>
      url === TRACKING_REPORT_ENDPOINT
        ? Response.json(REPORT)
        : Response.json({
            ...REPORT,
            destinations: [
              {
                ...REPORT.destinations[0]!,
                submission: {
                  protocol: '00106.1/2026',
                  status: 'FILED',
                  filedAt: REPORT.createdAt,
                  updatedAt: REPORT.createdAt,
                },
              },
            ],
          }),
    );
    const { user } = renderUi(<TrackingView />);
    expect(
      await screen.findByRole('heading', { name: 'Denúncia RP-7K2M-9QXD' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Story')).toBeInTheDocument();
    expect(screen.getByText('18/12/2026 às 21:30')).toBeInTheDocument();

    const form = screen.getByRole('form', { name: 'Fala.BR' });
    await user.type(within(form).getByLabelText('Protocolo em Fala.BR'), '00106.1/2026');
    await user.click(within(form).getByRole('button', { name: 'Salvar' }));

    expect(await within(form).findByText('Salvo')).toBeInTheDocument();
    const [, init] = fetchMock.mock.calls.find(
      ([url]) => url === trackingSubmissionEndpoint('fala-br'),
    )!;
    expect(JSON.parse(String(init?.body))).toEqual({ status: 'FILED', protocol: '00106.1/2026' });
    expect(screen.getByText('Enviei', { selector: 'span' })).toBeInTheDocument();
  });
});
