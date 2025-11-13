import React, {useEffect, useState} from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
 const API = "http://127.0.0.1:8000/"

function Home({user}) {

 const [term, setTerm] = useState("")
 const [results, setResults] = useState([])
 const [msg,setMsg]= useState("")
 const [loading,setLoading]= useState(false)

 const navigate=useNavigate()

 async function fetchUsers(q=""){

setLoading(true)
setMsg("")

try{

   let url = ""
   if(q.length === 0){url =`${API}api/profiles/`}
   
else{url = `${API}api/profiles/?search=${encodeURIComponent(q)}`}

   const r = await fetch(url)
   if(!r.ok){
    setResults([])
   
   
   
    setMsg("Search failed")
   


}
   else{
    const data = await r.json()
    if(Array.isArray(data)){
     setResults(data)
     if(data.length === 0)
      setMsg("No users found")



    }
    else{
     setResults([])
          setMsg("Search failed")
    }
   }

  }catch(e){
   setResults([])
   setMsg("Search failed")
  

}


setLoading(false)

}


useEffect(function(){
fetchUsers("")
},[])


function onChange(e){
const v = e.target.value
setTerm(v)
fetchUsers(v.trim())
}


 async function onSubmit(e){
  e.preventDefault()
  const q = term.trim()

  if(q.length > 0){
   const isId = /^\d+$/.test(q)
   if(isId){
    navigate(`/profile/${q}`)
    return
   }
  }

await fetchUsers(q)
}


let welcomeBlock = null
if(user){
    welcomeBlock = (
    <p className="home-lead"> Welcome back <b>{user.username}</b>👋 Ready to dive into community game reviews💬 Start now🔥</p>
  )
}else {

    welcomeBlock = (
    <p className="home-lead">
      Welcome! Your first stop for player-only game reviews🎮.
      Browse games, read community ratings, and discover what players really think.
      Want to interact?
      <Link className="btn btn--primary" to="/login">Log In</Link>
      <span className="inline-note"> or </span>
      <Link className="btn" to="/signup">Create Account</Link>
    </p>
)
}

let loadingBlock = null
if(loading)
loadingBlock = <p>Loading...</p>

let msgBlock = null


if(msg)


    msgBlock = <p>{msg}</p>


 
    let listBlock = null
 
    if(results.length > 0){
 
        listBlock = (
 
 
<ul>
    <ul className="user-list"></ul>
{results.map(function(p){
     
     return(
    <li key={p.id}>
<Link to={`/profile/${p.id}`}>{p.username ? p.username + ' (#' + p.id + ')' : 'User #' + p.id}</Link>
</li>
    
)

})}


   
   
   
</ul>

)
}

return(
    <div className="page--dark">
    <div className="home-wrap"></div>

<h2>Home</h2>
{welcomeBlock}

<div className="section-head">
  <h3>GAMES 🎮</h3>
  <button className="btn btn--ghost" onClick={() => navigate('/games')}>
    GO TO THE GAMES
  </button>
</div>

<form onSubmit={onSubmit} className="search-row">
  <input className="search-input" type="text" placeholder="Search user..." value={term} onChange={onChange} />
</form>
<div className="section-head">
  <h3>PLAYERS🎮</h3>
</div>



{loadingBlock} {msgBlock} {listBlock}
   
   
   
   
   
   
  



<ToastContainer position="top-right" autoClose={3000} theme="dark" />
</div>

)
}

export default Home