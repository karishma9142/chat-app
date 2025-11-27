import React, { useState } from "react";
import './login.css'
import assets from '../../assets/assets'
const Login = () => {
    const [currentState , setcurrentState] = useState("Sign up");
    return (
        <div className="login">
            <img src={assets.logo_big} alt="" className="logo" />
            <form className="login-form">
                <h2>{currentState}</h2>
                {currentState === "Sign up" ? <input type="text" placeholder="username" className="form-input" required /> : null}
                <input type="text" placeholder="email address" className="form-input" />
                <input type="text" placeholder="password" className="form-input" />
                <button type="submit">{currentState === "Sign up" ? "Create account" : "Login now"}</button>
                <div className="login-term">
                    <input type="checkbox" />
                    <p>agree to the terms of use & privacy property</p>
                </div>
                <div className="login-forgate">
                    {
                        currentState === "Sign up"
                        ?<p className="login-toggle">Already have an account <span onClick={()=>setcurrentState("Login")}>login here</span></p>
                        :<p className="login-toggle">Dont't have an account <span onClick={()=>setcurrentState("Sign up")}>click here</span></p>
                    }
                </div>
            </form>
        </div>
    )
}

export default Login