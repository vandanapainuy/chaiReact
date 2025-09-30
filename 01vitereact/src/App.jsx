import { useState } from "react";

function App() {
  // let counter=6;
  let [counter, setCounter] = useState(5);

  const addValue = () => {
    if(counter< 10){
      setCounter(counter + 1);
    }
  }

  const removeValue = () => {
    if(counter > 0)
      setCounter(counter - 1);
  }

  return (
    <>
    <h1>chai aur react</h1>
    <h2>counter value: {counter}</h2>
    <button onClick={addValue}>Add Value {counter}</button><br />
    <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App
