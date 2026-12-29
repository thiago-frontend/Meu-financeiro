import type { Transaction, FinancialSummary } from '../types/finance';

export function calculateSummary(transactions: Transaction[]): FinancialSummary {
  const totalReceitas = transactions
  //acc e t significam acumulador e transação, respectivamente. O acumulador é o valor que está sendo acumulado ao longo da redução, enquanto a transação é o item atual do array que está sendo processado.
    .filter((t) => t.tipo === 'receita')
    .reduce((acc, t) => acc + t.valor, 0);

  const despesasFixas = transactions
    .filter((t) => t.tipo === 'despesa' && t.fixa)
    .reduce((acc, t) => acc + t.valor, 0);

  const despesasVariaveis = transactions
    .filter((t) => t.tipo === 'despesa' && !t.fixa)
    .reduce((acc, t) => acc + t.valor, 0);

  const saldoLivre = totalReceitas - (despesasFixas + despesasVariaveis);

  const percentualComprometido =
  // Math.round significa arredondar o valor para o inteiro mais próximo
    totalReceitas > 0 ? Math.round((despesasFixas / totalReceitas) * 100) : 0;

  return {
    totalReceitas,
    despesasFixas,
    despesasVariaveis,
    saldoLivre,
    percentualComprometido,
  };
}