import './navbar.css'
import logo from '../../assets/react.svg'

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <span className="logo">
          <h1>Convertidor de divisas</h1>
        </span>
        <img src={logo} alt="Logo" />
      </div>
    </nav>
  )
}
