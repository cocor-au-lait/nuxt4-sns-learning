# nuxt-learn

Vue 3 / Nuxt 4 の学習を目的とした SNS アプリ。ベストプラクティスを踏まえながら Step by Step で機能・アーキテクチャを学ぶ。

## 構成

```
nuxt-learn/
├── frontend/   Nuxt 4（port 3000）
└── backend/    API サーバー（port 8000）
```

## 技術スタック

| | 技術 |
|---|---|
| frontend | Nuxt 4, Vue 3, Tailwind CSS v4, Pinia, VueUse |
| backend | FastAPI（予定）／現在は Hono で暫定モック |

## セットアップ

```bash
# frontend
cd frontend && npm install

# backend
cd backend && npm install
```

## 起動

```bash
# 個別起動
cd backend  && npm run dev   # http://localhost:8000
cd frontend && npm run dev   # http://localhost:3000

# 同時起動（ルートから）
npm run dev
```

## モック設定

backend 起動中に `POST http://localhost:8000/mock/config` で遅延・エラー率を動的に変更できる。

```json
{ "delayMs": 1000, "errorRate": 0.3 }
```
