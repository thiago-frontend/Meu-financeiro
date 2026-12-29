import { useState, type FormEvent } from 'react';
import type { Goal } from '../types/finance';
import { formatCurrency } from '../utils/formatters';

// Interface para o componente de acompanhamento de metas financeiras
interface GoalsTrackerProps {
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, 'id'>) => void;
  onContributeGoal: (goalId: string, amount: number) => void;
  onDeleteGoal: (goalId: string) => void;
}

//funcao para exibir o acompanhamento de metas financeiras, com formulário para criar metas, lista de metas e botões de aporte rápido
export function GoalsTracker({
  goals,
  onAddGoal,
  onContributeGoal,
  onDeleteGoal,
}: GoalsTrackerProps) {
  const [titulo, setTitulo] = useState('');
  const [valorAlvo, setValorAlvo] = useState('');
  const [valorAtual, setValorAtual] = useState('');

  // Função para lidar com o envio do formulário de criação de metas, validando os campos e chamando a função onAddGoal
  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const target = parseFloat(valorAlvo.replace(',', '.'));
    const current = valorAtual ? parseFloat(valorAtual.replace(',', '.')) : 0;

    if (!titulo.trim() || isNaN(target) || target <= 0 || isNaN(current) || current < 0) {
      return;
    }

    onAddGoal({
      titulo: titulo.trim(),
      valorAlvo: target,
      valorAtual: Math.min(current, target),
    });

    setTitulo('');
    setValorAlvo('');
    setValorAtual('');
  }

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Minhas Metas Financeiras
          </h2>
          <p className="text-xs text-slate-400">
            Acompanhe seus objetivos e registre aportes ao longo do tempo
          </p>
        </div>
      </div>

      {/* Formulário para criar meta */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-800/50 border border-slate-800 p-3.5 rounded-lg"
      >
        <input
          type="text"
          placeholder="Nome da meta (ex: Reserva)"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          className="sm:col-span-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
        <input
          type="number"
          step="0.01"
          min="1"
          placeholder="Valor alvo (R$)"
          value={valorAlvo}
          onChange={(e) => setValorAlvo(e.target.value)}
          required
          className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
        <div className="flex gap-2">
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Já guardado"
            value={valorAtual}
            onChange={(e) => setValorAtual(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold px-4 rounded-lg text-sm transition-colors shrink-0 cursor-pointer"
          >
            Criar
          </button>
        </div>
      </form>

      {/* Lista de Metas */}
      {goals.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-sm border border-dashed border-slate-800 rounded-lg">
          Nenhuma meta cadastrada ainda. Crie sua primeira meta acima!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goals.map((goal) => {
            const rawPercent =
              goal.valorAlvo > 0 ? (goal.valorAtual / goal.valorAlvo) * 100 : 0;
            const progress = Math.min(Math.round(rawPercent), 100);

            return (
              <div
                key={goal.id}
                className="bg-slate-800/60 border border-slate-800 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      {goal.titulo}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {formatCurrency(goal.valorAtual)} de{' '}
                      {formatCurrency(goal.valorAlvo)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      {progress}%
                    </span>
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      title="Excluir meta"
                      className="text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Barra de Progresso */}
                <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Botões de aporte rápido */}
                <div className="flex items-center gap-2 pt-1">
                  {[50, 100, 250].map((aporte) => (
                    <button
                      key={aporte}
                      type="button"
                      onClick={() => onContributeGoal(goal.id, aporte)}
                      className="text-xs bg-slate-900 hover:bg-slate-700 text-slate-300 border border-slate-700 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                    >
                      + {formatCurrency(aporte)}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}