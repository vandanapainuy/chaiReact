import { useEffect, useRef, useState } from "react"

export default function TimerExample() {
    const [count, setCount] = useState(0);
    const timerRef = useRef(null);

    const startTimer = () => {
        if(!timerRef.current) {
            timerRef.current = setInterval(()=> {
                setCount(prev => prev + 1)
            }, 1000)
        }
    }

    const stopTimer = () => {
        clearInterval(timerRef.current);
        timerRef.current = null;
    }

    useEffect(()=> {
        startTimer()

        return () => {
            stopTimer()
        }
    }, [])
    
    return (
        <>
            <h2>timer count {count}</h2>
            <button onClick={startTimer}>Start timer</button>
            <button onClick={stopTimer}>Stop timer</button>
        </>
    )
}