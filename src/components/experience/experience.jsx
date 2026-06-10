import './experience.css'

const EXPERIENCE = [
  {
    date: '2023 — Presente',
    role: 'Desarrolladora Full Stack Junior',
    company: 'Empresa de Tecnología · Quito, Ecuador',
    desc: 'Desarrollo y mantenimiento de aplicaciones web para clientes del sector financiero y educativo.',
    items: ['Implementación de nuevas funcionalidades en React y Node.js', 'Integración con APIs de terceros y servicios en la nube', 'Participación activa en metodologías ágiles (Scrum)'],
  },
  {
    date: '2022 — 2023',
    role: 'Pasante de Desarrollo de Software',
    company: 'Startup Local · Quito, Ecuador',
    desc: 'Prácticas profesionales enfocadas en el desarrollo backend y mantenimiento de bases de datos.',
    items: ['Desarrollo de endpoints REST con Python y FastAPI', 'Optimización de consultas en PostgreSQL', 'Documentación técnica de APIs con Swagger'],
  },
  {
    date: '2018 — 2023',
    role: 'Ingeniería en Software',
    company: 'Escuela Politécnica Nacional · Quito, Ecuador',
    desc: 'Formación en ciencias de la computación, estructuras de datos, algoritmos y sistemas distribuidos.',
    items: ['Proyecto de titulación: Sistema de Gestión Académica', 'Participación en hackatones universitarios', 'Auxiliar de cátedra en Programación Orientada a Objetos'],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="sec-header">
        <p className="eyebrow">// trayectoria</p>
        <h2 className="sec-title">Formación y<br />experiencia</h2>
      </div>
      <div className="timeline">
        {EXPERIENCE.map(({ date, role, company, desc, items }) => (
          <div key={date} className="tl-item">
            <div className="tl-dot" />
            <div className="tl-date">{date}</div>
            <div className="tl-role">{role}</div>
            <div className="tl-co">{company}</div>
            <div className="tl-desc">{desc}</div>
            <ul className="tl-list">
              {items.map(i => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}