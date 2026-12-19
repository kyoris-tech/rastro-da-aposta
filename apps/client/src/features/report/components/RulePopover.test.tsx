import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { makeRule } from '../test/factories';
import { RulePopover } from './RulePopover';

function renderPopover() {
  return renderUi(
    <div>
      <RulePopover rule={makeRule()} />
      <button type="button">Fora</button>
    </div>,
  );
}

describe('RulePopover', () => {
  it('começa fechado e abre o resumo da norma ao clicar', async () => {
    const { user } = renderPopover();
    const trigger = screen.getByRole('button', { name: /Regra vigente/ });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: /Ler a norma/ })).toBeVisible();
  });

  it('fecha com Esc e devolve o foco ao botão', async () => {
    const { user } = renderPopover();
    const trigger = screen.getByRole('button', { name: /Regra vigente/ });
    await user.click(trigger);
    await user.keyboard('{Escape}');

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
  });

  it('fecha ao clicar fora', async () => {
    const { user } = renderPopover();
    const trigger = screen.getByRole('button', { name: /Regra vigente/ });
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Fora' }));

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
