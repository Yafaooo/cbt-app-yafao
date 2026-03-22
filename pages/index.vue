<template>
  <div class="max-w-6xl mx-auto">
    <header class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h2 class="text-3xl font-serif font-extrabold text-slate-900 tracking-tight">Selamat Datang, Peserta</h2>
        <p class="text-slate-500 mt-2 text-lg">Pilih evaluasi akademik Anda untuk hari ini.</p>
      </div>
      <div class="text-right hidden md:block">
        <div class="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Tanggal</div>
        <div class="text-slate-800 font-semibold">{{ currentData }}</div>
      </div>
    </header>

    <div v-if="!initialized" class="flex justify-center p-20">
      <div class="w-10 h-10 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div 
        v-for="exam in availableExams" 
        :key="exam.id"
        class="bg-white rounded-2xl border border-slate-200/60 p-6 flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(30,58,138,0.08)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
      >
        <!-- Decorative background circle -->
        <div class="absolute -right-12 -top-12 w-40 h-40 bg-gradient-to-br from-blue-50 to-indigo-50/50 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

        <div class="relative z-10 flex justify-between items-start mb-6">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center font-serif text-xl font-bold bg-indigo-50 text-indigo-700 ring-4 ring-white shadow-sm">
            {{ exam.title.charAt(0) }}
          </div>
          <span 
            class="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase border shadow-sm"
            :class="{
              'bg-slate-50 text-slate-600 border-slate-200/60': exam.status === 'pending',
              'bg-blue-50 text-blue-700 border-blue-200/60 ring-2 ring-blue-600/10': exam.status === 'active',
              'bg-emerald-50 text-emerald-700 border-emerald-200/60': exam.status === 'completed'
            }"
          >
            {{ statusLabel(exam.status) }}
          </span>
        </div>
        
        <div class="relative z-10 mb-6">
          <h3 class="text-xl font-serif font-bold text-slate-900 mb-2 leading-tight">{{ exam.title }}</h3>
          <div class="space-y-2 mt-4 text-sm font-medium text-slate-500">
            <div class="flex items-center gap-2.5">
              <svg class="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              {{ exam.questionCount }} Pertanyaan
            </div>
            <div class="flex items-center gap-2.5">
              <svg class="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Durasi: {{ exam.durationMinutes }} Menit
            </div>
          </div>
        </div>

        <div class="relative z-10 mt-auto pt-6 border-t border-slate-100/80">
          <button 
            v-if="exam.status !== 'completed'"
            @click="handleStart(exam.id)"
            class="w-full py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
            :class="exam.status === 'active' 
              ? 'bg-gradient-to-r from-blue-700 to-indigo-700 text-white hover:shadow-[0_8px_20px_rgba(67,56,202,0.25)] ring-2 ring-indigo-700/20' 
              : 'bg-slate-900 text-white hover:bg-slate-800 hover:shadow-[0_8px_20px_rgba(15,23,42,0.2)]'"
          >
            <span>{{ exam.status === 'active' ? 'Lanjutkan Evaluasi' : 'Mulai Evaluasi' }}</span>
            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
          <div v-else class="flex flex-col sm:flex-row items-center gap-3">
            <button 
              disabled
              class="flex-1 w-full py-3.5 rounded-xl bg-slate-50 text-slate-500 font-bold border-2 border-slate-200/60 cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              Selesai
            </button>
            <button 
              @click="handleReset(exam.id)"
              class="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white text-rose-600 font-bold border-2 border-rose-200 hover:bg-rose-50 hover:border-rose-300 transition-colors flex items-center justify-center group"
              title="Reset / Ulangi Ujian"
            >
              <svg class="w-5 h-5 group-hover:-rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const examStore = useExamStore();
const currentData = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

onMounted(() => {
  examStore.loadData();
});

const initialized = computed(() => examStore.initialized.value);
const availableExams = computed(() => examStore.getAvailableExams());

const statusLabel = (status: string) => {
  if (status === 'pending') return 'Tersedia';
  if (status === 'active') return 'Berlangsung';
  if (status === 'completed') return 'Tuntas';
  return status;
}

const handleStart = (examId: string) => {
  examStore.startExam(examId);
  router.push(`/exam/${examId}`);
}

const handleReset = (examId: string) => {
  if (confirm('Apakah Anda yakin ingin mengulangi ujian ini? Nilai Anda yang sebelumnya akan terhapus.')) {
    examStore.resetExam(examId);
  }
}
</script>
