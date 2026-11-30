
function Imagenes() {
  const photos = [
    "photo-1512389142860-9c449e58a543",
    "photo-1513297887119-d46091b24bfa",
    "photo-1543589077-47d81606c1bf",
    "photo-1513151233558-d860c5398176",
    "photo-1543255006-d6395b6f1171",
    "photo-1482517967863-00e15c9b44be"
  ]

  return (
    <div className="container">
      <h1 className="text-center text-success mb-4">
        Christmas Images
      </h1>

      <div className="row g-3">
        {photos.map((photo, index) => (
          <div className="col-md-4 col-sm-6" key={index}>
            <img
              src={`https://images.unsplash.com/${photo}`}
              alt={`Christmas ${index + 1}`}
              className="img-fluid rounded shadow"
              style={{ width: "100%", height: "230px", objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Imagenes
