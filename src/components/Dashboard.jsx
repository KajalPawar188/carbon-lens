import { Activity, FileCode2, Leaf, RotateCcw, ShieldCheck, Zap } from "lucide-react";
import { GLOBAL_BASELINE } from "../utils/analyzeWebsite";

const GLOBAL_BENCHMARK_STATS = [
  {
    icon: Leaf,
    title: "CO₂ PER VISIT",
    value: `${GLOBAL_BASELINE.co2Grams.toFixed(2)} g`,
    change: `Grade ${GLOBAL_BASELINE.grade} baseline`,
  },
  {
    icon: Zap,
    title: "ENERGY USAGE",
    value: `${GLOBAL_BASELINE.energyWh.toFixed(2)} Wh`,
    change: "0.300 kWh/GB",
  },
  {
    icon: FileCode2,
    title: "PAGE SIZE",
    value: `${(GLOBAL_BASELINE.bytes / 1_000_000).toFixed(2)} MB`,
    change: "Global median",
  },
];

function Dashboard({ analysisResult, onReset }) {
  const stats = analysisResult
    ? [
        {
          icon: Leaf,
          title: "CO₂ PER VISIT",
          value: analysisResult.co2,
          change: analysisResult.co2Change,
        },
        {
          icon: Zap,
          title: "ENERGY USAGE",
          value: analysisResult.energy,
          change: analysisResult.energyChange,
        },
        {
          icon: FileCode2,
          title: "PAGE SIZE",
          value: analysisResult.pageSize,
          change: analysisResult.sizeChange,
        },
      ]
    : GLOBAL_BENCHMARK_STATS;

  const activeGrade = analysisResult ? analysisResult.grade : GLOBAL_BASELINE.grade;

  return (
    <section
      id="dashboard"
      className="max-w-[1350px] mx-auto px-6 py-10 scroll-mt-24"
    >
      <div className="brutal-card-lg rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8 items-center">
          {/* Overview */}
          <div className="md:col-span-2 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#241B22] bg-[#E8B4C8] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22] rounded-full px-3.5 py-1.5">
                <Activity className="w-3.5 h-3.5 text-[#7A2E5D] stroke-[2.5]" aria-hidden="true" />
                {analysisResult ? "LIVE RESULT" : "GLOBAL BENCHMARK"}
              </span>

              <span className="font-metric text-xs font-extrabold px-3 py-1.5 rounded-full bg-[#7A2E5D] text-[#FFFFFF] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22]">
                Grade {activeGrade}
              </span>

              {analysisResult?.isGreenHost && (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold px-3 py-1.5 rounded-full bg-[#FAF7F9] text-[#7A2E5D] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22]">
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  Green Host
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#241B22] break-all">
              {analysisResult ? analysisResult.domain : "Average Web Page Footprint"}
            </h2>

            <p className="text-[#5B4856] mt-2.5 text-sm font-medium leading-6">
              {analysisResult
                ? `Measured via PageSpeed Insights & SWDM v4 at ${analysisResult.analyzedAt}${
                    analysisResult.hostedBy
                      ? ` • Hosted by ${analysisResult.hostedBy}`
                      : ""
                  }.`
                : "Based on the global median page weight (2.4 MB) under the Sustainable Web Design v4 model. Enter any public URL above to see how your site compares."}
            </p>

            {analysisResult && onReset && (
              <button
                type="button"
                onClick={onReset}
                className="mt-4 brutal-button-accent inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-xl"
              >
                <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                Reset to global benchmark
              </button>
            )}
          </div>

          {/* Statistics */}
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="border-t-2 border-[#241B22] pt-5 lg:border-t-0 lg:pt-0 lg:border-l-2 lg:pl-6"
              >
                <p className="inline-flex items-center gap-2 text-[#7A2E5D] text-xs font-extrabold tracking-wider">
                  <span
                    className="w-7 h-7 rounded-lg bg-[#E8B4C8] border-2 border-[#241B22] flex items-center justify-center text-[#241B22]"
                    aria-hidden="true"
                  >
                    <Icon className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                  {item.title}
                </p>

                <h3 className="font-metric text-2xl sm:text-3xl font-extrabold mt-3 text-[#241B22]">
                  {item.value}
                </h3>

                <span className="inline-block mt-2.5 px-2.5 py-1 rounded-lg bg-[#FAF7F9] border-2 border-[#241B22] text-[#7A2E5D] text-xs font-extrabold">
                  {item.change}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
