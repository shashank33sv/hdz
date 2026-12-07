"use client";

import React, { useMemo, useState } from "react";
import { Factory, UploadCloud, Eye, EyeOff } from "lucide-react";
import { FACTORY_SCENARIOS } from "./data/scenarios";
import { FactoryScenario, Hazard } from "./types/hazard";
import { Header } from "./components/Header";
import { HazardCanvas } from "@/components/HazardCanvas";

export default function HomePage() {
  const [mode, setMode] = useState<"demo" | "upload">("demo");
  const [activeScenarioId, setActiveScenarioId] = useState<
    FactoryScenario["id"]
  >("high-voltage-panel");

  const [showAllBoxes, setShowAllBoxes] = useState<boolean>(false);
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

  const runGeminiDetection = async (imageBase64: string, mimeType: string) => {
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
          customApiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || undefined,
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
      setShowAllBoxes(false);
      if (detected.length > 0) {
        setSelectedHazardId(detected[0].id);
      } else {
        setScanError(
          "EHS Vision AI completed the scan and found 0 safety violations."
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
    void runGeminiDetection(dataUrl, mimeType);
  };

  const handleSelectScenario = (id: FactoryScenario["id"]) => {
    setMode("demo");
    setActiveScenarioId(id);
    setHoveredHazardId(null);
    setSelectedHazardId(null);
    setScanError(null);
  };

  const handleReset = () => {
    setResolvedIds(new Set());
    setHoveredHazardId(null);
    setSelectedHazardId(null);
    setShowAllBoxes(false);
    setScanError(null);
    if (mode === "upload") {
      setUploadedImageUrl(null);
      setUploadedImageName(null);
      setAiHazards([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <Header
        hazards={activeHazards}
        resolvedIds={resolvedIds}
        onReset={handleReset}
      />

      <main className="flex-1 w-full px-4 sm:px-6 py-4 space-y-4">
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

          <div className="flex items-center gap-3">
            {mode === "demo" && (
              <p className="text-[11px] text-slate-400 px-2 hidden xl:block">
                {activeScenario.description}
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowAllBoxes((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                showAllBoxes
                  ? "bg-[#3DCD58]/15 text-[#3DCD58] border-[#3DCD58]/40"
                  : "bg-[#1E293B] text-slate-300 border-slate-700 hover:border-slate-500"
              }`}
            >
              {showAllBoxes ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Boxes Visible
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Boxes Hidden
                </>
              )}
            </button>
          </div>
        </div>

        {/* Full-Screen Inspection Workspace */}
        <div className="w-full">
          <HazardCanvas
            mode={mode}
            activeScenario={activeScenario}
            hazards={activeHazards}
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
      </main>
    </div>
  );
}
