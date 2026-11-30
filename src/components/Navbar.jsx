import { NavLink } from 'react-router-dom'

const enlaces = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/galeria', texto: 'Galeria' },
  { ruta: '/imagenes', texto: 'Imagenes' },
  { ruta: '/juegos', texto: 'Juegos' },
  { ruta: '/contacto', texto: 'Contacto' }
]

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark sitio-navbar sticky-top">
      <div className="container">
        <NavLink className="navbar-brand marca" to="/">Navidad <span>Magica</span></NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuPrincipal" aria-controls="menuPrincipal" aria-expanded="false" aria-label="Abrir menu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <div className="navbar-nav ms-auto">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.ruta} end={enlace.ruta === '/'} className={({ isActive }) => `nav-link px-lg-3 ${isActive ? 'active' : ''}`} to={enlace.ruta}>
                {enlace.texto}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
