const express = require('express')
const bodyParser = require('body-parser')
var cors = require('cors')

const app = express()
const port = 3000

const transactions = [];

app.use(cors())
app.use(bodyParser);

app.options('*', cors())

app.get('/transaction/:id', (req, res) => {
  res.send('Hello World!')
})

app.post('/transaction', (req, res) => {
  const {amount, description} = req.body

  if(!amount || description) {
    return {
      error: 'invalid data'
    }
  }

  const id = crypto.randomUUID();
  const transaction = {
    id,
    amount,
    description
  }

  transactions.push(transaction);

  return transaction;

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
