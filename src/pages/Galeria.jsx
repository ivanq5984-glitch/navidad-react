
function Galeria() {
  return (
    <div className="container">
      <h1 className="text-center text-success mb-4">
        Christmas Gallery
      </h1>

      <div id="christmasCarousel" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#christmasCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#christmasCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#christmasCarousel" data-bs-slide-to="2"></button>
        </div>

        <div className="carousel-inner rounded shadow">

          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1512389142860-9c449e58a543"
              className="d-block w-100"
              alt="Christmas decoration"
              style={{ height: "450px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa"
              className="d-block w-100"
              alt="Christmas tree"
              style={{ height: "450px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1543589077-47d81606c1bf"
              className="d-block w-100"
              alt="Christmas celebration"
              style={{ height: "450px", objectFit: "cover" }}
            />
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#christmasCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#christmasCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
    </div>
  )
}

export default Galeria

