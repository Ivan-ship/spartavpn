import './App.css'
import { useState } from 'react'

function App() {

  const[email, setEmail] = useState('');
  const[error, setError] = useState('');

  function handleLogin(){
    if(!email.includes('@') || !email.includes('.')){
      setError("Email не корректный!")
      return
    }

    setError('')
  }
  return(
    <div className="container">
      <div className="form">
        <h1>SpartaVpn</h1>
        <div className="login-form">
          <h2>Вход</h2>
          <input 
            type='email' 
            placeholder='Ваш email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            />
            {error && <p className='error'>{error}</p>}
          <button className='btn' type='submit'>Войти</button>
        </div>
      </div>
    </div>
  )
}

export default App
