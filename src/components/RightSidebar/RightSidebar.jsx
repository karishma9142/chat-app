import React from "react";
import assets from "../../assets/assets";
import './RightSidebar.css'
import { logout } from "../../config/firebase";

const RighSidebar = () => {
    return (
        <div className="rs">
            <div className="rs-profile">
                <img src={assets.profile_img } alt="" />
                <h3>banti Rawat <img src={assets.green_dot} className="dot" alt="" /></h3>
                <p>hey , there i am banti Rawat using this app </p>
            </div>
            <hr />
            <div className="rs-media">
                <p>media</p>
                <div>
                    <img src={assets.pic1} alt="" />
                    <img src={assets.pic2} alt="" />
                    <img src={assets.pic3} alt="" />
                    <img src={assets.pic4} alt="" />
                    <img src={assets.pic1} alt="" />
                    <img src={assets.pic2} alt="" />
                </div>
                <button onClick={()=>logout()}>Logout</button>
            </div>
        </div>
    )
}

export default RighSidebar