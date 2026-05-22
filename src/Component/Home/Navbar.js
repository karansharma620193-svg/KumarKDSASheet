export default function WhyDSA() {
  const checkItems = [
    {
      bold: "intuition",
      text: "Build intuition for hard, unseen problems",
    },
    {
      bold: "logic & analytical thinking",
      text: "Sharpen logic & analytical thinking",
    },
    {
      bold: "real OA & interview difficulty",
      text: "Train for real OA & interview difficulty",
    },
    {
      bold: "development with industry level projects",
      text: "Master full-stack (Java + Python + MERN) development with industry level projects and training tailored for your success.",
    },
    {
      bold: "with our industry-oriented System Design training..",
      text: "Crack top-tech interviews with our industry-oriented System Design training..",
    },
  ];

  return (
    <section className="relative bg-[#060C10] py-20 px-6 lg:px-16">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500&family=DM+Sans:wght@400;500&display=swap');
        .f-syne { font-family: 'Syne', sans-serif; }
        .f-mono  { font-family: 'JetBrains Mono', monospace; }
        .f-body  { font-family: 'DM Sans', sans-serif; 
      `}</style>
      <h1
        className="text-center"
        style={{
          fontSize: "clamp(40px, 5vw, 100px)",
          fontWeight: 800,
          color: "#ff1f1f", // bright red
          marginBottom: "8px",
          letterSpacing: "-0.5px",
        }}
      >
        Kumar K DSA Sheet
      </h1>
      <div className="max-w-8xl mt-4 mx-auto border-l-4 border-teal-400 rounded-r-2xl bg-[#060C10] pl-8 pr-6 py-8">
        {/* Heading */}

        <div className="flex items-center gap-4 mb-5">
          <div className="w-9 h-9 bg-red-500/15 rounded-full flex items-center justify-center shrink-0">
            <span className="text-red-400 text-lg">?</span>
          </div>

          <h2 className=" font-extrabold text-white text-2xl ">
            Why <span className="text-blue-400">DSA (OA + Interview)</span> Prep
            is Needed
          </h2>
        </div>

        {/* Intro */}
        <p className="f-body text-zinc-400 text-[15px] leading-relaxed mb-5">
          Top companies{" "}
          <span className="text-blue-400 font-semibold">
            LIVE and BREATHE DSA
          </span>{" "}
          in every coding round and interview — being "average" is no longer
          enough.
        </p>

        {/* Trend callout */}
        <div className="flex gap-3 items-start bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3.5 mb-5">
          <span className="text-base shrink-0 mt-0.5">💡</span>
          <p className="f-body text-zinc-300 text-sm leading-relaxed">
            <span className="text-zinc-100 font-semibold">
              2026 Hiring Trend:
            </span>{" "}
            Companies are asking hard, unseen, story-based DSA problems in
            Online Assessments. Interviewers follow up with medium-to-hard new
            problems to test real depth of understanding.
          </p>
        </div>

        {/* Surface-level warning */}
        <p className="f-body text-zinc-400 text-sm leading-relaxed italic mb-6">
          If you're only solving{" "}
          <em>easy–medium Standard influencer DSA sheet problems</em>, you're
          preparing at the surface level — and that won't cut it anymore. 🚀
        </p>

        {/* Sub-heading */}
        <p className="f-syne font-bold text-zinc-100 text-[15px] mb-4">
          To crack FAANGM + top product-based companies, you must:
        </p>

        {/* Checklist */}
        <ul className="space-y-2.5 mb-7">
          {checkItems.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 bg-green-600 rounded flex items-center justify-center shrink-0 mt-0.5">
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                  <path
                    d="M1 4L4 7.5L10 1"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="f-body text-zinc-300 text-sm leading-relaxed">
                {item.text.split(item.bold).map((part, j, arr) =>
                  j < arr.length - 1 ? (
                    <span key={j}>
                      {part}
                      <strong className="text-zinc-100 font-semibold">
                        {item.bold}
                      </strong>
                    </span>
                  ) : (
                    <span key={j}>{part}</span>
                  ),
                )}
              </p>
            </li>
          ))}
        </ul>

        {/* CTA box */}
        <div className="bg-blue-500/[0.07] border border-blue-500/20 rounded-xl px-5 py-4">
          <p className="f-body text-zinc-300 text-sm leading-relaxed">
            👉 That's exactly what{" "}
            <a
              href="#"
              className="text-blue-400 font-semibold hover:text-blue-300 transition-colors"
            >
              Kumar K DSA Sheet
            </a>{" "}
            does — it takes your{" "}
            <strong className="text-zinc-100 font-semibold">
              DSA + OA + CP prep
            </strong>{" "}
            to the{" "}
            <strong className="text-zinc-100 font-semibold">MAX level</strong>{" "}
            so you can stand out and land your dream offer 🚀
          </p>
        </div>
      </div>
    </section>
  );
}
