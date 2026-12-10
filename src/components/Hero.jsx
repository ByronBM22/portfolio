import './Hero.css'

// <section> es un elemento semántico: agrupa contenido relacionado y le da
// significado al documento (no solo apariencia), lo que ayuda a lectores de
// pantalla y buscadores.
//
// Solo debe haber un <h1> por página: es el título principal y describe de
// qué trata todo el documento. Aquí vive ese único <h1>.
//
// aria-labelledby le dice a la tecnología de apoyo que el nombre de esta
// sección es el texto del elemento con ese id (el <h1>), así la sección queda
// identificada como región con nombre.
function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="hero__contenido">
        <p className="hero__etiqueta">Desarrollador Frontend · Diseño UI</p>
        <h1 id="hero-titulo" className="hero__titulo">
          Hola, soy Byron
        </h1>
        <p className="hero__texto">
          Creo interfaces web modernas, accesibles y adaptables a cualquier
          dispositivo. Actualmente construyo proyectos reales con React para
          seguir creciendo como desarrollador.
        </p>

        {/* Se usan enlaces <a> y no <button> porque estos elementos
            NAVEGAN a otra parte de la página (un ancla). Un <button> sirve
            para ejecutar acciones; un enlace, para ir a un destino. */}
        <div className="hero__acciones">
          <a className="hero__boton hero__boton--principal" href="#proyectos">
            Ver proyectos
          </a>
          <a className="hero__boton hero__boton--secundario" href="#contacto">
            Contacto
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
