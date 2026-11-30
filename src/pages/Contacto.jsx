
function Contacto() {
  return (
    <div className="container">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h1 className="text-center text-success mb-4">
          Contact Us
        </h1>

        <form>
          <div className="mb-3">
            <label className="form-label">Full name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Write your message" required></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Send message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contacto
