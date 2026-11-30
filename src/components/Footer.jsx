import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="sitio-footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-6">
            <h2 className="footer-marca">Navidad Magica</h2>
            <p className="footer-texto">Un espacio para compartir tradiciones, imagenes, actividades y la alegria de la Navidad.</p>
          </div>
          <div className="col-md-3">
            <h3 className="footer-titulo">Explorar</h3>
            <Link to="/galeria">Galeria</Link>
            <Link to="/imagenes">Imagenes</Link>
            <Link to="/juegos">Juegos</Link>
          </div>
          <div className="col-md-3">
            <h3 className="footer-titulo">Informacion</h3>
            <Link to="/contacto">Contacto</Link>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
        <div className="footer-final">© 2026 Navidad Magica. Proyecto creado por Ivan Quispe.</div>
      </div>
    </footer>
  )
}

export default Footer
