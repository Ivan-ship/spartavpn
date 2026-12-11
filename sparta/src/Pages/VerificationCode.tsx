import React, { useRef, useEffect, useState} from 'react'
import './Verification.css'
import { useNavigate } from 'react-router-dom';


function VerificationCode(){
    const navigate = useNavigate();

    const currentCode = '240978';
    const inputRef = useRef<(HTMLInputElement | null)[]>([]);
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const isCurrent = code.join('') === currentCode;

    useEffect(() => {
        const input = inputRef.current[0];
        if(input){
            input.focus();
            input.setSelectionRange(0, 0);
        }
    }, []);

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
        })

        if(enteredCode){
            const nextIndex = inputRef.current[currentIndex + 1];
            nextIndex?.focus();
        }


    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>){
        if(event.key == "Backspace"){
            const currentIndex = Number(event.currentTarget.dataset.index);

            if(!event.currentTarget.value && currentIndex > 0){
                const backIndex = inputRef.current[currentIndex - 1];

                if(backIndex){
                    backIndex.focus();
                    backIndex.value = '';
                }
            }
        }
    }

    function getCurrentNumber(){
        const isCorrect = code.every(digit => digit !== "")
        if(!isCorrect) return '';
        return isCurrent ? 'correct' : 'incorrect';
    }

    useEffect(() => {
        if(isCurrent){
            const timer = setTimeout(() => {
                navigate("/mainpage", {state: {code: currentCode}});
            }, 1000);
            return () => clearTimeout(timer);
        }
    })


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
            </form>
        </div>
    )
}

export default VerificationCode