import { Link } from 'react-router-dom'
import Card from '../components/Card'

function Inicio() {
  return (
    <>
      <section className="portada-inicio">
        <div className="container portada-contenido">
          <span className="sobretitulo">UNA EPOCA PARA COMPARTIR</span>
          <h1>La magia de la Navidad <em>esta en compartir</em></h1>
          <p>Descubre tradiciones, disfruta de nuestra galeria y participa en actividades para celebrar esta temporada especial.</p>
          <div className="d-flex flex-wrap gap-3">
            <Link to="/galeria" className="btn btn-dorado">Explorar galeria</Link>
            <Link to="/juegos" className="btn btn-outline-light">Jugar ahora</Link>
          </div>
        </div>
      </section>
      <section className="seccion container py-5">
        <div className="encabezado-seccion text-center">
          <span className="sobretitulo texto-verde">DESCUBRE Y CELEBRA</span>
          <h2>Una Navidad para recordar</h2>
          <p>Conoce el significado de nuestras tradiciones y encuentra ideas para compartir con quienes mas quieres.</p>
        </div>
        <div className="row g-4 mt-2">
          <div className="col-md-6"><Card imagen="https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=900&q=85" etiqueta="TRADICIONES" titulo="Costumbres navidenas" descripcion="El arbol, las luces, los encuentros familiares y los gestos de generosidad forman parte de esta celebracion." /></div>
          <div className="col-md-6"><Card imagen="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=900&q=85" etiqueta="CELEBRACION" titulo="Momentos especiales" descripcion="La Navidad nos invita a compartir tiempo, crear recuerdos y expresar nuestros mejores deseos." /></div>
        </div>
      </section>
      <section className="franja-cita"><div className="container text-center"><p>“El mejor regalo es compartir momentos con las personas que queremos.”</p><span>Navidad Magica</span></div></section>
    </>
  )
}

export default Inicio
