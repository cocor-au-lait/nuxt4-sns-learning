export interface User {
  id: string
  name: string
  handle: string
  avatarUrl: string
  bio: string
}

export interface Post {
  id: string
  authorId: string
  content: string
  createdAt: string
  likeCount: number
  replyCount: number
  isLiked: boolean
}

export const users: User[] = [
  {
    id: 'u1',
    name: 'Alice Wonderland',
    handle: 'alice',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=alice',
    bio: 'Curiouser and curiouser.',
  },
  {
    id: 'u2',
    name: 'Bob Builder',
    handle: 'bob',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=bob',
    bio: 'Can we fix it? Yes we can!',
  },
  {
    id: 'u3',
    name: 'Carol Danvers',
    handle: 'carol',
    avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=carol',
    bio: 'Higher, further, faster.',
  },
]

export const posts: Post[] = [
  {
    id: 'p1',
    authorId: 'u1',
    content: 'Vue 3 の Composition API、最高すぎませんか？ #Vue3 #NuxtJS',
    createdAt: '2026-04-26T09:00:00Z',
    likeCount: 42,
    replyCount: 7,
    isLiked: false,
  },
  {
    id: 'p2',
    authorId: 'u2',
    content: 'Tailwind v4 の新しい CSS-first 設定、慣れると気持ちいい！',
    createdAt: '2026-04-26T10:30:00Z',
    likeCount: 18,
    replyCount: 3,
    isLiked: false,
  },
  {
    id: 'p3',
    authorId: 'u3',
    content: 'Pinia で状態管理を覚えたら、もう Vuex には戻れない。',
    createdAt: '2026-04-26T11:45:00Z',
    likeCount: 31,
    replyCount: 5,
    isLiked: false,
  },
]
