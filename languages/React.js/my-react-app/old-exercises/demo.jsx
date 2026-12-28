
import { useState } from "react";

function ProductDiscovery() {
  const [industry, setIndustry] = useState("Education");
  const [challenge, setChallenge] = useState("Manual processes");
  const [stage, setStage] = useState("Existing business");
  const [showResult, setShowResult] = useState(false);

  const solutions = {
    "Manual processes":
      "A centralized digital system to simplify repetitive tasks and improve daily operations.",
    "Disconnected systems":
      "An integrated platform that brings your business tools and information together.",
    "Customer experience":
      "A better digital experience that makes it easier to serve and retain customers.",
    "Limited online presence":
      "A professional digital platform that communicates your value and reaches more customers.",
    "Something else":
      "A tailored digital solution designed around your actual business needs.",
  };

  function handleChange(setter, value) {
    setter(value);
    setShowResult(false);
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_18px_45px_-20px_rgba(24,24,27,0.18)]">

        {!showResult ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-stone-400 font-semibold">
                  NextByte / Discovery
                </p>
                <h3 className="text-sm sm:text-base font-semibold text-stone-900 mt-1">
                  Let's understand your business.
                </h3>
              </div>

              <span className="text-[10px] text-stone-400">
                01 — 03
              </span>
            </div>

            {/* Selections */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              <div>
                <label className="block text-[11px] text-stone-500 mb-1.5">
                  Your industry
                </label>

                <select
                  value={industry}
                  onChange={(e) =>
                    handleChange(setIndustry, e.target.value)
                  }
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-2.5 text-xs text-stone-800 outline-none focus:border-stone-500"
                >
                  <option>Education</option>
                  <option>Retail</option>
                  <option>Technology</option>
                  <option>Professional services</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-stone-500 mb-1.5">
                  Your biggest challenge
                </label>

                <select
                  value={challenge}
                  onChange={(e) =>
                    handleChange(setChallenge, e.target.value)
                  }
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-2.5 text-xs text-stone-800 outline-none focus:border-stone-500"
                >
                  <option>Manual processes</option>
                  <option>Disconnected systems</option>
                  <option>Customer experience</option>
                  <option>Limited online presence</option>
                  <option>Something else</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-stone-500 mb-1.5">
                  Current stage
                </label>

                <select
                  value={stage}
                  onChange={(e) =>
                    handleChange(setStage, e.target.value)
                  }
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-2.5 text-xs text-stone-800 outline-none focus:border-stone-500"
                >
                  <option>Existing business</option>
                  <option>Just an idea</option>
                  <option>Growing business</option>
                  <option>Already have a system</option>
                </select>
              </div>

            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
              <p className="text-[10px] text-stone-400 hidden sm:block">
                Better understanding. Better solutions.
              </p>

              <button
                onClick={() => setShowResult(true)}
                className="ml-auto inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-stone-700"
              >
                Explore possibilities
                <span>↗</span>
              </button>
            </div>
          </>
        ) : (

          /* Solution Result */
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-h-32">

            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold mb-2">
                A possible direction / {industry}
              </p>

              <h3 className="text-lg font-semibold text-stone-900">
                Built around your needs.
              </h3>

              <p className="text-xs text-stone-500 mt-2 leading-relaxed max-w-md">
                {solutions[challenge]}
              </p>
            </div>

            <div className="flex sm:flex-col gap-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-medium text-white hover:bg-stone-700 transition"
              >
                Let's discuss <span>↗</span>
              </a>

              <button
                onClick={() => setShowResult(false)}
                className="rounded-lg border border-stone-200 px-4 py-2.5 text-xs text-stone-600 hover:bg-stone-50 transition"
              >
                Start over
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default ProductDiscovery;
