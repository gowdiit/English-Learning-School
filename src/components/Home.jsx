import React from "react";
import CourseCard from "./CourseCard";

const Home = ({ onSelectCourse }) => {
  const courses = [
    {
      id: "beginner",
      icon: "🌟",
      title: "A1 Beginner English",
      description:
        "Start from zero! Learn greetings, numbers, family, daily routines, basic vocabulary, and more.",
      lessonCount: 12,
      quizCount: 12,
      difficulty: "Beginner",
    },
    {
      id: "tenses",
      icon: "⏰",
      title: "English Tenses Mastery",
      description:
        "Master all English tenses and speak with confidence and accuracy.",
      lessonCount: 15,
      quizCount: 15,
      difficulty: "Intermediate",
    },
    {
      id: "grammar",
      icon: "📖",
      title: "English Grammar Pro",
      description:
        "Learn the foundation of English grammar from nouns to interjections.",
      lessonCount: 12,
      quizCount: 12,
      difficulty: "8 Parts of Speech",
    },
  ];

  return (
    <div className="container">
      <div className="hero" id="home">
        <h1>Learn English for Free</h1>
        <p>Choose a course to begin your English learning journey</p>
      </div>

      <div className="courses-grid" id="courses">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onSelect={() => onSelectCourse(course.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
