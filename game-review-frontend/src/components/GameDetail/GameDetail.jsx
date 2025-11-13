import { useParams } from "react-router";
import { useEffect } from "react";
import axios from "axios"
import { useState } from "react";
import ReviewFrom from "../ReviewForm/ReviewFrom";
import ReviewList from "../ReviewList/ReviewList";
import { authRequest } from "../../lib/auth";
import { getUserFromToken } from "../../lib/auth";
import { Link, useNavigate } from "react-router";

function GameDetail(){
    const navigate = useNavigate()
    const user = getUserFromToken()
    let showActions= false 
    if (user !==null) { showActions= true }
const {id}= useParams();
const [game, setGame]= useState(null)
const [errMsg, setErrMsg] = useState("")

useEffect(()=>{
    async function fetchGame(){
        try{
            const res= await axios.get(`http://127.0.0.1:8000/api/games/${id}/`)
            setGame(res.data)
        }catch (err) {
            setErrMsg("Failed Lod Game")
        }
    } fetchGame()
    
    
}, [id])

async function handleDelete(){
    if (!window.confirm("ARE YOU SURE!! You Want Delete This Game!?")) return
    setErrMsg("")
    try{
        await authRequest({
            method: "delete",
            url: `http://127.0.0.1:8000/api/games/${id}/`
        })
        navigate("/games/")
    }catch (e){
        setErrMsg("Delete filde")
    }
}
function handleEdit(){
    navigate(`/games/${id}/edit`)
}

if (errMsg) return <p>{errMsg}</p>
if (!game) return <p>Loading</p>

return (
<div>
    <h2 className="page-title">{game.name}</h2>
<ul className="game-meta">
    <li><span className="label">Company</span><span className="value">{game.company}</span></li>
      <li><span className="label">Genre</span><span className="value">{game.genre}</span></li>
<li><span className="label">Release Date</span><span className="value">{new Date(game.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' })}</span>
</li></ul>
{showActions ? (
<p>
        <button type="button" onClick={handleEdit}>Edit Game</button>
<button type="button" onClick={handleDelete}>Delete games</button>
</p>
): null}

<div className="review-form-wrap">
         <ReviewFrom gameId={game.id} />
</div>

<h3>Reviews</h3>
    <ReviewList gameId={game.id} gameName={game.name} />
</div>
)
}

export default GameDetail