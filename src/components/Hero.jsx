import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Globe,
  Leaf,
  Loader2,
  Recycle,
  ShieldCheck,
  Sprout,
  Zap,
} from "lucide-react";

function Hero({ url, setUrl, handleAnalyze, error, setError, loading, inputRef }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative max-w-[1350px] mx-auto px-6 pt-12 md:pt-16 pb-12 overflow-x-clip scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-10">
        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8B4C8] border-2 border-[#241B22] shadow-[3px_3px_0_#241B22] text-[#241B22] text-xs sm:text-sm font-extrabold mb-7 -rotate-1">
            <Leaf className="w-4 h-4 text-[#7A2E5D] stroke-[2.5]" aria-hidden="true" />
            <span>Go Green</span>
            <span className="text-[#7A2E5D]" aria-hidden="true">•</span>
            <span>Live Sustainable</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#241B22]">
            Measure Your
            <br />
            Website’s
            <br />
            <span className="inline-block mt-2 px-3 py-1 bg-[#E8B4C8] text-[#7A2E5D] border-[3px] border-[#241B22] shadow-[6px_6px_0_#241B22] rounded-2xl -rotate-1">
              Carbon Footprint
            </span>
          </h1>

          <p className="text-[#5B4856] font-medium text-base md:text-lg mt-7 leading-7 md:leading-8 max-w-xl">
            Analyze energy usage, resource consumption, and estimated CO₂
            emissions — for a greener digital world.
          </p>

          {/* URL FORM */}
          <form
            id="analyze"
            noValidate
            onSubmit={handleAnalyze}
            className={`mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2.5 rounded-2xl sm:rounded-full bg-[#FFFFFF] border-[3px] shadow-[6px_6px_0_#241B22] max-w-2xl transition-all scroll-mt-28 ${
              error
                ? "border-[#9F1239] shadow-[6px_6px_0_#9F1239]"
                : "border-[#241B22] focus-within:-translate-x-[1px] focus-within:-translate-y-[1px] focus-within:shadow-[8px_8px_0_#7A2E5D]"
            }`}
          >
            <div className="flex items-center gap-3 px-3.5 w-full">
              <Globe
                className="w-5 h-5 text-[#7A2E5D] stroke-[2.5] shrink-0"
                aria-hidden="true"
              />

              <label htmlFor="website-url" className="sr-only">
                Website URL
              </label>

              <input
                ref={inputRef}
                id="website-url"
                type="url"
                inputMode="url"
                autoComplete="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "url-error" : undefined}
                placeholder="https://yourwebsite.com"
                className="w-full bg-transparent outline-none focus-visible:outline-none text-[#241B22] placeholder-[#5B4856]/70 font-semibold py-3 text-sm sm:text-base"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="brutal-button inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl sm:rounded-full px-7 py-3.5 sm:py-4 w-full sm:w-auto text-sm sm:text-base"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin stroke-[2.5]" aria-hidden="true" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <BarChart3 className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  <span>Analyze Website</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          {error && (
            <p
              id="url-error"
              role="alert"
              className="inline-block mt-3 px-3.5 py-1.5 rounded-xl bg-[#FFE4EC] border-2 border-[#9F1239] shadow-[3px_3px_0_#9F1239] text-[#9F1239] text-sm font-bold"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5 mt-6 text-xs sm:text-sm font-bold text-[#241B22]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border-2 border-[#241B22]">
              <ShieldCheck className="w-4 h-4 text-[#7A2E5D] stroke-[2.5]" aria-hidden="true" />
              Safe
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border-2 border-[#241B22]">
              Fast
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border-2 border-[#241B22]">
              Accurate
            </span>
          </div>
        </div>

        {/* RIGHT EARTH VISUAL */}
        <div className="relative flex justify-center items-center min-h-[340px] sm:min-h-[420px] md:min-h-[500px] px-4">
          {/* Offset Brutalist Accent Circle */}
          <div
            aria-hidden="true"
            className="absolute w-[250px] h-[250px] sm:w-[330px] sm:h-[330px] md:w-[410px] md:h-[410px] rounded-full bg-[#E8B4C8] border-[3px] border-[#241B22] translate-x-4 translate-y-4 pointer-events-none"
          />

          <div className="relative w-[250px] h-[250px] sm:w-[330px] sm:h-[330px] md:w-[410px] md:h-[410px]">
            {/* Planet Container */}
            <div className="absolute inset-0 rounded-full border-[4px] border-[#241B22] shadow-[8px_8px_0_#7A2E5D] overflow-hidden bg-[#E8B4C8]">
              {!imageError ? (
                <img
                  src="https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=900&q=85"
                  alt="Planet Earth viewed from space"
                  width={410}
                  height={410}
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#7A2E5D] text-[#FAF7F9] gap-2">
                  <Globe className="w-24 h-24 stroke-[1.6]" aria-hidden="true" />
                  <span className="text-xs font-extrabold uppercase tracking-widest">
                    Clean Web Earth
                  </span>
                </div>
              )}
            </div>

            {/* Graphic Ring */}
            <div
              aria-hidden="true"
              className="absolute inset-[-16px] sm:inset-[-24px] rounded-full border-[3px] border-dashed border-[#7A2E5D] rotate-[-22deg] scale-y-50 pointer-events-none"
            />

            {/* Bottom Sprout Sticker */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#7A2E5D] border-[3px] border-[#241B22] shadow-[4px_4px_0_#241B22] flex items-center justify-center text-[#FFFFFF] rotate-6"
            >
              <Sprout className="w-8 h-8 stroke-[2.2]" />
            </div>

            {/* Floating Stat Stickers */}
            <div className="animate-float absolute top-3 left-0 sm:-left-6 md:-left-12 brutal-card px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl flex items-center gap-2.5 -rotate-3">
              <span
                className="w-8 h-8 rounded-lg bg-[#E8B4C8] border-2 border-[#241B22] text-[#7A2E5D] flex items-center justify-center"
                aria-hidden="true"
              >
                <Leaf className="w-4 h-4 stroke-[2.5]" />
              </span>
              <div className="leading-tight">
                <p className="font-metric text-xs sm:text-sm font-extrabold text-[#241B22]">
                  0.18g
                </p>
                <p className="text-[11px] text-[#7A2E5D] font-bold">CO₂/visit</p>
              </div>
            </div>

            <div className="animate-float-delayed absolute top-10 right-0 sm:-right-4 md:-right-10 brutal-card-accent px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl flex items-center gap-1.5 rotate-3">
              <Recycle className="w-4 h-4 text-[#7A2E5D] stroke-[2.5]" aria-hidden="true" />
              <span className="text-xs font-extrabold text-[#241B22]">Grade A+</span>
            </div>

            <div className="animate-float absolute bottom-16 right-0 sm:-right-5 md:-right-10 brutal-card px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl flex items-center gap-1.5 -rotate-2">
              <Zap className="w-4 h-4 text-[#7A2E5D] stroke-[2.5]" aria-hidden="true" />
              <span className="text-xs font-extrabold text-[#241B22]">
                Green Host
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
