# MoneyFrontYou（Frontend）

個人利用のネタ家計簿アプリ **マネーフロントユー** のフロントエンドです。  
（Money Forward / マネーフォワードとは無関係の個人学習・ローカル利用プロジェクトです。）

リポジトリ全体の起動方法は [../README.md](../README.md) を参照してください。

## 技術スタック

| 項目 | 内容 |
|------|------|
| 言語 | TypeScript |
| UI | React 19 |
| ビルド | Vite 8 |
| スタイル | Tailwind CSS 4（`@tailwindcss/vite`） |
| パッケージマネージャ | pnpm |

## セットアップ / 起動

```bash
pnpm install
pnpm dev
```

Backend（`http://127.0.0.1:8080`）起動後、Vite の `/api` プロキシ経由で API を呼び出します。

## ディレクトリ構成

```text
frontend/src/
├── App.tsx
├── main.tsx
├── index.css
├── components/     # AccountBalance / TransactionForm / TransactionList
├── services/       # API クライアント
├── types/          # 型定義
└── utils/          # 表示ユーティリティ
```

## スクリプト

| コマンド | 説明 |
|----------|------|
| `pnpm dev` | 開発サーバー |
| `pnpm build` | 型チェック + 本番ビルド |
| `pnpm preview` | ビルド結果プレビュー |
| `pnpm lint` | ESLint |

## 現在の実装状況

- [x] Vite + React + TypeScript + Tailwind
- [x] API プロキシ
- [x] 取引登録・編集・削除・一覧
- [x] 口座残高表示
- [ ] サイドメニュー / ルーティング
- [ ] ダッシュボード
- [ ] Electron

## 免責

本アプリは個人学習・ローカル利用目的の非公式プロジェクトです。  
Money Forward / マネーフォワードおよび関連サービスとは一切関係ありません。
