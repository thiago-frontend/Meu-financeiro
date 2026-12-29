// Interface para o cabeçalho do aplicativo, com título, descrição e filtro de período
interface HeaderProps {
  selectedMonth: string;
  onMonthChange: (month: string) => void;
}

//funcao para exibir o cabeçalho do aplicativo, com título, descrição e filtro de período
export function Header({ selectedMonth, onMonthChange }: HeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-1xl font-bold text-white text-shadow-lg text-shadow-sky-300/30">
            <span className="w-3 h-3 rounded-full bg-emerald-200 inline-block mr-2"></span>
            Meu financeiro
          </h1>
          <p className="text-xs text-slate-400">
            Controle de salário, custos fixos e metas pessoais
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="month-filter" className="text-sm text-slate-400">
            Período:
          </label>
          <input
            id="month-filter"
            type="month"
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-slate-100 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>
    </header>
  );
}