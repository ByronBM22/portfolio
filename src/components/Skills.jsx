import './Skills.css'

// Los datos van en un array constante fuera del componente. Cada grupo tiene
// un título y una lista de elementos; "nivel" es opcional (las herramientas
// no lo tienen).
const GRUPOS = [
  {
    titulo: 'Frontend',
    elementos: [
      { nombre: 'HTML5', nivel: 'Intermedio' },
      { nombre: 'CSS3', nivel: 'Intermedio' },
      { nombre: 'JavaScript', nivel: 'Básico' },
      { nombre: 'React', nivel: 'Básico a intermedio' },
    ],
  },
  {
    titulo: 'Otros lenguajes y frameworks',
    elementos: [
      { nombre: 'Java', nivel: 'Básico' },
      { nombre: 'Python', nivel: 'Básico' },
      { nombre: 'PHP', nivel: 'Básico' },
      { nombre: 'Laravel', nivel: 'Básico' },
    ],
  },
  {
    titulo: 'Herramientas',
    elementos: [
      { nombre: 'Git y GitHub' },
      { nombre: 'pnpm' },
      { nombre: 'Vite' },
      { nombre: 'Oxlint' },
    ],
  },
]

function Skills() {
  return (
    <section
      id="habilidades"
      className="skills"
      aria-labelledby="habilidades-titulo"
    >
      <div className="skills__contenedor">
        <h2 id="habilidades-titulo" className="skills__titulo">
          Habilidades
        </h2>
        <p className="skills__nota">
          Los niveles son una autoevaluación actual. Sigo practicando y
          construyendo proyectos para avanzar.
        </p>

        <div className="skills__grupos">
          {/* .map() anidados: el primero recorre los grupos (una tarjeta por
              grupo) y el segundo, dentro de cada tarjeta, recorre sus
              elementos. Así el JSX se escribe una sola vez y crece solo con
              añadir datos al array. Cada "key" debe ser única entre sus
              hermanos: el título del grupo y el nombre del elemento lo son. */}
          {GRUPOS.map((grupo) => (
            <div key={grupo.titulo} className="skills__tarjeta">
              <h3 className="skills__tarjeta-titulo">{grupo.titulo}</h3>
              <ul className="skills__lista">
                {grupo.elementos.map((elemento) => (
                  <li key={elemento.nombre} className="skills__item">
                    <span className="skills__nombre">{elemento.nombre}</span>
                    {/* Renderización condicional: con "&&", React dibuja el
                        <span> solo si "elemento.nivel" existe. Si es undefined
                        (como en las herramientas), no se muestra nada.
                        El nivel se escribe como TEXTO visible y no solo con un
                        color o una barra: así lo perciben también las personas
                        con daltonismo o que usan lector de pantalla. */}
                    {elemento.nivel && (
                      <span className="skills__nivel">{elemento.nivel}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
