import React, { useRef, useEffect, useState} from 'react'
import './Verification.css'
import { useNavigate, useLocation } from 'react-router-dom';


function VerificationCode(){
    const navigate = useNavigate();
    const location = useLocation();

    const API = import.meta.env.VITE_SPARTA_API;
    const email = location.state?.email;

    const inputRef = useRef<(HTMLInputElement | null)[]>([]);
    const isSubmitting = useRef(false);

    const [code, setCode] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    useEffect(() => {
        if(!email){
            navigate("/");
        }
    }, [email, navigate]);

    useEffect(() =>{
        inputRef.current[0]?.focus();
    }, []);

    //Отправка запроса на backend для проверки кода
    async function verifyCode(enteredCode: string){
        if(isSubmitting.current) return;

        isSubmitting.current = true;
        setLoading(true);
        setError('');

        try{
            const response = await fetch(`${API}/verify-email`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    code: enteredCode
                })
            });

            const data = await response.json();

            if(!response.ok || data.success !== true){
                throw new Error(
                typeof data.detail === 'string'
                    ? data.detail : "Неверный код!"
                );
            }

            setIsVerified(true);
            await new Promise(resolve => setTimeout(resolve, 700));
            navigate('/mainpage',{
                state: {email}
            });

        }catch(err){
            if(err instanceof Error){
                setError(err.message);
            }else{
                setError('Ошибка соединения с сервером!')
            }
            setCode(['', '', '', '', '', '']);
            inputRef.current[0]?.focus();
        }finally{
            setLoading(false);
            isSubmitting.current = false;
        }
    }

    function handleChange(event: React.ChangeEvent<HTMLInputElement>){
        const enteredCode = event.target.value;

        if(!/^[0-9]?$/.test(enteredCode)){
            event.currentTarget.value = "";
            return;
        }

        const currentIndex = Number(event.target.dataset.index);

        setCode(prevCode => {
            const newCode = [...prevCode];
            newCode[currentIndex] = enteredCode;
            return newCode;
        });

        setError('');

        if(enteredCode){
            inputRef.current[currentIndex + 1]?.focus();
        }


    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>){
        const currentIndex = Number(event.currentTarget.dataset.index);
        if(event.key == "Backspace"){
            if(!event.currentTarget.value && currentIndex > 0){
                const prevIndex = currentIndex - 1;
                setCode(prevCode => {
                    const newCode = [...prevCode];
                    newCode[prevIndex] = "";
                    return newCode;
                });
                inputRef.current[prevIndex]?.focus();
            }
        }

        if(event.key === "ArrowLeft" && currentIndex > 0){
            event.preventDefault();
            inputRef.current[currentIndex - 1]?.focus();
        }

        if(event.key === "ArrowRight" && currentIndex < code.length - 1){
            event.preventDefault();
            inputRef.current[currentIndex + 1]?.focus();
        }
    }

    useEffect(() => {
        const isComplete = code.every(digit => digit !== '');

        if(isComplete){
            verifyCode(code.join(''));
        }
    }, [code]);

    function getCurrentNumber(){
        if(isVerified) return 'correct';
        if(error) return 'incorrect';

        return '';
    }
    return(
        <div className="container-code">
            <form>
                <h2>Подтвертиде email</h2>
                <div className="code">
                    <input
                        ref = {(element) => {inputRef.current[0] = element}}
                        data-index = {0} 
                        type='text' 
                        maxLength={1}
                        value={code[0]}
                        className={getCurrentNumber()}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}></input>
                    <input 
                        ref = {(element) => {inputRef.current[1] = element}}
                        data-index = {1} 
                        type='text' 
                        maxLength={1}
                        value={code[1]}
                        className={getCurrentNumber()}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}></input>
                    <input 
                        ref = {(element) => {inputRef.current[2] = element}}
                        data-index = {2} 
                        type='text' 
                        maxLength={1}
                        value={code[2]}
                        className={getCurrentNumber()}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}></input>
                    <input
                        ref = {(element) => {inputRef.current[3] = element}} 
                        data-index = {3} 
                        type='text' 
                        maxLength={1}
                        value={code[3]}
                        className={getCurrentNumber()}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}></input>
                    <input
                        ref = {(element) => {inputRef.current[4] = element}} 
                        data-index = {4} 
                        type='text' 
                        maxLength={1}
                        value={code[4]}
                        className={getCurrentNumber()}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}></input>
                    <input 
                        ref = {(element) => {inputRef.current[5] = element}}
                        data-index = {5} 
                        type='text' 
                        maxLength={1}
                        value={code[5]}
                        className={getCurrentNumber()}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}></input>
                </div>
                {error && <p className='error'>{error}</p>}
                {loading && <p>Проверяем...</p>}
            </form>
        </div>
    )
}

export default VerificationCode