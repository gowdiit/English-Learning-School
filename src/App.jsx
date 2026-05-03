import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import LessonViewer from "./components/LessonViewer";
import Quiz from "./components/Quiz";
import { beginnerLessons, beginnerQuizzes } from "./data/beginnerCourse";
import { tensesLessons, tensesQuizzes } from "./data/tensesCourse";
import { grammarLessons, grammarQuizzes } from "./data/grammarCourse";
import "./styles/App.css";

const App = () => {
  const [currentView, setCurrentView] = useState("home");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

  const scrollTo = (id) => {
    setCurrentView("home");
    setSelectedCourse(null);
    setShowQuiz(false);

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollHome = () => scrollTo("home");
  const scrollCourses = () => scrollTo("courses");

  const coursesData = {
    beginner: {
      lessons: beginnerLessons,
      quizzes: beginnerQuizzes,
      title: "A1 Beginner English",
    },
    tenses: {
      lessons: tensesLessons,
      quizzes: tensesQuizzes,
      title: "English Tenses Mastery",
    },
    grammar: {
      lessons: grammarLessons,
      quizzes: grammarQuizzes,
      title: "English Grammar Pro",
    },
  };

  const handleSelectCourse = (courseId) => {
    setSelectedCourse(courseId);
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setCurrentView("lesson");
  };

  const renderContent = () => {
    if (currentView === "home") {
      return <Home onSelectCourse={handleSelectCourse} />;
    }

    if (selectedCourse) {
      const course = coursesData[selectedCourse];

      if (showQuiz) {
        return (
          <div className="container">
            <Quiz
              questions={course.quizzes[currentLessonIndex]}
              courseTitle={`${course.title} - ${course.lessons[currentLessonIndex].title}`}
              onBack={() => setShowQuiz(false)}
            />
          </div>
        );
      }

      return (
        <div className="container">
          <LessonViewer
            lesson={course.lessons[currentLessonIndex]}
            lessonIndex={currentLessonIndex}
            totalLessons={course.lessons.length}
            onNext={() =>
              setCurrentLessonIndex((i) =>
                Math.min(i + 1, course.lessons.length - 1),
              )
            }
            onPrev={() => setCurrentLessonIndex((i) => Math.max(i - 1, 0))}
            onQuiz={() => setShowQuiz(true)}
            onBack={() => setCurrentView("home")}
          />
        </div>
      );
    }

    return <Home onSelectCourse={handleSelectCourse} />;
  };

  return (
    <>
      <Header onHomeClick={scrollHome} onExploreClick={scrollCourses} />
      {renderContent()}
      <Footer />
    </>
  );
};

export default App;
