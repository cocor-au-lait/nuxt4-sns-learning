# アーキテクチャ設計

Vue 3 / Nuxt 4 学習 SNS アプリにおける主要な設計判断を記録する。

## データフェッチ戦略

### 基本方針

| 操作 | 採用 | 理由 |
|------|------|------|
| GET（読み取り） | `useFetch` | Nuxt ネイティブ。SSR でサーバーデータをペイロードに含め、クライアントで再フェッチなしにハイドレーションされる |
| POST/PATCH 等（書き込み） | `useMutation`（@pinia/colada） | `isPending`・`error` の状態管理と `onMutate`/`onError`/`onSettled` ライフサイクルが構造化されており、ボイラープレートが不要 |

### `useQuery` を採用しない理由

`@pinia/colada` の `useQuery` も SSR 対応しているが、現時点では `useFetch` の方が Nuxt との統合実績が高い。  
`@pinia/colada-nuxt` の SSR 実績が積まれた段階で移行を検討する。

### `useAsyncData` 手動パターンを採用しない理由

`useAsyncData` + 手動スナップショット/ロールバックでも楽観的更新は実現できるが、
mutation ごとに同一の `try/catch/finally` とスナップショット処理を繰り返すことになり、
レースコンディションのリスクも高い。`useMutation` はこのパターンを構造化・再利用可能にする。

> Pinia 作者（Eduardo San Martin Morote）は Nuxt Nation 2024 で、楽観的更新・複数コンポーネントでの共有・自動キャッシュ無効化が必要な場面では Pinia Colada を推奨すると述べている。ただし useFetch/useAsyncData からの移行を明言しているわけではなく、補完ツールとして位置付けている。

---

## 更新パターン

### 悲観的更新（例：投稿作成）

サーバーの応答を待ってから UI を更新する。表示の正確さが求められる操作に使用する。

```ts
useMutation({
  mutation: (content: string) => apiFetch<Post>('/api/posts', { method: 'POST', body: { content } }),
  onSuccess(post) {
    posts.value = [post, ...(posts.value ?? [])]  // サーバー応答後に追加
  },
})
```

### 楽観的更新（例：いいね）

UI を先行更新し、失敗時にロールバックする。失敗しても影響が軽微な操作に使用する。

```ts
useMutation({
  mutation: (postId: string) => apiFetch<Post>(`/api/posts/${postId}/like`, { method: 'POST' }),
  onMutate(postId) {
    const snapshot = (posts.value ?? []).map(p => ({ ...p }))  // スナップショット保存
    posts.value = /* 楽観的に更新 */
    return { snapshot }
  },
  onError(_err, _vars, ctx) {
    posts.value = ctx?.snapshot ?? []  // ロールバック
  },
  async onSettled() {
    await refresh()  // サーバーの確定値に同期（await 必須: isPending をリフェッチ完了まで維持）
  },
})
```

> `onSettled` は `async` にして `await refresh()` とすること。await しないと `isPending` がリフェッチ完了前に `false` になる。

---

## API クライアント構成

```
composables/
├── api/
│   ├── client.ts      useApiFetch() — 共通 $fetch インスタンス（baseURL 等を集約）
│   └── {domain}.ts    ドメイン composable（usePosts 等）
```

### `useApiFetch`

`$fetch.create()` で共通パラメータを持つインスタンスを生成する。  
`baseURL` や将来的な認証ヘッダーの変更はここに集約する。

```ts
export const useApiFetch = () => {
  const { public: { apiBase } } = useRuntimeConfig()
  return $fetch.create({ baseURL: apiBase as string })
}
```

### ドメイン composable への適用

`useFetch` の `$fetch` オプションに渡すことで、読み取りにも共通パラメータを適用できる。

```ts
useFetch<Post[]>('/api/posts', { $fetch: apiFetch })
```

---

## モック API

`backend/` には Hono による Node.js モックサーバーを置いており、最終的には FastAPI（Python）に差し替える予定。  
フロントエンドは `useApiFetch` の `baseURL` 変更のみで切り替え可能な設計にしている。

遅延・エラー率は `POST /mock/config` でランタイム変更できる（`MockDevPanel` コンポーネントで UI 操作可）。

---

## ディレクトリ構成

```
nuxt-learn/
├── frontend/
│   ├── app/
│   │   ├── components/       UIコンポーネント
│   │   ├── composables/
│   │   │   └── api/
│   │   │       ├── client.ts   useApiFetch（HTTP クライアント基盤）
│   │   │       └── posts.ts    usePosts（posts ドメイン）
│   │   ├── pages/            ルーティングページ
│   │   ├── stores/           Pinia ストア（必要な場合）
│   │   └── types/            共有型定義
│   └── nuxt.config.ts
├── backend/
│   └── src/
│       ├── data/             モックデータ
│       ├── middleware/       遅延・エラーシミュレーション
│       └── routes/           エンドポイント定義
└── docs/
    └── architecture.md       本ドキュメント
```
