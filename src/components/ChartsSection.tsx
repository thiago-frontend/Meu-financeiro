import type { Transaction, TransactionCategory } from '../types/finance';
import { formatCurrency } from '../utils/formatters';

// Interface para a seção de gráficos financeiros
interface ChartsSectionProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS: Record<TransactionCategory, string> = {
  Salário: 'bg-emerald-500',
  Moradia: 'bg-amber-500',
  Alimentação: 'bg-orange-500',
  Transporte: 'bg-sky-500',
  Lazer: 'bg-violet-500',
  Outros: 'bg-slate-400',
};

//funcao para exibir a seção de gráficos financeiros, com comparativo de entradas e saídas e gráfico de gastos por categoria
export function ChartsSection({ transactions }: ChartsSectionProps) {
  const expenses = transactions.filter((t) => t.tipo === 'despesa');
  const totalExpenses = expenses.reduce((acc, t) => acc + t.valor, 0);

  const totalIncome = transactions
    .filter((t) => t.tipo === 'receita')
    .reduce((acc, t) => acc + t.valor, 0);

  // Agrupa gastos por categoria
  const categoryTotals = expenses.reduce<Record<string, number>>((acc, item) => {
    acc[item.categoria] = (acc[item.categoria] || 0) + item.valor;
    return acc;
  }, {});

  const sortedCategories = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  );

  // Proporção para o gráfico comparativo Entradas vs Saídas
  const maxFlow = Math.max(totalIncome, totalExpenses, 1);
  const incomeWidth = Math.round((totalIncome / maxFlow) * 100);
  const expenseWidth = Math.round((totalExpenses / maxFlow) * 100);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Gráfico 1: Entradas vs Saídas */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Entradas vs. Saídas
          </h2>
          <p className="text-xs text-slate-400">
            Comparativo do fluxo financeiro no mês selecionado
          </p>
        </div>

        <div className="space-y-4">
          {/* Barra Entradas */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-300 font-medium">Total de Entradas</span>
              <span className="text-emerald-400 font-semibold">
                {formatCurrency(totalIncome)}
              </span>
            </div>
            <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${incomeWidth}%` }}
              />
            </div>
          </div>

          {/* Barra Saídas */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-300 font-medium">Total de Saídas</span>
              <span className="text-rose-400 font-semibold">
                {formatCurrency(totalExpenses)}
              </span>
            </div>
            <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-500 rounded-full transition-all duration-300"
                style={{ width: `${expenseWidth}%` }}
              />
            </div>
          </div>
        </div>

        {/* Resumo visual em SVG */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Balanço do período:</span>
          <span
            className={`font-semibold ${
              totalIncome - totalExpenses >= 0
                ? 'text-emerald-400'
                : 'text-rose-400'
            }`}
          >
            {formatCurrency(totalIncome - totalExpenses)}
          </span>
        </div>
      </div>

      {/* Gráfico 2: Gastos por Categoria */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Gastos por Categoria
          </h2>
          <p className="text-xs text-slate-400">
            Onde o seu dinheiro está indo neste mês
          </p>
        </div>

        {sortedCategories.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm border border-dashed border-slate-800 rounded-lg">
            Sem despesas registradas neste mês para gerar o gráfico.
          </div>
        ) : (
          <div className="space-y-3">
            {sortedCategories.map(([category, amount]) => {
              const percentage =
                totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0;
              const colorClass =
                CATEGORY_COLORS[category as TransactionCategory] || 'bg-slate-400';

              return (
                <div key={category} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${colorClass}`} />
                      <span className="text-slate-200 font-medium">{category}</span>
                    </div>
                    <span className="text-slate-400">
                      <strong className="text-slate-200">
                        {formatCurrency(amount)}
                      </strong>{' '}
                      ({percentage}%)
                    </span>
                  </div>

                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${colorClass} rounded-full transition-all duration-300`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}