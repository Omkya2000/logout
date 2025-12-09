import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'


const mockUsers = [
  { username: "admin", password: "1234", role: "admin" },
  { username: "user", password: "5678", role: "user" },

  

];


function Login() {
    const [username,setUsername]=useState('')
    const [password,setPassword]=useState('')
    const navigate=useNavigate()

    const handleSubmit=(e)=>{
        e.preventDefault()

        const user=mockUsers.find(
            (u)=> u.username===username&& u.password===password
        )
        if(user){
            localStorage.setItem("auth",JSON.stringify(user));
            navigate('/dashboard')
        }else{
            alert('Invalid credentials')
        }
    }
  return (
   <form onSubmit={handleSubmit}>
    <input type='text' placeholder='Username'  onChange={(e)=>setUsername(e.target.value)}/>
    <input type='password' placeholder='Password' onChange={(e)=>setPassword(e.target.value)} />
    <button type='submit'>Login</button>
   </form>
  )
}

export default Login