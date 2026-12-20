import { screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { CATEGORY_STEP_LABELS, TARGETS_ERRORS } from '../labels';
import { DRAFT_ENDPOINT, REPORTS_ENDPOINT } from '../api';
import { makeCatalog } from '../test/factories';
import { ReportWizard } from './ReportWizard';

function renderWizard(
  initialCategory: string | null = null,
  turnstileSiteKey: string | null = null,
) {
  return renderUi(
    <ReportWizard
      catalog={makeCatalog()}
      initialCategory={initialCategory}
      turnstileSiteKey={turnstileSiteKey}
    />,
  );
}

function installTurnstile() {
  let issued = 0;
  const render = vi.fn(
    (_container: HTMLElement, options: { callback: (token: string) => void }) => {
      issued += 1;
      const token = `token-${issued}`;
      queueMicrotask(() => options.callback(token));
      return `widget-${issued}`;
    },
  );
  window.turnstile = { render, reset: vi.fn(), remove: vi.fn() };
  return render;
}

async function confirmAndRegister(user: ReturnType<typeof renderWizard>['user']) {
  await user.click(
    screen.getByRole('checkbox', { name: /Confirmo que as informações são verdadeiras/ }),
  );
  await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
  await screen.findByRole('heading', { name: 'Enviar' });
  const close = screen.queryByRole('button', { name: 'Guardei, continuar' });
  if (close) {
    await user.click(close);
  }
}

async function reachReview(user: ReturnType<typeof renderWizard>['user']) {
  await user.click(screen.getByRole('button', { name: 'Continuar' }));
  await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
  await user.click(screen.getByRole('button', { name: 'Continuar' }));
}

const fetchMock = vi.fn<typeof fetch>();
const draftMock = vi.fn<typeof fetch>();
const PROTOCOL = 'RP-7K2M-9QXD';
const ACCESS_CODE = 'ABCD-EFGH-JKMN';

beforeEach(() => {
  let registrations = 0;
  fetchMock.mockImplementation(async () => {
    registrations += 1;
    return Response.json(
      registrations === 1
        ? { protocol: PROTOCOL, accessCode: ACCESS_CODE }
        : { protocol: PROTOCOL },
    );
  });
  draftMock.mockImplementation(async () => new Response(null, { status: 204 }));
  vi.stubGlobal('fetch', (url: RequestInfo | URL, init?: RequestInit) =>
    String(url) === DRAFT_ENDPOINT ? draftMock(url, init) : fetchMock(url, init),
  );
});

afterEach(() => {
  fetchMock.mockReset();
  draftMock.mockReset();
  vi.unstubAllGlobals();
  delete window.turnstile;
});

function registeredBodies() {
  return fetchMock.mock.calls
    .filter(([url]) => url === REPORTS_ENDPOINT)
    .map(
      ([, init]) =>
        JSON.parse(String(init?.body)) as {
          clientRef: string;
          turnstileToken?: string;
          targets: { promoCodes: string[] };
        },
    );
}

describe('ReportWizard', () => {
  it('mostra as categorias e a opção de não ser sobre apostas', () => {
    renderWizard();
    expect(screen.getByRole('group', { name: CATEGORY_STEP_LABELS.legend })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Divulgação por perfil/ })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Site ou aplicativo/ })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Não é sobre apostas/ })).toBeInTheDocument();
  });

  it('pede uma escolha antes de continuar', async () => {
    const { user } = renderWizard();
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(
      screen.getByRole('group', { name: CATEGORY_STEP_LABELS.legend }),
    ).toHaveAccessibleDescription(CATEGORY_STEP_LABELS.required);
  });

  it('encerra o fluxo e mostra outros canais quando não é sobre apostas', async () => {
    const { user } = renderWizard();
    await user.click(screen.getByRole('radio', { name: /Não é sobre apostas/ }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(
      screen.getByRole('heading', { name: 'Para outros assuntos, há canais melhores' }),
    ).toHaveFocus();
    expect(screen.getByRole('link', { name: /consumidor\.gov\.br/ })).toHaveAttribute(
      'href',
      'https://www.consumidor.gov.br/',
    );
    expect(screen.queryByLabelText('Nome do perfil')).not.toBeInTheDocument();
  });

  it('permite escolher a categoria só pelo teclado', async () => {
    const { user } = renderWizard();
    await user.tab();
    await user.keyboard(' ');
    expect(screen.getByRole('radio', { name: /Divulgação por perfil/ })).toBeChecked();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: /Site ou aplicativo/ })).toBeChecked();
  });

  it('chega na etapa de alvos já com a categoria vinda da página inicial', async () => {
    const { user } = renderWizard('site-aplicativo');
    expect(screen.getByRole('radio', { name: /Site ou aplicativo/ })).toBeChecked();
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(
      screen.getByRole('heading', { name: 'Perfil, link e código promocional' }),
    ).toHaveFocus();
  });

  it('mostra o erro ao lado do campo e não avança com link inválido', async () => {
    const { user } = renderWizard('site-aplicativo');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Link 1'), 'javascript:alert(1)');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(screen.getByLabelText('Link 1')).toHaveAccessibleDescription(TARGETS_ERRORS.url);
    expect(
      screen.getByRole('heading', { name: 'Perfil, link e código promocional' }),
    ).toBeInTheDocument();
  });

  it('exige pelo menos perfil, link ou código', async () => {
    const { user } = renderWizard('site-aplicativo');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(screen.getByRole('alert')).toHaveTextContent(TARGETS_ERRORS.required);
  });

  it('mostra o resumo e manda direto para a plataforma do perfil com o texto pronto', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.click(screen.getByRole('radio', { name: 'Instagram' }));
    await user.type(screen.getByLabelText('Nome do perfil'), '@perfil.exemplo');
    await user.type(screen.getByLabelText('Link 1'), 'HTTPS://Casa-Exemplo.BET/?ref=abc#topo');
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await confirmAndRegister(user);

    expect(screen.getByRole('heading', { name: 'Enviar' })).toHaveFocus();
    expect(screen.getByRole('button', { name: /Registrada, ver protocolo/ })).toBeInTheDocument();
    const summary = screen.getByRole('list', { name: 'Resumo da denúncia' });
    expect(within(summary).getByText('@perfil.exemplo · Instagram')).toBeInTheDocument();
    expect(within(summary).getByText('1 link')).toBeInTheDocument();

    const platform = screen.getByRole('region', { name: 'Denunciar no Instagram' });
    expect(within(platform).queryByRole('radio', { name: 'Telegram' })).not.toBeInTheDocument();
    await user.click(within(platform).getByRole('button', { name: 'Denunciar em outra rede' }));
    expect(within(platform).getByRole('radio', { name: 'Telegram' })).toBeInTheDocument();
    expect(within(platform).getByText('Toque nos três pontos e em Denunciar.')).toBeInTheDocument();
    expect(
      within(platform).getByRole('link', { name: /Central de Ajuda do Instagram/ }),
    ).toHaveAttribute('href', 'https://help.instagram.com/');
    expect(
      (within(platform).getByLabelText('Denunciar no Instagram') as HTMLTextAreaElement).value,
    ).toContain('Links divulgados: https://casa-exemplo.bet/?ref=abc');

    const government = screen.getByRole('region', { name: 'Fala.BR — Ministério da Fazenda' });
    expect(
      (within(government).getByLabelText('Fala.BR — Ministério da Fazenda') as HTMLTextAreaElement)
        .value,
    ).toContain('Solicito a apuração dos fatos');
  });

  it('copia o texto da denúncia para a área de transferência', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await confirmAndRegister(user);

    const government = screen.getByRole('region', { name: 'Fala.BR — Ministério da Fazenda' });
    await user.click(within(government).getByRole('button', { name: 'Copiar texto' }));

    expect(await navigator.clipboard.readText()).toContain('Códigos promocionais: EXEMPLO50');
    expect(within(government).getByRole('button', { name: 'Texto copiado' })).toBeInTheDocument();
  });

  it('pede para escolher a rede quando não há perfil informado', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Link 1'), 'https://casa-exemplo.bet');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await confirmAndRegister(user);

    const picker = screen.getByRole('region', { name: 'Denunciar na plataforma' });
    expect(within(picker).getByRole('radio', { name: 'Instagram' })).not.toBeChecked();
    await user.click(within(picker).getByRole('radio', { name: 'Telegram' }));

    const telegram = screen.getByRole('region', { name: 'Denunciar no Telegram' });
    expect(
      within(telegram).getByRole('link', { name: 'abuse@telegram.org' }).getAttribute('href'),
    ).toMatch(/^mailto:abuse@telegram\.org\?subject=/);
  });

  it('em site ou aplicativo leva às lojas de apps, não às redes sociais', async () => {
    const { user } = renderWizard('site-aplicativo');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Link 1'), 'https://casa-exemplo.bet');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await confirmAndRegister(user);

    expect(
      screen.getByRole('region', { name: 'Denunciar nas lojas de aplicativos' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('radio', { name: 'Instagram' })).not.toBeInTheDocument();
  });

  it('volta para editar sem perder o que foi preenchido', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Adicionar outro código' }));
    await user.type(screen.getByLabelText('Código 2'), 'BONUS10');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.click(screen.getByRole('button', { name: 'Editar perfil, links e códigos' }));

    expect(screen.getByLabelText('Código 1')).toHaveValue('EXEMPLO50');
    expect(screen.getByLabelText('Código 2')).toHaveValue('BONUS10');
  });

  it('abre o Fala.BR direto na denúncia e já copia o texto', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await confirmAndRegister(user);

    const government = screen.getByRole('region', { name: 'Fala.BR — Ministério da Fazenda' });
    const open = within(government).getByRole('link', { name: /Abrir Fala\.BR/ });
    expect(open).toHaveAttribute('href', 'https://falabr.cgu.gov.br/web/manifestacao/criar?tipo=1');
    await user.click(open);
    expect(await navigator.clipboard.readText()).toContain('EXEMPLO50');
  });

  it('não grava nada só por chegar na revisão; grava ao confirmar e atualiza o mesmo registro', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    expect(screen.getByRole('heading', { name: 'Revise sua denúncia' })).toHaveFocus();
    expect(registeredBodies()).toHaveLength(0);

    await user.type(
      screen.getByLabelText('Conte com suas palavras (opcional)'),
      'Vi no story ontem à noite.',
    );
    expect(
      (screen.getByLabelText('Texto que será enviado ao órgão público') as HTMLTextAreaElement)
        .value,
    ).toContain('Relato: Vi no story ontem à noite.');
    await confirmAndRegister(user);

    await user.click(screen.getByRole('button', { name: 'Editar perfil, link e código' }));
    await user.clear(screen.getByLabelText('Código 1'));
    await user.type(screen.getByLabelText('Código 1'), 'OUTRO10');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(screen.getByLabelText('Conte com suas palavras (opcional)')).toHaveValue(
      'Vi no story ontem à noite.',
    );
    await confirmAndRegister(user);

    const bodies = registeredBodies();
    expect(bodies).toHaveLength(2);
    expect(bodies[1]?.clientRef).toBe(bodies[0]?.clientRef);
    expect(bodies[1]?.targets.promoCodes).toEqual(['OUTRO10']);
    expect(bodies[0]).toMatchObject({ narrative: 'Vi no story ontem à noite.', confirmed: true });
  });

  it('exige a confirmação antes de registrar', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
    expect(screen.getByRole('checkbox', { name: /Confirmo/ })).toHaveAccessibleDescription(
      'Marque a confirmação para registrar a denúncia.',
    );
    expect(registeredBodies()).toHaveLength(0);
  });

  it('avisa quando não conseguiu registrar e deixa tentar de novo na mesma tela', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 502 }));
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    await user.click(screen.getByRole('checkbox', { name: /Confirmo/ }));
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
    expect(
      await screen.findByText('Não foi possível registrar agora. Tente de novo em instantes.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Revise sua denúncia' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
    expect(await screen.findByRole('heading', { name: 'Enviar' })).toBeInTheDocument();
  });

  it('mostra protocolo e código num modal e coloca o protocolo no texto', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    await user.selectOptions(screen.getByLabelText('Formato (opcional)'), 'STORY');
    await user.type(screen.getByLabelText('Quando viu (opcional)'), '2026-12-18');
    await user.type(screen.getByLabelText('Hora (opcional)'), '21:30');
    await user.click(screen.getByRole('checkbox', { name: /Confirmo/ }));
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));

    const dialog = await screen.findByRole('dialog', { name: 'Denúncia registrada' });
    expect(within(dialog).getByText(PROTOCOL)).toBeInTheDocument();
    expect(within(dialog).getByText(ACCESS_CODE)).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Guardei, continuar' }));

    expect(registeredBodies()[0]).toMatchObject({
      format: 'STORY',
      observedAt: '2026-12-18',
      observedTime: '21:30',
    });
    const texts = screen
      .getAllByRole('textbox', { hidden: true })
      .map((element) => (element as HTMLTextAreaElement).value)
      .join('\n');
    expect(texts).toContain(`Protocolo no Rastro da Aposta: ${PROTOCOL}`);
    expect(texts).toContain('Formato: Story');
    expect(texts).toContain('Visto em: 18/12/2026 às 21:30');

    await user.click(screen.getByRole('button', { name: new RegExp(PROTOCOL) }));
    expect(await screen.findByRole('dialog', { name: 'Denúncia registrada' })).toBeInTheDocument();
  });

  it('não fica preso na verificação quando o site está sem a chave do Turnstile', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 403 }));
    const { user } = renderWizard('divulgacao-perfil', null);
    await reachReview(user);
    await user.click(screen.getByRole('checkbox', { name: /Confirmo/ }));
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
    expect(await screen.findByText(/A verificação contra robôs não carregou/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirmar e registrar' })).toBeEnabled();
  });

  it('só registra depois do Turnstile e não pede de novo ao editar', async () => {
    const render = installTurnstile();
    const { user } = renderWizard('divulgacao-perfil', 'site-key-teste');
    await reachReview(user);
    await confirmAndRegister(user);
    expect(render).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      expect.objectContaining({ sitekey: 'site-key-teste', action: 'report' }),
    );

    await user.click(screen.getByRole('button', { name: 'Editar perfil, link e código' }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await confirmAndRegister(user);

    const bodies = registeredBodies();
    expect(bodies).toHaveLength(2);
    expect(bodies[0]?.turnstileToken).toBe('token-1');
    expect(bodies[1]?.turnstileToken).toBeUndefined();
    expect(render).toHaveBeenCalledTimes(1);
  });

  it('refaz a verificação quando a API recusa o token', async () => {
    const render = installTurnstile();
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 403 }));
    const { user } = renderWizard('divulgacao-perfil', 'site-key-teste');
    await reachReview(user);
    await confirmAndRegister(user);
    expect(render).toHaveBeenCalledTimes(2);
    expect(registeredBodies().map((body) => body.turnstileToken)).toEqual(['token-1', 'token-2']);
  });

  it('para de tentar sozinho se a verificação continuar falhando', async () => {
    const render = installTurnstile();
    fetchMock.mockResolvedValue(new Response(null, { status: 403 }));
    const { user } = renderWizard('divulgacao-perfil', 'site-key-teste');
    await reachReview(user);
    await user.click(screen.getByRole('checkbox', { name: /Confirmo/ }));
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
    expect(
      await screen.findByText(
        'Não foi possível registrar agora. Tente de novo em instantes.',
        {},
        { timeout: 4000 },
      ),
    ).toBeInTheDocument();
    expect(registeredBodies()).toHaveLength(2);
    expect(render).toHaveBeenCalledTimes(3);
  });

  it('avisa quando passou do limite de envios', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 429 }));
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    await user.click(screen.getByRole('checkbox', { name: /Confirmo/ }));
    await user.click(screen.getByRole('button', { name: 'Confirmar e registrar' }));
    expect(
      await screen.findByText('Muitas denúncias seguidas. Tente de novo em alguns minutos.'),
    ).toBeInTheDocument();
  });

  it('volta de onde parou quando há rascunho e permite começar de novo', async () => {
    draftMock.mockImplementation(async (_url, init) =>
      !init?.method
        ? Response.json({
            draft: {
              clientRef: '6f1c2b8e-3c1a-4b7e-9a8f-2d4e5f6a7b8c',
              step: 'targets',
              categorySlug: 'divulgacao-perfil',
              targetsForm: {
                platform: 'INSTAGRAM',
                handle: 'perfil.rascunho',
                profileUrl: '',
                links: [''],
                promoCodes: [''],
              },
              targets: null,
              narrative: '',
              details: { format: null, observedAt: '', observedTime: '' },
              protocol: null,
            },
            expiresAt: '2026-12-20T12:00:00.000Z',
          })
        : new Response(null, { status: 204 }),
    );
    const { user } = renderWizard();
    expect(await screen.findByText(/Rascunho recuperado/)).toBeInTheDocument();
    expect(screen.getByLabelText('Nome do perfil')).toHaveValue('perfil.rascunho');

    await user.click(screen.getByRole('button', { name: 'Começar de novo' }));
    expect(screen.queryByText(/Rascunho recuperado/)).not.toBeInTheDocument();
    expect(draftMock).toHaveBeenCalledWith(
      DRAFT_ENDPOINT,
      expect.objectContaining({ method: 'DELETE' }),
    );
  });

  it('salva o rascunho enquanto a pessoa preenche, sem o código de acesso', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    await vi.waitFor(() => {
      const saves = draftMock.mock.calls.filter(([, init]) => init?.method === 'PUT');
      expect(saves.length).toBeGreaterThan(0);
    });
    await confirmAndRegister(user);
    await vi.waitFor(() => {
      const last = draftMock.mock.calls.filter(([, init]) => init?.method === 'PUT').at(-1);
      const body = JSON.parse(String(last?.[1]?.body));
      expect(body).toMatchObject({ step: 'send', protocol: PROTOCOL });
      expect(JSON.stringify(body)).not.toContain(ACCESS_CODE);
    });
  });
});
