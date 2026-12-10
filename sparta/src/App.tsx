import './App.css'
import React, { useState } from 'react'

const EMAIL_REGX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {

  const[email, setEmail] = useState('');
  const[error, setError] = useState('');

  function handleLogin(event: React.FormEvent<HTMLFormElement>){
    event.preventDefault();

    const normalizedEmail = email.trim();

    if(!normalizedEmail){
      setError('Введите email!');
      return
    }

    if(!EMAIL_REGX.test(normalizedEmail)){
      setError('Введите корректный email!');
      return
    }

    if(EMAIL_REGX.test(normalizedEmail)){
      alert("Успешная регистрация!");
    }

    setError('')
  }
  return(
    <div className="container">
      <div className="form">
        <h1>SpartaVpn</h1>
        <form className="login-form" onSubmit={handleLogin} noValidate>
          <h2>Вход</h2>
          <input 
            type='email' 
            placeholder='Ваш email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            />
            {error && <p className='error'>{error}</p>}
          <button 
          className='btn' 
          type='submit'>Войти</button>
        </form>
      </div>
    </div>
  )
}

export default App
