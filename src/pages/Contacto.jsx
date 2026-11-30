import { useState } from 'react'

function Contacto() {
  const [datos, setDatos] = useState({ nombre: '', correo: '', asunto: 'Consulta general', mensaje: '' })
  const [enviado, setEnviado] = useState(false)

  function actualizar(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value })
    setEnviado(false)
  }

  function enviar(evento) {
    evento.preventDefault()
    setEnviado(true)
    setDatos({ nombre: '', correo: '', asunto: 'Consulta general', mensaje: '' })
  }

  return (
    <section className="container seccion py-5">
      <div className="encabezado-seccion text-center">
        <span className="sobretitulo texto-verde">ESTAMOS PARA ESCUCHARTE</span>
        <h1>Contactanos</h1>
        <p>Envianos tus comentarios, preguntas o sugerencias. Nos encantara leerte.</p>
      </div>
      <div className="contacto-panel mx-auto">
        <div className="contacto-intro"><h2>Escribenos un mensaje</h2><p>Completa los siguientes campos. Todos son importantes para conocer tu consulta.</p></div>
        {enviado && <div className="alert alert-success" role="status">¡Gracias por escribirnos! Tu mensaje fue registrado en esta demostracion.</div>}
        <form onSubmit={enviar}>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label" htmlFor="nombre">Nombre completo</label><input className="form-control" id="nombre" name="nombre" value={datos.nombre} onChange={actualizar} placeholder="Escribe tu nombre" required /></div>
            <div className="col-md-6"><label className="form-label" htmlFor="correo">Correo electronico</label><input className="form-control" type="email" id="correo" name="correo" value={datos.correo} onChange={actualizar} placeholder="nombre@correo.com" required /></div>
            <div className="col-12"><label className="form-label" htmlFor="asunto">Motivo del mensaje</label><select className="form-select" id="asunto" name="asunto" value={datos.asunto} onChange={actualizar}><option>Consulta general</option><option>Sugerencia</option><option>Comentario sobre la pagina</option><option>Otro motivo</option></select></div>
            <div className="col-12"><label className="form-label" htmlFor="mensaje">Tu mensaje</label><textarea className="form-control" id="mensaje" name="mensaje" rows="5" value={datos.mensaje} onChange={actualizar} placeholder="Escribe aqui tu mensaje..." required></textarea></div>
            <div className="col-12"><button className="btn btn-dorado w-100" type="submit">Enviar mensaje</button></div>
          </div>
        </form>
        <p className="nota-formulario">Aviso: este formulario es demostrativo y no envia correos ni almacena mensajes en un servidor.</p>
      </div>
    </section>
  )
}

export default Contacto
