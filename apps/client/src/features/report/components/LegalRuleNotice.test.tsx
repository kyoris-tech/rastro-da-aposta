import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderUi } from '@/test/render-ui';
import { makeRule } from '../test/factories';
import { LegalRuleNotice } from './LegalRuleNotice';

describe('LegalRuleNotice', () => {
  it('mostra a norma vigente vinda da API com data e link da fonte', () => {
    renderUi(<LegalRuleNotice rule={makeRule()} />);
    expect(screen.getByRole('complementary', { name: 'Regra vigente' })).toBeInTheDocument();
    expect(screen.getByText('Medida Provisória nº 1.394/2026')).toBeInTheDocument();
    expect(screen.getByText('Em vigor desde 25 de setembro de 2026')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ler a norma/ })).toHaveAttribute(
      'href',
      'https://exemplo.test/norma',
    );
  });

  it('troca o texto quando a norma muda, sem nada fixo no código', () => {
    renderUi(
      <LegalRuleNotice rule={makeRule({ title: 'Lei nº 15.000/2027', summary: 'Nova regra.' })} />,
    );
    expect(screen.getByText('Lei nº 15.000/2027')).toBeInTheDocument();
    expect(screen.getByText('Nova regra.')).toBeInTheDocument();
  });
});
