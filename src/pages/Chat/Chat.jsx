import React from "react";
import './Chat.css'
import LeftSidebar from "../../components/LeftSidebar/LeftSidebar";
import ChatBox from "../../components/ChatBox/ChatBox";
import RighSidebar from "../../components/RightSidebar/RightSidebar";
const Chat = () => {
    return (
        <div className="chat">
            <div className="chat-container">
               <LeftSidebar/>
               <ChatBox/>
               <RighSidebar/> 
            </div>
        </div>
    )
}

export default Chat