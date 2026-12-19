import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderUi } from '../test/render-ui.js';
import { Button, buttonClasses } from './Button.js';

describe('Button', () => {
  it('renderiza com o texto como nome acessível', () => {
    renderUi(<Button>Consultar</Button>);
    expect(screen.getByRole('button', { name: 'Consultar' })).toBeInTheDocument();
  });

  it('é do tipo button por padrão e não envia o formulário', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    const { user } = renderUi(
      <form onSubmit={(event) => onSubmit(event.nativeEvent)}>
        <Button>Ação</Button>
      </form>,
    );
    await user.click(screen.getByRole('button', { name: 'Ação' }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('chama onClick ao clicar e não chama quando desabilitado', async () => {
    const onClick = vi.fn();
    const { user, rerender } = renderUi(<Button onClick={onClick}>Salvar</Button>);
    await user.click(screen.getByRole('button', { name: 'Salvar' }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button onClick={onClick} disabled>
        Salvar
      </Button>,
    );
    await user.click(screen.getByRole('button', { name: 'Salvar' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('aplica a variante, o formato e o className recebido', () => {
    renderUi(
      <Button variant="secondary" shape="pill" className="extra">
        Voltar
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Voltar' })).toHaveClass(
      'border-border',
      'rounded-full',
      'extra',
    );
  });
});

describe('buttonClasses', () => {
  it('gera as classes do botão primário arredondado por padrão', () => {
    expect(buttonClasses()).toContain('bg-primary');
    expect(buttonClasses()).toContain('rounded-md');
  });
});
