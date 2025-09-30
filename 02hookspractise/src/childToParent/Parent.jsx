import { useState } from 'react'
import Child from './Child'
export default function Parent (){
    const [message, setMessage] = useState()
    const handleChildData = (dataFromChild) => {
        setMessage(dataFromChild);
    }

    return (
        <>
        <h2>data from child: {message}</h2>
        <Child sendDataToParent={handleChildData}/>
        </>
    )
}