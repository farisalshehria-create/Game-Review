import { Link} from "react-router";
import LogOutButton from '../auth/LogOutButton'

function NavBar({ user, setUser}){

  let editLink = null
if (user) {

  editLink = <Link to="/edit" style={{ marginLeft: 12 }}>Edit</Link>
}
    return(

        <nav>
            {
                user
                ?
          <LogOutButton setUser={setUser} />
          :
          <>
            <Link to={'/signup'}>Sign Up</Link>
            <Link to={'/login'}>Log In</Link>
          </>
      }
      <Link to={'/'}>Home</Link>
      <Link to={'/games'}>Games</Link>
      <Link to={'/reviews'}>Reviews</Link>

      <Link to={`/profile/${user?.id}`}>Profile</Link>
      
{editLink}
    </nav>
  )

        
    
}

export default NavBar