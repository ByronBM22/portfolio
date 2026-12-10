import { useEffect, useRef, useState } from 'react'
import './Navbar.css'

// Lista de enlaces fuera del componente: es un dato constante, así que no
// necesita crearse de nuevo en cada render. Cada "id" coincide con el id de
// una sección de la página (el enlace apunta a "#id").
const ENLACES = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'habilidades', texto: 'Habilidades' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'contacto', texto: 'Contacto' },
]

// Props: son los datos que un componente recibe de su padre, como los
// argumentos de una función. Este componente aún no recibe ninguna.
// Estado: es información que el componente "recuerda" y que, al cambiar,
// hace que React vuelva a dibujarlo. Aquí recordamos si el menú está abierto.
function Navbar() {
  // useState devuelve un par: el valor actual y una función para cambiarlo.
  // Empieza en false (menú cerrado en móvil).
  const [menuAbierto, setMenuAbierto] = useState(false)

  // useRef guarda una referencia al botón real del DOM para poder devolverle
  // el foco al cerrar con Escape. Cambiar una ref NO vuelve a dibujar.
  const botonRef = useRef(null)

  // useEffect ejecuta código "de efecto" fuera del dibujo, como añadir un
  // listener al documento. Se vuelve a ejecutar cuando cambia menuAbierto.
  useEffect(() => {
    // Si el menú está cerrado no hace falta escuchar el teclado.
    if (!menuAbierto) return

    function manejarTecla(evento) {
      if (evento.key === 'Escape') {
        setMenuAbierto(false)
        // Devolver el foco al botón evita que el usuario de teclado
        // "pierda" su posición cuando el menú desaparece.
        botonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', manejarTecla)

    // Función de limpieza: React la ejecuta antes de repetir el efecto o
    // cuando el componente se quita. Sin ella se acumularían listeners.
    return () => {
      document.removeEventListener('keydown', manejarTecla)
    }
  }, [menuAbierto])

  function alternarMenu() {
    setMenuAbierto((abierto) => !abierto)
  }

  function cerrarMenu() {
    setMenuAbierto(false)
  }

  return (
    <header className="navbar">
      {/* Skip link: enlace que solo se ve al enfocarlo con el teclado.
          Permite a quien navega con teclado o lector de pantalla saltarse el
          menú e ir directo al contenido. Debe ser el primer elemento enfocable. */}
      <a className="navbar__skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <nav className="navbar__nav" aria-label="Principal">
        <a className="navbar__marca" href="#inicio" onClick={cerrarMenu}>
          Byron BM
        </a>

        {/* aria-expanded informa a los lectores de pantalla si el menú que
            controla este botón está desplegado (true) o plegado (false).
            aria-controls indica qué elemento controla. */}
        <button
          ref={botonRef}
          type="button"
          className="navbar__boton"
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          onClick={alternarMenu}
        >
          {menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
        </button>

        <ul
          id="menu-principal"
          className={
            menuAbierto ? 'navbar__menu navbar__menu--abierto' : 'navbar__menu'
          }
        >
          {/* .map() transforma cada elemento del array en un <li>. React
              exige una "key" única y estable en cada elemento de una lista
              para saber cuál cambió, se añadió o se quitó. */}
          {ENLACES.map((enlace) => (
            <li key={enlace.id} className="navbar__item">
              <a
                className="navbar__enlace"
                href={`#${enlace.id}`}
                onClick={cerrarMenu}
              >
                {enlace.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
