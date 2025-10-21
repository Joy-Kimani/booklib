import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { connectDB } from "./db.js" 

const app = new Hono()
//default route
app.get('/', (c) => {
  return c.text('Hello this is a book libary!')
})

//GET all books
app.get('/books', async (c) => {
  try {
    const connect = await connectDB() 
    const result = await connect.request().query('SELECT * FROM Books') 

    return c.json(result.recordset) 
  } 
  catch (error) {
    console.error(error)
    return c.json({ error: 'Failed to fetch books' }, 500)
  }
})

// GET book by ID
app.get('/books/:id', async (c) => {
  const id = c.req.param('id')
  try {
    const connect = await connectDB()
    const result = await connect
      .request()
      .input('book_id', id)
      .query('SELECT * FROM Books WHERE book_id = @book_id')

    if (result.recordset.length === 0)
      return c.json({ message: 'Book not found' }, 404)

    return c.json(result.recordset[0])
  } catch (error) {
    console.error(error)
    return c.json({ error: 'Failed to fetch book' }, 500)
  }
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
