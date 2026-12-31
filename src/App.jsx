import { useState } from "react"
import "./App.css"
import Hero from "./components/Hero"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Cards from "./components/Cards"
import ItemListContainer from "./components/ItemListContainer"

function App() {
  const [cantidad, setCantidad] = useState(0)
  const agregarAlCarrito = () => {
    setCantidad((cantidadActual)=> cantidadActual + 1)
  }
return(
    <div>
      <Header cantidad={cantidad} />
      <Hero />
      <ItemListContainer greeting="¡Bienvenido a Altura! Elegí el calzado perfecto para vos." />
      <Cards onAgregar={agregarAlCarrito} />
      <Footer />
    </div>

  )
}

export default App