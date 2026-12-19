/** Blocos de texto das páginas legais. `**trecho**` vira negrito. */
export type LegalBlock =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { table: { head: string[]; rows: string[][] } };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalDocument = {
  title: string;
  description: string;
  /** Data da versão, em AAAA-MM-DD. */
  updatedAt: string;
  draft: boolean;
  sections: LegalSection[];
};
