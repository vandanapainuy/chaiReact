import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Contact (){
    const {name} = useContext(AppContext);
    const {phone} = useContext(AppContext);
    const {address} = useContext(AppContext)

    return (
        <>
            <h2>Contact</h2>
            <h3>Name: {name}</h3>
            <h3>Phone: {phone}</h3>
            <h3>Address: {address}</h3>
        </>
    )
}

export default Contact;