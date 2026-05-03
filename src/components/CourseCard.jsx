import React from "react";

const CourseCard = ({ course, onSelect }) => {
  return (
    <div className="course-card">
      <div className="course-icon">{course.icon}</div>
      <h2 className="course-title">{course.title}</h2>
      <p className="course-desc">{course.description}</p>

      <div className="course-stats">
        <span>{course.lessonCount} Lessons</span>
        <span>{course.quizCount} Quizzes</span>
        <span>{course.difficulty}</span>
      </div>

      <button className="open-course-btn" onClick={onSelect}>
        Open Course
      </button>
    </div>
  );
};

export default CourseCard;
