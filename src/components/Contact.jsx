import './Contact.css'

// Los datos van en un array constante fuera del componente, igual que en
// Projects. Para añadir otro medio de contacto, basta con agregar otro objeto
// con los mismos campos: nombre, valor (lo que se ve), href y externo.
// "externo" es un booleano: true si el enlace abre otro sitio web.
const CONTACTOS = [
  {
    nombre: 'Correo',
    valor: 'byronbautista2002@gmail.com',
    href: 'mailto:byronbautista2002@gmail.com',
    externo: false,
  },
  {
    nombre: 'GitHub',
    valor: 'ByronBM22',
    href: 'https://github.com/ByronBM22',
    externo: true,
  },
  {
    nombre: 'LinkedIn',
    valor: 'linkedin.com/in/byron-b-689aa7347',
    href: 'https://www.linkedin.com/in/byron-b-689aa7347',
    externo: true,
  },
]

function Contact() {
  return (
    <section
      id="contacto"
      className="contact"
      aria-labelledby="contacto-titulo"
    >
      <div className="contact__contenedor">
        <h2 id="contacto-titulo" className="contact__titulo">
          Contacto
        </h2>
        {/* No hay formulario de contacto a propósito: un formulario necesita
            un servidor o un servicio externo que reciba y guarde los
            mensajes, y este proyecto es solo frontend. Los enlaces directos
            son más simples y cada persona usa su propio cliente de correo. */}
        <p className="contact__texto">
          ¿Quieres hablar de un proyecto o de una oportunidad? Escríbeme y con
          gusto te respondo.
        </p>

        <ul className="contact__lista">
          {/* Cada "key" debe ser única entre hermanos: se usa el nombre.

              Un enlace "mailto:" no abre una página web: le pide al
              navegador que abra el programa de correo del usuario con un
              mensaje nuevo dirigido a esa dirección. Por eso no es externo y
              no lleva target="_blank".

              Los enlaces externos llevan target="_blank" para abrirse en otra
              pestaña. Sin rel="noopener", la página abierta podría acceder a
              window.opener y redirigir esta pestaña (ataque "tabnabbing").
              "noopener" corta esa conexión y "noreferrer" evita enviar la
              página de origen.

              El <span> con "contact__oculto-visual" no se ve en pantalla,
              pero los lectores de pantalla lo leen y avisan de que el
              enlace abre una pestaña nueva. */}
          {CONTACTOS.map((contacto) => (
            <li key={contacto.nombre}>
              {contacto.externo ? (
                <a
                  className="contact__enlace"
                  href={contacto.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact__medio">{contacto.nombre}</span>
                  <span className="contact__valor">{contacto.valor}</span>
                  <span className="contact__oculto-visual">
                    {' (se abre en una pestaña nueva)'}
                  </span>
                </a>
              ) : (
                <a className="contact__enlace" href={contacto.href}>
                  <span className="contact__medio">{contacto.nombre}</span>
                  <span className="contact__valor">{contacto.valor}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
