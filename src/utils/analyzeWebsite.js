import { co2 } from "@tgwf/co2";

const swd = new co2({ model: "swd", version: 4 });

export const GLOBAL_BASELINE = {
  bytes: 2_400_000,
  energyWh: 0.72,
  co2Grams: 0.35568, // 2.40 MB * 0.300 kWh/GB * 494 gCO2e/kWh (SWDM v4)
  grade: "C",
};

function formatDeltaVsGlobal(value, baseline) {
  if (!baseline || baseline <= 0) return "SWDM v4 estimate";
  const pct = Math.round(((value - baseline) / baseline) * 100);
  if (pct === 0) return "Matches global avg";
  return pct < 0
    ? `↓ ${Math.abs(pct)}% vs global avg`
    : `↑ ${pct}% vs global avg`;
}

function getGrade(co2Grams) {
  if (co2Grams <= 0.095) return "A+";
  if (co2Grams <= 0.186) return "A";
  if (co2Grams <= 0.341) return "B";
  if (co2Grams <= 0.493) return "C";
  if (co2Grams <= 0.656) return "D";
  if (co2Grams <= 0.846) return "E";
  return "F";
}

/**
 * Analyze a public website's transferred bytes via Google PageSpeed Insights,
 * check green hosting via The Green Web Foundation, and compute CO₂e/energy
 * with the Sustainable Web Design Model (SWDM v4).
 */
export async function analyzeWebsiteClient(parsedUrl, { signal } = {}) {
  const psiUrl = new URL(
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
  );
  psiUrl.searchParams.set("url", parsedUrl.href);
  psiUrl.searchParams.set("strategy", "desktop");

  const apiKey = import.meta.env.VITE_PSI_API_KEY;
  if (apiKey) {
    psiUrl.searchParams.set("key", apiKey);
  }

  const greenCheckUrl = `https://api.thegreenwebfoundation.org/api/v3/greencheck/${encodeURIComponent(
    parsedUrl.hostname
  )}`;

  const [psiRes, greenRes] = await Promise.all([
    fetch(psiUrl, { signal }),
    fetch(greenCheckUrl, {
      signal,
      headers: { Accept: "application/json" },
    }).catch(() => null),
  ]);

  if (!psiRes.ok) {
    if (psiRes.status === 429) {
      throw new Error(
        "PageSpeed Insights rate limit reached. Please wait a minute and try again."
      );
    }
    throw new Error(
      "Could not analyze this website right now. Verify the URL is public and reachable."
    );
  }

  const psiData = await psiRes.json();
  const totalBytes =
    psiData?.lighthouseResult?.audits?.["total-byte-weight"]?.numericValue;

  if (typeof totalBytes !== "number" || totalBytes <= 0) {
    throw new Error("Could not read transferred page weight for this website.");
  }

  let isGreenHost = false;
  let hostedBy = null;

  if (greenRes?.ok) {
    try {
      const greenData = await greenRes.json();
      isGreenHost = Boolean(greenData?.green);
      hostedBy = greenData?.hosted_by || null;
    } catch {
      isGreenHost = false;
    }
  }

  const co2Grams = Number(swd.perByte(totalBytes, isGreenHost));
  const energyIntensity = isGreenHost ? 0.245 : 0.3; // kWh/GB (SWDM v4)
  const energyWh = (totalBytes / 1_000_000_000) * energyIntensity * 1000;
  const pageSizeMB = totalBytes / 1_000_000;

  return {
    domain: parsedUrl.hostname,
    url: parsedUrl.href,
    isGreenHost,
    hostedBy,
    totalBytes,
    co2: `${co2Grams.toFixed(2)} g`,
    energy: `${energyWh.toFixed(2)} Wh`,
    pageSize: `${pageSizeMB.toFixed(2)} MB`,
    grade: getGrade(co2Grams),
    co2Change: formatDeltaVsGlobal(co2Grams, GLOBAL_BASELINE.co2Grams),
    energyChange: formatDeltaVsGlobal(energyWh, GLOBAL_BASELINE.energyWh),
    sizeChange: formatDeltaVsGlobal(totalBytes, GLOBAL_BASELINE.bytes),
    analyzedAt: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}
