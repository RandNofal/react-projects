function AnswerButton({disabled, className,answer, handleAnswer }) {
    return (
        <button disabled={disabled} className={className} onClick={handleAnswer}>{answer}</button>
    );
}
export default AnswerButton;