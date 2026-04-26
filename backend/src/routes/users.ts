import { Hono } from 'hono'
import { users } from '../data/index.js'

export const usersRouter = new Hono()

usersRouter.get('/:id', (c) => {
  const user = users.find(u => u.id === c.req.param('id'))

  if (!user) {
    return c.json({ code: 'NOT_FOUND', message: 'User not found' }, 404)
  }

  return c.json(user)
})
