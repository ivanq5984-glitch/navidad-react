
import { useState } from 'react'

function Juegos() {
  const questions = [
    {
      question: "¿Cuando se celebra navidad?",
      options: ["Diciembre 25", "Enero 1", "Octubre 31"],
      answer: "Diciembre 25"
    },
    {
      question: "¿De que color es el traje de Santa Claus?",
      options: ["Azul", "Rojo", "Verde"],
      answer: "Rojo"
    },
    {
      question: "¿Que arman las personas en Navidad?",
      options: ["Un Arbol de Navidad", "Una Bicicleta", "Un Auto"],
      answer: "Un Arbol de Navidad"
    }
  ]

  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [selected, setSelected] = useState("")

  function checkAnswer(option) {
    if (selected !== "") return

    setSelected(option)

    if (option === questions[current].answer) {
      setScore(score + 1)
    }
  }

  function nextQuestion() {
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
      setSelected("")
    } else {
      setFinished(true)
    }
  }

  function restartGame() {
    setCurrent(0)
    setScore(0)
    setFinished(false)
    setSelected("")
  }

  return (
    <div className="container text-center">
      <h1 className="text-success mb-4">Christmas Quiz</h1>

      {finished ? (
        <div className="card p-4 shadow">
          <h2>Game completed!</h2>
          <h3>Your score: {score} / {questions.length}</h3>
          <button className="btn btn-success mt-3" onClick={restartGame}>
            Play again
          </button>
        </div>
      ) : (
        <div className="card p-4 shadow">
          <h4>Question {current + 1} of {questions.length}</h4>
          <h3 className="my-4">{questions[current].question}</h3>

          {questions[current].options.map((option) => (
            <button
              key={option}
              className="btn btn-outline-success m-2"
              onClick={() => checkAnswer(option)}
              disabled={selected !== ""}
            >
              {option}
            </button>
          ))}

          {selected !== "" && (
            <div className="mt-3">
              <p>{selected === questions[current].answer ? "Correct answer!" : "Incorrect answer!"}</p>
              <button className="btn btn-success" onClick={nextQuestion}>
                Next question
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Juegos
