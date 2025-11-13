import React, { useEffect, useState } from "react"
import axios from "axios"
import { Link } from "react-router"
import { authRequest } from "../../lib/auth"

function ReviewList({gameId, userId, gameName}) {
    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

async function handleLike(id) {
  try{

    const res = await authRequest({
      method: "post",
      url: `http://127.0.0.1:8000/api/reviews/${id}/like/`,
    })
setReviews(prev =>
  prev.map(r => r.id === id ? {...r, likes: res.data.likes} : r)
)
  
const newLikes = res.data.likes

} catch (e){
  console.log(e)
  alert('Like Failed (Make sure you are logged in🙂')
}

}

    useEffect(()  =>{
      async function fetchReviews() {
          try {
              const params = new URLSearchParams()
              if (gameId) params.append("game", gameId)
              if (userId) params.append('user', userId)
       
            const res = await axios.get (`http://127.0.0.1:8000/api/reviews/?${params.toString()}`)
              
setReviews(res.data)
    } catch(err) {
             setError("Failed load reviews")
      console.log(err)
       }finally{
            setLoading(false)
}
}
fetchReviews()
  },[gameId, userId])

    if (loading) return <p>Loading</p>
    if (error) return <p>{error}</p>
    if (reviews.length === 0) return <p>NO Reviews</p>
return (
<ul className="review-list">
{reviews.map((r) => (
<li key={r.id} className="review-card">
<div className="review-head">
<div className="review-title">
<Link to={`/profile/${r.author_id}`} className="author">
{r.author}
</Link>
<span className="game-inline"> — <em>{r.game_name || ' '}</em></span>
<span className="overall-badge">{r.rating_overall}/5</span>
</div>

<button type="button" className={`btn-like ${r.likes > 0 ? 'is-liked' : ''}`}onClick={() => handleLike(r.id)} aria-label="Like" title="Like">
    <span className="heart">🤍</span>
    <span className="count">{r.likes || 0}</span>
</button>
</div>

  <div className="meta-row">

<span>Graphics {r.rating_graphice}</span>
  <span className="sep">|</span>
  <span>Performance {r.rating_preformance}</span>

<span className="sep">|</span>
<span>Glitches {r.rating_glitches}</span>


  </div>

    
        {r.comment ? <p className="review-comment">{r.comment}</p> : null}



</li>
    
    
    
    
    )
    )}
  </ul>
) 
    

  }
export default ReviewList