import React, { useState } from "react";
import './login.css'
import assets from '../../assets/assets'
import { login, signup } from "../../config/firebase";
const Login = () => {
    const [currentState , setcurrentState] = useState("Sign up");
    const [username , setUsername] = useState("");
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const onsubmitHandler = () => {
        event.preventDefault();
        if(currentState === "Sign up"){
            signup(username,email,password)
        }
        else{
            login(email,password)
        }
    }
    return (
        <div className="login">
            <img src={assets.logo_big} alt="" className="logo" />
            <form onSubmit={onsubmitHandler} className="login-form">
                <h2>{currentState}</h2>
                {currentState === "Sign up" ? <input onChange={(e)=>setUsername(e.target.value)} value={username} type="text" placeholder="username" className="form-input" required /> : null}
                <input onChange={(e) => setEmail(e.target.value)} value={email} type="text" placeholder="email address" className="form-input" />
                <input onChange={(e) => setPassword(e.target.value)} value={password} type="text" placeholder="password" className="form-input" />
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