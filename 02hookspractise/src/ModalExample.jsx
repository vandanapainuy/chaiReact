import { useEffect, useState } from "react";
import Modal from "./Modal/Modal";


function ModalExample (){
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [data, setData] = useState([]);
    useEffect(()=> {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res=> res.json())
        .then(data=> {
            // console.log(data)
            setData(data)  
        } 
    );
    })

    return (
        <>
            <button onClick={() => setIsModalOpen(true)}>Open</button>
            <Modal isOpen={isModalOpen}>
                <p>This is Modal.</p>
                <div style={{ overflowY: "auto", overflowX: "auto", maxWidth: "300px" , maxHeight: "100px"}}>
                <table>
                    {data.map((item) => {
                        return (
                        <tr>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.username}</td>
                            <td>{item.email}</td>
                        </tr>
                        )
                    }   
                    )}
                </table>
                </div>
            <button onClick={() => setIsModalOpen(false)}>Close</button>
            </Modal>
        </>
    )
}
export default ModalExample;