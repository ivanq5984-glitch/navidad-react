
import Card from '../components/Card'

function Inicio() {
  return (
    <div className="container">

      <div className="text-center p-5 bg-success text-white rounded mb-5">
        <h1>Bienvenido a Navidad</h1>
        <h3>El tiempo mas maravillos del mundo</h3>
        <p>
          Descubre la magia de navidad en este sitio
        </p>
      </div>

      <div className="row g-4">

        <div className="col-md-6">
          <Card
            title="Christmas Traditions"
            description="Learn about the traditions and customs celebrated around the world."
            image="https://images.unsplash.com/photo-1512389142860-9c449e58a543"
          />
        </div>

        <div className="col-md-6">
          <Card
            title="Christmas Celebration"
            description="Enjoy special moments with family, friends and loved ones."
            image="https://images.unsplash.com/photo-1513297887119-d46091b24bfa"
          />
        </div>

      </div>

    </div>
  )
}

export default Inicio
