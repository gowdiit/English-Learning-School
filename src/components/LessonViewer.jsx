import React from "react";
import ProgressBar from "./ProgressBar";

const LessonViewer = ({
  lesson,
  lessonIndex,
  totalLessons,
  onNext,
  onPrev,
  onQuiz,
  onBack,
}) => {
  return (
    <div className="lesson-viewer">
      <div className="lesson-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Courses
        </button>
        <div className="lesson-progress">
          Lesson {lessonIndex + 1} of {totalLessons}
        </div>
        <button className="back-btn quiz-btn" onClick={onQuiz}>
          📝 Take Course Quiz
        </button>
      </div>

      <ProgressBar current={lessonIndex} total={totalLessons} />

      <div
        className="lesson-content"
        dangerouslySetInnerHTML={{ __html: lesson.content }}
      />

      <div className="lesson-nav">
        <button onClick={onPrev} disabled={lessonIndex === 0}>
          ← Previous Lesson
        </button>
        <button onClick={onNext} disabled={lessonIndex === totalLessons - 1}>
          Next Lesson →
        </button>
      </div>
    </div>
  );
};

export default LessonViewer;
