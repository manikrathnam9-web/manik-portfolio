import type { Project } from "@/data/portfolio";

export function ProjectVisual({ type, number, highlight }: { type: Project["visualType"]; number: string; highlight?: string }) {
  return (
    <div className="relative h-48 w-full overflow-hidden border-b border-white/10 bg-[#080B14]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            type === "face" || type === "kprit" || type === "sky" || type === "f1"
              ? "radial-gradient(circle at 75% 25%, rgba(34, 211, 238, 0.2), transparent 60%), radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.16), transparent 60%)"
              : "radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.22), transparent 60%), radial-gradient(circle at 80% 80%, rgba(34, 211, 238, 0.14), transparent 60%)",
        }}
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-md border border-white/10 bg-[#111827]/85 px-2.5 py-1 font-display text-[10px] font-bold tracking-widest text-slate-300">
            PROJECT {number}
          </span>
          {highlight && (
            <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300">
              {highlight}
            </span>
          )}
        </div>

        {/* Domain-specific visual preview */}
        {type === "face" && (
          <div className="mx-auto flex items-center gap-4 rounded-xl border border-cyan-400/25 bg-[#111827]/80 px-4 py-3 backdrop-blur-md">
            <div className="relative grid h-16 w-16 place-items-center rounded-lg border border-cyan-400/40 bg-cyan-400/5">
              <span className="absolute -left-1 -top-1 h-2.5 w-2.5 border-l-2 border-t-2 border-cyan-400" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 border-r-2 border-t-2 border-cyan-400" />
              <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-cyan-400" />
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b-2 border-r-2 border-cyan-400" />
              <svg className="h-8 w-8 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <circle cx="12" cy="9" r="3.2" />
                <path d="M6.5 18.5c1.3-2.6 3.3-3.8 5.5-3.8s4.2 1.2 5.5 3.8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <p className="font-semibold text-slate-100">InsightFace 512-D</p>
              <p className="text-slate-400">OpenCV Stream → SQLite</p>
              <div className="flex gap-1">
                <span className="h-1.5 w-8 rounded-full bg-cyan-400/80" />
                <span className="h-1.5 w-5 rounded-full bg-purple-400/70" />
              </div>
            </div>
          </div>
        )}

        {type === "kprit" && (
          <div className="mx-auto flex w-full max-w-[270px] items-center justify-between gap-3 rounded-xl border border-cyan-400/25 bg-[#111827]/85 px-4 py-3 backdrop-blur-md">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">KPRIT Classroom AI</p>
              <p className="text-xs font-semibold text-slate-100">Multi-Face + Multi-Cam</p>
              <p className="text-[10px] text-slate-400">USB · IP · RTSP · 19-Table SQLite</p>
            </div>
            <div className="grid grid-cols-2 gap-1 rounded-lg border border-purple-400/30 bg-purple-500/10 p-1.5">
              <span className="h-3.5 w-3.5 rounded border border-cyan-400/60 bg-cyan-400/15" />
              <span className="h-3.5 w-3.5 rounded border border-cyan-400/60 bg-cyan-400/15" />
              <span className="h-3.5 w-3.5 rounded border border-purple-400/60 bg-purple-400/15" />
              <span className="h-3.5 w-3.5 rounded border border-cyan-400/60 bg-cyan-400/15" />
            </div>
          </div>
        )}

        {type === "churn" && (
          <div className="mx-auto w-full max-w-[260px] rounded-xl border border-purple-400/25 bg-[#111827]/85 p-3 backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
              <span>SHAP Feature Impact</span>
              <span className="text-purple-300">Scikit-learn</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-16 truncate text-[10px] text-slate-300">Tenure</span>
                <div className="h-2 flex-1 rounded-full bg-white/5">
                  <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 truncate text-[10px] text-slate-300">Contract</span>
                <div className="h-2 flex-1 rounded-full bg-white/5">
                  <div className="h-2 w-3/5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-16 truncate text-[10px] text-slate-300">Charges</span>
                <div className="h-2 flex-1 rounded-full bg-white/5">
                  <div className="h-2 w-2/5 rounded-full bg-cyan-400/80" />
                </div>
              </div>
            </div>
          </div>
        )}

        {type === "sky" && (
          <div className="mx-auto flex w-full max-w-[260px] items-center justify-between rounded-xl border border-cyan-400/25 bg-[#111827]/85 px-4 py-3 backdrop-blur-md">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">CNN Vision</p>
              <p className="text-xs font-semibold text-slate-100">Cloud & Sky Classifier</p>
              <p className="text-[10px] text-slate-400">TensorFlow + OpenCV</p>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                <path d="M7 18h10a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.2 8.7 3.8 3.8 0 0 0 7 18Z" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        )}

        {type === "f1" && (
          <div className="mx-auto w-full max-w-[260px] rounded-xl border border-cyan-400/25 bg-[#111827]/85 p-3 backdrop-blur-md">
            <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
              <span>Telemetry & Pace</span>
              <span className="text-cyan-300">Tableau BI</span>
            </div>
            <svg className="h-12 w-full" viewBox="0 0 220 48" fill="none">
              <path
                d="M4 38 C 32 34, 48 14, 78 20 C 108 26, 128 8, 158 14 C 180 18, 198 6, 216 10"
                stroke="url(#f1grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="f1grad" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#22D3EE" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}

        {type === "chief" && (
          <div className="mx-auto flex w-full max-w-[260px] items-center justify-between gap-2 rounded-xl border border-purple-400/30 bg-[#111827]/85 px-3.5 py-3 backdrop-blur-md">
            <div className="rounded-lg border border-purple-400/35 bg-purple-500/15 px-2.5 py-1.5 text-[10px] font-semibold text-purple-200">
              React UI
            </div>
            <span className="h-px flex-1 bg-gradient-to-r from-purple-400 to-cyan-400" />
            <div className="rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-1.5 text-[10px] font-semibold text-cyan-200">
              LangGraph
            </div>
            <span className="h-px flex-1 bg-gradient-to-r from-cyan-400 to-purple-400" />
            <div className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[10px] font-semibold text-slate-200">
              FastAPI
            </div>
          </div>
        )}

        {type === "fakenews" && (
          <div className="mx-auto flex w-full max-w-[260px] items-center justify-between rounded-xl border border-purple-400/25 bg-[#111827]/85 px-4 py-3 backdrop-blur-md">
            <div className="space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-purple-300">NLP Pipeline</p>
              <p className="text-xs font-semibold text-slate-100">TF-IDF + Ensemble</p>
              <p className="text-[10px] text-slate-400">Flask Inference API</p>
            </div>
            <span className="rounded-lg border border-purple-400/30 bg-purple-400/15 px-2.5 py-1 text-[11px] font-bold text-purple-200">
              +15% vs LR
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
