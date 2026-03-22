<template>
  <div class="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans text-slate-800">
    <!-- Academic Background Pattern -->
    <div class="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(#1e3a8a 1px, transparent 1px); background-size: 24px 24px;"></div>
    
    <!-- Sidebar -->
    <aside class="w-full md:w-72 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 flex flex-col z-10 shadow-[4px_0_24px_rgba(30,58,138,0.03)] relative overflow-hidden">
      <!-- Decorative top gradient -->
      <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-700"></div>

      <div class="p-8 border-b border-slate-100 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-900 to-indigo-800 flex items-center justify-center text-white font-serif font-bold shadow-lg shadow-blue-900/20 ring-2 ring-blue-900/10">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path></svg>
        </div>
        <div>
          <h1 class="text-2xl font-serif font-bold text-slate-900 tracking-tight leading-tight">Akademia</h1>
          <p class="text-[11px] font-bold tracking-[0.2em] text-blue-700 uppercase mt-0.5">Portal Ujian</p>
        </div>
      </div>
      
      <nav class="flex-1 px-5 py-8 space-y-2">
        <NuxtLink to="/" class="flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-600 font-medium transition-all hover:bg-blue-50/80 hover:text-blue-800 hover:shadow-sm">
          <svg class="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
          Dashboard
        </NuxtLink>
        <NuxtLink to="/history" class="flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-600 font-medium transition-all hover:bg-blue-50/80 hover:text-blue-800 hover:shadow-sm">
          <svg class="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          Riwayat Ujian
        </NuxtLink>
      </nav>

      <div class="px-6 py-4">
        <div class="px-4 py-3.5 bg-gradient-to-r from-amber-50 to-orange-50/80 rounded-xl border border-amber-200/60 flex flex-col text-center shadow-[0_2px_10px_rgba(251,191,36,0.1)] relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-default">
          <div class="absolute -right-4 -top-4 w-16 h-16 bg-amber-400/10 rounded-full blur-xl group-hover:bg-amber-400/20 transition-colors"></div>
          <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700/80 mb-1 relative z-10">Eksklusif</span>
          <span class="text-sm font-bold text-amber-900 relative z-10 drop-shadow-sm flex items-center justify-center gap-1.5">
            <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            Built for Yafao
          </span>
        </div>
      </div>

      <div class="p-6 pt-2 pb-8">
        <div class="flex items-center gap-3 text-sm text-slate-600 bg-white border border-slate-200/80 p-4 rounded-xl shadow-sm">
          <div class="relative flex h-3 w-3">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <div class="flex flex-col">
            <span class="font-bold text-slate-800">Sistem Lokal</span>
            <span class="text-[11px] font-medium text-slate-500 uppercase tracking-wider mt-0.5">Online & Sinkron</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-6 md:p-10 relative z-10 lg:pr-16 lg:py-12 lg:pl-16 w-full max-h-screen overflow-y-auto custom-scrollbar">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.router-link-exact-active {
  @apply bg-blue-50/80 text-blue-800 font-bold shadow-sm ring-1 ring-blue-900/5;
}
.router-link-exact-active svg {
  @apply text-blue-700 opacity-100;
}
</style>
<style>
/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 20px;
}
</style>
