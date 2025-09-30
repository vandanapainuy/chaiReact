import { useState, useEffect, useRef } from "react";

function UseRefExample() {
    const [value, setValue] = useState(0);
    //const [count, setCount] = useState(0);
    const count = useRef(0);

    useEffect(() => {
        //setCount(prev => prev +1)
        count.current = count.current +1;
    });

    const inputEle = useRef();
    const btnClicked = () => {
        inputEle.current.style.background = "blue";
    }

    return (
        <>
            <h1>Hello useRef</h1>
            <p>useRef is a react hook that allow us to create mutable variables, which will not re-render the component.
                also used to access DOM element
            </p>

            <button onClick={()=> {setValue(value => value -1)}}>-1</button>
            <h1>{value}</h1>
            <button onClick={()=> {setValue(value => value +1)}}>+1</button>
            <h2>Render Counter {count.current}</h2>
            <input type="text" ref={inputEle}/>
            <button onClick={btnClicked}>Click Here</button>
        </>
    )
}

export default UseRefExample;