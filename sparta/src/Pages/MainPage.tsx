import './MainPage.css'
import remove from '../assets/remove.png'
import { useState, useEffect} from 'react';
import { useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Copy, QrCode } from "lucide-react";
import QrModal from './QrModal';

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

    const url = 'https://kwork.ru/buyer'
    const[showQr, setShowQr] = useState(false);

    const[copy, setCopy] = useState(false);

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

    //Копирование ссылки
    const copyLink = async () =>{
        try{
            await navigator.clipboard.writeText(url);
            setCopy(true);

            setTimeout(() => { setCopy(false);}, 2000);
        }catch(error)
        {
            console.error("Ошибка копирования", error);
        }
    }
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

                <span className='subscribe'>
                    <div className="sub-title">
                        <Mail size={20} strokeWidth={1.7} color='grey'></Mail>
                        <p>Подписочная ссылка</p>
                    </div>

                    <div className="subscribe-link">

                        <span className='qr-code'>
                            <button className='qr-button' onClick={() => setShowQr(true)}>
                                <QrCode size={25}/>
                            </button>
                        </span>

                        <div className="url-link">
                            <span>{url}</span>
                        </div>
                        
                        <span className='copy'>
                            <button className='copy-button' onClick={copyLink}>
                                <Copy size={23}/>
                            </button>
                            {copy && (
                                <div className="copy-message">
                                    Ссылка скопирована
                                </div>
                            )}
                        </span>
                    </div>

                </span>
            </div>
            {showQr && (
                        <QrModal
                            url={url}
                            onClose={() => setShowQr(false)}
                        />
                    )}
        </div>
    )
}

export default MainPage