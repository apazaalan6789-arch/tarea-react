import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Inicio from './Inicio'
import Carrusel from './Carrusel'
import Galeria from './Galeria'
import Estados from './Estados'
import Libre from './Libre'

export default function App(){
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/carrusel" element={<Carrusel />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/deseos" element={<Estados />} />
        <Route path="/recetas" element={<Libre />} />
      </Route>
    </Routes>
  )
}