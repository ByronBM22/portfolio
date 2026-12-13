import './Hero.css'
// En Vite, las imágenes se importan como un módulo: la variable "avatar"
// recibe la URL final del archivo. Así Vite lo incluye en el build, le añade
// un hash al nombre para que el navegador lo actualice cuando cambie, y avisa
// con un error si el archivo no existe (una ruta escrita a mano fallaría sin
// avisar).
import avatar from '../assets/avatar.webp'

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
        {/* hero__presentacion agrupa el texto y los botones para que el CSS
            los trate como una sola columna al lado de la imagen. */}
        <div className="hero__presentacion">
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

        {/* alt es el texto alternativo: lo leen los lectores de pantalla y se
            muestra si la imagen no carga. Debe describir la imagen.

            width y height (el tamaño real del archivo) permiten que el
            navegador calcule la proporción y reserve el espacio antes de que
            la imagen cargue, así el diseño no "salta". El tamaño visible lo
            decide el CSS.

            No se usa loading="lazy" porque la imagen está en la parte
            visible al abrir la página: retrasar su carga la haría aparecer
            tarde. Lazy solo conviene en imágenes que quedan fuera de pantalla.

            decoding="async" deja que el navegador decodifique la imagen sin
            bloquear el resto de la página. */}
        <img
          className="hero__avatar"
          src={avatar}
          alt="Avatar ilustrado de Byron"
          width="418"
          height="597"
          decoding="async"
        />
      </div>
    </section>
  )
}

export default Hero
