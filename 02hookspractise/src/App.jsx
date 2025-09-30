import { useEffect, useState } from 'react'
import './App.css'
import withAuth from './HOC/withAuth';
import Dashboard from './Dasboard';
import AuthDashboard from './Dasboard';
import Profile from './components/Profile';
import Footer from './components/Footer';

function App() {

  // const AuthDash = withAuth(Dashboard);

  const [count, setCount] = useState(0);
  const [car, setCar] = useState({
    brand: "Ferrari",
    color: "red"
  })

  const changeColor = () => {
    setCar((prev) => {
      return {...prev, color:"blue"}
    })
  }

  const increase =() =>{
    setCount((count) => count + 1);
    setCount((count) => count + 1)
    setCount((count) => count + 1)
    setCount((count) => count + 1)
  }

  const [counter, setCounter] = useState(0);
  
  useEffect(() => {
    setTimeout(()=>{
      setCounter(counter => counter+1)
    }, 2000)
  })

  return (
    <>
    <Profile />
    <Footer />
    {/* <AuthDashboard /> */}
      {/* <AuthDash /> */}
      {/* <div className="card">
        <p>I have a {car.color} {car.brand}</p>
        <button onClick={changeColor}>blue</button>
        <button onClick={increase}>
          increase by 4 {count}
        </button>
        <p>counter{counter}</p>
      </div> */}
      
    </>
  )
}

export default App
