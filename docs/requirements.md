# MyFinance 要件概要

個人向けローカル家計簿アプリの要件要約です。詳細仕様は開発時のシステム仕様書 v1.0 に準拠します。

## 目的

- 収入・支出・口座残高を一元管理する
- 将来的に株式・投信・暗号資産などの資産管理へ拡張する
- Java / Spring Boot / React / TypeScript / SQLite / Electron の実践学習

## 基本仕様

| 項目 | 内容 |
|------|------|
| 種別 | デスクトップ（当面はブラウザ開発） |
| OS | macOS / Apple Silicon |
| 通貨 | JPY（円・整数） |
| DB | ローカル SQLite |
| ネット | 基本機能は不要 |

## 主要機能

1. ダッシュボード（月次収支・グラフ）
2. 収支管理（登録・編集・削除・検索）
3. カテゴリー管理
4. 口座管理・振替
5. 予算管理
6. 資産管理（拡張）
7. バックアップ・復元

## 現状（実装済み）

- 開発環境（Spring Boot + React + SQLite + Flyway）
- カテゴリー / 口座の一覧 API
- 取引の登録・一覧・編集・削除
- 口座残高の連動更新
- フロントの取引画面

## 技術スタック

- Java 25 / Spring Boot 4.2 系
- React 19 / TypeScript / Vite / Tailwind CSS
- SQLite / Spring Data JDBC / Flyway
- 将来: Electron
