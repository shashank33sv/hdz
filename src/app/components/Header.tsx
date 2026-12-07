"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  RotateCcw,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import { Hazard } from "../types/hazard";

interface HeaderProps {
  hazards: Hazard[];
  resolvedIds: Set<string>;
  apiKey: string;
  onChangeApiKey: (key: string) => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  hazards,
  resolvedIds,
  apiKey,
  onChangeApiKey,
  onReset,
}) => {
  const [showKey, setShowKey] = useState(false);

  const criticalCount = hazards.filter((h) => h.severity === "Critical").length;
  const highCount = hazards.filter((h) => h.severity === "High").length;
  const mediumCount = hazards.filter((h) => h.severity === "Medium").length;
  const resolvedCount = hazards.filter((h) => resolvedIds.has(h.id)).length;

  return (
    <header className="bg-[#0F172A] border-b border-slate-800 text-white shadow-lg">
      <div className="h-1 w-full bg-gradient-to-r from-[#3DCD58] via-[#10B981] to-[#3DCD58]" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
        {/* Brand & Title */}
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3DCD58]/15 border border-[#3DCD58]/40 text-[#3DCD58]">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#3DCD58]">
              <span className="h-2 w-2 rounded-full bg-[#3DCD58] animate-pulse" />
              Life Is On • Industrial EHS Vision AI
            </span>
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-100 truncate">
              Schneider Electric | EHS Vision AI — Production Line Hazard Inspector
            </h1>
          </div>
        </div>

        {/* Right Controls: Top-bar API Key Input + Counters + Reset */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Top-bar Gemini API Key Input (persisted in localStorage) */}
          <div className="flex items-center bg-[#1E293B] border border-slate-700 focus-within:border-[#3DCD58] rounded-lg px-2.5 py-1.5 transition-colors">
            <KeyRound className="h-3.5 w-3.5 text-[#3DCD58] mr-2 shrink-0" />
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => onChangeApiKey(e.target.value)}
              placeholder="Gemini API Key (if not in .env.local)"
              aria-label="Gemini API Key"
              className="bg-transparent text-xs font-mono text-slate-100 placeholder:text-slate-400 w-48 sm:w-60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowKey((prev) => !prev)}
              className="ml-1.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              title={showKey ? "Hide API key" : "Show API key"}
            >
              {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Live Hazard Counter Badges */}
          <div className="flex items-center gap-1.5 bg-[#1E293B] border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs">
            <span className="text-slate-400 font-medium mr-1">Hazards:</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-700 text-white font-semibold tabular-nums">
              {hazards.length}
            </span>
            <span
              title="Critical"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30 font-semibold tabular-nums"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
              {criticalCount}
            </span>
            <span
              title="High"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 font-semibold tabular-nums"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              {highCount}
            </span>
            <span
              title="Medium"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#3B82F6]/15 text-[#3B82F6] border border-[#3B82F6]/30 font-semibold tabular-nums"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              {mediumCount}
            </span>
            {resolvedCount > 0 && (
              <span
                title="Verified Safe"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 font-semibold tabular-nums"
              >
                ✓ {resolvedCount}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E293B] hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
            Reset
          </button>
        </div>
      </div>
    </header>
  );
};
