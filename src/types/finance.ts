export type TransactionType = 'receita' | 'despesa';

// Interface para categorias de transações financeiras
export type TransactionCategory =
  | 'Salário'
  | 'Moradia'
  | 'Alimentação'
  | 'Transporte'
  | 'Lazer'
  | 'Outros';

  // Interface para transações financeiras
export interface Transaction {
  id: string;
  descricao: string;
  valor: number;
  tipo: TransactionType;
  categoria: TransactionCategory;
  fixa: boolean;
  data: string;
}

// Interface para metas financeiras
export interface Goal {
  id: string;
  titulo: string;
  valorAlvo: number;
  valorAtual: number;
}

// Interface para o resumo financeiro
export interface FinancialSummary {
  totalReceitas: number;
  despesasFixas: number;
  despesasVariaveis: number;
  saldoLivre: number;
  percentualComprometido: number;
}