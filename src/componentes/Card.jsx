
function Card({ title, description, image }) {
  return (
    <div className="card shadow h-100">
      <img
        src={image}
        className="card-img-top"
        alt={title}
        style={{ height: "220px", objectFit: "cover" }}
      />

      <div className="card-body text-center">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
      </div>
    </div>
  )
}

export default Card
