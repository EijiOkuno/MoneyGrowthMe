import { useEffect, useState, type FormEvent } from 'react'
import { AccountBalance } from './components/AccountBalance'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { api } from './services/api'
import type {
  Account,
  Category,
  Transaction,
  TransactionFormValues,
  TransactionType,
} from './types/models'
import { today } from './utils/format'

function createEmptyForm(accountId = ''): TransactionFormValues {
  return {
    type: 'EXPENSE',
    amount: '1200',
    categoryId: '',
    accountId,
    transactionDate: today(),
    memo: '',
  }
}

export default function App() {
  const [categories, setCategories] = useState<Category[]>([])
  const [accounts, setAccounts] = useState<Account[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])

  const [form, setForm] = useState<TransactionFormValues>(createEmptyForm())
  const [editingId, setEditingId] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function refreshAccountsAndTransactions() {
    const [nextAccounts, nextTransactions] = await Promise.all([
      api.getAccounts(),
      api.getTransactions(),
    ])
    setAccounts(nextAccounts)
    setTransactions(nextTransactions)
  }

  async function loadAll() {
    setLoading(true)
    setError(null)
    try {
      const [nextCategories, nextAccounts, nextTransactions] = await Promise.all([
        api.getCategories(),
        api.getAccounts(),
        api.getTransactions(),
      ])

      setCategories(nextCategories)
      setAccounts(nextAccounts)
      setTransactions(nextTransactions)

      const defaultAccountId = nextAccounts[0]?.id ?? ''
      const defaultCategoryId =
        nextCategories.find((c) => c.type === 'EXPENSE')?.id ?? ''

      setForm((prev) => ({
        ...prev,
        accountId: prev.accountId || defaultAccountId,
        categoryId: prev.categoryId || defaultCategoryId,
      }))
    } catch (e) {
      setError(e instanceof Error ? e.message : '読み込みに失敗しました')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAll()
  }, [])

  function patchForm(patch: Partial<TransactionFormValues>) {
    setForm((prev) => ({ ...prev, ...patch }))
  }

  function handleTypeChange(type: TransactionType) {
    const nextCategoryId = categories.find((c) => c.type === type)?.id ?? ''
    setForm((prev) => ({
      ...prev,
      type,
      categoryId: nextCategoryId,
    }))
  }

  function startEdit(transaction: Transaction) {
    setEditingId(transaction.id)
    setForm({
      type: transaction.type,
      amount: String(transaction.amount),
      categoryId: transaction.categoryId,
      accountId: transaction.accountId,
      transactionDate: transaction.transactionDate,
      memo: transaction.memo ?? '',
    })
    setError(null)
    setMessage(null)
  }

  function cancelEdit() {
    setEditingId(null)
    setForm({
      ...createEmptyForm(accounts[0]?.id ?? ''),
      categoryId: categories.find((c) => c.type === 'EXPENSE')?.id ?? '',
    })
    setMessage(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    setMessage(null)

    const amount = Number(form.amount)
    if (!Number.isInteger(amount) || amount < 0) {
      setError('金額は0以上の整数で入力してください')
      setSubmitting(false)
      return
    }
    if (!form.categoryId || !form.accountId || !form.transactionDate) {
      setError('必須項目を入力してください')
      setSubmitting(false)
      return
    }

    const body = {
      type: form.type,
      amount,
      categoryId: form.categoryId,
      accountId: form.accountId,
      transactionDate: form.transactionDate,
      memo: form.memo || undefined,
    }

    try {
      if (editingId) {
        await api.updateTransaction(editingId, body)
        setMessage('取引を更新しました')
        setEditingId(null)
      } else {
        await api.createTransaction(body)
        setMessage('取引を登録しました')
      }

      setForm((prev) => ({
        ...createEmptyForm(prev.accountId),
        categoryId:
          categories.find((c) => c.type === 'EXPENSE')?.id ?? prev.categoryId,
      }))
      await refreshAccountsAndTransactions()
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存に失敗しました')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('この取引を削除しますか？')) return

    setError(null)
    setMessage(null)
    try {
      await api.deleteTransaction(id)
      if (editingId === id) {
        cancelEdit()
      }
      setMessage('取引を削除しました')
      await refreshAccountsAndTransactions()
    } catch (err) {
      setError(err instanceof Error ? err.message : '削除に失敗しました')
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <header>
          <h1 className="text-3xl font-bold text-slate-800">マネーフロントユー</h1>
          <p className="mt-1 text-slate-500">取引の登録・編集（開発中）</p>
        </header>

        {error && (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}
        {message && (
          <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </p>
        )}

        <AccountBalance accounts={accounts} loading={loading} />

        <TransactionForm
          values={form}
          categories={categories}
          accounts={accounts}
          editing={editingId !== null}
          submitting={submitting}
          disabled={loading}
          onChange={patchForm}
          onTypeChange={handleTypeChange}
          onSubmit={handleSubmit}
          onCancelEdit={cancelEdit}
        />

        <TransactionList
          transactions={transactions}
          categories={categories}
          accounts={accounts}
          onEdit={startEdit}
          onDelete={(id) => void handleDelete(id)}
        />
      </div>
    </main>
  )
}
