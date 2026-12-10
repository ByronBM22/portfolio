import Navbar from './components/Navbar.jsx'

// Un componente de React es una función de JavaScript cuyo nombre empieza
// con mayúscula y que describe una parte de la interfaz.
function App() {
  // "return" devuelve lo que el componente va a mostrar en pantalla.
  // Lo que se ve parecido a HTML es JSX: una sintaxis que permite escribir
  // la estructura de la interfaz dentro de JavaScript.
  return (
    <>
      <Navbar />
      {/* tabIndex={-1} permite que el skip link enfoque <main> por código. */}
      <main id="contenido" tabIndex={-1}>
        {/* TEMPORAL: estas secciones solo sirven de destino a los enlaces de
            la barra de navegación. Se reemplazarán por las reales. */}
        <section id="inicio" className="seccion-provisional">
          <h2>Inicio</h2>
        </section>
        <section id="sobre-mi" className="seccion-provisional">
          <h2>Sobre mí</h2>
        </section>
        <section id="habilidades" className="seccion-provisional">
          <h2>Habilidades</h2>
        </section>
        <section id="proyectos" className="seccion-provisional">
          <h2>Proyectos</h2>
        </section>
        <section id="contacto" className="seccion-provisional">
          <h2>Contacto</h2>
        </section>
      </main>
    </>
  )
}

// "export default" permite que otros archivos (como main.jsx) importen
// este componente con: import App from './App.jsx'
export default App
