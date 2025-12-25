import { Link, useLocation } from 'react-router-dom'
import '../Navbar.css'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <Link 
        to="/" 
        className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
      >
        Home
      </Link>
      <Link 
        to="/about" 
        className={location.pathname === '/about' ? 'nav-link active' : 'nav-link'}
      >
        About us
      </Link>
    </nav>
  )
}

export default Navbar

