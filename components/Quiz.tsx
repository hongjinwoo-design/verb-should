import React from 'react';
import { quizQuestions } from '../constants';

interface QuizProps {
  currentQuestionIndex: number;
  userAnswer: string | null;
  onSelectAnswer: (answer: string) => void;
  onNextQuestion: () => void;
}

const Quiz: React.FC<QuizProps> = ({
  currentQuestionIndex,
  userAnswer,
  onSelectAnswer,
  onNextQuestion,
}) => {
  const question = quizQuestions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 transition-all duration-500">
      <div className="mb-6">
        <p className="text-sm font-semibold text-indigo-600">Question {currentQuestionIndex + 1}/{quizQuestions.length}</p>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <div 
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-in-out" 
            style={{ width: `${progressPercentage}%` }}
            aria-valuenow={progressPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            role="progressbar"
            aria-label={`Quiz progress: ${currentQuestionIndex + 1} of ${quizQuestions.length} questions answered`}
          ></div>
        </div>
        <p className="text-xl font-medium text-gray-800 mt-4">{question.question}</p>
      </div>
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelectAnswer(option)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
              userAnswer === option
                ? 'bg-indigo-100 border-indigo-500 ring-2 ring-indigo-300'
                : 'bg-white border-gray-300 hover:bg-gray-100'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="text-center mt-8">
        <button
          onClick={onNextQuestion}
          disabled={!userAnswer}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
        >
          {currentQuestionIndex < quizQuestions.length - 1 ? 'Next' : 'Show Result'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;