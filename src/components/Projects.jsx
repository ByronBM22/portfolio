import './Projects.css'

// Los datos van en un array constante fuera del componente.
// Para añadir un proyecto nuevo, basta con agregar otro objeto a este array
// con los mismos campos (id único, titulo, descripcion, estado, tecnologias,
// codigo y, si existe, demo). El JSX no cambia: .map() lo dibuja solo.
// "demo" es opcional: si el proyecto no lo tiene, no se escribe el campo.
const PROYECTOS = [
  {
    id: 'portafolio',
    titulo: 'Portafolio personal',
    descripcion:
      'Este mismo sitio, construido con React y Vite. Incluye navegación accesible, diseño responsive y un sistema de diseño con variables CSS. Lo sigo mejorando.',
    estado: 'En desarrollo',
    tecnologias: ['React', 'Vite', 'JavaScript', 'CSS3'],
    codigo: 'https://github.com/ByronBM22/portfolio',
    demo: 'https://portfolio-byronbm22.vercel.app/',
  },
]

function Projects() {
  return (
    <section
      id="proyectos"
      className="projects"
      aria-labelledby="proyectos-titulo"
    >
      <div className="projects__contenedor">
        <h2 id="proyectos-titulo" className="projects__titulo">
          Proyectos
        </h2>
        <p className="projects__nota">
          Estoy construyendo más proyectos y los iré publicando aquí.
        </p>

        <div className="projects__lista">
          {/* Se usa <article> y no <div> porque cada proyecto es un contenido
              completo e independiente, que tendría sentido por sí solo.
              Los lectores de pantalla lo anuncian como "artículo" y permiten
              saltar entre proyectos. Un <div> no aporta ningún significado.
              Cada "key" debe ser única entre hermanos: se usa el id. */}
          {PROYECTOS.map((proyecto) => (
            <article key={proyecto.id} className="projects__tarjeta">
              <h3 className="projects__tarjeta-titulo">{proyecto.titulo}</h3>
              <p className="projects__estado">{proyecto.estado}</p>
              <p className="projects__descripcion">{proyecto.descripcion}</p>

              <ul className="projects__tecnologias">
                {proyecto.tecnologias.map((tecnologia) => (
                  <li key={tecnologia} className="projects__tecnologia">
                    {tecnologia}
                  </li>
                ))}
              </ul>

              {/* target="_blank" abre el enlace en otra pestaña. Sin
                  rel="noopener", la página abierta podría acceder a
                  window.opener y redirigir esta pestaña a un sitio
                  malicioso (ataque "tabnabbing"). "noopener" corta esa
                  conexión y "noreferrer" evita enviar la página de origen.

                  El <span> con "projects__oculto-visual" es contenido oculto
                  visualmente: no se ve en pantalla, pero los lectores de
                  pantalla sí lo leen, así avisan de que el enlace abre una
                  pestaña nueva. */}
              <ul className="projects__enlaces">
                <li>
                  <a
                    className="projects__enlace"
                    href={proyecto.codigo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver código
                    <span className="projects__oculto-visual">
                      {' (se abre en una pestaña nueva)'}
                    </span>
                  </a>
                </li>
                {/* Renderización condicional: con "&&", el enlace a la demo
                    solo se dibuja si el campo "demo" existe. */}
                {proyecto.demo && (
                  <li>
                    <a
                      className="projects__enlace"
                      href={proyecto.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver demo
                      <span className="projects__oculto-visual">
                        {' (se abre en una pestaña nueva)'}
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
