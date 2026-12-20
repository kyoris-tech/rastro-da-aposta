import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ADMIN, ANALYST } from '@/test/fixtures';
import { renderUi } from '@/test/render-ui';
import { ADMIN_MODULES } from '../labels';
import { ModulesView } from './ModulesView';

describe('ModulesView', () => {
  it('mostra todos os módulos e a gestão de usuários para administradores', () => {
    renderUi(<ModulesView admin={ADMIN} />);
    for (const module of ADMIN_MODULES) {
      expect(screen.getByRole('heading', { name: module.title })).toBeInTheDocument();
    }
    expect(screen.getByRole('region', { name: 'Acessos' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Em breve' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Usuários' })).toHaveAttribute('href', '/usuarios');
    expect(screen.getByRole('heading', { level: 1, name: 'Início' })).toBeInTheDocument();
    expect(screen.queryByText('Olá, Paulo')).not.toBeInTheDocument();
  });

  it('esconde a gestão de usuários de quem não é administrador', () => {
    renderUi(<ModulesView admin={ANALYST} />);
    expect(screen.queryByRole('heading', { name: 'Usuários' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Denúncias' })).toHaveAttribute('href', '/denuncias');
  });

  it('destaca quantas denúncias aguardam revisão e oferece sair', () => {
    renderUi(<ModulesView admin={ADMIN} waitingReview={3} />);
    expect(screen.getByText('3 aguardando revisão')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument();
  });
});
