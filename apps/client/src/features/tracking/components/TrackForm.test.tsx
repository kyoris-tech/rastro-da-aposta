import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { TRACKING_SESSION_ENDPOINT } from '../api';
import { TRACK_FIELD_ERRORS, TRACK_RESULT_ERRORS } from '../labels';
import { TrackForm } from './TrackForm';

const VALID_PROTOCOL = 'RP-7K2M-9QXD';
const VALID_ACCESS_CODE = 'codigo-seguro-123';

function mockFetch(response: Partial<Response> | Error) {
  const fetchMock = vi.fn(() =>
    response instanceof Error ? Promise.reject(response) : Promise.resolve(response as Response),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

async function fillAndSubmit(
  user: ReturnType<typeof renderUi>['user'],
  protocol: string,
  accessCode: string,
) {
  if (protocol) {
    await user.type(screen.getByLabelText('Protocolo'), protocol);
  }
  if (accessCode) {
    await user.type(screen.getByLabelText('Código de acesso'), accessCode);
  }
  await user.click(screen.getByRole('button', { name: 'Consultar' }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('TrackForm', () => {
  it('aponta o erro no protocolo inválido sem chamar o BFF', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200 });
    const { user } = renderUi(<TrackForm />);
    await fillAndSubmit(user, 'errado', VALID_ACCESS_CODE);

    expect(screen.getByLabelText('Protocolo')).toHaveAccessibleDescription(
      TRACK_FIELD_ERRORS.protocol,
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('envia protocolo e código por POST e nunca pela URL', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200 });
    const onSuccess = vi.fn();
    const { user } = renderUi(<TrackForm onSuccess={onSuccess} />);
    await fillAndSubmit(user, VALID_PROTOCOL, VALID_ACCESS_CODE);

    expect(fetchMock).toHaveBeenCalledWith(
      TRACKING_SESSION_ENDPOINT,
      expect.objectContaining({ method: 'POST' }),
    );
    expect(TRACKING_SESSION_ENDPOINT).not.toContain(VALID_ACCESS_CODE);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it('avisa quando protocolo e código não conferem', async () => {
    mockFetch({ ok: false, status: 404 });
    const { user } = renderUi(<TrackForm onSuccess={vi.fn()} />);
    await fillAndSubmit(user, VALID_PROTOCOL, VALID_ACCESS_CODE);

    expect(await screen.findByRole('status')).toHaveTextContent(TRACK_RESULT_ERRORS.rejected);
  });

  it('avisa quando está sem conexão', async () => {
    mockFetch(new TypeError('Failed to fetch'));
    const { user } = renderUi(<TrackForm onSuccess={vi.fn()} />);
    await fillAndSubmit(user, VALID_PROTOCOL, VALID_ACCESS_CODE);

    expect(await screen.findByRole('status')).toHaveTextContent(TRACK_RESULT_ERRORS.offline);
  });
});
