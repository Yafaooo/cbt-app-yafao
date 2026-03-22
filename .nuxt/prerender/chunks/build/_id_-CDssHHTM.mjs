import { _ as __nuxt_component_0 } from './nuxt-link-lCyBo3Wu.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, openBlock, createBlock, createVNode, createTextVNode, useSSRContext } from 'file://C:/cbt/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderClass, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual, ssrRenderComponent } from 'file://C:/cbt/node_modules/vue/server-renderer/index.mjs';
import { useRoute, useRouter } from 'file://C:/cbt/node_modules/vue-router/vue-router.node.mjs';
import { u as useExamStore } from './useExamStore-DCIVjwAr.mjs';
import { _ as _export_sfc } from './server.mjs';
import 'file://C:/cbt/node_modules/ufo/dist/index.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const examStore = useExamStore();
    const examId = route.params.id;
    const currentQuestionIndex = ref(0);
    const remainingTime = ref(0);
    const initialized = computed(() => examStore.initialized.value);
    const exam = computed(() => examStore.getAvailableExams().find((e) => e.id === examId));
    const session = computed(() => examStore.getSession(examId));
    const questions = computed(() => examStore.getQuestions(examId));
    const currentQuestion = computed(() => questions.value[currentQuestionIndex.value]);
    const answeredCount = computed(() => {
      if (!session.value || !session.value.answers) return 0;
      return Object.keys(session.value.answers).length;
    });
    const hasAnswered = (questionId) => {
      var _a;
      return ((_a = session.value) == null ? void 0 : _a.answers[questionId]) !== void 0;
    };
    const formattedTime = computed(() => {
      const totalSeconds = Math.ceil(remainingTime.value / 1e3);
      const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
      const s = (totalSeconds % 60).toString().padStart(2, "0");
      return `${m}:${s}`;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      if (exam.value && session.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto flex flex-col xl:flex-row gap-8 relative items-start" }, _attrs))} data-v-06f5ce54><aside class="w-full xl:w-80 bg-white/90 backdrop-blur-xl border border-slate-200/70 rounded-2xl p-6 shadow-sm sticky top-6 xl:shrink-0" data-v-06f5ce54><div class="text-center mb-8 pb-8 border-b border-slate-100" data-v-06f5ce54><div class="flex items-center justify-center gap-2 mb-3" data-v-06f5ce54><svg class="w-4 h-4 text-indigo-500 animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-06f5ce54><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" data-v-06f5ce54></path></svg><div class="text-[11px] text-slate-500 font-bold uppercase tracking-widest" data-v-06f5ce54>Sisa Waktu Ujian</div></div><div class="${ssrRenderClass([remainingTime.value < 6e4 ? "text-rose-600 animate-pulse" : "text-slate-900", "text-4xl font-serif font-black tracking-tight"])}" data-v-06f5ce54>${ssrInterpolate(formattedTime.value)}</div>`);
        if (remainingTime.value < 6e4) {
          _push(`<div class="mt-2 text-xs font-bold text-rose-500 tracking-wide uppercase" data-v-06f5ce54>Waktu hampir habis!</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><h3 class="font-bold text-slate-900 mb-5 flex items-center justify-between" data-v-06f5ce54> Navigasi Soal <span class="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md border border-slate-200/50" data-v-06f5ce54>${ssrInterpolate(answeredCount.value)}/${ssrInterpolate(questions.value.length)} Dijawab</span></h3><div class="grid grid-cols-5 gap-2.5" data-v-06f5ce54><!--[-->`);
        ssrRenderList(questions.value, (q, idx) => {
          _push(`<button class="${ssrRenderClass([{
            "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20 scale-105": currentQuestionIndex.value === idx,
            "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100": hasAnswered(q.id) && currentQuestionIndex.value !== idx,
            "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50": !hasAnswered(q.id) && currentQuestionIndex.value !== idx
          }, "aspect-square flex items-center justify-center rounded-xl font-bold text-sm transition-all duration-300 border-2"])}" data-v-06f5ce54>${ssrInterpolate(idx + 1)}</button>`);
        });
        _push(`<!--]--></div><button class="w-full mt-10 py-3.5 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300 flex items-center justify-center gap-2 ring-2 ring-slate-900/10" data-v-06f5ce54><svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-06f5ce54><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" data-v-06f5ce54></path></svg> Selesai &amp; Kumpulkan </button></aside>`);
        if (currentQuestion.value) {
          _push(`<main class="flex-1 w-full bg-white border border-slate-200/70 rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden" data-v-06f5ce54><div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-blue-50/20 rounded-bl-full -z-10" data-v-06f5ce54></div><header class="flex flex-wrap gap-4 justify-between items-center mb-10 pb-8 border-b border-slate-100" data-v-06f5ce54><div data-v-06f5ce54><span class="inline-block px-3 py-1.5 bg-indigo-50 text-indigo-700 font-bold tracking-wider text-[11px] uppercase rounded-lg mb-3 ring-1 ring-indigo-200/50" data-v-06f5ce54>Soal Ke-${ssrInterpolate(currentQuestionIndex.value + 1)}</span><h2 class="text-2xl font-serif font-bold text-slate-900" data-v-06f5ce54>${ssrInterpolate(exam.value.title)}</h2></div></header><article class="text-xl font-serif text-slate-800 mb-12 leading-relaxed tracking-wide z-10 relative" data-v-06f5ce54>${ssrInterpolate(currentQuestion.value.text)}</article><div class="space-y-4 mb-16 relative z-10" data-v-06f5ce54><!--[-->`);
          ssrRenderList(currentQuestion.value.options, (option, oIdx) => {
            _push(`<label class="${ssrRenderClass([{
              "border-indigo-600 bg-indigo-50/50 shadow-md shadow-indigo-600/5": session.value.answers[currentQuestion.value.id] === option.id,
              "border-slate-200 hover:border-indigo-300 hover:bg-slate-50": session.value.answers[currentQuestion.value.id] !== option.id
            }, "group flex items-center p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden"])}" data-v-06f5ce54><div class="relative flex items-center justify-center w-6 h-6 mr-4 shrink-0" data-v-06f5ce54><input type="radio"${ssrRenderAttr("name", "question-" + currentQuestion.value.id)}${ssrRenderAttr("value", option.id)}${ssrIncludeBooleanAttr(ssrLooseEqual(session.value.answers[currentQuestion.value.id], option.id)) ? " checked" : ""} class="peer absolute opacity-0 w-full h-full cursor-pointer" data-v-06f5ce54><div class="w-6 h-6 rounded-full border-2 border-slate-300 peer-checked:border-indigo-600 transition-colors" data-v-06f5ce54></div><div class="absolute w-3 h-3 rounded-full bg-indigo-600 scale-0 peer-checked:scale-100 transition-transform duration-300" data-v-06f5ce54></div></div><span class="${ssrRenderClass([session.value.answers[currentQuestion.value.id] === option.id ? "text-indigo-900 font-bold" : "text-slate-700", "font-medium text-lg"])}" data-v-06f5ce54><span class="inline-block w-8 text-slate-400 font-bold" data-v-06f5ce54>${ssrInterpolate(String.fromCharCode(65 + oIdx))}.</span> ${ssrInterpolate(option.text)}</span></label>`);
          });
          _push(`<!--]--></div><footer class="flex justify-between items-center pt-8 border-t border-slate-100 relative z-10" data-v-06f5ce54><button${ssrIncludeBooleanAttr(currentQuestionIndex.value === 0) ? " disabled" : ""} class="px-8 py-3.5 rounded-xl font-bold border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2" data-v-06f5ce54><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-06f5ce54><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" data-v-06f5ce54></path></svg> Sebelumnya </button><button${ssrIncludeBooleanAttr(currentQuestionIndex.value === questions.value.length - 1) ? " disabled" : ""} class="px-8 py-3.5 rounded-xl font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:shadow-md hover:shadow-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 ring-1 ring-indigo-200/50" data-v-06f5ce54> Selanjutnya <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-06f5ce54><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" data-v-06f5ce54></path></svg></button></footer></main>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else if (initialized.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-3xl mx-auto text-center py-32" }, _attrs))} data-v-06f5ce54><div class="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6" data-v-06f5ce54><svg class="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-06f5ce54><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" data-v-06f5ce54></path></svg></div><h2 class="text-3xl font-serif font-bold text-slate-900 mb-4" data-v-06f5ce54>Sesi Tidak Ditemukan</h2><p class="text-slate-500 mb-8 text-lg" data-v-06f5ce54>Ujian ini mungkin sudah diselesaikan atau tautan tidak valid.</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: "inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-06f5ce54${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" data-v-06f5ce54${_scopeId}></path></svg> Kembali ke Beranda `);
            } else {
              return [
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
                    d: "M10 19l-7-7m0 0l7-7m-7 7h18"
                  })
                ])),
                createTextVNode(" Kembali ke Beranda ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/exam/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _id_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-06f5ce54"]]);

export { _id_ as default };
//# sourceMappingURL=_id_-CDssHHTM.mjs.map
