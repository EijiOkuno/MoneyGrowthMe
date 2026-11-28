import type { Account, Category, Transaction } from '../types/models'
import { formatYen, typeLabel } from '../utils/format'

type Props = {
  transactions: Transaction[]
  categories: Category[]
  accounts: Account[]
  onEdit: (transaction: Transaction) => void
  onDelete: (id: string) => void
}

export function TransactionList({
  transactions,
  categories,
  accounts,
  onEdit,
  onDelete,
}: Props) {
  function categoryName(id: string): string {
    return categories.find((c) => c.id === id)?.name ?? id
  }

  function accountName(id: string): string {
    return accounts.find((a) => a.id === id)?.name ?? id
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">最近の取引</h2>

      {transactions.length === 0 ? (
        <p className="text-slate-500">まだ取引がありません</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {transactions.map((transaction) => (
            <li
              key={transaction.id}
              className="flex items-start justify-between gap-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-800">
                  {typeLabel(transaction.type)} / {categoryName(transaction.categoryId)}
                </p>
                <p className="text-sm text-slate-500">
                  {transaction.transactionDate} ・ {accountName(transaction.accountId)}
                  {transaction.memo ? ` ・ ${transaction.memo}` : ''}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <p
                  className={
                    transaction.type === 'INCOME'
                      ? 'font-semibold text-emerald-600'
                      : 'font-semibold text-slate-800'
                  }
                >
                  {transaction.type === 'INCOME' ? '+' : '-'}
                  {formatYen(transaction.amount)}
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => onEdit(transaction)}
                    className="text-sm text-slate-600 hover:underline"
                  >
                    編集
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(transaction.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    削除
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
