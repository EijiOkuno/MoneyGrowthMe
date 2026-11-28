export function today(): string {
  return new Date().toISOString().slice(0, 10)
}

export function formatYen(amount: number): string {
  return `${new Intl.NumberFormat('ja-JP').format(amount)}円`
}

export function typeLabel(type: 'INCOME' | 'EXPENSE'): string {
  return type === 'INCOME' ? '収入' : '支出'
}
