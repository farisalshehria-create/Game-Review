import { useParams } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";


function Profile(){
    const { id } = useParams()
    const [profile, setProfile] = useState(null)
    const [err, setErr] = useState("")



    useEffect(() => {
        async function fetchProfile(){
            try{
                const res = await axios.get(`http://127.0.0.1:8000/api/profiles/${id}/`)
                setProfile(res.data)
            }catch(e){
                setErr("Failed load profile")
            }
        }
        fetchProfile()
    },[id])

    if (err) return <p>{err}</p>;
    if (!profile) return <p>Loading...</p>;


    return(
<div>
<h2>Profile #{profile.id}</h2>
<p>User: {profile.user}</p>

<p>Total Reviews: {profile.reviews_count}</p>

<h3>MY REVIEWS</h3>
<ul className="review-list">
{profile.reviews.map(rv => (
    <li key={rv.id} className="review">

    <strong>{rv.game_name}</strong> - Overall {rv.rating_overall}/5 · Graphics {rv.rating_graphics}/5 · Performance {rv.rating_performance}/5 — "{rv.comment}"
    </li>
))}



</ul>


</div>


    )


}

export default Profile