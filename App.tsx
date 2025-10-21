
import React, { useState } from 'react';
import { quizQuestions, writingExercises } from './constants';
import { Page } from './types';
import Explanation from './components/Explanation';
import Quiz from './components/Quiz';
import Result from './components/Result';
import WritingPractice from './components/WritingPractice';

export default function App() {
  const [page, setPage] = useState<Page>('explanation');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>(Array(quizQuestions.length).fill(null));

  const handleStartQuiz = () => {
    setPage('quiz');
  };

  const handleSelectAnswer = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setPage('result');
    }
  };

  const handleShowWritingPractice = () => {
    setPage('writing');
  };

  const handleRestart = () => {
    setPage('explanation');
    setCurrentQuestionIndex(0);
    setUserAnswers(Array(quizQuestions.length).fill(null));
  };

  const renderPage = () => {
    switch (page) {
      case 'explanation':
        return <Explanation onStartQuiz={handleStartQuiz} />;
      case 'quiz':
        return (
          <Quiz
            currentQuestionIndex={currentQuestionIndex}
            userAnswer={userAnswers[currentQuestionIndex]}
            onSelectAnswer={handleSelectAnswer}
            onNextQuestion={handleNextQuestion}
          />
        );
      case 'result':
        return (
          <Result
            userAnswers={userAnswers}
            onRestart={handleRestart}
            onShowWritingPractice={handleShowWritingPractice}
          />
        );
      case 'writing':
        return <WritingPractice onRestart={handleRestart} />;
      default:
        return <Explanation onStartQuiz={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {renderPage()}
    </div>
  );
}
