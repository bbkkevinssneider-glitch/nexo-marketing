import './Achievements.css'

const achievements = [
  { year: '2025 →', text: 'Aumento de un 45% en las ventas de un trimestre gracias a automatizaciones comerciales y flujos de embudo simples' },
  { year: '2025 →', text: 'Reduje la tasa de rebote en landing page de 62% a 48% tras optimizar jerarquía visual y tiempos de carga percibidos' },
  { year: '2024 →', text: 'Rediseñé el flujo de checkout de un ecommerce, incrementando la tasa de conversiones de 1.9 a 3.5 (+1.6 PP / 32.5%) en periodo de 12 semanas' },
  { year: '2024 →', text: 'Mejoré la tasa de finalización de formularios de registro de 54% a 68% (+14 pp) mediante simplificación de campos y micro interacciones' },
  { year: '2023 →', text: 'Disminuí el tiempo promedio de completar tareas clave en un -22%, validado mediante pruebas de usabilidad con 15+ usuarios' }
]

function Achievements() {
  return (
    <section className="achievements">
      <h2 className="achievements-title">Logros</h2>
      <div className="achievements-list">
        {achievements.map((item, index) => (
          <div className="achievement-item" key={index}>
            <span className="achievement-year">{item.year}</span>
            <p className="achievement-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Achievements