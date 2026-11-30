import { useState } from 'react'

const preguntas = [
  { pregunta: 'En que fecha se celebra la Navidad?', opciones: ['25 de diciembre', '1 de enero', '31 de octubre'], correcta: '25 de diciembre', explicacion: 'La Navidad se celebra tradicionalmente el 25 de diciembre.' },
  { pregunta: 'Que elemento se suele decorar en casa?', opciones: ['Un arbol de Navidad', 'Una bicicleta', 'Un escritorio'], correcta: 'Un arbol de Navidad', explicacion: 'El arbol decorado es uno de los simbolos mas conocidos de la Navidad.' },
  { pregunta: 'Que personaje se relaciona con la entrega de regalos?', opciones: ['El Conejo de Pascua', 'Papa Noel', 'Un pirata'], correcta: 'Papa Noel', explicacion: 'Papa Noel es un personaje tradicional asociado con los regalos navidenos.' },
  { pregunta: 'Que valor representa compartir y ayudar a los demas?', opciones: ['Generosidad', 'Impaciencia', 'Descuido'], correcta: 'Generosidad', explicacion: 'La generosidad consiste en compartir y apoyar a otras personas.' },
  { pregunta: 'Cual de estos elementos se usa para decorar?', opciones: ['Guirnaldas', 'Cuadernos', 'Herramientas'], correcta: 'Guirnaldas', explicacion: 'Las guirnaldas se utilizan para adornar espacios durante las fiestas.' }
]

function Juegos() {
  const [indice, setIndice] = useState(0)
  const [seleccion, setSeleccion] = useState('')
  const [puntos, setPuntos] = useState(0)
  const [terminado, setTerminado] = useState(false)
  const actual = preguntas[indice]

  function responder(opcion) {
    if (seleccion) return
    setSeleccion(opcion)
    if (opcion === actual.correcta) setPuntos((anterior) => anterior + 1)
  }

  function siguiente() {
    if (indice === preguntas.length - 1) setTerminado(true)
    else {
      setIndice((anterior) => anterior + 1)
      setSeleccion('')
    }
  }

  function reiniciar() {
    setIndice(0)
    setSeleccion('')
    setPuntos(0)
    setTerminado(false)
  }

  return (
    <section className="container seccion py-5">
      <div className="encabezado-seccion text-center">
        <span className="sobretitulo texto-verde">PON A PRUEBA TUS CONOCIMIENTOS</span>
        <h1>Trivia navidena</h1>
        <p>Responde las preguntas y descubre cuanto sabes sobre esta celebracion.</p>
      </div>
      <div className="juego-panel mx-auto">
        {terminado ? (
          <div className="resultado-juego text-center">
            <span className="resultado-icono">★</span>
            <h2>¡Juego terminado!</h2>
            <p>Tu resultado es:</p>
            <strong>{puntos} de {preguntas.length} respuestas correctas</strong>
            <p className="mt-3">{puntos === preguntas.length ? 'Excelente trabajo. Respondiste todas las preguntas.' : 'Gracias por participar. Puedes intentarlo nuevamente.'}</p>
            <button className="btn btn-dorado mt-3" onClick={reiniciar}>Volver a jugar</button>
          </div>
        ) : (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3"><span className="progreso-texto">Pregunta {indice + 1} de {preguntas.length}</span><span className="progreso-texto">Puntos: {puntos}</span></div>
            <div className="progress mb-4" role="progressbar" aria-label="Progreso del juego" aria-valuenow={(indice + 1) * 100 / preguntas.length} aria-valuemin="0" aria-valuemax="100"><div className="progress-bar" style={{ width: `${(indice + 1) * 100 / preguntas.length}%` }}></div></div>
            <h2 className="pregunta-texto">{actual.pregunta}</h2>
            <div className="opciones-juego">
              {actual.opciones.map((opcion) => {
                let clase = 'opcion-respuesta'
                if (seleccion && opcion === actual.correcta) clase += ' opcion-correcta'
                else if (seleccion === opcion) clase += ' opcion-incorrecta'
                return <button key={opcion} className={clase} onClick={() => responder(opcion)} disabled={Boolean(seleccion)}>{opcion}</button>
              })}
            </div>
            {seleccion && <div className="explicacion-respuesta"><strong>{seleccion === actual.correcta ? 'Respuesta correcta' : 'Respuesta incorrecta'}</strong><p>{actual.explicacion}</p><button className="btn btn-dorado" onClick={siguiente}>{indice === preguntas.length - 1 ? 'Ver resultado' : 'Siguiente pregunta'}</button></div>}
          </>
        )}
      </div>
    </section>
  )
}

export default Juegos
