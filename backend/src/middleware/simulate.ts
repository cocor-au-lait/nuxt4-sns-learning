import type { MiddlewareHandler } from 'hono'

export const mockConfig = {
  delayMs: 600,
  errorRate: 0,
}

export const simulateMiddleware: MiddlewareHandler = async (c, next) => {
  await new Promise(r => setTimeout(r, mockConfig.delayMs))

  if (Math.random() < mockConfig.errorRate) {
    return c.json({ code: 'MOCK_ERROR', message: 'Simulated server error' }, 500)
  }

  await next()
}
