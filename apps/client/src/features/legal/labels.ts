export const LEGAL_LABELS = {
  updatedAt: 'Atualizado em',
  draft: 'Versão preliminar, em revisão jurídica',
  toc: 'Nesta página',
  tableRegion: (columns: string[]) => `Tabela: ${columns.join(', ')}`,
} as const;
