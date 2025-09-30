import { createContext } from "react";

export const AppContext = createContext();

const ContextProvider = ({children}) => {
    const name ="vandana";
    const phone = "1234567890";
    const address = "abc"

    return (
        <AppContext value={{name, phone, address}}>
            {children}
        </AppContext>
    )
}

export default ContextProvider