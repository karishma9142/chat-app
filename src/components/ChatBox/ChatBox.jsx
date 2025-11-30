import React from "react";
import assets from "../../assets/assets";
import './ChatBox.css'
const ChatBox = () => {
    return (
        <div className='chat-box'>
            <div className='chat-user'>
                <img src={assets.profile_img} alt="" />
                <p>Banty Rawat <img className="dot" src={assets.green_dot} alt="" /></p>
                <img src={assets.help_icon} alt="" className="help"/>
            </div>
            <div className="chat-input">
                <input type="text" placeholder="send a massage" name="" id="" />
                <input type="file" name="" id="image" accept="image.png , image/jpeg" hidden/>
            </div>
        </div>
    )
}

export default ChatBox