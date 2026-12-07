import { Severity } from "../types/hazard";

export interface SeverityStyle {
  label: Severity;
  hex: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  dotBg: string;
}

export const SEVERITY_STYLES: Record<Severity, SeverityStyle> = {
  Critical: {
    label: "Critical",
    hex: "#EF4444",
    badgeBg: "bg-red-500/15",
    badgeText: "text-red-500",
    badgeBorder: "border-red-500/40",
    dotBg: "bg-[#EF4444]",
  },
  High: {
    label: "High",
    hex: "#F59E0B",
    badgeBg: "bg-amber-500/15",
    badgeText: "text-amber-500",
    badgeBorder: "border-amber-500/40",
    dotBg: "bg-[#F59E0B]",
  },
  Medium: {
    label: "Medium",
    hex: "#3B82F6",
    badgeBg: "bg-blue-500/15",
    badgeText: "text-blue-500",
    badgeBorder: "border-blue-500/40",
    dotBg: "bg-[#3B82F6]",
  },
};
