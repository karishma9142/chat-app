import React, { useEffect } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Chat from './pages/Chat/Chat'
import ProfileUpdate from './pages/ProfileUpdate/ProfileUpdate'
import Login from './pages/login/login'
import { ToastContainer, toast } from 'react-toastify';
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './config/firebase'

const App = () => {
  const navigate = useNavigate();
  useEffect(() => {
    onAuthStateChanged(auth , (user) => {
      if(user){
        navigate("/chat")
        console.log(user)
      }else{
        navigate("/")
      }
    })
  },[])

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/chat' element={<Chat />} />
        <Route path='/profile' element={<ProfileUpdate />} />
      </Routes>
    </>
  )
}

export default App
