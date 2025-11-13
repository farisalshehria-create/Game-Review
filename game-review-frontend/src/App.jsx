import { Routes , Route , Link} from 'react-router'
import GameList from './components/GameList/GameList'
import GameDetail from './components/GameDetail/GameDetail'
import GameForm from './components/GameForm/GameForm'
import ReviewList from './components/ReviewList/ReviewList'
import NavBar from "./components/NavBar/NavBar"
import Home from './components/Home/Home'
import React, { useState, useEffect } from 'react'
import Login from './components/auth/Login'
import SignUp from './components/auth/SignUp'
import ProtectedRoute from './components/auth/ProtecedRoute'
import Profile from './components/Profile/Profile'
import './App.css'
import { getUserFromToken } from './lib/auth'
import EditProfile from './components/Profile/EditProfile'


function App(){
  const [user, setUser] =useState(null)

useEffect(() => {
  const u =getUserFromToken()

  if (u) setUser(u)
},[])


  return(
  <>
 <div className='container'>
  <div className='menu'>
    <NavBar user={user} setUser={setUser} />

  </div>

<Routes>
  <Route path="/" element={<Home user={user} />} />


  <Route path="/login" element={<Login setUser={setUser}/>} />
  <Route path="/signup" element={<SignUp />} />

  <Route path="/games" element={<GameList />} />
  <Route path="/games/:id" element={<GameDetail />} />
  <Route path="/reviews" element={<ReviewList />} />


<Route path="/games/new" element={<ProtectedRoute><GameForm /></ProtectedRoute>} />
<Route path='/games/:id/edit' element={<ProtectedRoute><GameForm /></ProtectedRoute>} />

  <Route path="/profile/:id" element={<Profile />} />
  <Route path="/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
  </Routes>  
  
  </div>  
  
  </>
)

}



export default App 