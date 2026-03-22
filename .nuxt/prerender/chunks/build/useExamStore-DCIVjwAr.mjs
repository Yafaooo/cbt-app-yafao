import { ref, watch } from 'file://C:/cbt/node_modules/vue/index.mjs';

const mockExams = [
  {
    id: "exam-1",
    title: "Matematika Dasar",
    questionCount: 3,
    durationMinutes: 10,
    status: "pending"
  },
  {
    id: "exam-2",
    title: "Bahasa Indonesia",
    questionCount: 2,
    durationMinutes: 5,
    status: "pending"
  }
];
const mockQuestions = {
  "exam-1": [
    {
      id: "q1",
      examId: "exam-1",
      text: "Berapakah hasil dari 2 + 2?",
      options: [
        { id: "o1", text: "3" },
        { id: "o2", text: "4" },
        { id: "o3", text: "5" },
        { id: "o4", text: "6" }
      ]
    },
    {
      id: "q2",
      examId: "exam-1",
      text: "Manakah yang merupakan bilangan prima?",
      options: [
        { id: "o1", text: "4" },
        { id: "o2", text: "6" },
        { id: "o3", text: "7" },
        { id: "o4", text: "9" }
      ]
    },
    {
      id: "q3",
      examId: "exam-1",
      text: "Jika x = 5, berapakah nilai 2x + 3?",
      options: [
        { id: "o1", text: "10" },
        { id: "o2", text: "13" },
        { id: "o3", text: "15" },
        { id: "o4", text: "18" }
      ]
    }
  ],
  "exam-2": [
    {
      id: "q4",
      examId: "exam-2",
      text: 'Antonim dari kata "Cepat" adalah...',
      options: [
        { id: "o1", text: "Lambat" },
        { id: "o2", text: "Segera" },
        { id: "o3", text: "Lekas" },
        { id: "o4", text: "Laju" }
      ]
    },
    {
      id: "q5",
      examId: "exam-2",
      text: 'Sinonim dari kata "Kuat" adalah...',
      options: [
        { id: "o1", text: "Lemah" },
        { id: "o2", text: "Kekar" },
        { id: "o3", text: "Loyo" },
        { id: "o4", text: "Rapuh" }
      ]
    }
  ]
};
const correctAnswers = {
  "q1": "o2",
  "q2": "o3",
  "q3": "o2",
  "q4": "o1",
  "q5": "o2"
};
const useExamStore = () => {
  const sessions = ref({});
  const results = ref([]);
  const initialized = ref(false);
  const loadData = () => {
  };
  watch([sessions, results], () => {
    if (initialized.value) ;
  }, { deep: true });
  const getAvailableExams = () => {
    return mockExams.map((exam) => {
      const hasResult = results.value.find((r) => r.examId === exam.id);
      if (hasResult) {
        return { ...exam, status: "completed" };
      }
      const hasSession = sessions.value[exam.id];
      if (hasSession) {
        return { ...exam, status: "active" };
      }
      return exam;
    });
  };
  const startExam = (examId) => {
    if (!sessions.value[examId]) {
      sessions.value[examId] = {
        examId,
        startTime: Date.now(),
        answers: {}
      };
    }
  };
  const getSession = (examId) => sessions.value[examId];
  const saveAnswer = (examId, questionId, optionId) => {
    if (sessions.value[examId]) {
      sessions.value[examId].answers[questionId] = optionId;
    }
  };
  const getQuestions = (examId) => mockQuestions[examId] || [];
  const submitExam = (examId) => {
    const session = sessions.value[examId];
    if (!session) return;
    let score = 0;
    const questions = getQuestions(examId);
    questions.forEach((q) => {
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
  };
  const resetExam = (examId) => {
    if (sessions.value[examId]) {
      delete sessions.value[examId];
    }
    const resultIndex = results.value.findIndex((r) => r.examId === examId);
    if (resultIndex !== -1) {
      results.value.splice(resultIndex, 1);
    }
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

export { useExamStore as u };
//# sourceMappingURL=useExamStore-DCIVjwAr.mjs.map
