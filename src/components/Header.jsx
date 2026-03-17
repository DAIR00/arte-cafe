import './Header.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="logo">Aroma y Lienzo</h1>
        <div className="nav-links">
          <a href="#menu" className="nav-link">Menú</a>
          <a href="#artista" className="nav-link">Artista</a>
          <a href="#historia" className="nav-link">Historia</a>
          <a href="#reservas" className="nav-link">Reservas</a>
        </div>
      </div>
    </nav>
  ); 
}