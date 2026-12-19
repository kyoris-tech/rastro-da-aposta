import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderUi } from '../test/render-ui.js';
import { TextField } from './TextField.js';

describe('TextField', () => {
  it('associa o rótulo ao campo', () => {
    renderUi(<TextField label="Protocolo" />);
    expect(screen.getByLabelText('Protocolo')).toBeInTheDocument();
  });

  it('mostra o erro junto do campo e marca aria-invalid', () => {
    renderUi(<TextField label="Protocolo" error="Confira o protocolo." />);
    const input = screen.getByLabelText('Protocolo');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Confira o protocolo.');
  });

  it('descreve o campo com a dica quando não há erro', () => {
    renderUi(<TextField label="Código" hint="Enviado ao finalizar a denúncia." />);
    const input = screen.getByLabelText('Código');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('Enviado ao finalizar a denúncia.');
  });

  it('aceita digitação no modo não controlado', async () => {
    const { user } = renderUi(<TextField label="Protocolo" />);
    await user.type(screen.getByLabelText('Protocolo'), 'RP-7K2M-9QXD');
    expect(screen.getByLabelText('Protocolo')).toHaveValue('RP-7K2M-9QXD');
  });
});
