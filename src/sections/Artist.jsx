import { useState } from 'react';
import './Artist.css';
import { Artist } from '../data/artist';

export default function ArtistaDelMes() {
  const [artista, setArtista] = useState({});

  const artistaPrincipal = Artist[0];
  const otrosArtistas = Artist.slice(1);

  return (
    <section id="artista" className="artista-section">
      <br />
      <br />
      <h2>Artista del Mes</h2>
      
      <div className="artista-principal">
        <div className="artista-principal-contenido">
          <img src={artistaPrincipal.image} alt={artistaPrincipal.name} className="artista-principal-imagen" />
          <p className="artista-descripcion">{artistaPrincipal.description}</p>
        </div>
      </div>

      <div className="artista-galeria">
        {otrosArtistas.map((artista) => (
          <div key={artista.id} className="artista-card">
            <img src={artista.image} alt={artista.name} className="artista-imagen" />
          </div>
        ))}
      </div>
    </section>
  );
}