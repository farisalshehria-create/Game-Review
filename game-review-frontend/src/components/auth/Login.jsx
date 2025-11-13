import React, {useState} from "react"
import axios from "axios"
import {saveTokens, getUserFromToken} from "../../lib/auth"
import { useNavigate } from "react-router"


function Login ({ setUser }) {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    async function  handleSubmit(e){
        e.preventDefault()
        try{
            const res = await axios.post("http://127.0.0.1:8000/api/login/", { username, password })
            saveTokens(res.data.access, res.data.refresh)
            setUser(getUserFromToken())
            navigate("/games")
        }catch (err) {
            console.error(err)
            alert("Login failed")
        }
    }
return(
    <form onSubmit= {handleSubmit}>
        <h2>Login</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Login</button>


    </form>
)


}

export default Login