import { bebidas } from '../data/bebidas';
import './Menu.css';

export default function Menu() {
  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        <h2 className="section-title">Menú de Bebidas</h2>
        <div className="menu-grid">
          {bebidas.map(b => (
            <div key={b.id} className="menu-card">
              <img src={b.imagen} alt={b.nombre} className="menu-card-img" />
              <p className="menu-card-title">{b.nombre}</p>
              <p className="menu-card-desc">{b.descripcion}</p>
              <p className="menu-card-price">${b.precio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}