import { useEffect, useState } from "react";
import { Link} from "react-router";
import  axios  from "axios"
import { getUserFromToken } from "../../lib/auth";



function GameList(){
    const [games, setGames] = useState([])
    const [loading , setLoading] = useState(true)
    const [error, setError] =useState('')
    //search
    const [search, setSearch] = useState('')
    const user = getUserFromToken()


    //
    useEffect(() =>{
        async function fetchGames () {
            try{
                const res = await axios.get("http://127.0.0.1:8000/api/games/")
                setGames(res.data)

            }
            catch (err) {
            setError('Failed To Load Games')
            }finally
            {
                setLoading(false)
            }
        } fetchGames()
    }, [])


    if (loading) return <p>Loading</p>
    if (error) return <p>{error}</p>;
    if (games.length === 0) return <p>NO GAMES</p>


    return (
        <div>
<div className="games-header">
  <h2 className="page-title">Games</h2>
  {user ? (
    <div className="header-actions">
      <span className="hint">Don’t see your game?</span>
      <Link className="btn btn--primary" to="/games/new">Add game</Link>
    </div>
  ) : null}
</div>

<form className="search-row" onSubmit={(e) => e.preventDefault()}>
  <input
    className="search-input"
    type="text"
    placeholder="Search for games..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</form>


    <ul className="game-list">{games.filter((g) =>{
const lower = search.toLowerCase().trim()
if (lower === "") return true 

    if (g.name.toLowerCase().includes(lower)) return true 

if (g.company.toLowerCase().includes(lower)) return true
if (g.genre.toLowerCase().includes(lower)) return true

  return false 

 
    })
.map((g)=> (
          <li key={g.id}>
            <Link to={`/games/${g.id}`}>{g.name}</Link> - {g.company} ({g.genre})
          </li>
    ))}
    </ul>


</div>




  )



}


export default GameList