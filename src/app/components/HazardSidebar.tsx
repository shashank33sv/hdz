"use client";

import React, { useEffect, useRef } from "react";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  Filter,
  AlertTriangle,
  FileDown,
} from "lucide-react";
import { Hazard, Severity } from "../types/hazard";
import { SEVERITY_STYLES } from "../utils/severity";

export type SeverityFilter = "All" | Severity;

interface HazardSidebarProps {
  hazards: Hazard[];
  filteredHazards: Hazard[];
  severityFilter: SeverityFilter;
  onChangeFilter: (filter: SeverityFilter) => void;
  showAllBoxes: boolean;
  onToggleShowAllBoxes: () => void;
  hoveredHazardId: string | null;
  selectedHazardId: string | null;
  resolvedIds: Set<string>;
  onHoverHazard: (id: string | null) => void;
  onSelectHazard: (id: string | null) => void;
  onToggleResolved: (id: string) => void;
  onExportJson: () => void;
  onExportCsv: () => void;
}

const FILTER_OPTIONS: SeverityFilter[] = ["All", "Critical", "High", "Medium"];

export const HazardSidebar: React.FC<HazardSidebarProps> = ({
  hazards,
  filteredHazards,
  severityFilter,
  onChangeFilter,
  showAllBoxes,
  onToggleShowAllBoxes,
  hoveredHazardId,
  selectedHazardId,
  resolvedIds,
  onHoverHazard,
  onSelectHazard,
  onToggleResolved,
  onExportJson,
  onExportCsv,
}) => {
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (hoveredHazardId && cardRefs.current[hoveredHazardId]) {
      cardRefs.current[hoveredHazardId]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [hoveredHazardId]);

  return (
    <aside className="flex flex-col bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden text-slate-900 h-full max-h-[780px]">
      {/* Panel Header */}
      <div className="bg-[#0F172A] px-4 py-3.5 text-white border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold tracking-tight flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#3DCD58]" />
              AI Hazard Inspection Log
            </h2>
            <p className="text-[11px] text-slate-400">
              {filteredHazards.length} of {hazards.length} detected violations
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleShowAllBoxes}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
              showAllBoxes
                ? "bg-[#3DCD58]/15 text-[#3DCD58] border-[#3DCD58]/40 hover:bg-[#3DCD58]/25"
                : "bg-[#1E293B] text-slate-300 border-slate-700 hover:border-slate-500"
            }`}
            title="Toggle between showing all bounding boxes and cursor-discovery mode"
          >
            {showAllBoxes ? (
              <>
                <Eye className="h-3.5 w-3.5" />
                Toggle All Boxes
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Boxes Hidden
              </>
            )}
          </button>
        </div>

        {/* Severity Filter Tabs */}
        <div className="flex items-center gap-1.5">
          <Filter className="h-3.5 w-3.5 text-slate-400 mr-0.5 shrink-0" />
          {FILTER_OPTIONS.map((option) => {
            const isActive = severityFilter === option;
            const count =
              option === "All"
                ? hazards.length
                : hazards.filter((h) => h.severity === option).length;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onChangeFilter(option)}
                className={`flex-1 py-1 px-1.5 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#3DCD58] text-[#0F172A] font-bold"
                    : "bg-[#1E293B] text-slate-300 hover:bg-slate-700"
                }`}
              >
                {option} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Hazard Cards List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50">
        {filteredHazards.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center">
            <p className="text-xs font-semibold text-slate-700">
              No hazards in current view.
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              {hazards.length === 0
                ? "Upload any workplace or factory image to run automatic Gemini 3.5 Flash Lite detection."
                : "Switch severity filter to All to inspect every detected violation."}
            </p>
          </div>
        ) : (
          filteredHazards.map((hazard) => {
            const isHovered = hoveredHazardId === hazard.id;
            const isSelected = selectedHazardId === hazard.id;
            const isResolved = resolvedIds.has(hazard.id);
            const style = SEVERITY_STYLES[hazard.severity];

            return (
              <div
                key={hazard.id}
                ref={(el) => {
                  cardRefs.current[hazard.id] = el;
                }}
                onMouseEnter={() => onHoverHazard(hazard.id)}
                onMouseLeave={() => onHoverHazard(null)}
                onClick={() =>
                  onSelectHazard(isSelected ? null : hazard.id)
                }
                className={`rounded-lg bg-white p-3 border transition-all duration-150 cursor-pointer ${
                  isHovered || isSelected
                    ? "border-[#3DCD58] ring-2 ring-[#3DCD58]/30 shadow-md -translate-y-0.5"
                    : "border-slate-200 hover:border-slate-300 shadow-xs"
                } ${isResolved ? "opacity-75" : ""}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        isResolved ? "bg-[#10B981]" : style.dotBg
                      }`}
                    />
                    <span className="text-xs font-mono font-bold text-slate-900">
                      {hazard.id}
                    </span>
                    <span className="text-[11px] text-slate-500 truncate">
                      • {hazard.category}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                      isResolved
                        ? "bg-emerald-50 text-[#10B981] border-emerald-200"
                        : `${style.badgeBg} ${style.badgeText} ${style.badgeBorder}`
                    }`}
                  >
                    {isResolved ? "Verified Safe" : hazard.severity}
                  </span>
                </div>

                <h3
                  className={`text-xs font-bold leading-snug mb-1 ${
                    isResolved
                      ? "line-through text-slate-500"
                      : "text-slate-900"
                  }`}
                >
                  {hazard.title}
                </h3>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-1.5">
                  <span className="truncate">{hazard.isoOshaCode}</span>
                  <span className="shrink-0 font-semibold text-slate-700">
                    AI {hazard.confidence.toFixed(0)}%
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed mb-1.5">
                  {hazard.description}
                </p>

                <p className="text-[11px] text-slate-700 bg-slate-50 rounded px-2 py-1 border border-slate-100 leading-relaxed mb-2">
                  <span className="font-semibold text-slate-900">Action: </span>
                  {hazard.correctiveAction}
                </p>

                <div
                  className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-[10px] font-mono text-slate-400">
                    box_2d: [{hazard.box_2d.join(", ")}]
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleResolved(hazard.id)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold transition-colors cursor-pointer ${
                      isResolved
                        ? "bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30"
                        : "bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-[#10B981]"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {isResolved ? "Mitigated" : "Verify Safe"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Export Controls */}
      <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
        <button
          type="button"
          disabled={hazards.length === 0}
          onClick={onExportJson}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#3DCD58] hover:bg-[#34b84d] disabled:opacity-40 text-[#0F172A] text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          <FileDown className="h-3.5 w-3.5" />
          Export EHS JSON
        </button>
        <button
          type="button"
          disabled={hazards.length === 0}
          onClick={onExportCsv}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          <FileDown className="h-3.5 w-3.5 text-[#3DCD58]" />
          Export EHS CSV
        </button>
      </div>
    </aside>
  );
};
