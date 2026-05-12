import './Stats.css'

const stats = [
  { number: '30K+', label: 'Visitas acumuladas en sitios web desarrollados' },
  { number: '36+', label: 'Sitios web entregados con altos estándares de calidad' },
  { number: '10+', label: 'Diferentes clientes satisfechos que lo recomiendan' }
]

function Stats() {
  return (
    <section className="stats">
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-item" key={stat.number}>
            <span className="stat-number">{stat.number}</span>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats