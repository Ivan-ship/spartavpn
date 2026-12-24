import './LoginPage.css'
import React, { useState} from 'react'
import { useNavigate} from 'react-router-dom';


const EMAIL_REGX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginPage() {
    const navigate = useNavigate();
    const API = import.meta.env.VITE_SPARTA_API;

  const[email, setEmail] = useState('');
  const[error, setError] = useState('');
  const[loading, setLoading] = useState(false);

  async function handleLogin(event: React.SubmitEvent<HTMLFormElement>){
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
    
    try{
      setLoading(true)

      const response = await fetch(`${API}/user-email`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: normalizedEmail})
      })

      const data = await response.json();
      if(!response.ok){
        throw new Error(
          typeof data.detail === 'string'
          ? data.detail : "Ошибка на сервере"
        )
      }

      if(!data.user_found){
        setError(data.message);
        return;
      }

      navigate('/verify', {
        state: {email: normalizedEmail}
      })
    }catch(err){
      if(err instanceof Error){
        setError(err.message);
      }else{
        setError("Ошибка соединения!")
      }
    }finally{
      setLoading(false)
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

        {loading && <p>Отправка кода..</p>}
      </div>
    </div>
  )
}

export default LoginPage