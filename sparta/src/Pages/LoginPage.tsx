import './LoginPage.css'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const EMAIL_REGX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginPage() {
    const navigate = useNavigate();

    const currentEmail = 'iv8747583@gmail.com';

  const[email, setEmail] = useState('');
  const[error, setError] = useState('');

  function handleLogin(event: React.SubmitEvent<HTMLFormElement>){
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

    setError('')

    if(normalizedEmail === currentEmail){
        navigate("/verify", {state: {email: normalizedEmail}});
    }else{
        setError('Не верный email!');
    }
    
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

          <p>ИЛИ</p>
          <button
            type='button' 
            className='btn-telegram'>Войти через Telegram</button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage