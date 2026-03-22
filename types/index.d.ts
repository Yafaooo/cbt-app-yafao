export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  examId: string;
  text: string;
  options: Option[];
}

export interface Exam {
  id: string;
  title: string;
  questionCount: number;
  durationMinutes: number;
  status: 'pending' | 'active' | 'completed';
}

export interface ExamSession {
  examId: string;
  startTime: number;
  answers: Record<string, string>; // questionId -> optionId
}

export interface ExamResult {
  examId: string;
  score: number;
  totalQuestions: number;
  completedAt: number;
}
