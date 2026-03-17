import { useState } from 'react'
import './App.css'
import Navbar from './components/Header'
import Hero from './sections/Hero'
import Footer from './components/Footer'
import Menu from './sections/Menu'
import Reservas from './sections/Reservations'
import Artist from './sections/Artist'
import Historia from './sections/History'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <Artist />
      <Historia />
      <Reservas />
      <Footer />
    </>
  )
}

export default App
