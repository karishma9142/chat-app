import React from "react";
import './login.css'
import assets from '../../assets/assets'
const Login = () => {
    return (
        <div className="login">
            <img src={assets.logo_big} alt="" className="logo" />
            <form className="login-form">
                <h2>Sign Up</h2>
                <input type="text" placeholder="username" className="form-input" required />
                <input type="text" placeholder="email address" className="form-input" />
                <input type="text" placeholder="password" className="form-input" />
                <button type="submit">Sign up</button>
                <div className="login-term">
                    <input type="checkbox" />
                    <p>agree to the terms of use & privacy property</p>
                </div>
                <div className="login-forgate">
                    <p className="login-toggle">Already have account <span>click here</span></p>
                </div>
            </form>
        </div>
    )
}

export default Login