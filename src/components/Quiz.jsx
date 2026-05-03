import React, { useState } from "react";

const Quiz = ({ questions, courseTitle, onBack, onComplete }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (qIndex, optionIndex) => {
    if (!submitted) {
      setAnswers({ ...answers, [qIndex]: optionIndex });
    }
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) correct++;
    });
    setScore(correct);
    setSubmitted(true);
    if (onComplete) onComplete(correct >= questions.length * 0.7);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const passed = score >= questions.length * 0.7;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Lessons
        </button>
        <div className="lesson-progress">{courseTitle} - Final Quiz</div>
      </div>

      <h2>📝 Test Your Knowledge</h2>
      <p>Answer all {questions.length} questions. You need 70% to pass.</p>

      {questions.map((q, qIdx) => (
        <div key={qIdx} className="quiz-question">
          <div className="question-text">
            {qIdx + 1}. {q.question}
          </div>
          {q.options.map((opt, optIdx) => (
            <label key={optIdx} className="quiz-option">
              <input
                type="radio"
                name={`q${qIdx}`}
                value={optIdx}
                checked={answers[qIdx] === optIdx}
                onChange={() => handleAnswer(qIdx, optIdx)}
                disabled={submitted}
              />
              {opt}
            </label>
          ))}
          {submitted && (
            <div
              style={{
                marginTop: "0.5rem",
                color: answers[qIdx] === q.correct ? "#48bb78" : "#f56565",
              }}
            >
              {answers[qIdx] === q.correct
                ? "✓ Correct!"
                : `✗ Incorrect. Correct answer: ${q.options[q.correct]}`}
            </div>
          )}
        </div>
      ))}

      {!submitted ? (
        <button className="submit-quiz" onClick={handleSubmit}>
          Submit Quiz
        </button>
      ) : (
        <div className={`quiz-result ${passed ? "pass" : "fail"}`}>
          <h3>
            {passed
              ? "🎉 Congratulations! You passed! 🎉"
              : "📚 Keep learning! Try again!"}
          </h3>
          <p>
            Your score: {score} out of {questions.length} (
            {Math.round((score / questions.length) * 100)}%)
          </p>
          {!passed && (
            <button className="submit-quiz" onClick={handleRetry}>
              Retry Quiz
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;
