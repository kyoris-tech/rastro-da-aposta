import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ADMIN, ANALYST, summary } from '@/test/fixtures';
import { renderUi } from '@/test/render-ui';
import { UsersView } from './UsersView';

describe('UsersView', () => {
  it('lista a equipe com perfil e situação, sem ações sobre a própria conta', () => {
    renderUi(
      <UsersView admin={ADMIN} users={[summary(ADMIN), summary(ANALYST, { status: 'pending' })]} />,
    );
    const items = screen.getAllByRole('listitem');
    const self = within(items[0] as HTMLElement);
    expect(self.getByText('(você)')).toBeInTheDocument();
    expect(self.getByText('Para mudar seus dados, use Minha conta.')).toBeInTheDocument();
    expect(self.queryByRole('button', { name: 'Desativar' })).not.toBeInTheDocument();

    const other = within(items[1] as HTMLElement);
    expect(other.getByText('Aguardando ativação')).toBeInTheDocument();
    expect(other.getByText('Analista', { selector: 'span' })).toBeInTheDocument();
    expect(other.getByRole('button', { name: 'Gerar novo acesso' })).toBeInTheDocument();
    expect(other.queryByRole('button', { name: 'Pedir troca de senha' })).not.toBeInTheDocument();
  });

  it('para quem já ativou, permite editar nome e perfil e pedir troca de senha', async () => {
    const { user } = renderUi(
      <UsersView
        admin={ADMIN}
        users={[summary(ADMIN), summary(ANALYST, { mustChangePassword: false })]}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Editar' }));
    const form = within(screen.getByRole('form', { name: 'Editar ana' }));
    expect(form.getByLabelText('Nome')).toHaveValue('Ana Lima');
    expect(form.getByLabelText('Perfil')).toHaveValue('ANALYST');
    await user.click(form.getByRole('button', { name: 'Cancelar' }));
    await user.click(screen.getByRole('button', { name: 'Pedir troca de senha' }));
    expect(screen.getByRole('button', { name: 'Confirmar pedido' })).toBeInTheDocument();
  });

  it('mostra quando a troca de senha está pendente', () => {
    renderUi(
      <UsersView
        admin={ADMIN}
        users={[summary(ADMIN), summary(ANALYST, { mustChangePassword: true })]}
      />,
    );
    expect(screen.getByText('Troca de senha pendente')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Pedir troca de senha' })).not.toBeInTheDocument();
  });

  it('pede confirmação antes de desativar alguém', async () => {
    const { user } = renderUi(
      <UsersView admin={ADMIN} users={[summary(ADMIN), summary(ANALYST)]} />,
    );
    await user.click(screen.getByRole('button', { name: 'Desativar' }));
    expect(screen.getByRole('button', { name: 'Confirmar desativação' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByRole('button', { name: 'Confirmar desativação' })).not.toBeInTheDocument();
  });

  it('tem o formulário de cadastro com usuário, nome e perfil', () => {
    renderUi(<UsersView admin={ADMIN} users={[summary(ADMIN)]} />);
    const form = within(screen.getByRole('region', { name: 'Cadastrar usuário' }));
    expect(form.getByLabelText('Usuário')).toBeRequired();
    expect(form.getByLabelText('Nome')).toBeRequired();
    expect(form.getByLabelText('Perfil')).toHaveValue('ANALYST');
  });
});
