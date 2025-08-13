import './App.css'

function App() {

  async function handleSubmit( event: React.FormEvent) {
    event.preventDefault()

    const {amount, description} = event;

    const res = await fetch('http://localhost:3000/transaction', {
      method: 'post',
      body: JSON.stringify({amount, description})
    })

    console.log(res);

    //TODO send the data to server
  }

  return (
    <>
     <form action="" onSubmit={handleSubmit} className='transactionForm'>
        <input name='amount' type='text' placeholder='$ 0.00' />
        <input name='description' type='text' placeholder='description' />
        <button type='submit'>Submit</button>
      </form> 
    </>
  )
}

export default App
