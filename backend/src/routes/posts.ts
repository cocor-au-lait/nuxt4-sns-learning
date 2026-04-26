import { Hono } from 'hono'
import { posts, type Post } from '../data/index.js'

export const postsRouter = new Hono()

postsRouter.get('/', (c) => {
  return c.json([...posts].reverse())
})

postsRouter.post('/', async (c) => {
  const body = await c.req.json<{ content: string; authorId?: string }>()

  if (!body.content?.trim()) {
    return c.json({ code: 'VALIDATION_ERROR', message: 'content is required' }, 400)
  }

  const post: Post = {
    id: `p${Date.now()}`,
    authorId: body.authorId ?? 'u1',
    content: body.content,
    createdAt: new Date().toISOString(),
    likeCount: 0,
    replyCount: 0,
    isLiked: false,
  }
  posts.push(post)

  return c.json(post, 201)
})

postsRouter.post('/:id/like', (c) => {
  const post = posts.find(p => p.id === c.req.param('id'))

  if (!post) {
    return c.json({ code: 'NOT_FOUND', message: 'Post not found' }, 404)
  }

  post.isLiked = !post.isLiked
  post.likeCount += post.isLiked ? 1 : -1

  return c.json(post)
})
