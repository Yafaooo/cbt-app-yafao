import { ref, onMounted, watch } from 'vue';
import type { ExamSession, ExamResult, Exam } from '../types';
import { mockExams, mockQuestions, correctAnswers } from '../utils/mockData';

export const useExamStore = () => {
  const sessions = ref<Record<string, ExamSession>>({});
  const results = ref<ExamResult[]>([]);
  const initialized = ref(false);

  // Load from local storage
  const loadData = () => {
    if (process.client) {
      const storedSessions = localStorage.getItem('cbt_sessions');
      const storedResults = localStorage.getItem('cbt_results');
      if (storedSessions) {
        sessions.value = JSON.parse(storedSessions);
      }
      if (storedResults) {
        results.value = JSON.parse(storedResults);
      }
      initialized.value = true;
    }
  };

  // Save to local storage automatically
  const saveData = () => {
    if (process.client) {
      localStorage.setItem('cbt_sessions', JSON.stringify(sessions.value));
      localStorage.setItem('cbt_results', JSON.stringify(results.value));
    }
  };

  onMounted(() => {
    loadData();
  });

  watch([sessions, results], () => {
    if (initialized.value) saveData();
  }, { deep: true });

  const getAvailableExams = (): Exam[] => {
    return mockExams.map(exam => {
      // Determine real status based on sessions and results
      const hasResult = results.value.find(r => r.examId === exam.id);
      if (hasResult) {
        return { ...exam, status: 'completed' };
      }
      const hasSession = sessions.value[exam.id];
      if (hasSession) {
        return { ...exam, status: 'active' };
      }
      return exam;
    });
  };

  const startExam = (examId: string) => {
    if (!sessions.value[examId]) {
      sessions.value[examId] = {
        examId,
        startTime: Date.now(),
        answers: {}
      };
    }
  };

  const getSession = (examId: string) => sessions.value[examId];

  const saveAnswer = (examId: string, questionId: string, optionId: string) => {
    if (sessions.value[examId]) {
      sessions.value[examId].answers[questionId] = optionId;
      saveData();
    }
  };

  const getQuestions = (examId: string) => mockQuestions[examId] || [];

  const submitExam = (examId: string) => {
    const session = sessions.value[examId];
    if (!session) return;

    let score = 0;
    const questions = getQuestions(examId);
    questions.forEach(q => {
      if (session.answers[q.id] === correctAnswers[q.id]) {
        score++;
      }
    });

    results.value.push({
      examId,
      score,
      totalQuestions: questions.length,
      completedAt: Date.now()
    });

    delete sessions.value[examId];
    saveData();
  };

  const resetExam = (examId: string) => {
    if (sessions.value[examId]) {
      delete sessions.value[examId];
    }
    
    const resultIndex = results.value.findIndex(r => r.examId === examId);
    if (resultIndex !== -1) {
      results.value.splice(resultIndex, 1);
    }
    
    saveData();
  };

  return {
    sessions,
    results,
    initialized,
    getAvailableExams,
    startExam,
    getSession,
    getQuestions,
    saveAnswer,
    submitExam,
    resetExam,
    loadData
  };
};
