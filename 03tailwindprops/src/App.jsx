import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1>Vite + React</h1>
      
      <Card userName="Vandana" lastName="Painuly"/>
      <Card userName="Raveesh" lastName="Awasthi"/>
      <Card userName="Shashwat" lastName="Awasthi"/>
      <Card userName="Mili"/>
    </>
  )
}

export default App
