import { useEffect, useRef, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Dashboard from "../components/Dashboard";
import Features from "../components/Features";
import Footer from "../components/Footer";
import { analyzeWebsiteClient } from "../utils/analyzeWebsite";

function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  const inputRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "dashboard", "features", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const focusAnalyzer = () => {
    const analyzeEl = document.getElementById("analyze");
    analyzeEl?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 250);
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError("");

    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please enter a website URL");
      inputRef.current?.focus();
      return;
    }

    let website;
    try {
      const candidate = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      website = new URL(candidate);

      const isValidProtocol =
        website.protocol === "http:" || website.protocol === "https:";
      const hasValidHostname =
        website.hostname.includes(".") &&
        !website.hostname.startsWith(".") &&
        !website.hostname.endsWith(".") &&
        website.hostname.length >= 4;

      if (!isValidProtocol || !hasValidHostname) {
        setError("Please enter a valid domain like example.com");
        inputRef.current?.focus();
        return;
      }
    } catch {
      setError("Please enter a valid domain like example.com");
      inputRef.current?.focus();
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    try {
      const result = await analyzeWebsiteClient(website, {
        signal: controller.signal,
      });

      setAnalysisResult(result);
      document
        .getElementById("dashboard")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      if (err?.name !== "AbortError") {
        setError(
          err?.message || "Failed to analyze website. Please try again."
        );
      }
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const handleResetAnalysis = () => {
    abortRef.current?.abort();
    setLoading(false);
    setAnalysisResult(null);
    setUrl("");
    setError("");
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen text-[#241B22]">
      <Navbar activeSection={activeSection} onGetStarted={focusAnalyzer} />

      <main>
        <Hero
          url={url}
          setUrl={setUrl}
          handleAnalyze={handleAnalyze}
          error={error}
          setError={setError}
          loading={loading}
          inputRef={inputRef}
        />

        <Dashboard
          analysisResult={analysisResult}
          onReset={handleResetAnalysis}
        />

        <Features onTryAnalyzer={focusAnalyzer} />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
