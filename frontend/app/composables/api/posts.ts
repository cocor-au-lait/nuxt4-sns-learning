import type { Post } from '~/types'

const applyLikeToggle = (posts: Post[], postId: string): Post[] =>
  posts.map(p =>
    p.id !== postId ? p : {
      ...p,
      isLiked: !p.isLiked,
      likeCount: p.isLiked ? p.likeCount - 1 : p.likeCount + 1,
    },
  )

export const usePosts = () => {
  const apiFetch = useApiFetch()

  const {
    data: posts,
    pending: isLoading,
    error: fetchError,
    refresh,
  } = useFetch<Post[]>('/api/posts', { $fetch: apiFetch })

  // 投稿作成（悲観的更新）: サーバーの応答を待ってからリストに追加する
  const {
    mutate: addPost,
    isPending: isPosting,
    error: postError,
  } = useMutation({
    mutation: (content: string) =>
      apiFetch<Post>('/api/posts', { method: 'POST', body: { content } }),

    onSuccess(post) {
      posts.value = [post, ...(posts.value ?? [])]
    },
  })

  // お気に入りトグル（楽観的更新）: UI を先行更新し、失敗時にロールバックする
  const { mutate: toggleLike } = useMutation({
    mutation: (postId: string) =>
      apiFetch<Post>(`/api/posts/${postId}/like`, { method: 'POST' }),

    onMutate(postId) {
      const snapshot = [...(posts.value ?? [])]
      posts.value = applyLikeToggle(snapshot, postId)
      return { snapshot }
    },

    onSuccess(confirmed) {
      posts.value = (posts.value ?? []).map(p => p.id === confirmed.id ? confirmed : p)
    },

    onError(_error, _postId, ctx) {
      posts.value = ctx?.snapshot ?? []
    },
  })

  return { posts, isLoading, fetchError, refresh, addPost, isPosting, postError, toggleLike }
}
