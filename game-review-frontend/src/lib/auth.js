import axios from "axios"
import {jwtDecode} from "jwt-decode"
//save
export const saveTokens = (access, refresh) => {
    localStorage.setItem("access_token", access)
    localStorage.setItem("refresh_token", refresh)
}
//get
    export const getTokens =() => ({ 
        access: localStorage.getItem("access_token"),
        refresh: localStorage.getItem("refresh_token")
})
///del
export const clearTokens =() =>{
    localStorage.removeItem("access_token"),
    localStorage.removeItem("refresh_token")
}
//nul
export const getUserFromToken = () => {
    const token = localStorage.getItem("access_token")
    if (!token)  return null;

    const decoded = jwtDecode(token);
    return{
        id: decoded.user_id,
        username: decoded.username
    }
}
//prov
export const authRequest=async (config) => {
    let { access, refresh } =getTokens()
    if (!access) throw new Error ("No access token")
        //exp
    const tokenExp = jwtDecode(access).exp *1000
    const now =Date.now()

    //refeesh
    if (now >= tokenExp){
        if (!refresh){
            clearTokens()
            throw new Error("No refresh token")
        }
        try{
            const refreshRes = await axios.post("http://127.0.0.1:8000/api/token/refresh/", { refresh })
            
            access=refreshRes.data.access
            saveTokens(access, refresh)
        } catch (err){
            clearTokens()
            throw err
        }
    }
    config.headers = {...config.headers, Authorization: `Bearer ${access}`}
    return axios(config)



}