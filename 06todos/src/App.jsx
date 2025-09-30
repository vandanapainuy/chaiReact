import { useEffect, useState, useRef } from 'react'
import './App.css'
import useToggle from './useToggle/useToggle'

function App() {
  const [todoData, setTodoData] = useState([])
  const inputRef = useRef(null)
  const [id, setId] = useState()
  const {on, toggle} = useToggle()

  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");
  useEffect(()=> {
    fetch('https://dummyjson.com/todos')
                  .then(res => res.json())
                  .then(data=> {
                    setTodoData(data.todos)
                    console.log("data",data.todos)})
  },[])

  const addtodo = () => {
    const newData = {
      id: todoData.length + 1,
      todo: inputRef.current.value
    }
    setTodoData([newData, ...todoData])
    input.current.value = ""
  }

  const handleClick = (id, currentText) => {
    setEditId(id);
    setEditValue(currentText);
  }

  const saveEdit = (id) => {
    setTodoData(todoData.map(item =>
      item.id === id ? { ...item, todo: editValue } : item
    ));
    setEditId(null);
    setEditValue("");
  };

  return (
    <>
      <p>todos App</p>
      <input type="text" ref={inputRef}/>
      <button onClick={addtodo}>Add</button><br />
      <button onClick={toggle}>{on? 'ON' : 'Off'}</button>
      <ul>
      {todoData?.map((item)=>{
        return(
          editId === item.id? (
            <input 
            key={item.id} 
            type='text' 
            value={editValue} 
            onChange={(e)=> setEditValue(e.target.value)} 
            onBlur={() => saveEdit(item.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit(item.id);
            }}/> 
          ) : (
          <li 
          key={item?.id} 
          onClick={()=> handleClick(item.id, item.todo)}>{item?.todo}</li>)
        
        )
      })}
      </ul>
    </>
  )
}

export default App
