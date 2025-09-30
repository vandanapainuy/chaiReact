import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

function User(){
    const {userid} = useParams()

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(()=> {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((res)=> res.json())
        .then((data)=> {setUsers(data) })         
        .catch((error) => {
            console.error('Error fetching users:', error);
            setLoading(false);
          });
    },[])

    return (
        <>
        <h1>User: {userid}</h1>
        <h2>Users List</h2>
        <ul>
            {users.map((user)=> (
                <li key={user.id}>{user.name} {user.email}</li>
            ))}
        </ul>
        </>
    )
}
export default User