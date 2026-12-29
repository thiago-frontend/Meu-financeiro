import { useState } from 'react';
import type { Transaction } from '../types/finance';
import { formatCurrency, formatDate } from '../utils/formatters';

//funcao para exibir a lista de transações financeiras, com filtros e opção de exclusão
interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

type FilterOption = 'todas' | 'receita' | 'fixa' | 'variavel';

//funcao para exibir a lista de transações financeiras, com filtros e opção de exclusão
export function TransactionList({
  transactions,
  onDeleteTransaction,
}: TransactionListProps) {
  const [filter, setFilter] = useState<FilterOption>('todas');

  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'receita') return t.tipo === 'receita';
    if (filter === 'fixa') return t.tipo === 'despesa' && t.fixa;
    if (filter === 'variavel') return t.tipo === 'despesa' && !t.fixa;
    return true;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-base font-semibold text-slate-100">
          Histórico do Mês ({filteredTransactions.length})
        </h2>

        {/* Filtros Rápidos */}
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'todas', label: 'Todas' },
              { id: 'receita', label: 'Entradas' },
              { id: 'fixa', label: 'Fixas' },
              { id: 'variavel', label: 'Variáveis' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="text-center py-10 text-slate-500 text-sm border border-dashed border-slate-800 rounded-lg">
          Nenhum lançamento encontrado para este filtro.
        </div>
      ) : (
        <ul className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {filteredTransactions.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 bg-slate-800/60 border border-slate-800 hover:border-slate-700 rounded-lg px-3.5 py-2.5 transition-colors"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-slate-100 truncate">
                    {item.descricao}
                  </p>
                  {item.fixa && (
                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 shrink-0">
                      Fixa
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {item.categoria} • {formatDate(item.data)}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`text-sm font-semibold ${
                    item.tipo === 'receita'
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }`}
                >
                  {item.tipo === 'receita' ? '+' : '-'}{' '}
                  {formatCurrency(item.valor)}
                </span>

                <button
                  onClick={() => onDeleteTransaction(item.id)}
                  title="Excluir lançamento"
                  className="text-slate-500 hover:text-rose-400 text-xs px-1.5 py-1 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}