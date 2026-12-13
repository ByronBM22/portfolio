import './Footer.css'

// <footer> va fuera de <main> porque <main> contiene el contenido principal
// de la página, y el pie de página es información secundaria que se repite
// en todo el sitio. Así los lectores de pantalla lo identifican como el
// "pie de página" de la página completa.
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__contenedor">
        <p className="footer__texto">© 2026 Byron BM</p>
        {/* Un enlace de anclaje (href="#inicio") no carga otra página: el
            navegador se desplaza hasta el elemento cuyo id es "inicio",
            que es la sección Hero. */}
        <a className="footer__enlace" href="#inicio">
          Volver arriba
        </a>
      </div>
    </footer>
  )
}

export default Footer
