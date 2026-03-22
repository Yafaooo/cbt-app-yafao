<template>
  <div class="max-w-6xl mx-auto">
    <header class="mb-12">
      <h2 class="text-3xl font-serif font-extrabold text-slate-900 tracking-tight">Transkrip Nilai</h2>
      <p class="text-slate-500 mt-2 text-lg">Catatan historis evaluasi yang telah diselesaikan.</p>
    </header>

    <div v-if="!initialized" class="flex justify-center p-20">
      <div class="w-10 h-10 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
    </div>

    <div v-else-if="results.length === 0" class="bg-white rounded-3xl border border-slate-200/60 p-16 text-center shadow-sm">
      <div class="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-300">
        <svg class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
      </div>
      <h3 class="text-2xl font-serif font-bold text-slate-900 mb-3">Belum Ada Rekod Akademik</h3>
      <p class="text-slate-500 mb-8 max-w-md mx-auto text-lg">Silakan ikuti evaluasi yang tersedia pada Dashboard untuk mula mengukir prestasi Anda.</p>
      <NuxtLink to="/" class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-700/30 transition-all duration-300 ring-2 ring-indigo-700/20">
        Menuju Dashboard
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
      </NuxtLink>
    </div>

    <div v-else class="space-y-6">
      <div 
        v-for="result in sortedResults" 
        :key="result.examId"
        class="bg-white rounded-2xl border border-slate-200/60 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(30,58,138,0.06)] transition-all duration-300 group overflow-hidden relative"
      >
        <!-- Decor line -->
        <div class="absolute left-0 top-0 bottom-0 w-1.5" :class="calculateGrade(result) >= 70 ? 'bg-emerald-500' : 'bg-rose-500'"></div>

        <div class="flex-1 pl-4">
          <h3 class="text-2xl font-serif font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">{{ getExamTitle(result.examId) }}</h3>
          <p class="text-slate-500 flex items-center gap-2 font-medium bg-slate-50 inline-flex px-3 py-1.5 rounded-lg text-sm border border-slate-100">
            <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            Tuntas: {{ formatDate(result.completedAt) }}
          </p>
        </div>
        
        <div class="flex items-center gap-8 lg:gap-12 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
          <div class="flex flex-col">
            <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Akurasi</div>
            <div class="text-slate-800 flex items-baseline gap-1">
              <span class="text-2xl font-extrabold">{{ result.score }}</span>
              <span class="text-sm font-medium text-slate-400">/ {{ result.totalQuestions }}</span>
            </div>
          </div>
          <div class="w-px h-16 bg-slate-200/80"></div>
          <div class="flex flex-col">
            <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Skor Akhir</div>
            <div class="flex items-center gap-3">
              <span class="text-4xl font-serif font-black" :class="calculateGrade(result) >= 70 ? 'text-emerald-600' : 'text-rose-600'">
                {{ calculateGrade(result) }}
              </span>
              <span 
                class="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border shadow-sm"
                :class="calculateGrade(result) >= 70 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'"
              >
                {{ calculateGrade(result) >= 70 ? 'Lulus' : 'Remedial' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-col gap-3 mt-6 lg:mt-0 lg:ml-6 shrink-0 z-10 w-full lg:w-auto">
          <button 
            v-if="calculateGrade(result) >= 70"
            @click="downloadCertificate(result)"
            class="w-full lg:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-bold hover:shadow-lg hover:shadow-indigo-600/30 transition-all flex items-center gap-2 justify-center ring-2 ring-indigo-600/20 group"
          >
            <svg class="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            Sertifikat PDF
          </button>
          <button 
            @click="handleReset(result.examId)"
            class="w-full lg:w-auto px-6 py-3.5 rounded-xl bg-white text-slate-700 font-bold border-2 border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2 justify-center group"
          >
            <svg class="w-5 h-5 text-slate-500 group-hover:-rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Ulangi Ujian
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { jsPDF } from 'jspdf';

const examStore = useExamStore();

onMounted(() => {
  examStore.loadData();
});

const initialized = computed(() => examStore.initialized.value);
const results = computed(() => examStore.results.value);
const sortedResults = computed(() => [...results.value].sort((a, b) => b.completedAt - a.completedAt));

const getExamTitle = (examId: string) => {
  const exam = examStore.getAvailableExams().find(e => e.id === examId);
  return exam ? exam.title : examId;
};

const formatDate = (timestamp: number) => {
  return new Date(timestamp).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const calculateGrade = (result: any) => {
  if (!result || result.totalQuestions === 0) return 0;
  return Math.round((result.score / result.totalQuestions) * 100);
};

const handleReset = (examId: string) => {
  if (confirm('Apakah Anda yakin ingin mereset ujian ini? Seluruh rekod nilai dan jawaban untuk ujian ini akan dihapus permanen.')) {
    examStore.resetExam(examId);
  }
};

const downloadCertificate = (result: any) => {
  const grade = calculateGrade(result);
  const examTitle = getExamTitle(result.examId);
  const doc = new jsPDF('landscape', 'pt', 'a4');

  // Page dimensions (landscape A4) = 842 x 595
  
  // Outer Border
  doc.setLineWidth(10);
  doc.setDrawColor(49, 46, 129); // text-indigo-900 equivalent
  doc.rect(20, 20, 802, 555);

  // Inner Border
  doc.setLineWidth(2);
  doc.setDrawColor(79, 70, 229); // text-indigo-600 equivalent
  doc.rect(34, 34, 774, 527);

  // Corner Decor
  doc.setFillColor(49, 46, 129);
  doc.circle(34, 34, 8, 'F');
  doc.circle(808, 34, 8, 'F');
  doc.circle(34, 561, 8, 'F');
  doc.circle(808, 561, 8, 'F');

  // Title
  doc.setFont("times", "bold");
  doc.setFontSize(44);
  doc.setTextColor(30, 58, 138); // blue-900
  doc.text("SERTIFIKAT PENGHARGAAN", 421, 140, { align: "center" });

  doc.setFont("times", "normal");
  doc.setFontSize(18);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text("Diberikan Dengan Bangga Kepada:", 421, 210, { align: "center" });

  // Participant Name
  doc.setFont("times", "italic");
  doc.setFontSize(38);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text("Kandidat Akademia", 421, 265, { align: "center" });
  
  // Line separator
  doc.setLineWidth(1);
  doc.setDrawColor(203, 213, 225);
  doc.line(300, 280, 542, 280);

  // Achievement text
  doc.setFont("times", "normal");
  doc.setFontSize(18);
  doc.setTextColor(71, 85, 105);
  doc.text("Atas keberhasilan menyelesaikan evaluasi komprehensif untuk program:", 421, 330, { align: "center" });

  // Exam Title
  doc.setFont("times", "bold");
  doc.setFontSize(28);
  doc.setTextColor(49, 46, 129); // indigo-900
  doc.text(examTitle.toUpperCase(), 421, 380, { align: "center" });

  // Score / Grade
  doc.setFont("times", "italic");
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(`Dan meraih kelulusan dengan Skor Akhir ${grade} (${result.score}/${result.totalQuestions})`, 421, 425, { align: "center" });

  // Dates and Footers
  doc.setFont("times", "normal");
  doc.setFontSize(14);
  doc.setTextColor(100, 116, 139);
  doc.text(`Tervalidasi pada tanggal ${formatDate(result.completedAt).split(' ')[0]}`, 421, 480, { align: "center" });

  // Built for Yafao Stamp
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(180, 83, 9); // amber-600
  doc.text("— BUILT FOR YAFAO —", 421, 530, { align: "center" });

  // Generate and save
  const safeFilename = examTitle.replace(/\s+/g, '_').toLowerCase();
  doc.save(`Sertifikat_${safeFilename}_${Date.now()}.pdf`);
};
</script>
