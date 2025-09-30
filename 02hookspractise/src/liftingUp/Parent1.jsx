import { useState } from 'react'
import Child1 from './Child1'
import Child2 from './Child2'
export default function Parent1(){
    const [count, setCount] = useState(0)
    return (
        <>
        <h2>Parent</h2>
        <Child1 setCount={setCount} />
        <Child2 count={count}/>
        </>
    )
}