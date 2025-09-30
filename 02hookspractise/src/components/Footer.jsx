import { useContext } from "react";
import { AppContext } from "../context/AppContext";


function Footer (){

    const {phone} = useContext(AppContext);
    const {name} = useContext(AppContext);
    const {address} = useContext(AppContext);

    return (
        <>
        <h2>Footer</h2>
        <h3>Name: {name}</h3>
        <h3>Phone: {phone}</h3>
        <h3>Adress: {address}</h3>
        </>
    )
}

export default Footer;