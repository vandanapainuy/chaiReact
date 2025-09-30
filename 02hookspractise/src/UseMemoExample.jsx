import { useMemo, useState } from 'react';

function UseMemoExample() {

    const [number, setNumber] = useState(0);
    const [counter, setCounter] = useState(0);

    function cubeNum(num) {
        console.log("calculation Done!");
        return Math.pow(num, 3);
    }

    // const result = cubeNum(number);
    const result = useMemo(()=> cubeNum(number), [number]);

    return (
        <>
        <p><b>useMemo</b> hook returns a memoized value(like chaching a value so that it doesn't need to be recalculated). it is only runs when one of its dependencies gets updated, this can improve the performance of the application.there is one more hook to improve the performance that is <b>useCallback</b> hook. they both are similar the diffrence is: </p>
        <p>- useMemo hook returns a memoized value<br/>
        - useCallback hook returns a memoized function</p>
        
        <input type="text" value={number} onChange={(e)=> {setNumber(e.target.value)}} />
        <h1>Cube of the Number: {result}</h1>
        <button onClick={() => {setCounter(counter+1)}}>counter++</button>
        <h1>counter: {counter}</h1>
        </>
    )
}

export default UseMemoExample;