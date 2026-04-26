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

export interface ApiError {
  code: string
  message: string
}

export interface MockConfig {
  delayMs: number
  errorRate: number
}
