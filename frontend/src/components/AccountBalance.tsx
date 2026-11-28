import type { Account } from '../types/models'
import { formatYen } from '../utils/format'

type Props = {
  accounts: Account[]
  loading: boolean
}

export function AccountBalance({ accounts, loading }: Props) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">口座残高</h2>
      {loading ? (
        <p className="text-slate-500">読み込み中...</p>
      ) : (
        <ul className="space-y-2">
          {accounts.map((account) => (
            <li key={account.id} className="flex justify-between text-slate-700">
              <span>{account.name}</span>
              <span className="font-medium">{formatYen(account.balance)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
