// Un componente de React es una función de JavaScript cuyo nombre empieza
// con mayúscula y que describe una parte de la interfaz.
function App() {
  // "return" devuelve lo que el componente va a mostrar en pantalla.
  // Lo que se ve parecido a HTML es JSX: una sintaxis que permite escribir
  // la estructura de la interfaz dentro de JavaScript.
  return (
    <main>
      <h1>Byron BM</h1>
      <p>Portafolio en construcción</p>
    </main>
  )
}

// "export default" permite que otros archivos (como main.jsx) importen
// este componente con: import App from './App.jsx'
export default App
