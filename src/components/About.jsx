import './About.css'

// Los datos van en un array constante fuera del componente: separa el
// contenido de la estructura, evita repetir marcado y permite añadir o
// cambiar elementos sin tocar el JSX. Se recorre con .map().
const ENFOQUES = [
  'Fortalecer mis conocimientos de JavaScript.',
  'Mejorar mis habilidades con React.',
  'Construir proyectos reales de desarrollo frontend.',
  'Aplicar buenas prácticas de programación y accesibilidad.',
]

// Jerarquía de encabezados: h1 (título de la página, en Hero) > h2 (título
// de cada sección, como este) > h3 (subtítulo dentro de una sección, como el
// de la tarjeta). No se saltan niveles, para que lectores de pantalla y
// buscadores entiendan la estructura del documento.
function About() {
  return (
    <section id="sobre-mi" className="about" aria-labelledby="sobre-mi-titulo">
      <div className="about__contenedor">
        <div className="about__contenido">
          <h2 id="sobre-mi-titulo" className="about__titulo">
            Sobre mí
          </h2>
          <p className="about__texto">
            Soy un desarrollador en formación, apasionado por la tecnología, el
            desarrollo web y el diseño de interfaces digitales.
          </p>
          <p className="about__texto">
            Mi objetivo es crear experiencias web modernas, intuitivas,
            accesibles y adaptables a diferentes dispositivos, combinando
            desarrollo frontend y principios de diseño UI/UX.
          </p>
        </div>

        <div className="about__tarjeta">
          <h3 className="about__tarjeta-titulo">En lo que me enfoco</h3>
          {/* Lista semántica: <ul> indica una lista sin orden y cada <li> un
              elemento. Los lectores de pantalla anuncian "lista de 4
              elementos", algo que un grupo de <div> no comunica. */}
          <ul className="about__lista">
            {/* .map() crea un <li> por cada texto del array. "key" ayuda a
                React a identificar cada elemento; aquí el texto es único. */}
            {ENFOQUES.map((enfoque) => (
              <li key={enfoque}>{enfoque}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
