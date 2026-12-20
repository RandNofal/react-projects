function Result({score,length,restart}){
    return(
         <div className="card">
        <h1>Quiz Finished</h1>
        <h2>Your Score {score} out of {length}</h2>
        <button onClick= {restart} className="next">Restart</button>
      </div>

    );
}
export default Result;