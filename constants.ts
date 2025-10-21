
import { QuizQuestion, WritingExercise } from './types';

// 퀴즈 데이터
export const quizQuestions: QuizQuestion[] = [
  {
    question: "The doctor recommended that she __________ more exercise.",
    options: ["gets", "get", "got"],
    answer: "get",
    explanation: "'recommend'는 제안을 나타내는 동사이며, that절의 내용이 '운동을 해야 한다'는 당위성을 가지므로 동사원형 'get'이 와야 합니다. (should get도 가능)"
  },
  {
    question: "The witness insisted that he __________ the accident with his own eyes.",
    options: ["see", "sees", "saw"],
    answer: "saw",
    explanation: "that절의 내용이 '사고를 목격했다'는 과거의 사실을 주장하는 것이므로, 당위성이 적용되지 않습니다. 주절의 시제에 맞춰 과거형 'saw'를 사용합니다."
  },
  {
    question: "It is essential that everyone __________ the rules.",
    options: ["follow", "follows", "followed"],
    answer: "follow",
    explanation: "'essential'과 같이 이성적 판단을 나타내는 형용사 뒤의 that절도 당위성을 나타내므로 '(should) + 동사원형'을 사용합니다. 따라서 'follow'가 정답입니다."
  },
  {
    question: "Her expression suggested that she __________ angry about the news.",
    options: ["is", "be", "was"],
    answer: "was",
    explanation: "'suggest'가 '암시하다, 시사하다'의 의미로 쓰일 때는 당위성을 나타내지 않습니다. 그녀가 화가 났다는 사실을 암시하는 것이므로 시제 일치에 따라 'was'가 맞습니다."
  },
  {
    question: "The manager demanded that the report __________ finished by tomorrow.",
    options: ["is", "be", "was"],
    answer: "be",
    explanation: "'demand'는 요구를 나타내는 동사이며, '보고서가 내일까지 완료되어야 한다'는 당위성을 나타내므로 '(should) be'가 와야 합니다. 수동태이므로 'be finished' 형태가 됩니다."
  },
  {
    question: "All the evidence suggests that the defendant __________ innocent.",
    options: ["is", "be", "was"],
    answer: "is",
    explanation: "여기서 'suggests'는 '시사하다, 보여주다'는 의미로, 피고가 무죄라는 사실을 나타냅니다. 당위성이 없으므로 현재 시제에 맞춰 'is'를 사용합니다."
  }
];

// 영작 연습 데이터
export const writingExercises: WritingExercise[] = [
    {
        korean: "나는 그가 그의 부모님께 즉시 전화해야 한다고 제안했다.",
        keywords: "suggest, call",
        answer: "I suggested that he (should) call his parents immediately.",
        explanation: "제안 동사 suggest 뒤의 that절이므로 (should) + 동사원형 call을 사용합니다."
    },
    {
        korean: "당신이 매일 아침을 먹는 것은 중요합니다.",
        keywords: "important, eat",
        answer: "It is important that you (should) eat breakfast every day.",
        explanation: "중요성을 나타내는 형용사 important 뒤의 that절이므로 (should) + 동사원형 eat을 사용합니다."
    },
    {
        korean: "교사는 모든 학생이 제시간에 숙제를 제출할 것을 요구했다.",
        keywords: "demand, submit",
        answer: "The teacher demanded that every student (should) submit the homework on time.",
        explanation: "요구 동사 demand 뒤의 that절이므로 (should) + 동사원형 submit을 사용합니다."
    },
    {
        korean: "변호사는 배심원단이 그의 고객을 믿어야 한다고 주장했다.",
        keywords: "insist, jury, client",
        answer: "The lawyer insisted that the jury (should) believe his client.",
        explanation: "주장 동사 insist 뒤의 that절이 당위성을 나타내므로 (should) + 동사원형 believe를 사용합니다."
    },
    {
        korean: "우리가 회의를 연기하는 것이 필수적이다.",
        keywords: "essential, postpone",
        answer: "It is essential that we (should) postpone the meeting.",
        explanation: "필수성을 나타내는 형용사 essential 뒤의 that절이므로 (should) + 동사원형 postpone을 사용합니다."
    }
];
