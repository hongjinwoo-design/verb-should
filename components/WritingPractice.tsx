import React, { useState } from 'react';
import { writingExercises } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface WritingPracticeProps {
  onRestart: () => void;
}

const WritingPractice: React.FC<WritingPracticeProps> = ({ onRestart }) => {
  const [userInputs, setUserInputs] = useState<string[]>(Array(writingExercises.length).fill(''));
  const [feedback, setFeedback] = useState<(string | null)[]>(Array(writingExercises.length).fill(null));
  const [isLoading, setIsLoading] = useState<boolean[]>(Array(writingExercises.length).fill(false));

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...userInputs];
    newInputs[index] = value;
    setUserInputs(newInputs);
  };

  const handleGetFeedback = async (index: number) => {
    // If feedback is already shown, hide it.
    if (feedback[index]) {
      const newFeedback = [...feedback];
      newFeedback[index] = null;
      setFeedback(newFeedback);
      return;
    }

    if (!userInputs[index].trim()) {
      alert("문장을 먼저 작성해주세요.");
      return;
    }

    const newIsLoading = [...isLoading];
    newIsLoading[index] = true;
    setIsLoading(newIsLoading);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `
        You are an expert English grammar tutor specializing in the subjunctive mood, providing feedback in Korean.
        A student is practicing translating a Korean sentence into English. The focus is on the rule that verbs like 'suggest', 'demand', 'insist', and adjectives like 'important', 'essential' require '(should) + base form of the verb' in the following 'that' clause.

        Here is the exercise:
        - Korean Sentence: "${writingExercises[index].korean}"
        - Correct English Answer: "${writingExercises[index].answer}"
        - The student's answer: "${userInputs[index]}"

        Please provide feedback on the student's answer in Korean.
        1. Start by saying if the sentence is correct or pointing out the mistake in a friendly tone.
        2. Compare the student's answer with the correct answer.
        3. If the student's answer is incorrect, gently and clearly explain the mistake, focusing specifically on the verb form in the 'that' clause. Explain WHY the base form of the verb is required by the rule.
        4. If the student's answer is correct, praise them and briefly reinforce the grammar rule.
        5. Keep the feedback concise, encouraging, and easy for a language learner to understand.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const feedbackText = response.text;
      const newFeedback = [...feedback];
      newFeedback[index] = feedbackText;
      setFeedback(newFeedback);

    } catch (error) {
      console.error("Error generating feedback:", error);
      const newFeedback = [...feedback];
      newFeedback[index] = "피드백을 생성하는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
      setFeedback(newFeedback);
    } finally {
      const newIsLoading = [...isLoading];
      newIsLoading[index] = false;
      setIsLoading(newIsLoading);
    }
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
                        value={userInputs[index]}
                        onChange={(e) => handleInputChange(index, e.target.value)}
                        disabled={isLoading[index]}
                    ></textarea>
                    <div className="text-left mt-2">
                        <button 
                            onClick={() => handleGetFeedback(index)}
                            disabled={isLoading[index]}
                            className="text-sm text-indigo-600 hover:text-indigo-800 font-semibold disabled:text-gray-400 disabled:cursor-wait"
                        >
                            {isLoading[index] ? '피드백 생성 중...' : (feedback[index] ? '피드백 숨기기' : '피드백 받기')}
                        </button>
                    </div>
                    {feedback[index] && !isLoading[index] && (
                        <div className="mt-2 p-3 bg-indigo-50 rounded-md border border-indigo-200 animate-fade-in">
                            <h4 className="text-md font-semibold text-indigo-800">튜터의 피드백</h4>
                            <p className="text-sm text-gray-800 mt-2" style={{ whiteSpace: 'pre-wrap' }}>{feedback[index]}</p>
                            <div className="mt-4 pt-3 border-t border-indigo-200">
                              <p className="text-sm font-bold text-green-700">모범 답안: {ex.answer}</p>
                              <p className="text-xs text-gray-600 mt-1">해설: {ex.explanation}</p>
                            </div>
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