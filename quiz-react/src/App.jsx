import questions from "./questions";
import { useState } from "react";
import Result from "./Result";
import AnswerButton from "./AnswerButton";

function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  function getButtonClass(answer) {
    if (selected && answer === questions[current].correct) {
      return "correct";
    }
    if (selected === answer && answer !== questions[current].correct) {
      return "wrong";
    }
    else {
      return "";
    }
  }
  function restart() {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }
  function handleAnswer(answer) {
    setSelected(answer);
    if (answer === questions[current].correct) {
      setScore(score + 1);
    }
  }
  if (finished) {
    return (
      <Result score={score} length={questions.length} restart={restart} />
    );
  }
  return (
    <div className="card">
      <h2 className="question">{questions[current].text}</h2>
      <div className="answers">
        {questions[current].answers.map((answer, index) => {
          return <AnswerButton key={index} disabled={selected ? true : false} className={getButtonClass(answer)}
            handleAnswer={() => {
              handleAnswer(answer)
            }}
            answer={answer} />
        })}
      </div>
      <p className="info">Score: {score}</p>
      <p className="info"> Question {current + 1} of {questions.length}</p>
      {selected ? current !== questions.length - 1 ? <button onClick={() => {
        setCurrent(current + 1);
        setSelected(null);
      }} className="next"> Next</button> : <button onClick={() => {
        setFinished(true);
      }} className="next">Finish</button> : <></>}
    </div>
  );
}

export default App;