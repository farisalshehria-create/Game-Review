import React, { useState} from 'react'
import { authRequest } from '../../lib/auth'

function ReviewFrom({gameId, onCreated}){

const [overall, setOverall] = useState("")
const [graphics, setGraphics] = useState("")
const [performance, setPreformance] = useState("")
const [glitches, setGlitches] = useState("")
const [comment, setComment] = useState("")


async function handleSubmit(e) {
    e.preventDefault()
    try{
        await authRequest({
            method:"post",
            url: "http://127.0.0.1:8000/api/reviews/",
            data:{game: gameId, rating_overall: Number(overall),rating_graphice: Number(graphics),rating_preformance: Number(performance),rating_glitches: Number(glitches),comment,},
        //        game          rating_overall                  rating_graphics                   rating_performance
        })

        setOverall("")
        setGraphics("")
        setPreformance("")
        setGlitches("")
        setComment('')
        onCreated?.()
        alert("Review created👍")
    }catch (err){
        console.error(err)
        alert("Failed create review")
    }
    
}
return(
    <form onSubmit={handleSubmit} style={{ marginTop:16}}>
<h3>AddReview</h3>
<input type='number' min="0" max='5' placeholder='Graphics (0-5)' value={graphics} onChange={e =>setGraphics(e.target.value)} />

<input type='number' min="0" max='5' placeholder='preformance (0-5)' value={performance} onChange={e =>setPreformance(e.target.value)} />

<input type='number' min="0" max='5' placeholder='Glitches (0-5)' value={glitches} onChange={e =>setGlitches(e.target.value)} />


<input type='number' min="0" max='5' placeholder='Overall (0-5)' value={overall} onChange={e => setOverall(e.target.value)} />
<br />
<textarea placeholder='Comment' value={comment} onChange={(e) => setComment(e.target.value)} />
    <br />
    <button type='submit'>Submit</button>



    </form>



)

}

export default ReviewFrom