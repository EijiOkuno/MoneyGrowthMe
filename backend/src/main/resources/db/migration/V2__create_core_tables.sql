-- 口座
CREATE TABLE accounts (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  type       TEXT NOT NULL, -- CASH / BANK / OTHER
  balance    INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- カテゴリー
CREATE TABLE categories (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  type       TEXT NOT NULL, -- INCOME / EXPENSE
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (name, type)
);

-- 取引
CREATE TABLE transactions (
  id                      TEXT PRIMARY KEY,
  type                    TEXT NOT NULL, -- INCOME / EXPENSE / TRANSFER
  amount                  INTEGER NOT NULL CHECK (amount >= 0),
  category_id             TEXT,
  account_id              TEXT NOT NULL,
  destination_account_id  TEXT,
  transaction_date        TEXT NOT NULL, -- YYYY-MM-DD
  payment_method          TEXT,
  memo                    TEXT,
  created_at              TEXT NOT NULL,
  updated_at              TEXT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (account_id) REFERENCES accounts(id),
  FOREIGN KEY (destination_account_id) REFERENCES accounts(id),
  CHECK (
    (type IN ('INCOME', 'EXPENSE') AND category_id IS NOT NULL AND destination_account_id IS NULL)
    OR
    (type = 'TRANSFER' AND destination_account_id IS NOT NULL)
  )
);

CREATE INDEX idx_transactions_date ON transactions(transaction_date);
CREATE INDEX idx_transactions_category ON transactions(category_id);
CREATE INDEX idx_transactions_account ON transactions(account_id);

-- 初期口座
INSERT INTO accounts (id, name, type, balance, sort_order, created_at, updated_at) VALUES
  ('a0000000-0000-4000-8000-000000000001', '現金', 'CASH', 0, 1, datetime('now'), datetime('now')),
  ('a0000000-0000-4000-8000-000000000002', '銀行', 'BANK', 0, 2, datetime('now'), datetime('now'));

-- 初期カテゴリー（収入）
INSERT INTO categories (id, name, type, sort_order, created_at, updated_at) VALUES
  ('c1000000-0000-4000-8000-000000000001', '給与', 'INCOME', 1, datetime('now'), datetime('now')),
  ('c1000000-0000-4000-8000-000000000002', '賞与', 'INCOME', 2, datetime('now'), datetime('now')),
  ('c1000000-0000-4000-8000-000000000003', '副業', 'INCOME', 3, datetime('now'), datetime('now')),
  ('c1000000-0000-4000-8000-000000000004', '投資収益', 'INCOME', 4, datetime('now'), datetime('now')),
  ('c1000000-0000-4000-8000-000000000005', 'その他', 'INCOME', 5, datetime('now'), datetime('now'));

-- 初期カテゴリー（支出）
INSERT INTO categories (id, name, type, sort_order, created_at, updated_at) VALUES
  ('c2000000-0000-4000-8000-000000000001', '食費', 'EXPENSE', 1, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000002', '交通費', 'EXPENSE', 2, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000003', '住居費', 'EXPENSE', 3, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000004', '光熱費', 'EXPENSE', 4, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000005', '通信費', 'EXPENSE', 5, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000006', '娯楽・交際費', 'EXPENSE', 6, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000007', '日用品', 'EXPENSE', 7, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000008', '医療費', 'EXPENSE', 8, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000009', '保険', 'EXPENSE', 9, datetime('now'), datetime('now')),
  ('c2000000-0000-4000-8000-000000000010', 'その他', 'EXPENSE', 10, datetime('now'), datetime('now'));