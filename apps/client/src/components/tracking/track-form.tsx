'use client';

import { useState, type FormEvent } from 'react';
import { TrackingSessionInput } from '@rastro/contracts';
import { Button, cx, TextField } from '@rastro/ui';

type State =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'invalid'; field: 'protocol' | 'accessCode'; message: string }
  | { kind: 'error'; message: string };

/**
 * Consulta por protocolo e código de acesso.
 * O código nunca vai para a URL: o envio é um POST para o BFF, que fala com a API.
 */
export function TrackForm({ className }: { className?: string }) {
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = TrackingSessionInput.safeParse({
      protocol: String(data.get('protocol') ?? ''),
      accessCode: String(data.get('accessCode') ?? ''),
    });

    if (!parsed.success) {
      const field = parsed.error.issues[0]?.path[0] === 'accessCode' ? 'accessCode' : 'protocol';
      setState({
        kind: 'invalid',
        field,
        message: field === 'protocol' ? 'Confira o protocolo. O formato é RP-XXXX-XXXX.' : 'O código de acesso tem pelo menos 8 caracteres.',
      });
      return;
    }

    setState({ kind: 'sending' });
    try {
      const response = await fetch('/api/bff/tracking/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (response.ok) {
        window.location.assign('/acompanhar');
        return;
      }
      setState({
        kind: 'error',
        message:
          response.status === 401 || response.status === 404
            ? 'Protocolo ou código de acesso não conferem.'
            : 'Não foi possível consultar agora. Tente de novo em alguns minutos.',
      });
    } catch {
      setState({ kind: 'error', message: 'Sem conexão. Confira a internet e tente de novo.' });
    }
  }

  const fieldError = (field: 'protocol' | 'accessCode') =>
    state.kind === 'invalid' && state.field === field ? state.message : undefined;

  return (
    <form onSubmit={onSubmit} noValidate className={cx('flex flex-wrap items-start gap-3.5', className)}>
      <TextField
        name="protocol"
        label="Protocolo"
        placeholder="RP-7K2M-9QXD"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        mono
        required
        error={fieldError('protocol')}
        wrapperClassName="flex-[1_1_180px]"
      />
      <TextField
        name="accessCode"
        type="password"
        label="Código de acesso"
        autoComplete="off"
        required
        error={fieldError('accessCode')}
        wrapperClassName="flex-[1_1_180px]"
      />
      <Button type="submit" size="lg" shape="pill" disabled={state.kind === 'sending'} className="mt-[29px] max-sm:mt-0 max-sm:w-full">
        {state.kind === 'sending' ? 'Consultando…' : 'Consultar'}
      </Button>
      <p role="status" aria-live="polite" className="m-0 w-full text-sm font-medium text-signal-strong empty:hidden">
        {state.kind === 'error' ? state.message : ''}
      </p>
    </form>
  );
}
