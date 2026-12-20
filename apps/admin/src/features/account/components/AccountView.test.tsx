import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ADMIN } from '@/test/fixtures';
import { renderUi } from '@/test/render-ui';
import { AccountView } from './AccountView';

describe('AccountView', () => {
  it('mostra o perfil com o nome editável e pede senha atual e código para trocar a senha', () => {
    renderUi(<AccountView admin={ADMIN} />);
    const profile = within(screen.getByRole('region', { name: 'Perfil' }));
    expect(profile.getByLabelText('Nome')).toHaveValue('Paulo Henrique');
    expect(profile.getByText('paulo')).toBeInTheDocument();

    const password = within(screen.getByRole('region', { name: 'Trocar senha' }));
    expect(password.getByLabelText('Senha atual')).toHaveAttribute(
      'autocomplete',
      'current-password',
    );
    expect(password.getByLabelText('Nova senha')).toHaveAttribute('autocomplete', 'new-password');
    expect(password.getByLabelText('Código do autenticador')).toBeRequired();
  });
});
