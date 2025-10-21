
import React from 'react';

interface ExplanationProps {
  onStartQuiz: () => void;
}

const Explanation: React.FC<ExplanationProps> = ({ onStartQuiz }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 transition-all duration-500 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">주장/제안/명령/요구 동사 + that 절</h1>
      <div className="text-left text-gray-700 space-y-4">
        <p className="text-lg">
          <span className="font-semibold text-indigo-600">suggest, insist, recommend, ask, require, order, urge, propose, demand, advise</span> 등 제안, 주장, 명령, 요구를 나타내는 동사 뒤에 오는 <span className="font-semibold text-indigo-600">that절</span>의 내용이 <span className="font-semibold text-red-500">'~해야 한다'</span>는 당연한 의무나 당위성을 나타낼 때, that절의 동사는 <span className="font-semibold text-red-500">(should) + 동사원형</span> 형태를 사용합니다.
        </p>
        <p className="text-lg">
          마찬가지로, <span className="font-semibold text-indigo-600">It is essential, necessary, important, vital, crucial, imperative</span> 등 이성적 판단이나 중요성을 나타내는 형용사 뒤의 that절도 내용이 당위성을 가질 때 같은 규칙이 적용됩니다.
        </p>
        <p className="text-md text-gray-600">
          이때 should는 보통 생략되며, 주어의 인칭이나 수, 또는 시제와 상관없이 항상 동사원형을 쓴다는 점이 중요합니다.
        </p>
        
        <div className="bg-gray-100 p-4 rounded-lg mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">예시 문장</h2>
            <ul className="list-disc list-inside space-y-2">
                <li>The doctor <span className="font-semibold">suggested</span> that he <span className="text-blue-600 font-bold">(should) exercise</span> regularly.</li>
                <li>The committee <span className="font-semibold">proposed</span> that the budget <span className="text-blue-600 font-bold">(should) be</span> reduced.</li>
                <li>The law <span className="font-semibold">requires</span> that everyone <span className="text-blue-600 font-bold">(should) wear</span> a seatbelt.</li>
                <li className="pt-2 border-t border-gray-200 mt-2">It is <span className="font-semibold">important</span> that you <span className="text-blue-600 font-bold">(should) be</span> on time.</li>
                <li>It is <span className="font-semibold">vital</span> that we <span className="text-blue-600 font-bold">(should) finish</span> this project on time.</li>
            </ul>
        </div>
        
        <div className="bg-red-50 border border-red-200 p-4 rounded-lg mt-4">
            <h3 className="text-lg font-semibold text-red-700">주의할 점!</h3>
            <p className="text-red-800">
            동사 insist, suggest 등이 '...라고 주장하다', '...라고 암시하다' 와 같이 <span className="font-bold">단순한 사실</span>을 전달할 때는, 당위성이 없으므로 시제 일치 규칙을 따릅니다.
            </p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-red-800">
                <li>He <span className="font-semibold">insisted</span> that he <span className="font-bold text-purple-600">saw</span> a ghost. (유령을 봐야 한다고 주장하는 것이 아니라, 봤다고 주장하는 것)</li>
            </ul>
        </div>
      </div>
      <div className="text-center mt-8">
        <button
          onClick={onStartQuiz}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        >
          확인 문제 풀기
        </button>
      </div>
    </div>
  );
};

export default Explanation;
