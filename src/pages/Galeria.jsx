import Carrusel from '../components/Carrusel'

function Galeria() {
  return (
    <section className="container seccion py-5">
      <div className="encabezado-seccion text-center">
        <span className="sobretitulo texto-verde">INSTANTES ESPECIALES</span>
        <h1>Nuestra galeria</h1>
        <p>Un recorrido visual por los detalles y ambientes de la temporada navidena.</p>
      </div>
      <Carrusel />
    </section>
  )
}

export default Galeria
