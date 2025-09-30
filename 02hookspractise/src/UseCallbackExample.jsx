import { useCallback, useState } from "react";
import Header from "./components/Header";


function UseCallbackExample() {

    const [count, setCount] = useState(0);
    const newFn = useCallback((count)=>{},[count])

    return (
        <>
        <p><b>UseCallback</b> hook is that lets you cache a function definition b/w re-renders. that means when we use UseCallback hook it does not create multiple instance of same function when re-render happens.<br/> Instead of creating new instance of the function, it provides the cached function on re-render of the component.</p>

        <Header newFn ={newFn}/>
        <h1>{count}</h1>
        <button onClick={()=>setCount(prev => prev+1)}>count +1</button>
        </>
    )
}

export default UseCallbackExample;