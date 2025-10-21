
import React from 'react';
import { quizQuestions } from '../constants';

interface ResultProps {
  userAnswers: (string | null)[];
  onRestart: () => void;
  onShowWritingPractice: () => void;
}

const Result: React.FC<ResultProps> = ({ userAnswers, onRestart, onShowWritingPractice }) => {
  const correctAnswers = userAnswers.filter((answer, index) => answer === quizQuestions[index].answer).length;
  const score = (correctAnswers / quizQuestions.length) * 100;
  
  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 transition-all duration-500">
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Quiz Result</h2>
      <div className="text-center bg-indigo-50 p-6 rounded-lg mb-6">
          <p className="text-xl text-gray-700">Your Score:</p>
          <p className="text-6xl font-bold text-indigo-600">{score.toFixed(0)}<span className="text-2xl">%</span></p>
          <p className="text-lg text-gray-600 mt-2">({correctAnswers} out of {quizQuestions.length} correct)</p>
      </div>
      
      <div className="space-y-4">
          {quizQuestions.map((q, index) => {
              const isCorrect = userAnswers[index] === q.answer;
              return (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${isCorrect ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}`}>
                      <p className="font-semibold text-gray-800">{index + 1}. {q.question}</p>
                      <p className="mt-1 text-sm">
                          Your answer: <span className={`font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>{userAnswers[index]}</span>
                          {!isCorrect && <span className="ml-2 font-bold text-green-700">(Correct: {q.answer})</span>}
                      </p>
                      <p className="mt-2 text-xs text-gray-600 p-2 bg-gray-100 rounded">
                          <span className="font-semibold">해설:</span> {q.explanation}
                      </p>
                  </div>
              );
          })}
      </div>

      <div className="text-center mt-8 space-x-4">
        <button
          onClick={onRestart}
          className="bg-gray-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        >
          처음으로
        </button>
        <button
          onClick={onShowWritingPractice}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        >
          영작 연습하기
        </button>
      </div>
    </div>
  );
};

export default Result;
