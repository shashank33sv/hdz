"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Factory, UploadCloud } from "lucide-react";
import { FACTORY_SCENARIOS } from "./data/scenarios";
import { FactoryScenario, Hazard } from "./types/hazard";
import { Header } from "./components/Header";
import { HazardSidebar, SeverityFilter } from "./components/HazardSidebar";
import { HazardCanvas } from "@/components/HazardCanvas";

const API_KEY_STORAGE_KEY = "se_ehs_gemini_api_key";

export default function HomePage() {
  const [mode, setMode] = useState<"demo" | "upload">("demo");
  const [activeScenarioId, setActiveScenarioId] = useState<
    FactoryScenario["id"]
  >("high-voltage-panel");

  const [apiKey, setApiKey] = useState<string>("");
  const [showAllBoxes, setShowAllBoxes] = useState<boolean>(true);
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("All");
  const [hoveredHazardId, setHoveredHazardId] = useState<string | null>(null);
  const [selectedHazardId, setSelectedHazardId] = useState<string | null>(null);
  const [resolvedIds, setResolvedIds] = useState<Set<string>>(new Set());

  // Uploaded image & AI-detected hazards state
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [uploadedMimeType, setUploadedMimeType] = useState<string>("image/jpeg");
  const [uploadedImageName, setUploadedImageName] = useState<string | null>(
    null
  );
  const [aiHazards, setAiHazards] = useState<Hazard[]>([]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanError, setScanError] = useState<string | null>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(API_KEY_STORAGE_KEY);
        if (saved) setApiKey(saved);
      } catch {
        // Ignore storage access errors in restricted environments
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleChangeApiKey = (nextKey: string) => {
    setApiKey(nextKey);
    try {
      if (nextKey.trim()) {
        window.localStorage.setItem(API_KEY_STORAGE_KEY, nextKey.trim());
      } else {
        window.localStorage.removeItem(API_KEY_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors
    }
  };

  const activeScenario = useMemo(
    () =>
      FACTORY_SCENARIOS.find((s) => s.id === activeScenarioId) ??
      FACTORY_SCENARIOS[0],
    [activeScenarioId]
  );

  const activeHazards: Hazard[] = useMemo(() => {
    if (mode === "upload") return aiHazards;
    return activeScenario.hazards;
  }, [mode, aiHazards, activeScenario]);

  const filteredHazards = useMemo(() => {
    if (severityFilter === "All") return activeHazards;
    return activeHazards.filter((h) => h.severity === severityFilter);
  }, [activeHazards, severityFilter]);

  const runGeminiDetection = async (
    imageBase64: string,
    mimeType: string,
    keyOverride?: string
  ) => {
    setIsScanning(true);
    setScanError(null);
    setHoveredHazardId(null);
    setSelectedHazardId(null);

    try {
      const res = await fetch("/api/detect-hazards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          customApiKey:
            (keyOverride ?? apiKey).trim() ||
            process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
            undefined,
        }),
      });

      const payload = (await res.json()) as {
        hazards?: Hazard[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(
          payload.error || `Detection request failed with status ${res.status}`
        );
      }

      const detected = Array.isArray(payload.hazards) ? payload.hazards : [];
      setAiHazards(detected);
      setShowAllBoxes(true);
      if (detected.length > 0) {
        setSelectedHazardId(detected[0].id);
      } else {
        setScanError(
          "Gemini 3.5 Flash Lite completed the scan and found 0 safety violations."
        );
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to detect hazards via /api/detect-hazards.";
      setScanError(message);
    } finally {
      setIsScanning(false);
    }
  };

  const handleUploadImage = (
    dataUrl: string,
    mimeType: string,
    fileName: string
  ) => {
    setMode("upload");
    setUploadedImageUrl(dataUrl);
    setUploadedMimeType(mimeType);
    setUploadedImageName(fileName);
    setAiHazards([]);
    setResolvedIds(new Set());
    setSeverityFilter("All");
    void runGeminiDetection(dataUrl, mimeType);
  };

  const handleSelectScenario = (id: FactoryScenario["id"]) => {
    setMode("demo");
    setActiveScenarioId(id);
    setHoveredHazardId(null);
    setSelectedHazardId(null);
    setSeverityFilter("All");
    setScanError(null);
  };

  const handleToggleResolved = (id: string) => {
    setResolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleReset = () => {
    setResolvedIds(new Set());
    setHoveredHazardId(null);
    setSelectedHazardId(null);
    setSeverityFilter("All");
    setShowAllBoxes(true);
    setScanError(null);
    if (mode === "upload") {
      setUploadedImageUrl(null);
      setUploadedImageName(null);
      setAiHazards([]);
    }
  };

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const report = {
      organization: "Schneider Electric",
      system: "EHS Vision AI — Production Line Hazard Inspector",
      generatedAt: new Date().toISOString(),
      source:
        mode === "upload"
          ? uploadedImageName || "Uploaded Workplace Image"
          : activeScenario.lineName,
      totalHazards: activeHazards.length,
      hazards: activeHazards.map((h) => ({
        ...h,
        status: resolvedIds.has(h.id) ? "VERIFIED_SAFE" : "OPEN_VIOLATION",
      })),
    };
    triggerDownload(
      JSON.stringify(report, null, 2),
      `se-ehs-inspection-${Date.now()}.json`,
      "application/json"
    );
  };

  const handleExportCsv = () => {
    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;
    const headers = [
      "ID",
      "Title",
      "Category",
      "Severity",
      "Confidence (%)",
      "ISO/OSHA Code",
      "Risk Description",
      "Corrective Action",
      "box_2d [ymin,xmin,ymax,xmax]",
      "Status",
    ];
    const rows = activeHazards.map((h) => [
      escapeCsv(h.id),
      escapeCsv(h.title),
      escapeCsv(h.category),
      escapeCsv(h.severity),
      escapeCsv(h.confidence),
      escapeCsv(h.isoOshaCode),
      escapeCsv(h.description),
      escapeCsv(h.correctiveAction),
      escapeCsv(`[${h.box_2d.join(",")}]`),
      escapeCsv(resolvedIds.has(h.id) ? "VERIFIED_SAFE" : "OPEN_VIOLATION"),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    triggerDownload(
      csv,
      `se-ehs-inspection-${Date.now()}.csv`,
      "text/csv;charset=utf-8;"
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <Header
        hazards={activeHazards}
        resolvedIds={resolvedIds}
        apiKey={apiKey}
        onChangeApiKey={handleChangeApiKey}
        onReset={handleReset}
      />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-4 space-y-4">
        {/* Scenario & Auto-Scan Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0F172A] border border-slate-800 rounded-xl p-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {FACTORY_SCENARIOS.map((scenario) => {
              const isActive =
                mode === "demo" && activeScenarioId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => handleSelectScenario(scenario.id)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#3DCD58] text-[#0F172A] font-bold shadow-xs"
                      : "bg-[#1E293B] text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  <Factory className="h-3.5 w-3.5" />
                  <span>{scenario.name}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setMode("upload")}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mode === "upload"
                  ? "bg-[#3DCD58] text-[#0F172A] font-bold shadow-xs"
                  : "bg-[#1E293B] text-slate-300 hover:bg-slate-700"
              }`}
            >
              <UploadCloud className="h-3.5 w-3.5" />
              <span>AI Image Upload Scan</span>
            </button>
          </div>

          <p className="text-[11px] text-slate-400 px-2 hidden xl:block">
            {mode === "upload"
              ? "Drop any factory or warehouse image — Gemini 3.5 Flash Lite automatically detects every hazard"
              : activeScenario.description}
          </p>
        </div>

        {/* Main 2-Column HMI Inspection Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-8 xl:col-span-9">
            <HazardCanvas
              mode={mode}
              activeScenario={activeScenario}
              hazards={filteredHazards}
              showAllBoxes={showAllBoxes}
              hoveredHazardId={hoveredHazardId}
              selectedHazardId={selectedHazardId}
              resolvedIds={resolvedIds}
              onHoverHazard={setHoveredHazardId}
              onSelectHazard={setSelectedHazardId}
              uploadedImageUrl={uploadedImageUrl}
              uploadedImageName={uploadedImageName}
              onUploadImage={handleUploadImage}
              onLoadSampleDemo={() =>
                handleSelectScenario("high-voltage-panel")
              }
              onRescan={() => {
                if (uploadedImageUrl) {
                  void runGeminiDetection(uploadedImageUrl, uploadedMimeType);
                }
              }}
              isScanning={isScanning}
              scanError={scanError}
              onDismissError={() => setScanError(null)}
            />
          </div>

          <div className="lg:col-span-4 xl:col-span-3">
            <HazardSidebar
              hazards={activeHazards}
              filteredHazards={filteredHazards}
              severityFilter={severityFilter}
              onChangeFilter={setSeverityFilter}
              showAllBoxes={showAllBoxes}
              onToggleShowAllBoxes={() => setShowAllBoxes((prev) => !prev)}
              hoveredHazardId={hoveredHazardId}
              selectedHazardId={selectedHazardId}
              resolvedIds={resolvedIds}
              onHoverHazard={setHoveredHazardId}
              onSelectHazard={setSelectedHazardId}
              onToggleResolved={handleToggleResolved}
              onExportJson={handleExportJson}
              onExportCsv={handleExportCsv}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
