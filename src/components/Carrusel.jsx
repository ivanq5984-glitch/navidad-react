const diapositivas = [
  { imagen: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1600&q=85', titulo: 'La magia de compartir', texto: 'Pequenos momentos que crean grandes recuerdos.' },
  { imagen: 'https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=1600&q=85', titulo: 'Tradiciones que nos unen', texto: 'Celebremos juntos las costumbres de esta temporada.' },
  { imagen: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1600&q=85', titulo: 'Una temporada especial', texto: 'Luz, alegria y buenos deseos para todos.' }
]

function Carrusel() {
  return (
    <div id="carruselNavidad" className="carousel slide carrusel-principal" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {diapositivas.map((item, indice) => <button key={item.titulo} type="button" data-bs-target="#carruselNavidad" data-bs-slide-to={indice} className={indice === 0 ? 'active' : ''} aria-label={`Diapositiva ${indice + 1}`}></button>)}
      </div>
      <div className="carousel-inner">
        {diapositivas.map((item, indice) => (
          <div className={`carousel-item ${indice === 0 ? 'active' : ''}`} key={item.titulo}>
            <img src={item.imagen} className="d-block w-100 carrusel-imagen" alt={item.titulo} />
            <div className="carousel-caption">
              <span className="sobretitulo">NAVIDAD MAGICA</span>
              <h2>{item.titulo}</h2>
              <p>{item.texto}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavidad" data-bs-slide="prev" aria-label="Anterior"><span className="carousel-control-prev-icon"></span></button>
      <button className="carousel-control-next" type="button" data-bs-target="#carruselNavidad" data-bs-slide="next" aria-label="Siguiente"><span className="carousel-control-next-icon"></span></button>
    </div>
  )
}

export default Carrusel
