import { createContext, useState } from "react";
import {doc, getDoc, updateDoc} from 'firebase/firestore';
import {auth, db} from "../config/firebase"
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    const navigate = useNavigate();
    const [userdata , setUserdata] = useState(null);
    const [chatdata , setChatdata] = useState(null);

    const loadUserData = async (uid) => {
        try {
            const useRef = doc(db , "users" , uid);
            const userSnap =await getDoc(useRef);
            const userData = userSnap.data();
            setUserdata(userData);
            if(userData.name && userData.avtar){
                navigate("/chat")
            }
            else{
                navigate("/profile")
            }
            await updateDoc(useRef,{
                lastSeen : Date.now()
            })
            setInterval(async () => {
                if(auth.chatUser){
                    await updateDoc(useRef,{
                        lastSeen : Date.now()
                    })
                }
            },60000);
        } catch (error) {
            
        }
    }
    const value = {
        userdata,
        setUserdata,
        chatdata,
        setChatdata,
        loadUserData
    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider