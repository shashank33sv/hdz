export type Severity = "Critical" | "High" | "Medium";

export type EhsClassification =
  | "Unsafe Condition"
  | "Unsafe Act"
  | "Near Miss";

export type ScenarioId =
  | "high-voltage-panel"
  | "robotics-conveyor"
  | "chemical-soldering"
  | "custom-upload";

export interface Hazard {
  id: string;
  title: string;
  category: string;
  ehsType: EhsClassification;
  severity: Severity;
  confidence: number;
  isoOshaCode: string;
  description: string;
  correctiveAction: string;
  /** Normalized [ymin, xmin, ymax, xmax] on a 0 to 1000 scale */
  box_2d: [number, number, number, number];
  lotoRequired?: boolean;
  lotoProcedure?: string;
}

export interface FactoryScenario {
  id: Exclude<ScenarioId, "custom-upload">;
  name: string;
  lineName: string;
  cameraId: string;
  zoneCode: string;
  description: string;
  hazards: Hazard[];
}
