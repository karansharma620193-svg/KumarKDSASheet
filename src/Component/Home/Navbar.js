import { useState, useEffect } from "react";
import {
  ArrowRight,
  TrendingUp,
  Star,
  CheckCircle2,
  Terminal,
  Zap,
} from "lucide-react";

const topics = [
  "Arrays",
  "Linked List",
  "Binary Search",
  "Recursion",
  "Stacks & Queues",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Greedy",
  "Tries",
  "Heaps",
  "Sliding Window",
];

const stats = [
  { num: "450+", label: "Problems" },
  { num: "24", label: "Topics" },
  { num: "50K+", label: "Solvers" },
  { num: "100%", label: "Free" },
];

const problems = [
  { name: "Two Sum", tag: "Array", diff: "Easy", done: true },
  { name: "Merge Intervals", tag: "Array", diff: "Medium", done: true },
  { name: "LRU Cache", tag: "Design", diff: "Medium", done: false },
  { name: "Word Break", tag: "DP", diff: "Medium", done: false },
  { name: "Median of Arrays", tag: "Binary Search", diff: "Hard", done: false },
];

const diffColor = {
  Easy: "text-emerald-400",
  Medium: "text-amber-400",
  Hard: "text-rose-400",
};

export default function Hero() {
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setTicker((p) => (p + 1) % topics.length),
      2000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#060C10] flex items-center overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500&family=DM+Sans:wght@400;500&display=swap');

        .f-syne { font-family: 'Syne', sans-serif; }
        .f-mono  { font-family: 'JetBrains Mono', monospace; }
        .f-body  { font-family: 'DM Sans', sans-serif; }

        @keyframes fadeUp    { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeRight { from { opacity:0; transform:translateX(22px); } to { opacity:1; transform:translateX(0); } }
        @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes gridMove  { from{background-position:0 0} to{background-position:48px 48px} }
        @keyframes glowPulse { 0%,100%{opacity:.4} 50%{opacity:.75} }
        @keyframes scrollX   { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes dotPulse  { 0%,100%{opacity:1} 50%{opacity:.35} }

        .anim-1 { animation: fadeUp .6s  80ms ease both; }
        .anim-2 { animation: fadeUp .6s 160ms ease both; }
        .anim-3 { animation: fadeUp .6s 240ms ease both; }
        .anim-4 { animation: fadeUp .6s 320ms ease both; }
        .anim-5 { animation: fadeUp .6s 400ms ease both; }
        .anim-6 { animation: fadeUp .6s 480ms ease both; }
        .anim-r { animation: fadeRight .7s 300ms ease both; }

        .cursor-blink::after {
          content: '|';
          animation: blink 1s step-end infinite;
          color: #2dd4bf;
          margin-left: 2px;
        }

        .grid-bg {
          background-image:
            linear-gradient(rgba(0,212,170,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,170,.045) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: gridMove 10s linear infinite;
        }

        .orb { animation: glowPulse 4s ease-in-out infinite; }
        .orb2 { animation: glowPulse 4s 2s ease-in-out infinite; }

        .dot-pulse { animation: dotPulse 2s ease-in-out infinite; }

        .topic-track { display:flex; animation: scrollX 22s linear infinite; }
        .topic-track:hover { animation-play-state: paused; }

        .card-lift { transition: transform .2s ease, border-color .2s ease; }
        .card-lift:hover { transform: translateY(-2px); border-color: rgba(45,212,191,.25); }

        .cta-glow:hover { box-shadow: 0 0 28px rgba(45,212,191,.3); }
      `}</style>

      {/* ── Background ── */}
      <div className="absolute inset-0 grid-bg" />
      <div className="orb  absolute top-1/3  right-1/3 w-[480px] h-[480px] rounded-full bg-teal-500   opacity-[0.035] blur-3xl pointer-events-none" />
      <div className="orb2 absolute bottom-1/4 left-1/4  w-96      h-96      rounded-full bg-violet-600 opacity-[0.045] blur-3xl pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ════ LEFT ════ */}
          <div className="f-body">
            {/* Eyebrow */}
            <div className="anim-1 inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-1.5 mb-7">
              <span className="dot-pulse w-2 h-2 rounded-full bg-teal-400 inline-block shrink-0" />
              <span className="f-mono text-[11px] tracking-widest text-teal-400 uppercase">
                Best Curated Problems
              </span>
            </div>

            {/* Headline */}
            <h1
              className="anim-2 f-syne font-extrabold leading-[1.06] tracking-tight text-white mb-5"
              style={{ fontSize: "clamp(2.8rem, 5vw, 4.2rem)" }}
            >
              Kumar k
            
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">
                 DSA sheet
              </span>{" "}
              Sheet
            </h1>

            {/* Ticker */}
            <div className="anim-3 flex items-center gap-3 mb-6">
              <span className="f-mono text-[11px] text-zinc-500 tracking-wider uppercase shrink-0">
                Now Studying
              </span>
              <span className="cursor-blink f-mono text-sm text-white bg-zinc-800/80 border border-zinc-700/50 rounded-md px-3 py-1 inline-block min-w-[160px]">
                {topics[ticker]}
              </span>
            </div>

            {/* Description */}
            <p className="anim-4 text-zinc-400 text-[15px] leading-relaxed max-w-[440px] mb-8">
              The{" "}
              <span className="text-zinc-200 font-medium">
                most structured DSA roadmap
              </span>{" "}
              for placements &amp; competitive programming — topic-wise,
              handpicked, with zero fluff.
            </p>

            {/* CTAs */}
            <div className="anim-5 flex flex-wrap items-center gap-3 mb-10">
              <button className="cta-glow f-syne font-bold text-sm flex items-center gap-2 bg-teal-400 hover:bg-teal-300 text-[#060C10] px-6 py-3 rounded-lg transition-all duration-200">
                Start the Sheet <ArrowRight size={15} />
              </button>
              <button className="f-syne font-semibold text-sm flex items-center gap-2 text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 hover:bg-white/5 px-5 py-3 rounded-lg transition-all duration-200">
                <TrendingUp size={15} className="text-violet-400" />
                Track Progress
              </button>
            </div>

            {/* Stats */}
            <div className="anim-6 flex items-center gap-8 flex-wrap">
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="f-syne font-extrabold text-[1.65rem] text-white tracking-tight leading-none">
                    {s.num}
                  </span>
                  <span className="f-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ════ RIGHT — Card ════ */}
          <div className="hidden lg:block anim-r">
            <div className="relative pt-6 pb-8 pl-6 pr-5">
              {/* Badge top-left */}
              <div className="absolute top-0 left-0 z-20 flex items-center gap-2 bg-violet-600/15 border border-violet-500/30 rounded-lg px-3 py-2">
                <Zap size={12} className="text-violet-400" />
                <span className="f-mono text-[11px] text-violet-300">
                  DSA Sheet v2.0
                </span>
              </div>

              {/* Main card */}
              <div className="bg-[#0D1620] border border-zinc-800 rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
                {/* Topbar */}
                <div className="bg-[#111C26] border-b border-zinc-800/60 px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal size={13} className="text-teal-400" />
                    <span className="f-mono text-[11px] text-zinc-500">
                      kumar-k-dsa-sheet.md
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-teal-500/70" />
                  </div>
                </div>

                {/* Filter pills */}
                <div className="flex gap-2 px-5 pt-4 pb-2 overflow-x-auto">
                  {["All", "Array", "DP", "Graph", "Tree", "Binary Search"].map(
                    (t, i) => (
                      <span
                        key={i}
                        className={`f-mono text-[11px] whitespace-nowrap px-3 py-1 rounded-full border cursor-pointer transition-colors ${
                          i === 0
                            ? "bg-teal-500/15 border-teal-500/40 text-teal-300"
                            : "border-zinc-700/60 text-zinc-500 hover:border-zinc-600 hover:text-zinc-400"
                        }`}
                      >
                        {t}
                      </span>
                    ),
                  )}
                </div>

                {/* Problem list */}
                <div className="px-5 pb-5 pt-2 space-y-2">
                  {problems.map((p, i) => (
                    <div
                      key={i}
                      className={`card-lift flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer ${
                        p.done
                          ? "bg-teal-950/20 border-teal-900/40"
                          : "bg-zinc-900/40 border-zinc-800/50"
                      }`}
                    >
                      <CheckCircle2
                        size={16}
                        className={
                          p.done
                            ? "text-teal-400 shrink-0"
                            : "text-zinc-700 shrink-0"
                        }
                      />
                      <span
                        className={`text-sm flex-1 font-medium ${p.done ? "text-zinc-500 line-through decoration-zinc-600" : "text-zinc-200"}`}
                      >
                        {p.name}
                      </span>
                      <span className="f-mono text-[10px] text-zinc-600 bg-zinc-800/70 px-2 py-0.5 rounded">
                        {p.tag}
                      </span>
                      <span
                        className={`f-mono text-[11px] font-semibold ${diffColor[p.diff]}`}
                      >
                        {p.diff}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-zinc-800/60 px-5 py-3.5 flex items-center gap-3">
                  <div className="w-28 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full w-2/5 bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full" />
                  </div>
                  <span className="f-mono text-[11px] text-zinc-500">
                    2 / 5 done
                  </span>
                  <span className="f-mono text-[11px] text-teal-400 flex items-center gap-1 ml-auto">
                    <Star size={10} fill="currentColor" /> Top 15%
                  </span>
                </div>
              </div>

              {/* Streak badge */}
              <div className="absolute -bottom-2 right-0 z-20 bg-[#0D1620] border border-amber-500/25 rounded-xl px-4 py-2.5 flex items-center gap-2.5 shadow-2xl">
                <span className="text-xl">🔥</span>
                <div>
                  <div className="f-syne font-bold text-sm text-amber-400 leading-none">
                    12 Day Streak
                  </div>
                  <div className="f-mono text-[10px] text-zinc-500 mt-0.5">
                    Keep going!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Topic scroll strip ── */}
        <div className="mt-20">
          <p className="f-mono text-[11px] text-zinc-600 tracking-widest uppercase text-center mb-5">
            Topics Covered
          </p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#060C10] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#060C10] to-transparent z-10 pointer-events-none" />
            <div className="topic-track gap-3">
              {[...topics, ...topics].map((t, i) => (
                <span
                  key={i}
                  className="f-mono text-xs whitespace-nowrap border border-zinc-800 bg-zinc-900/40 text-zinc-500 px-4 py-2 rounded-full shrink-0 hover:border-teal-700/60 hover:text-teal-400 transition-colors cursor-pointer"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
