export default function Child ({sendDataToParent}){
    const handleClick = () => {
        sendDataToParent("Hi Bandu")
    }

    return(
        <button onClick={handleClick}>Send data to parent</button>
    )
}