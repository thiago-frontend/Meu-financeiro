import { useState, useMemo } from 'react';
import type { Transaction, Goal } from './types/finance';
import { useLocalStorage } from './hooks/useLocalStorage';
import { calculateSummary } from './utils/calculations';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { ChartsSection } from './components/ChartsSection';
import { GoalsTracker } from './components/GoalsTracker';

export function App() {
  // Mês atual no formato YYYY-MM para o filtro inicial
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  });

  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    '@financas:transactions',
    []
  );

  const [goals, setGoals] = useLocalStorage<Goal[]>('@financas:goals', []);

  // Filtra lançamentos apenas do mês selecionado
  const monthlyTransactions = useMemo(() => {
    return transactions
      .filter((t) => t.data.startsWith(selectedMonth))
      .sort((a, b) => b.data.localeCompare(a.data));
  }, [transactions, selectedMonth]);

  // Calcula indicadores do mês
  const summary = useMemo(() => {
    return calculateSummary(monthlyTransactions);
  }, [monthlyTransactions]);

  // funcao para lidar com a adicao de uma nova transacao, gerando um ID unico e adicionando-a na lista de transacoes
  function handleAddTransaction(newTx: Omit<Transaction, 'id'>) {
    const transaction: Transaction = {
      ...newTx,
      id: crypto.randomUUID(),
    };
    setTransactions((prev) => [transaction, ...prev]);
  }

  // funcao para lidar com a exclusao de uma transacao, removendo-a da lista de transacoes
  function handleDeleteTransaction(id: string) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  // funacao para lidar com a adicao de uma nova meta, gerando um ID unico e chamando a funcao onAddGoal
  function handleAddGoal(newGoal: Omit<Goal, 'id'>) {
    const goal: Goal = {
      ...newGoal,
      id: crypto.randomUUID(),
    };
    setGoals((prev) => [goal, ...prev]);
  }

  // funcao para lidar com o aporte em uma meta, atualizando o valor atual da meta e garantindo que não ultrapasse o valor alvo
  function handleContributeGoal(goalId: string, amount: number) {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id !== goalId) return goal;
        const updated = Math.min(goal.valorAtual + amount, goal.valorAlvo);
        return { ...goal, valorAtual: updated };
      })
    );
  }

  // funcao para lidar com a exclusao de uma meta, removendo-a da lista de metas
  function handleDeleteGoal(goalId: string) {
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-12">
      <Header
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
      />

      <main className="max-w-6xl mx-auto px-4 pt-6 space-y-6">
        {/* Cards principais de Salário, Aluguel/Fixas, Variáveis e Saldo */}
        <SummaryCards summary={summary} />

        {/* Gráficos de Entradas vs Saídas e Gastos por Categoria */}
        <ChartsSection transactions={monthlyTransactions} />

        {/* Formulário de Cadastro + Histórico do Mês */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </div>
          <div className="lg:col-span-7">
            <TransactionList
              transactions={monthlyTransactions}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </div>
        </section>

        {/* Rastreador de Metas */}
        <GoalsTracker
          goals={goals}
          onAddGoal={handleAddGoal}
          onContributeGoal={handleContributeGoal}
          onDeleteGoal={handleDeleteGoal}
        />
      </main>
    </div>
  );
}

export default App;