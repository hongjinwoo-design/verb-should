import React, { useState } from 'react';
import { writingExercises } from '../constants';

interface WritingPracticeProps {
  onRestart: () => void;
}

const WritingPractice: React.FC<WritingPracticeProps> = ({ onRestart }) => {
  const [showWritingAnswers, setShowWritingAnswers] = useState<boolean[]>(Array(writingExercises.length).fill(false));

  const handleToggleWritingAnswer = (index: number) => {
    const newShowAnswers = [...showWritingAnswers];
    newShowAnswers[index] = !newShowAnswers[index];
    setShowWritingAnswers(newShowAnswers);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 transition-all duration-500">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">영작 연습</h2>
        <div className="space-y-6">
            {writingExercises.map((ex, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-semibold text-gray-700 mb-1">{index + 1}. {ex.korean}</p>
                    <p className="text-sm text-indigo-600 mb-2">
                        <span className="font-semibold">키워드:</span> {ex.keywords}
                    </p>
                    <textarea 
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                        rows={2}
                        placeholder="영어로 문장을 작성해보세요."
                    ></textarea>
                    <div className="text-left mt-2">
                        <button 
                            onClick={() => handleToggleWritingAnswer(index)}
                            className="text-sm text-indigo-600 hover:text-indigo-800 font-semibold"
                        >
                            {showWritingAnswers[index] ? '정답 숨기기' : '정답 확인'}
                        </button>
                    </div>
                    {showWritingAnswers[index] && (
                        <div className="mt-2 p-3 bg-indigo-50 rounded-md border border-indigo-200 animate-fade-in">
                            <p className="text-sm font-bold text-green-700">정답: {ex.answer}</p>
                            <p className="text-xs text-gray-600 mt-1">해설: {ex.explanation}</p>
                        </div>
                    )}
                </div>
            ))}
        </div>
        <div className="text-center mt-8">
          <button
            onClick={onRestart}
            className="bg-gray-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
          >
            처음으로 돌아가기
          </button>
        </div>
    </div>
  );
};

export default WritingPractice;
