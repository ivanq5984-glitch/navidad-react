const fotografias = [
  { titulo: 'Decoracion navidena', categoria: 'Detalles', imagen: 'photo-1512389142860-9c449e58a543' },
  { titulo: 'Arbol iluminado', categoria: 'Tradiciones', imagen: 'photo-1513297887119-d46091b24bfa' },
  { titulo: 'Ambiente festivo', categoria: 'Celebracion', imagen: 'photo-1543589077-47d81606c1bf' },
  { titulo: 'Regalos para compartir', categoria: 'Regalos', imagen: 'photo-1513151233558-d860c5398176' },
  { titulo: 'Luces de temporada', categoria: 'Decoracion', imagen: 'photo-1543255006-d6395b6f1171' },
  { titulo: 'Espiritu navideno', categoria: 'Momentos', imagen: 'photo-1482517967863-00e15c9b44be' }
]

function Imagenes() {
  return (
    <section className="container seccion py-5">
      <div className="encabezado-seccion text-center">
        <span className="sobretitulo texto-verde">COLORES Y RECUERDOS</span>
        <h1>Imagenes de Navidad</h1>
        <p>Una seleccion de fotografias para inspirarte y disfrutar de esta epoca.</p>
      </div>
      <div className="row g-4 mt-2">
        {fotografias.map((foto) => (
          <div className="col-sm-6 col-lg-4" key={foto.titulo}>
            <figure className="foto-tarjeta">
              <img src={`https://images.unsplash.com/${foto.imagen}?auto=format&fit=crop&w=900&q=85`} alt={foto.titulo} loading="lazy" />
              <figcaption><span>{foto.categoria}</span><h2>{foto.titulo}</h2></figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Imagenes
