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

    function getCurrentNumber(){
        const isCorrect = code.every(digit => digit !== "")
        if(!isCorrect) return '';
        return isCurrent ? 'correct' : 'incorrect';
    }

    useEffect(() => {
        const isComplete = code.every(digit => digit !== "")
        if(isComplete && isCurrent){
            const timer = setTimeout(() => {
                navigate("/mainpage", {state: {code: currentCode}});
            }, 1000);
            return () => clearTimeout(timer);
        }

        if(isComplete && !isCurrent){
            const timer = setTimeout(() => {
                setCode(['', '', '', '', '', '']);
                inputRef.current[0]?.focus();
            }, 700);
            return () => clearTimeout(timer);
        }
    }, [code, isCurrent, navigate])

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