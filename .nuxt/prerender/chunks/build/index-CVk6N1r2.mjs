import { _ as __nuxt_component_0 } from './nuxt-link-lCyBo3Wu.mjs';
import { defineComponent, computed, mergeProps, withCtx, createTextVNode, openBlock, createBlock, createVNode, useSSRContext } from 'file://C:/cbt/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'file://C:/cbt/node_modules/vue/server-renderer/index.mjs';
import { u as useExamStore } from './useExamStore-DCIVjwAr.mjs';
import 'file://C:/cbt/node_modules/ufo/dist/index.mjs';
import './server.mjs';
import 'file://C:/cbt/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://C:/cbt/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://C:/cbt/node_modules/h3/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://C:/cbt/node_modules/destr/dist/index.mjs';
import 'file://C:/cbt/node_modules/hookable/dist/index.mjs';
import 'file://C:/cbt/node_modules/node-mock-http/dist/index.mjs';
import 'file://C:/cbt/node_modules/unstorage/dist/index.mjs';
import 'file://C:/cbt/node_modules/unstorage/drivers/fs.mjs';
import 'file:///C:/cbt/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://C:/cbt/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://C:/cbt/node_modules/ohash/dist/index.mjs';
import 'file://C:/cbt/node_modules/klona/dist/index.mjs';
import 'file://C:/cbt/node_modules/defu/dist/defu.mjs';
import 'file://C:/cbt/node_modules/scule/dist/index.mjs';
import 'file://C:/cbt/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://C:/cbt/node_modules/pathe/dist/index.mjs';
import 'file://C:/cbt/node_modules/unhead/dist/server.mjs';
import 'file://C:/cbt/node_modules/devalue/index.js';
import 'file://C:/cbt/node_modules/unhead/dist/utils.mjs';
import 'file://C:/cbt/node_modules/unhead/dist/plugins.mjs';
import 'file://C:/cbt/node_modules/unctx/dist/index.mjs';
import 'file://C:/cbt/node_modules/vue-router/vue-router.node.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const examStore = useExamStore();
    const initialized = computed(() => examStore.initialized.value);
    const results = computed(() => examStore.results.value);
    const sortedResults = computed(() => [...results.value].sort((a, b) => b.completedAt - a.completedAt));
    const getExamTitle = (examId) => {
      const exam = examStore.getAvailableExams().find((e) => e.id === examId);
      return exam ? exam.title : examId;
    };
    const formatDate = (timestamp) => {
      return new Date(timestamp).toLocaleString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    };
    const calculateGrade = (result) => {
      if (!result || result.totalQuestions === 0) return 0;
      return Math.round(result.score / result.totalQuestions * 100);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-6xl mx-auto" }, _attrs))}><header class="mb-12"><h2 class="text-3xl font-serif font-extrabold text-slate-900 tracking-tight">Transkrip Nilai</h2><p class="text-slate-500 mt-2 text-lg">Catatan historis evaluasi yang telah diselesaikan.</p></header>`);
      if (!initialized.value) {
        _push(`<div class="flex justify-center p-20"><div class="w-10 h-10 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div></div>`);
      } else if (results.value.length === 0) {
        _push(`<div class="bg-white rounded-3xl border border-slate-200/60 p-16 text-center shadow-sm"><div class="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-300"><svg class="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg></div><h3 class="text-2xl font-serif font-bold text-slate-900 mb-3">Belum Ada Rekod Akademik</h3><p class="text-slate-500 mb-8 max-w-md mx-auto text-lg">Silakan ikuti evaluasi yang tersedia pada Dashboard untuk mula mengukir prestasi Anda.</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: "inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-700/30 transition-all duration-300 ring-2 ring-indigo-700/20"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Menuju Dashboard <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"${_scopeId}></path></svg>`);
            } else {
              return [
                createTextVNode(" Menuju Dashboard "),
                (openBlock(), createBlock("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  stroke: "currentColor"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M14 5l7 7m0 0l-7 7m7-7H3"
                  })
                ]))
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-6"><!--[-->`);
        ssrRenderList(sortedResults.value, (result) => {
          _push(`<div class="bg-white rounded-2xl border border-slate-200/60 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(30,58,138,0.06)] transition-all duration-300 group overflow-hidden relative"><div class="${ssrRenderClass([calculateGrade(result) >= 70 ? "bg-emerald-500" : "bg-rose-500", "absolute left-0 top-0 bottom-0 w-1.5"])}"></div><div class="flex-1 pl-4"><h3 class="text-2xl font-serif font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">${ssrInterpolate(getExamTitle(result.examId))}</h3><p class="text-slate-500 flex items-center gap-2 font-medium bg-slate-50 inline-flex px-3 py-1.5 rounded-lg text-sm border border-slate-100"><svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> Tuntas: ${ssrInterpolate(formatDate(result.completedAt))}</p></div><div class="flex items-center gap-8 lg:gap-12 bg-slate-50/50 p-6 rounded-2xl border border-slate-100"><div class="flex flex-col"><div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Akurasi</div><div class="text-slate-800 flex items-baseline gap-1"><span class="text-2xl font-extrabold">${ssrInterpolate(result.score)}</span><span class="text-sm font-medium text-slate-400">/ ${ssrInterpolate(result.totalQuestions)}</span></div></div><div class="w-px h-16 bg-slate-200/80"></div><div class="flex flex-col"><div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Skor Akhir</div><div class="flex items-center gap-3"><span class="${ssrRenderClass([calculateGrade(result) >= 70 ? "text-emerald-600" : "text-rose-600", "text-4xl font-serif font-black"])}">${ssrInterpolate(calculateGrade(result))}</span><span class="${ssrRenderClass([calculateGrade(result) >= 70 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-rose-50 text-rose-700 border-rose-200", "px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border shadow-sm"])}">${ssrInterpolate(calculateGrade(result) >= 70 ? "Lulus" : "Remedial")}</span></div></div></div><div class="flex flex-col gap-3 mt-6 lg:mt-0 lg:ml-6 shrink-0 z-10 w-full lg:w-auto">`);
          if (calculateGrade(result) >= 70) {
            _push(`<button class="w-full lg:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-bold hover:shadow-lg hover:shadow-indigo-600/30 transition-all flex items-center gap-2 justify-center ring-2 ring-indigo-600/20 group"><svg class="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> Sertifikat PDF </button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<button class="w-full lg:w-auto px-6 py-3.5 rounded-xl bg-white text-slate-700 font-bold border-2 border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2 justify-center group"><svg class="w-5 h-5 text-slate-500 group-hover:-rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Ulangi Ujian </button></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/history/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CVk6N1r2.mjs.map
