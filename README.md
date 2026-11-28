# MyFinance（マネーフロントユー）

個人利用向けのローカル家計簿アプリです。  
Money Forward などの外部サービスとは無関係の、学習・個人利用プロジェクトです。

- Frontend: React 19 + TypeScript + Vite + Tailwind CSS
- Backend: Java 25 + Spring Boot 4.2（SNAPSHOT）+ Spring Data JDBC + Flyway
- Database: SQLite（`~/.myfinance/myfinance.db`）
- 将来: Electron による macOS デスクトップ化

## 必要条件

| 項目 | バージョン目安 |
|------|----------------|
| Java | 25（OpenJDK） |
| Node.js | 24 系 |
| pnpm | 11 系 |

## ディレクトリ構成

```text
MyFinance/
├── frontend/   # React アプリ
├── backend/    # Spring Boot API
├── database/   # マイグレーション参照用（実体は backend の Flyway）
├── docs/       # 設計・仕様ドキュメント
└── scripts/    # 補助スクリプト（予定）
```

## 初回セットアップ

### Backend

```bash
cd backend
./gradlew build
```

### Frontend

```bash
cd frontend
pnpm install
```

SQLite 用ディレクトリ（初回のみ）:

```bash
mkdir -p ~/.myfinance
```

## 起動方法（開発）

2つのターミナルで起動します。

### 1. Backend API

```bash
cd backend
./gradlew bootRun
```

- URL: `http://127.0.0.1:8080`（localhost のみ）
- Health: `GET /api/health`

```bash
curl http://127.0.0.1:8080/api/health
```

### 2. Frontend

```bash
cd frontend
pnpm dev
```

ブラウザで Vite が表示する URL（通常 `http://localhost:5173`）を開きます。  
`/api` は Vite プロキシ経由で Backend に転送されます。

## 主な API

| Method | Path | 内容 |
|--------|------|------|
| GET | `/api/health` | 疎通確認 |
| GET | `/api/categories` | カテゴリー一覧 |
| GET | `/api/accounts` | 口座一覧 |
| GET/POST | `/api/transactions` | 取引一覧 / 登録 |
| PUT/DELETE | `/api/transactions/{id}` | 取引更新 / 削除 |

## 現在の実装状況

- [x] 開発環境（Spring Boot + React + SQLite + Flyway）
- [x] 取引の登録・一覧・編集・削除
- [x] 口座残高の連動更新
- [ ] カテゴリー / 口座の管理画面
- [ ] ダッシュボード集計・グラフ
- [ ] Electron 化
- [ ] バックアップ / 復元

詳細は `docs/requirements.md` および `frontend/README.md` を参照してください。

## ライセンス

個人学習用。公開・配布時は名称と免責を確認すること。
