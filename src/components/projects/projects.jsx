import './proyects.css'

const PROJECTS = [
  { num: '01', name: 'Sistema de Gestión Académica', desc: 'Plataforma web para administración de notas, horarios y comunicación entre docentes y estudiantes. Desarrollado como proyecto de titulación en la EPN.', tags: ['React','Node.js','PostgreSQL','Docker'] },
  { num: '02', name: 'E-commerce API REST', desc: 'API robusta para tienda en línea con autenticación JWT, gestión de productos, carrito de compras e integración con pasarela de pagos.', tags: ['Python','FastAPI','MongoDB','Redis'] },
  { num: '03', name: 'Dashboard de Analítica', desc: 'Panel interactivo de visualización de datos en tiempo real para monitoreo de métricas de negocio. Integración con múltiples fuentes de datos.', tags: ['Next.js','TypeScript','D3.js','AWS'] },
  { num: '04', name: 'App de Gestión de Tareas', desc: 'Aplicación colaborativa con funcionalidades en tiempo real, asignación de tareas, notificaciones y seguimiento de progreso por equipos.', tags: ['Vue.js','Node.js','WebSockets','MySQL'] },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="sec-header">
        <p className="eyebrow">// proyectos</p>
        <h2 className="sec-title">Cosas que construí</h2>
        <p className="sec-sub">Proyectos personales y académicos que representan mi trabajo.</p>
      </div>
      <div className="projects-list">
        {PROJECTS.map(({ num, name, desc, tags }) => (
          <div key={num} className="proj">
            <div>
              <div className="proj-num">{num}</div>
              <div className="proj-name">{name}</div>
              <div className="proj-desc">{desc}</div>
              <div className="proj-tags">
                {tags.map(t => <span key={t} className="proj-tag">{t}</span>)}
              </div>
            </div>
            <div className="proj-arrow">↗</div>
          </div>
        ))}
      </div>
    </section>
  )
}