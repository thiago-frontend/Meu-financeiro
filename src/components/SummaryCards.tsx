import type { FinancialSummary } from '../types/finance';
import { formatCurrency } from '../utils/formatters';

// Interface para os cards de resumo financeiro
interface SummaryCardsProps {
  summary: FinancialSummary;
}

//funcao para exibir os cards de resumo financeiro, com informações sobre receitas, despesas fixas, despesas variáveis e saldo livre
export function SummaryCards({ summary }: SummaryCardsProps) {
  const {
    totalReceitas,
    despesasFixas,
    despesasVariaveis,
    saldoLivre,
    percentualComprometido,
  } = summary;

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Receitas */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Entradas / Salário
        </span>
        <p className="text-2xl font-bold text-emerald-400 mt-2">
          {formatCurrency(totalReceitas)}
        </p>
        <span className="text-xs text-slate-500 mt-1 block">
          Total recebido no mês
        </span>
      </div>

      {/* Card 2: Despesas Fixas (Aluguel, etc.) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Fixas (Aluguel/Contas)
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">
            {percentualComprometido}% da renda
          </span>
        </div>
        <p className="text-2xl font-bold text-amber-400 mt-2">
          {formatCurrency(despesasFixas)}
        </p>
        <span className="text-xs text-slate-500 mt-1 block">
          Comprometimento fixo mensal
        </span>
      </div>

      {/* Card 3: Despesas Variáveis */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Gastos Variáveis
        </span>
        <p className="text-2xl font-bold text-rose-400 mt-2">
          {formatCurrency(despesasVariaveis)}
        </p>
        <span className="text-xs text-slate-500 mt-1 block">
          Alimentação, lazer e outros
        </span>
      </div>

      {/* Card 4: Saldo Livre */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Saldo Livre
        </span>
        <p
          className={`text-2xl font-bold mt-2 ${
            saldoLivre >= 0 ? 'text-slate-100' : 'text-rose-500'
          }`}
        >
          {formatCurrency(saldoLivre)}
        </p>
        <span className="text-xs text-slate-500 mt-1 block">
          Disponível para guardar ou investir
        </span>
      </div>
    </section>
  );
}