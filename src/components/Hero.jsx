import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">Agencia de marketing digital</p>
        <h1 className="hero-title">
          Desarrollamos activos digitales pensados por y para el usuario
        </h1>
        <div className="hero-buttons">
          <a href="#services" className="btn-primary">Servicios</a>
          <a href="#contact" className="btn-secondary">Cotizar</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-card">
          <p className="hero-card-quote">
            "Cada imagen cuenta una historia, y verla es creerla."
          </p>
          <span className="hero-card-sub">Branding digital estratégico</span>
        </div>
      </div>
    </section>
  )
}

export default Hero