"use client";

import React, { useRef, useState, useCallback } from "react";
import {
  UploadCloud,
  Crosshair,
  ScanEye,
  Sparkles,
  Loader2,
  AlertCircle,
  X,
  CheckCircle2,
  Factory,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import { FactoryScenario, Hazard } from "../app/types/hazard";
import { IndustrialScenes } from "../app/components/IndustrialScenes";
import { SEVERITY_STYLES } from "../app/utils/severity";

interface HazardCanvasProps {
  mode: "demo" | "upload";
  activeScenario: FactoryScenario;
  hazards: Hazard[];
  showAllBoxes: boolean;
  hoveredHazardId: string | null;
  selectedHazardId: string | null;
  resolvedIds: Set<string>;
  onHoverHazard: (id: string | null) => void;
  onSelectHazard: (id: string | null) => void;
  uploadedImageUrl: string | null;
  uploadedImageName: string | null;
  onUploadImage: (dataUrl: string, mimeType: string, fileName: string) => void;
  onLoadSampleDemo: () => void;
  onRescan: () => void;
  isScanning: boolean;
  scanError: string | null;
  onDismissError: () => void;
}

const TOOLTIP_WIDTH = 264;
const TOOLTIP_HEIGHT = 104;

export const HazardCanvas: React.FC<HazardCanvasProps> = ({
  mode,
  activeScenario,
  hazards,
  showAllBoxes,
  hoveredHazardId,
  selectedHazardId,
  resolvedIds,
  onHoverHazard,
  onSelectHazard,
  uploadedImageUrl,
  uploadedImageName,
  onUploadImage,
  onLoadSampleDemo,
  onRescan,
  isScanning,
  scanError,
  onDismissError,
}) => {
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [cursorNorm, setCursorNorm] = useState<{ x: number; y: number } | null>(
    null
  );
  const [cursorPx, setCursorPx] = useState<{ x: number; y: number } | null>(
    null
  );
  const [frameSize, setFrameSize] = useState<{ w: number; h: number }>({
    w: 960,
    h: 576,
  });

  const findHazardAtPoint = useCallback(
    (nx: number, ny: number): Hazard | null => {
      const scaledX = nx * 1000;
      const scaledY = ny * 1000;
      const matches = hazards.filter((h) => {
        const [ymin, xmin, ymax, xmax] = h.box_2d;
        return (
          scaledX >= xmin &&
          scaledX <= xmax &&
          scaledY >= ymin &&
          scaledY <= ymax
        );
      });
      if (matches.length === 0) return null;
      return matches.sort((a, b) => {
        const areaA = (a.box_2d[3] - a.box_2d[1]) * (a.box_2d[2] - a.box_2d[0]);
        const areaB = (b.box_2d[3] - b.box_2d[1]) * (b.box_2d[2] - b.box_2d[0]);
        return areaA - areaB;
      })[0];
    },
    [hazards]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = imageFrameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const pxX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const pxY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const nx = Number((pxX / rect.width).toFixed(3));
    const ny = Number((pxY / rect.height).toFixed(3));

    setCursorNorm({ x: nx, y: ny });
    setCursorPx({ x: pxX, y: pxY });
    setFrameSize({ w: rect.width, h: rect.height });

    const hit = findHazardAtPoint(nx, ny);
    onHoverHazard(hit ? hit.id : null);
  };

  const handleMouseLeave = () => {
    setCursorNorm(null);
    setCursorPx(null);
    onHoverHazard(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = imageFrameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const hit = findHazardAtPoint(nx, ny);
    onSelectHazard(hit ? hit.id : null);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadImage(reader.result, file.type, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const activeHoveredHazard =
    hazards.find((h) => h.id === hoveredHazardId) ?? null;

  const getTooltipPosition = (isSafeTooltip: boolean) => {
    if (!cursorPx) return { left: 16, top: 16 };
    const pad = 12;
    const w = isSafeTooltip ? 236 : TOOLTIP_WIDTH;
    const h = isSafeTooltip ? 56 : TOOLTIP_HEIGHT;
    let left = cursorPx.x + 16;
    let top = cursorPx.y + 16;

    if (left + w > frameSize.w - pad) {
      left = Math.max(pad, cursorPx.x - w - 16);
    }
    if (top + h > frameSize.h - pad) {
      top = Math.max(pad, cursorPx.y - h - 16);
    }
    return { left, top };
  };

  const tooltipPos = getTooltipPosition(!activeHoveredHazard);

  return (
    <div className="flex flex-col bg-[#0F172A] rounded-xl border border-slate-800 shadow-xl overflow-hidden">
      {/* Camera Feed Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#1E293B] border-b border-slate-700/80 text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#3DCD58]/15 text-[#3DCD58] border border-[#3DCD58]/30 font-mono font-semibold shrink-0">
            <ScanEye className="h-3.5 w-3.5" />
            {mode === "upload" ? "CAM-EHS-VISION" : activeScenario.cameraId}
          </span>
          <span className="font-semibold text-slate-100 truncate">
            {mode === "upload"
              ? uploadedImageName || "Upload Workplace Image for Auto-Scan"
              : activeScenario.name}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#3DCD58] hover:bg-[#34b84d] text-[#0F172A] text-[11px] font-bold shadow-xs transition-colors cursor-pointer"
          >
            <UploadCloud className="h-3.5 w-3.5" />
            Upload Image
          </button>

          {mode === "upload" && uploadedImageUrl && (
            <button
              type="button"
              disabled={isScanning}
              onClick={onRescan}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-100 border border-slate-600 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {isScanning ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#3DCD58]" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5 text-[#3DCD58]" />
              )}
              Re-Scan AI
            </button>
          )}

          {mode === "upload" && (
            <button
              type="button"
              onClick={onLoadSampleDemo}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              <Factory className="h-3.5 w-3.5 text-[#3DCD58]" />
              Sample Demo
            </button>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {scanError && (
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-red-500/15 border-b border-red-500/30 text-xs text-red-200">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
            <span>{scanError}</span>
          </div>
          <button
            type="button"
            onClick={onDismissError}
            className="p-0.5 rounded hover:bg-red-500/20 text-red-300 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) processFile(file);
          e.target.value = "";
        }}
      />

      {/* Drag-and-Drop Outer Frame */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={handleFileDrop}
        className={`relative w-full bg-[#0B1120] overflow-hidden transition-colors ${
          isDraggingFile ? "ring-2 ring-inset ring-[#3DCD58]" : ""
        }`}
      >
        {mode === "upload" && !uploadedImageUrl ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="aspect-[5/3] w-full flex flex-col items-center justify-center text-center p-8 cursor-pointer"
          >
            <div className="w-full h-full rounded-xl border-2 border-dashed border-slate-700 hover:border-[#3DCD58]/60 bg-slate-900/60 flex flex-col items-center justify-center p-6 transition-colors">
              <div className="h-14 w-14 rounded-full bg-[#3DCD58]/15 border border-[#3DCD58]/40 flex items-center justify-center text-[#3DCD58] mb-4">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-white mb-1.5">
                Drop Workplace Image for Automatic EHS Vision AI Scan
              </h3>
              <p className="text-xs text-slate-400 max-w-md mb-4">
                Upload any factory photo, electrical panel, or warehouse safety scene
                (JPG, PNG, WEBP). EHS Vision AI automatically detects hazards and maps
                interactive bounding boxes.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <span className="px-4 py-2 rounded-lg bg-[#3DCD58] text-[#0F172A] text-xs font-bold shadow">
                  Select Image to Scan
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLoadSampleDemo();
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs font-semibold cursor-pointer"
                >
                  Load Built-in Sample Demo
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={imageFrameRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            className={`relative w-full ${
              mode === "demo" ? "aspect-[5/3]" : ""
            } select-none`}
          >
            {/* Base Scene or Uploaded Image */}
            {mode === "upload" && uploadedImageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={uploadedImageUrl}
                alt={uploadedImageName || "Uploaded workplace inspection scene"}
                className="w-full h-auto block select-none pointer-events-none"
              />
            ) : (
              <IndustrialScenes scenarioId={activeScenario.id} />
            )}

            {/* Percentage-Positioned AI Hazard Bounding Boxes (only shown when Toggle All Boxes is ON) */}
            {showAllBoxes &&
              hazards.map((hazard) => {
              const [ymin, xmin, ymax, xmax] = hazard.box_2d;
              const topPct = ymin / 10;
              const leftPct = xmin / 10;
              const heightPct = (ymax - ymin) / 10;
              const widthPct = (xmax - xmin) / 10;

              const isHovered = hoveredHazardId === hazard.id;
              const isSelected = selectedHazardId === hazard.id;
              const isResolved = resolvedIds.has(hazard.id);
              const style = SEVERITY_STYLES[hazard.severity];
              const borderColor = isResolved ? "#10B981" : style.hex;

              return (
                <div
                  key={hazard.id}
                  className="absolute transition-opacity duration-150 pointer-events-none opacity-100"
                  style={{
                    top: `${topPct}%`,
                    left: `${leftPct}%`,
                    height: `${heightPct}%`,
                    width: `${widthPct}%`,
                  }}
                >
                  <div
                    className={`w-full h-full rounded-sm ${
                      isHovered || isSelected ? "animate-pulse" : ""
                    }`}
                    style={{
                      border: `2px solid ${borderColor}`,
                      backgroundColor:
                        isHovered || isSelected
                          ? `${borderColor}33`
                          : `${borderColor}14`,
                      boxShadow:
                        isHovered || isSelected
                          ? `0 0 0 2px ${borderColor}45, 0 0 20px ${borderColor}70`
                          : "none",
                    }}
                  />

                  {/* Corner Reticle Brackets */}
                  <span
                    className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 border-t-2 border-l-2"
                    style={{ borderColor }}
                  />
                  <span
                    className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 border-t-2 border-r-2"
                    style={{ borderColor }}
                  />
                  <span
                    className="absolute -bottom-0.5 -left-0.5 w-2.5 h-2.5 border-b-2 border-l-2"
                    style={{ borderColor }}
                  />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 border-b-2 border-r-2"
                    style={{ borderColor }}
                  />

                  {/* Center Target Reticle */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Crosshair
                      className="h-4 w-4 opacity-85"
                      style={{ color: borderColor }}
                    />
                  </div>

                  {/* Top Badge */}
                  <div
                    className="absolute -top-5 left-0 px-1.5 py-0.5 rounded-t text-[10px] font-mono font-bold text-white whitespace-nowrap shadow-sm flex items-center gap-1"
                    style={{ backgroundColor: borderColor }}
                  >
                    <span>{hazard.id}</span>
                    <span className="opacity-85">
                      {hazard.confidence.toFixed(0)}%
                    </span>
                    {isResolved && <CheckCircle2 className="h-2.5 w-2.5" />}
                  </div>
                </div>
              );
            })}

            {/* Floating Cursor-Follow HUD Tooltip (Compact: Hazard vs Safe) */}
            {cursorPx && !isScanning && (
              <div
                className="absolute z-30 pointer-events-none transition-transform duration-75"
                style={{
                  left: `${tooltipPos.left}px`,
                  top: `${tooltipPos.top}px`,
                  width: `${activeHoveredHazard ? TOOLTIP_WIDTH : 236}px`,
                }}
              >
                {activeHoveredHazard ? (
                  <div className="rounded-lg bg-[#0F172A]/95 backdrop-blur-md border border-red-500/60 shadow-2xl text-white overflow-hidden">
                    <div
                      className="h-1 w-full"
                      style={{
                        backgroundColor: resolvedIds.has(activeHoveredHazard.id)
                          ? "#10B981"
                          : SEVERITY_STYLES[activeHoveredHazard.severity].hex,
                      }}
                    />
                    <div className="flex items-center justify-between gap-2 bg-red-500/15 border-b border-red-500/30 px-2.5 py-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide text-red-400">
                        <ShieldAlert className="h-3 w-3" />
                        YES — HAZARD
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-slate-600 text-[10px] font-bold text-[#3DCD58]">
                        {activeHoveredHazard.ehsType}
                      </span>
                    </div>

                    <div className="px-2.5 py-2 flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                          <span className="font-bold text-[#3DCD58]">
                            {activeHoveredHazard.id}
                          </span>
                          <span className="truncate">
                            {activeHoveredHazard.isoOshaCode}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-white leading-snug mt-0.5">
                          {activeHoveredHazard.title}
                        </h4>
                      </div>
                      <span
                        className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase border ${
                          SEVERITY_STYLES[activeHoveredHazard.severity].badgeBg
                        } ${
                          SEVERITY_STYLES[activeHoveredHazard.severity]
                            .badgeText
                        } ${
                          SEVERITY_STYLES[activeHoveredHazard.severity]
                            .badgeBorder
                        }`}
                      >
                        {activeHoveredHazard.severity}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg bg-[#0F172A]/95 backdrop-blur-md border border-[#3DCD58]/60 shadow-2xl text-white overflow-hidden">
                    <div className="h-1 w-full bg-[#3DCD58]" />
                    <div className="px-2.5 py-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#3DCD58]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      NO — NOT A HAZARD (SAFE)
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Industrial Scanning Animation Overlay */}
            {isScanning && (
              <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-slate-950/75 backdrop-blur-xs">
                <div className="flex flex-col items-center gap-3 rounded-xl bg-[#0F172A] border border-[#3DCD58]/60 px-6 py-5 shadow-2xl max-w-md text-center mx-4">
                  <Loader2 className="h-9 w-9 text-[#3DCD58] animate-spin" />
                  <div>
                    <p className="text-sm font-bold text-white">
                      EHS Vision AI Scanning Scene for ISO 45001 / OSHA Violations...
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Corner Live Normalized Cursor Coordinates */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
              <div className="inline-flex items-center gap-2 rounded bg-[#0F172A]/90 border border-slate-700/80 px-2.5 py-1 text-[11px] font-mono text-slate-300 backdrop-blur-xs">
                <span className="text-[#3DCD58] font-bold">CURSOR XY</span>
                <span className="text-slate-500">|</span>
                <span>
                  X:{" "}
                  <strong className="text-white">
                    {cursorNorm ? cursorNorm.x.toFixed(3) : "---"}
                  </strong>
                </span>
                <span>
                  Y:{" "}
                  <strong className="text-white">
                    {cursorNorm ? cursorNorm.y.toFixed(3) : "---"}
                  </strong>
                </span>
              </div>

              <div className="hidden sm:inline-flex items-center gap-2 rounded bg-[#0F172A]/90 border border-slate-700/80 px-2.5 py-1 text-[11px] font-mono text-slate-400 backdrop-blur-xs">
                <span>
                  {showAllBoxes ? "BOXES: ALL VISIBLE" : "BOXES: CURSOR DISCOVERY"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
