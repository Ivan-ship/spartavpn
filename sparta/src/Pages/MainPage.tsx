import './MainPage.css'
import remove from '../assets/remove.png'
import { useState, useEffect} from 'react';
import { useLocation } from 'react-router-dom';

interface User {
    first_name: string;
    last_name: string | null;
    username: string | null
    email: string | null;
}

function MainPage(){
    const location = useLocation();
    const email = location.state?.email;

    const API = import.meta.env.VITE_SPARTA_API;

    const[user, setUser] = useState<User | null>(null);
    const[error, setError] = useState('');

    useEffect(() =>{
        async function getUser(){
            try{
                let url: string;

                if(email){
                    url = `${API}/users/by-email?email=${encodeURIComponent(email)}`
                }else{
                    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;

                    if(!tgUser?.id){
                        setError('Не удалось подключиться!');
                        return;
                    }

                    url = `${API}/users/${tgUser.id}`;
                }

                const response = await fetch(url, {
                    method: "GET",
                    headers: {
                        'ngrok-skip-browser-warning': 'true'
                    }
                });

                if(!response.ok){
                    throw new Error('Не удалось получить данные пользователя!');
                }

                const data = await response.json();
                setUser(data);
            } 
            catch(err){
                console.error(err);
                setError(`Ошибка: ${err} | API: ${API} | id: ${window.Telegram?.WebApp?.initDataUnsafe?.user?.id}`);
            }
        }
        getUser();
    }, [API, email]);
    return(
        <div className="app-wrapper">
            <div className="container-main">
                <span className='about-user'>
                    <div className="user-icon">
                        {user?.first_name?.[0].toUpperCase() || ''}
                    </div>

                    <div className="user-info">
                        <p>{user?.first_name || 'Загрузка ...'}</p>
                        <a href='#'>
                            {user?.username ? `@${user.username}` : ''}
                        </a>
                        {error && <p>{error}</p>}
                    </div>
                </span>

                <span className='date-over'>
                    <p>Дата окончания</p>
                    <span id='date-over'>6 января 2027</span>
                    <span className='remove-subscribe'>
                        <img src={remove}></img>
                        <div className='remove-subscribe-text'>
                            <h2>Продлить подписку</h2>
                            <p>Выбрать срок и оплатить</p>
                    </div>
                    </span>
                </span>
            </div>
        </div>
    )
}

export default MainPage