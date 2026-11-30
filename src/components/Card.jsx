function Card({ imagen, etiqueta, titulo, descripcion }) {
  return (
    <article className="tarjeta-navidad h-100">
      <img src={imagen} className="tarjeta-imagen" alt={etiqueta || titulo} loading="lazy" />
      <div className="tarjeta-contenido">
        {etiqueta && <span className="etiqueta">{etiqueta}</span>}
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </article>
  )
}

export default Card
