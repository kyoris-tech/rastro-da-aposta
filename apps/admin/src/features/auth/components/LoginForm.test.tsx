import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  it('pede usuário, senha e código com os autocompletes certos', () => {
    renderUi(<LoginForm notice={null} />);
    expect(screen.getByLabelText('Usuário')).toHaveAttribute('autocomplete', 'username');
    expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password');
    expect(screen.getByLabelText('Código do autenticador')).toHaveAttribute(
      'autocomplete',
      'one-time-code',
    );
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument();
  });

  it('mostra o aviso de sessão expirada', () => {
    renderUi(<LoginForm notice="Sua sessão terminou. Entre de novo." />);
    expect(screen.getByRole('status')).toHaveTextContent('Sua sessão terminou');
  });
});

describe('LoginForm com troca de senha pedida', () => {
  it('troca para o passo de criar nova senha quando o login pede', async () => {
    const { loginAction } = await import('../actions');
    vi.mocked(loginAction).mockResolvedValueOnce({ status: 'idle', ticket: 'x'.repeat(43) });
    const { user } = renderUi(<LoginForm notice={null} />);
    await user.type(screen.getByLabelText('Usuário'), 'ana');
    await user.type(screen.getByLabelText('Senha'), 'senha atual qualquer');
    await user.type(screen.getByLabelText('Código do autenticador'), '123456');
    await user.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(await screen.findByRole('heading', { name: 'Crie uma nova senha' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nova senha')).toHaveAttribute('autocomplete', 'new-password');
    expect(screen.getByRole('button', { name: 'Salvar e entrar' })).toBeInTheDocument();
  });
});
