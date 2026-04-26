import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { postsRouter } from './routes/posts.js'
import { usersRouter } from './routes/users.js'
import { simulateMiddleware, mockConfig } from './middleware/simulate.js'

const app = new Hono()

app.use(logger())
app.use(cors({ origin: 'http://localhost:3000' }))

// モック設定の参照・変更エンドポイント
app.get('/mock/config', (c) => c.json(mockConfig))

app.post('/mock/config', async (c) => {
  const body = await c.req.json<Partial<typeof mockConfig>>()
  if (typeof body.delayMs === 'number') mockConfig.delayMs = body.delayMs
  if (typeof body.errorRate === 'number') mockConfig.errorRate = body.errorRate
  return c.json(mockConfig)
})

// 遅延・エラーシミュレーションを API ルート全体に適用
app.use('/api/*', simulateMiddleware)
app.route('/api/posts', postsRouter)
app.route('/api/users', usersRouter)

const PORT = 8000
serve({ fetch: app.fetch, port: PORT }, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`)
})
