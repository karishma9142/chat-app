import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    const [userdata , setUserdata] = useState(null);
    const [chatdata , setChatdata] = useState(null);
    const value = {
        userdata,
        setUserdata,
        chatdata,
        setChatdata
    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider