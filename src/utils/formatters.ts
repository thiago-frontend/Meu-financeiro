// Função para formatar o valor monetário no formato brasileiro (R$ 1.234,56)
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

// Função para formatar a data no formato brasileiro (dd/mm/yyyy)
export function formatDate(datastring: string): string{
  const [year, month, day] = datastring.split('-');
  return `${day}/${month}/${year}`;
}