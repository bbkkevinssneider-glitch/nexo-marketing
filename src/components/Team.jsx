import './Team.css'

const roles = [
  { title: 'Web Site', desc: 'Activo de atracción y cierre de ventas' },
  { title: 'Diseño UX / UI', desc: 'El diseño es pensado y consistente con las acciones del usuario' },
  { title: 'Estratega de producto', desc: 'Investiga y diseña estudios para definir segmentos' },
  { title: 'Integraciones y Automatización', desc: 'APIs e integraciones comerciales para un sistema más autónomo' },
  { title: 'Redactor de contenido', desc: 'Escribe y promociona con textos persuasivos' },
  { title: 'Consistencia y seguridad', desc: 'Marco que prioriza la integridad y seguridad de los datos' },
  { title: 'Planifica y desarrolla', desc: 'Utiliza algoritmos y datos para dar funcionalidad al producto' }
]

function Team() {
  return (
    <section className="team" id="about">
      <h2 className="team-title">Our Team</h2>
      <div className="team-content">
        <div className="team-member">
          <div className="team-avatar">SB</div>
          <p className="team-name">Sneider Bel.</p>
          <p className="team-role">Fundador y director técnico</p>
        </div>
        <div className="team-roles-grid">
          {roles.map((role) => (
            <div className="team-role-card" key={role.title}>
              <h4 className="role-title">{role.title}</h4>
              <p className="role-desc">{role.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team