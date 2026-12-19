export interface LegalTableData {
  head: string[];
  rows: string[][];
}

export type LegalBlock =
  { p: string } | { h3: string } | { ul: string[] } | { table: LegalTableData };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  title: string;
  description: string;
  updatedAt: string;
  draft: boolean;
  sections: LegalSection[];
}
