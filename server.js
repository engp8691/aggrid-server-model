import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())

const total = 5000
const rows = Array.from({length: total}).map((_,i)=>({
  id: i+1,
  name: 'Item '+(i+1),
  value: Math.floor(Math.random()*1000)
}))

app.get('/data', (req,res)=>{
  const page = Number(req.query.page || 0)
  const size = 50
  const start = page*size
  const paged = rows.slice(start, start+size)
  res.json({ rows: paged, total })
})

app.listen(3000, ()=> console.log('Server running 3000'))
