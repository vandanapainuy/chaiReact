
export default function Child1({setCount}) {

    return(
        <>
        <h2>Child1</h2>
        <button onClick={()=> setCount(prev => prev +1)}>Increament Count</button>
        </>
    )

} 