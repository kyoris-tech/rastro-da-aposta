import { screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { CATEGORY_STEP_LABELS, TARGETS_ERRORS } from '../labels';
import { REPORTS_ENDPOINT } from '../api';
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

async function reachReview(user: ReturnType<typeof renderWizard>['user']) {
  await user.click(screen.getByRole('button', { name: 'Continuar' }));
  await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
  await user.click(screen.getByRole('button', { name: 'Continuar' }));
}

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockResolvedValue(
    Response.json({ id: crypto.randomUUID(), status: 'READY_FOR_REVIEW' }),
  );
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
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

    expect(screen.getByRole('heading', { name: 'Revisar e enviar' })).toHaveFocus();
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
    await user.click(screen.getByRole('button', { name: 'Editar perfil, link e código' }));

    expect(screen.getByLabelText('Código 1')).toHaveValue('EXEMPLO50');
    expect(screen.getByLabelText('Código 2')).toHaveValue('BONUS10');
  });

  it('registra a denúncia ao chegar na revisão e atualiza o mesmo registro depois de editar', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(await screen.findByText('Registrada no Rastro')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Editar perfil, link e código' }));
    await user.clear(screen.getByLabelText('Código 1'));
    await user.type(screen.getByLabelText('Código 1'), 'OUTRO10');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await screen.findByText('Registrada no Rastro');

    const bodies = registeredBodies();
    expect(bodies).toHaveLength(2);
    expect(bodies[1]?.clientRef).toBe(bodies[0]?.clientRef);
    expect(bodies[1]?.targets.promoCodes).toEqual(['OUTRO10']);
  });

  it('avisa quando não conseguiu registrar e deixa tentar de novo', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 502 }));
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByText('Não foi possível registrar.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }));
    expect(await screen.findByText('Registrada no Rastro')).toBeInTheDocument();
  });

  it('abre o Fala.BR direto na denúncia e já copia o texto', async () => {
    const { user } = renderWizard('divulgacao-perfil');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await user.type(screen.getByLabelText('Código 1'), 'EXEMPLO50');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    const government = screen.getByRole('region', { name: 'Fala.BR — Ministério da Fazenda' });
    const open = within(government).getByRole('link', { name: /Abrir Fala\.BR/ });
    expect(open).toHaveAttribute('href', 'https://falabr.cgu.gov.br/web/manifestacao/criar?tipo=1');
    await user.click(open);
    expect(await navigator.clipboard.readText()).toContain('EXEMPLO50');
  });

  it('só registra depois do Turnstile e não pede de novo ao editar', async () => {
    const render = installTurnstile();
    const { user } = renderWizard('divulgacao-perfil', 'site-key-teste');
    await reachReview(user);
    expect(await screen.findByText('Registrada no Rastro')).toBeInTheDocument();
    expect(render).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      expect.objectContaining({ sitekey: 'site-key-teste', action: 'report' }),
    );

    await user.click(screen.getByRole('button', { name: 'Editar perfil, link e código' }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    await screen.findByText('Registrada no Rastro');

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
    expect(await screen.findByText('Registrada no Rastro')).toBeInTheDocument();
    expect(render).toHaveBeenCalledTimes(2);
    expect(registeredBodies().map((body) => body.turnstileToken)).toEqual(['token-1', 'token-2']);
  });

  it('avisa quando passou do limite de envios', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 429 }));
    const { user } = renderWizard('divulgacao-perfil');
    await reachReview(user);
    expect(
      await screen.findByText('Muitas denúncias seguidas. Tente de novo em alguns minutos.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tentar de novo' })).toBeInTheDocument();
  });
});
