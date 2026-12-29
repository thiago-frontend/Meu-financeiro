import { useState, type FormEvent } from 'react';
import type {
  Transaction,
  TransactionCategory,
  TransactionType,
} from '../types/finance';

// Interface para o formulário de transações financeiras
interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

const CATEGORIES: TransactionCategory[] = [
  'Salário',
  'Moradia',
  'Alimentação',
  'Transporte',
  'Lazer',
  'Outros',
];

//funcao para exibir o formulário de transações financeiras, com campos para descrição, valor, tipo, categoria, data e se é fixa ou não
export function TransactionForm({ onAddTransaction }: TransactionFormProps) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState<TransactionType>('despesa');
  const [categoria, setCategoria] = useState<TransactionCategory>('Moradia');
  const [fixa, setFixa] = useState(true);
  const [data, setData] = useState(() => new Date().toISOString().split('T')[0]);

  function handleCategoryChange(newCategory: TransactionCategory) {
    setCategoria(newCategory);
    // Facilita o uso: Salário e Moradia (aluguel) geralmente são fixos
    if (newCategory === 'Salário') {
      setTipo('receita');
      setFixa(true);
    } else if (newCategory === 'Moradia') {
      setTipo('despesa');
      setFixa(true);
    } else {
      setTipo('despesa');
      setFixa(false);
    }
  }

  // Função para lidar com o envio do formulário, validando os campos e chamando a função onAddTransaction
  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const numericValue = parseFloat(valor.replace(',', '.'));
    if (!descricao.trim() || isNaN(numericValue) || numericValue <= 0) return;

    onAddTransaction({
      descricao: descricao.trim(),
      valor: numericValue,
      tipo,
      categoria,
      fixa,
      data,
    });

    setDescricao('');
    setValor('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
    >
      <h2 className="text-base font-semibold text-slate-100">
        Novo Lançamento
      </h2>

      {/* Seletor Rápido: Receita ou Despesa */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setTipo('receita')}
          className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
            tipo === 'receita'
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          + Entrada (Salário)
        </button>
        <button
          type="button"
          onClick={() => setTipo('despesa')}
          className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
            tipo === 'despesa'
              ? 'bg-rose-500/20 border-rose-500 text-rose-400'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          - Saída (Gasto)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Descrição</label>
          <input
            type="text"
            placeholder="Ex: Salário, Aluguel, Mercado..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1">Valor (R$)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0,00"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            required
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Categoria</label>
          <select
            value={categoria}
            onChange={(e) =>
              handleCategoryChange(e.target.value as TransactionCategory)
            }
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-slate-400 mb-1">Data</label>
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
        <input
          type="checkbox"
          checked={fixa}
          onChange={(e) => setFixa(e.target.checked)}
          className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-0"
        />
        <span className="text-xs text-slate-300">
          Conta/Renda Fixa mensal (ex: Aluguel, Salário, Internet)
        </span>
      </label>

      <button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
      >
        Adicionar Lançamento
      </button>
    </form>
  );
}