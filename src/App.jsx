import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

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
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

// "export default" permite que otros archivos (como main.jsx) importen
// este componente con: import App from './App.jsx'
export default App
