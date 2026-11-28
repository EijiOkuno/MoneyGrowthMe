import type { FormEvent } from 'react'
import type { Account, Category, TransactionFormValues, TransactionType } from '../types/models'

type Props = {
  values: TransactionFormValues
  categories: Category[]
  accounts: Account[]
  editing: boolean
  submitting: boolean
  disabled: boolean
  onChange: (patch: Partial<TransactionFormValues>) => void
  onTypeChange: (type: TransactionType) => void
  onSubmit: (e: FormEvent) => void
  onCancelEdit: () => void
}

export function TransactionForm({
  values,
  categories,
  accounts,
  editing,
  submitting,
  disabled,
  onChange,
  onTypeChange,
  onSubmit,
  onCancelEdit,
}: Props) {
  const filteredCategories = categories.filter((c) => c.type === values.type)

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-800">
        {editing ? '取引編集' : '取引登録'}
      </h2>

      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="type"
              checked={values.type === 'EXPENSE'}
              onChange={() => onTypeChange('EXPENSE')}
            />
            支出
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="type"
              checked={values.type === 'INCOME'}
              onChange={() => onTypeChange('INCOME')}
            />
            収入
          </label>
        </div>

        <label className="block text-sm text-slate-600">
          金額（円）
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            value={values.amount}
            onChange={(e) => onChange({ amount: e.target.value })}
            inputMode="numeric"
          />
        </label>

        <label className="block text-sm text-slate-600">
          カテゴリー
          <select
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            value={values.categoryId}
            onChange={(e) => onChange({ categoryId: e.target.value })}
          >
            {filteredCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm text-slate-600">
          口座
          <select
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            value={values.accountId}
            onChange={(e) => onChange({ accountId: e.target.value })}
          >
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm text-slate-600">
          日付
          <input
            type="date"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            value={values.transactionDate}
            onChange={(e) => onChange({ transactionDate: e.target.value })}
          />
        </label>

        <label className="block text-sm text-slate-600">
          メモ
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            value={values.memo}
            onChange={(e) => onChange({ memo: e.target.value })}
          />
        </label>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={disabled || submitting}
            className="rounded-lg bg-slate-800 px-4 py-2 text-white disabled:opacity-50"
          >
            {submitting ? '保存中...' : editing ? '更新する' : '登録する'}
          </button>
          {editing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700"
            >
              キャンセル
            </button>
          )}
        </div>
      </form>
    </section>
  )
}
