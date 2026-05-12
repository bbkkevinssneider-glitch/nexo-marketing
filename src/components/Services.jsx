import './Services.css'

const services = [
  {
    title: 'BRANDING',
    items: ['Marca y estrategia', 'Posicionamiento y redacción', 'Nomenclatura', 'Narrativa', 'Logotipos y marcas']
  },
  {
    title: 'DIGITAL MEDIA',
    items: ['Diseño web', 'Desarrollo web', 'Interfaz / Experiencia de usuario', 'Gráficos animados', 'Estrategia para redes sociales']
  },
  {
    title: 'DIGITAL PRODUCTS',
    items: ['Diseño y desarrollo de producto', 'Desarrollo de funcionalidades', 'Estrategia de comercialización', 'Estrategia de monetización']
  },
  {
    title: 'VISUAL COMMUNICATION',
    items: ['Campañas', 'Ilustración', 'Diseño tipográfico', 'Fotografía', 'Animación']
  }
]

function Services() {
  return (
    <section className="services" id="services">
      <h2 className="services-title">Nuestros Servicios</h2>
      <a href="#contact" className="services-demo">Solicitar demostración →</a>
      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <h3 className="service-card-title">{service.title}</h3>
            <ul className="service-card-list">
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services