import express from 'express'
import { z } from 'zod'
import { pool } from './db.js'

const app = express()
app.use(express.json())

const NewOrder = z.object({
  customer: z.string().min(2),
  items: z.array(z.object({
    sku: z.string(),
    qty: z.number().int().positive(),
  })).min(1),
})

app.post('/orders', async (req, res) => {
  const parsed = NewOrder.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json(
      parsed.error.flatten()
    )
  }

  const { customer, items } = parsed.data
  const { rows } = await pool.query(
    `insert into orders (customer, items)
     values ($1, $2)
     returning id, status`,
    [customer, JSON.stringify(items)]
  )

  res.status(201).json(rows[0])
})
