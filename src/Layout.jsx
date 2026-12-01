import { NavLink, Outlet } from 'react-router-dom'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/carrusel', texto: 'Carrusel' },
  { to: '/galeria', texto: 'Galería' },
  { to: '/deseos', texto: 'Lista de deseos' },
  { to: '/recetas', texto: 'Recetas' },
]

export default function Layout() {
  return (
    <>
      <header className="encabezado">
        <h1>Navidad en Familia</h1>
        <p className="mb-0">Luces, regalos y mucha alegría</p>
      </header>
      <nav className="menu-navidad">
        {enlaces.map((e) => (
          <NavLink key={e.to} to={e.to} end={e.to === '/'}>
            {e.texto}
          </NavLink>
        ))}
      </nav>
      <div className="row g-0">
        <main className="md:col-9 contenido">
          <Outlet />
        </main>
        <aside className="md:col-3 redes">
          <h3>Síguenos</h3>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
        </aside>
      </div>
      <footer className="pie">ALAN ALVARO APAZA MAMANI</footer>
    </>
  )
}