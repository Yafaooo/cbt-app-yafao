<template>
  <div class="max-w-7xl mx-auto flex flex-col xl:flex-row gap-8 relative items-start" v-if="exam && session">
    
    <!-- Sidebar / Question Map (Sticky) -->
    <aside class="w-full xl:w-80 bg-white/90 backdrop-blur-xl border border-slate-200/70 rounded-2xl p-6 shadow-sm sticky top-6 xl:shrink-0">
      <div class="text-center mb-8 pb-8 border-b border-slate-100">
        <div class="flex items-center justify-center gap-2 mb-3">
          <svg class="w-4 h-4 text-indigo-500 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <div class="text-[11px] text-slate-500 font-bold uppercase tracking-widest">Sisa Waktu Ujian</div>
        </div>
        <div class="text-4xl font-serif font-black tracking-tight" :class="remainingTime < 60000 ? 'text-rose-600 animate-pulse' : 'text-slate-900'">
          {{ formattedTime }}
        </div>
        <div v-if="remainingTime < 60000" class="mt-2 text-xs font-bold text-rose-500 tracking-wide uppercase">Waktu hampir habis!</div>
      </div>

      <h3 class="font-bold text-slate-900 mb-5 flex items-center justify-between">
        Navigasi Soal
        <span class="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md border border-slate-200/50">{{ answeredCount }}/{{ questions.length }} Dijawab</span>
      </h3>
      
      <div class="grid grid-cols-5 gap-2.5">
        <button
          v-for="(q, idx) in questions"
          :key="q.id"
          @click="currentQuestionIndex = idx"
          class="aspect-square flex items-center justify-center rounded-xl font-bold text-sm transition-all duration-300 border-2"
          :class="{
            'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20 scale-105': currentQuestionIndex === idx,
            'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100': hasAnswered(q.id) && currentQuestionIndex !== idx,
            'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50': !hasAnswered(q.id) && currentQuestionIndex !== idx
          }"
        >
          {{ idx + 1 }}
        </button>
      </div>

      <button 
        @click="confirmSubmit"
        class="w-full mt-10 py-3.5 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300 flex items-center justify-center gap-2 ring-2 ring-slate-900/10"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        Selesai & Kumpulkan
      </button>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 w-full bg-white border border-slate-200/70 rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden" v-if="currentQuestion">
      <!-- Decor -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-blue-50/20 rounded-bl-full -z-10"></div>

      <header class="flex flex-wrap gap-4 justify-between items-center mb-10 pb-8 border-b border-slate-100">
        <div>
          <span class="inline-block px-3 py-1.5 bg-indigo-50 text-indigo-700 font-bold tracking-wider text-[11px] uppercase rounded-lg mb-3 ring-1 ring-indigo-200/50">Soal Ke-{{ currentQuestionIndex + 1 }}</span>
          <h2 class="text-2xl font-serif font-bold text-slate-900">{{ exam.title }}</h2>
        </div>
      </header>
      
      <article class="text-xl font-serif text-slate-800 mb-12 leading-relaxed tracking-wide z-10 relative">
        {{ currentQuestion.text }}
      </article>

      <div class="space-y-4 mb-16 relative z-10">
        <label 
          v-for="(option, oIdx) in currentQuestion.options" 
          :key="option.id"
          class="group flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden"
          :class="{
            'border-indigo-600 bg-indigo-50/50 shadow-md shadow-indigo-600/5': session.answers[currentQuestion.id] === option.id,
            'border-slate-200 hover:border-indigo-300 hover:bg-slate-50': session.answers[currentQuestion.id] !== option.id
          }"
        >
          <!-- Custom Radio Output -->
          <div class="relative flex items-center justify-center w-6 h-6 mr-4 shrink-0">
            <input 
              type="radio" 
              :name="'question-' + currentQuestion.id" 
              :value="option.id"
              v-model="session.answers[currentQuestion.id]"
              @change="handleSaveAnswer(currentQuestion.id, option.id)"
              class="peer absolute opacity-0 w-full h-full cursor-pointer"
            >
            <div class="w-6 h-6 rounded-full border-2 border-slate-300 peer-checked:border-indigo-600 transition-colors"></div>
            <div class="absolute w-3 h-3 rounded-full bg-indigo-600 scale-0 peer-checked:scale-100 transition-transform duration-300"></div>
          </div>

          <span class="font-medium text-lg" :class="session.answers[currentQuestion.id] === option.id ? 'text-indigo-900 font-bold' : 'text-slate-700'">
            <span class="inline-block w-8 text-slate-400 font-bold">{{ String.fromCharCode(65 + oIdx) }}.</span> 
            {{ option.text }}
          </span>
        </label>
      </div>

      <footer class="flex justify-between items-center pt-8 border-t border-slate-100 relative z-10">
        <button 
          @click="currentQuestionIndex--"
          :disabled="currentQuestionIndex === 0"
          class="px-8 py-3.5 rounded-xl font-bold border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
          Sebelumnya
        </button>

        <button 
          @click="currentQuestionIndex++"
          :disabled="currentQuestionIndex === questions.length - 1"
          class="px-8 py-3.5 rounded-xl font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:shadow-md hover:shadow-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 ring-1 ring-indigo-200/50"
        >
          Selanjutnya
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </footer>
    </main>
  </div>

  <div v-else-if="initialized" class="max-w-3xl mx-auto text-center py-32">
    <div class="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
      <svg class="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
    </div>
    <h2 class="text-3xl font-serif font-bold text-slate-900 mb-4">Sesi Tidak Ditemukan</h2>
    <p class="text-slate-500 mb-8 text-lg">Ujian ini mungkin sudah diselesaikan atau tautan tidak valid.</p>
    <NuxtLink to="/" class="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
      Kembali ke Beranda
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const examStore = useExamStore();
const examId = route.params.id as string;

const currentQuestionIndex = ref(0);
const remainingTime = ref(0);
let timer: any = null;

onMounted(() => {
  examStore.loadData();
  startTimer();
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const initialized = computed(() => examStore.initialized.value);
const exam = computed(() => examStore.getAvailableExams().find(e => e.id === examId));
const session = computed(() => examStore.getSession(examId));
const questions = computed(() => examStore.getQuestions(examId));
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value]);

const answeredCount = computed(() => {
  if (!session.value || !session.value.answers) return 0;
  return Object.keys(session.value.answers).length;
});

const hasAnswered = (questionId: string) => {
  return session.value?.answers[questionId] !== undefined;
};

const handleSaveAnswer = (questionId: string, optionId: string) => {
  examStore.saveAnswer(examId, questionId, optionId);
};

const startTimer = () => {
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    if (!exam.value || !session.value) return;
    const durationMs = exam.value.durationMinutes * 60 * 1000;
    const elapsed = Date.now() - session.value.startTime;
    remainingTime.value = Math.max(0, durationMs - elapsed);
    
    if (remainingTime.value <= 0) {
      clearInterval(timer);
      submitAndRedirect();
    }
  }, 1000);
};

const formattedTime = computed(() => {
  const totalSeconds = Math.ceil(remainingTime.value / 1000);
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = (totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
});

const confirmSubmit = () => {
  if (confirm('Apakah Anda yakin ingin menyelesaikan ujian? Anda tidak dapat mengubah jawaban setelah dikumpulkan.')) {
    submitAndRedirect();
  }
};

const submitAndRedirect = () => {
  examStore.submitExam(examId);
  router.push('/history');
};
</script>
<style scoped>
.animate-spin-slow {
  animation: spin 3s linear infinite;
}
</style>
