export type TransactionType = 'INCOME' | 'EXPENSE'

export type Category = {
  id: string
  name: string
  type: TransactionType
  sortOrder: number
}

export type Account = {
  id: string
  name: string
  type: string
  balance: number
}

export type Transaction = {
  id: string
  type: TransactionType
  amount: number
  categoryId: string
  accountId: string
  transactionDate: string
  paymentMethod: string | null
  memo: string | null
}

export type TransactionCreateRequest = {
  type: TransactionType
  amount: number
  categoryId: string
  accountId: string
  transactionDate: string
  paymentMethod?: string
  memo?: string
}

export type TransactionFormValues = {
  type: TransactionType
  amount: string
  categoryId: string
  accountId: string
  transactionDate: string
  memo: string
}
