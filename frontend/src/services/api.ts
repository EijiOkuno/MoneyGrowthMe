import type {
  Account,
  Category,
  Transaction,
  TransactionCreateRequest,
} from '../types/models'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || `API Error: ${response.status}`)
  }

  return response.json() as Promise<T>
}

async function requestVoid(path: string, init?: RequestInit): Promise<void> {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || `API Error: ${response.status}`)
  }
}

export const api = {
  getCategories: () => request<Category[]>('/api/categories'),
  getAccounts: () => request<Account[]>('/api/accounts'),
  getTransactions: () => request<Transaction[]>('/api/transactions'),

  createTransaction: (body: TransactionCreateRequest) =>
    request<Transaction>('/api/transactions', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  updateTransaction: (id: string, body: TransactionCreateRequest) =>
    request<Transaction>(`/api/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  deleteTransaction: (id: string) =>
    requestVoid(`/api/transactions/${id}`, {
      method: 'DELETE',
    }),
}
