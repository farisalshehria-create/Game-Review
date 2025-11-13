import { useState } from "react"
import { authRequest } from "../../lib/auth"

function EditProfile() {

const [uName, setUName] = useState("")
const [uEmail, setUEmail] = useState("")
  const [uPass, setUPass] = useState("")
const [msg, setMsg] = useState("")
const [loading, setLoading] = useState(false)
const [status, setStatus] = useState("")

async function handleSave(e) {
    e.preventDefault()
    setMsg("")
    const data = {}
    const nameTrim = uName.trim()
    const emailTrim = uEmail.trim()
    const passTrim = uPass.trim()
if (nameTrim.length > 0) data.username = nameTrim
if (emailTrim.length > 0) data.email = emailTrim
if (passTrim.length > 0) data.password = passTrim
try {
    await authRequest({
        method: "patch",
        url: "http://127.0.0.1:8000/api/me/",
        data: data
    })
setMsg("Saved successfully")
    setUPass("")
} catch (error) {
  setMsg("Update failed")
}
  }

  return (
<div>
              <h3>Edit account</h3>


<form onSubmit={handleSave} style={{ marginTop: 16 }}>

<input placeholder="Username" value={uName} onChange={(e)=>setUName(e.target.value)} />

        <br />



<input placeholder="Email" value={uEmail} onChange={(e)=>setUEmail(e.target.value)} />

        <br />



<input type="password" placeholder="New Password" value={uPass} onChange={(e)=>setUPass(e.target.value)} />

        <br />



<button type="submit">Save</button>
 <p>{msg}</p>

</form>
</div>
  )
}

export default EditProfile