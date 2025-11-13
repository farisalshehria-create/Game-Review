import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { authRequest } from "../../lib/auth";
function GameForm() {
    const {id } = useParams()
    const navigate =useNavigate()
    const isEdit  = Boolean(id) 
    const [form,setForm] =useState({
        name:'',
        company:'',
        genre:"",
        release_year:'',
        release_date:'',   


    })
const [err,setErr] = useState('')
useEffect(() =>{
    if (!isEdit) return
(async () => {
    try{

        const res =await authRequest({
             method :'get',
             url: `http://127.0.0.1:8000/api/games/${id}/`

        })
        const g= res.data
setForm({
    name: g.name,
    company: g.company,
    genre: g.genre ,
    release_year: g.release_year,
    release_date: g.release_date,

    })
}
catch(e) { setErr('Failed to load game')}
})()}, [isEdit,id])

function onChange(e){
    const {name, value} = e.target 
    setForm((f)=> ({...f,[name]:value}))}

    async function onSubmit(e){
    e.preventDefault()
    setErr('')
    try{

    if(isEdit){
        await authRequest({

method:'patch',
url: `http://127.0.0.1:8000/api/games/${id}/`,
data: form 
        })




navigate(`/games/${id}/`)

    }
else{
    const res = await authRequest({
        method:'post',
        url:'http://127.0.0.1:8000/api/games/' ,
        data:form 

    })

    navigate(`/games/${res.data.id}`)
}
    }
    catch(e) { setErr('Sace failed')}
    }

return(
<div>
<h2>{isEdit ? 'Edit Game ' : 'Add Game'}</h2>
{err ? <p>{err}</p>: null}
<form onSubmit={onSubmit}>
<p><input name="name" placeholder="Name" value={form.name} onChange={onChange} required /></p>
<p><input name="company" placeholder="Company" value={form.company} onChange={onChange} required /></p>
<p><input name="genre" placeholder="Genre" value={form.genre} onChange={onChange} required /></p>
<p><input name="release_year" type="number" placeholder="Year" value={form.release_year} onChange={onChange} required /></p>
<p><input name="release_date" type="date" placeholder="Year" value={form.release_date} onChange={onChange} required /></p>



<button type="subnit">{isEdit ? 'Update' :"create"}</button>



</form>



</div>



)






}

export default GameForm