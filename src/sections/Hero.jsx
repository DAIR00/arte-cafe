import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h2 className="hero-title">Aroma y Lienzo</h2>
        <p className="hero-subtitle">Café • Arte local • Eventos culturales</p>
        <a href="#menu" className="hero-button">Ver menú</a>
      </div>
    </section>
  );
}